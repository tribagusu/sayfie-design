#!/bin/sh
# The 10 bundled songs (genres agreed by the founder, 2026-12-20). 01 is lofi-3-clean from samples-lofi-v2, copied as is.
set -eu
G="sh $(cd "$(dirname "$0")" && pwd)/gen.sh library"
T="clean modern mix, steady, no lead melody, leaves room for a voice, instrumental background for a talking-head video"
$G 02-calm-piano 5102 120 "Calm reflective instrumental: soft felt piano chords, warm low strings pad, gentle sustained bass, 70 BPM, $T"
$G 03-warm-acoustic 5103 120 "Warm acoustic instrumental: fingerpicked acoustic guitar, soft upright bass, light shaker, 90 BPM, friendly and personal, $T"
$G 04-upbeat-pop 5104 120 "Upbeat positive pop instrumental: clean muted electric guitar, punchy soft kick, claps, round synth bass, 110 BPM, bright and energetic, $T"
$G 05-minimal-tech 5105 120 "Minimal modern tech instrumental: soft pulsing synth arpeggio, clean electronic drums, deep warm sub bass, airy pads, 100 BPM, confident and focused, $T"
$G 06-ambient-focus 5106 120 "Ambient focus instrumental: evolving warm pads, soft muted piano notes, gentle low pulse, very light percussion, 80 BPM, calm and thoughtful, $T"
$G 07-soft-jazz 5107 120 "Soft cafe jazz instrumental: brushed drums, walking upright bass, mellow jazz guitar comping, light Rhodes, 95 BPM, relaxed, $T"
$G 08-inspiring 5108 120 "Light inspiring cinematic instrumental: steady piano eighth notes, warm strings, soft building drums, deep bass, 100 BPM, hopeful and motivating but gentle, $T"
$G 09-light-funk 5109 120 "Light funk groove instrumental: tight clean funk guitar, slap-free round electric bass groove, crisp soft drums, 105 BPM, playful lifestyle vibe, $T"
$G 10-chill-rnb 5110 120 "Chill modern R&B instrumental: smooth Rhodes chords, deep warm 808 bass, soft trap-style hi-hats, lush pads, 75 BPM, smooth and intimate, $T"
