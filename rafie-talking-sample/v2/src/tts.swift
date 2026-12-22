// Local speech synthesis with timing markers (macOS AVSpeechSynthesizer, stock voice, offline).
// usage: swift src/tts.swift <voiceId> <rate 0..1> <pitch 0.5..2> <out.wav> <out.json> <phrase>|<pauseSec> ...
// Each phrase is synthesized separately; numeric args insert silence. The JSON lists the synthesizer's
// own word and phoneme markers (sample offsets) shifted to the phrase's place in the final file.
import AVFoundation
let a = CommandLine.arguments
let voice = AVSpeechSynthesisVoice(identifier: a[1])!
let rate = Float(a[2])!, pitch = Float(a[3])!
let outWav = URL(fileURLWithPath: a[4]), outJson = a[5]
let synth = AVSpeechSynthesizer()
var samples: [Float] = []; var sr: Double = 0
var markers: [[String: Any]] = []
for item in a[6...] {
  if let pause = Double(item) { let n = Int(pause * (sr > 0 ? sr : 22050)); samples += [Float](repeating: 0, count: n); continue }
  let u = AVSpeechUtterance(string: item); u.voice = voice; u.rate = rate; u.pitchMultiplier = pitch
  u.preUtteranceDelay = 0; u.postUtteranceDelay = 0
  let base = samples.count; var done = false; var local: [Float] = []
  let sem = DispatchSemaphore(value: 0)
  synth.write(u, toBufferCallback: { buf in
    guard let pb = buf as? AVAudioPCMBuffer else { return }
    if pb.frameLength == 0 { if !done { done = true; sem.signal() }; return }
    sr = pb.format.sampleRate
    if let f = pb.floatChannelData { local += Array(UnsafeBufferPointer(start: f[0], count: Int(pb.frameLength))) }
    else if let i = pb.int16ChannelData { local += UnsafeBufferPointer(start: i[0], count: Int(pb.frameLength)).map { Float($0) / 32768 } }
  }, toMarkerCallback: { ms in
    for m in ms {
      let r = m.textRange; let ns = item as NSString
      let txt = (r.location != NSNotFound && r.location + r.length <= ns.length) ? ns.substring(with: r) : ""
      markers.append(["type": m.mark.rawValue, "sample": base + Int(m.byteSampleOffset), "text": txt, "phoneme": m.phoneme ?? "", "phrase": item])
    }
  })
  while sem.wait(timeout: .now() + 0.01) == .timedOut { RunLoop.current.run(until: Date().addingTimeInterval(0.01)) }
  samples += local
}
let fmt = AVAudioFormat(commonFormat: .pcmFormatFloat32, sampleRate: sr, channels: 1, interleaved: false)!
let pb = AVAudioPCMBuffer(pcmFormat: fmt, frameCapacity: AVAudioFrameCount(samples.count))!
pb.frameLength = AVAudioFrameCount(samples.count)
samples.withUnsafeBufferPointer { pb.floatChannelData![0].update(from: $0.baseAddress!, count: samples.count) }
let f = try! AVAudioFile(forWriting: outWav, settings: [AVFormatIDKey: kAudioFormatLinearPCM, AVSampleRateKey: sr, AVNumberOfChannelsKey: 1, AVLinearPCMBitDepthKey: 16, AVLinearPCMIsFloatKey: false])
try! f.write(from: pb)
let j: [String: Any] = ["voice": a[1], "sampleRate": sr, "samples": samples.count, "markers": markers]
try! JSONSerialization.data(withJSONObject: j, options: [.prettyPrinted]).write(to: URL(fileURLWithPath: outJson))
print("wrote", samples.count, "samples @", sr, "markers:", markers.count)
