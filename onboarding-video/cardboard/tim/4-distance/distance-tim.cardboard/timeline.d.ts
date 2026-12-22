// Ambient types for timeline.tsx. Written by Cardboard; edits are overwritten.
// Every element is a lowercase intrinsic tag with literal-valued attributes.

type Seconds = number;
type Aspect = '16:9' | '4:3' | '3:4' | '9:16' | '1:1' | '4:5';
type TrackKind = 'video' | 'audio' | 'caption' | 'layout' | 'adjustment';

/** Pixels from the frame centre; `scale` is one factor for both axes (1 = 100%). */
interface Transform {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  flipX?: boolean;
}

/** Percent of each edge to remove, 0–100. */
interface Crop {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

type KeyframeProperty = 'x' | 'y' | 'scale' | 'rotation' | 'opacity' | 'gaussianBlur' | 'borderRadius';

/** `time` is seconds from the item's start, not the timeline. */
interface Keyframe {
  time: Seconds;
  value: number;
}

interface KeyframeTrack {
  property: KeyframeProperty;
  keyframes: Keyframe[];
  /** Applies to the whole track; default linear. */
  easing?: 'linear' | 'ease-in-out';
}

/** Put the same transition on the outgoing clip's `transitionOut` and the incoming clip's `transitionIn`. */
interface Transition {
  /** A transition preset id, such as 'dissolve', 'push' or 'whip-pan'. */
  presetId: string;
  /** Defaults to the preset's own length. */
  duration?: Seconds;
  direction?: 'left' | 'right' | 'top' | 'bottom';
  easing?: 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out';
  /** One of the preset's variants, such as 'in' or 'out'. */
  variant?: string;
}

interface CaptionComposition {
  mode: 'front' | 'behind-subject';
  fallback: 'front' | 'hide';
}

interface AudioFade {
  duration: Seconds;
  easing?: 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out';
}

/** Slider grade applied first. Omitted keys stay neutral. */
interface ColorGrading {
  /** -2 to 2 stops. */
  exposure?: number;
  /** -100 to 100 each, 0 neutral. */
  brightness?: number;
  contrast?: number;
  highlights?: number;
  shadows?: number;
  temperature?: number;
  tint?: number;
  saturation?: number;
  vibrance?: number;
  /** 0.1 to 3, 1 neutral. */
  gamma?: number;
}

/** Push on one tonal range: y moves every channel, r/g/b tint. Each -1 to 1, 0 neutral. */
interface ColorBalance {
  r?: number;
  g?: number;
  b?: number;
  y?: number;
}

/** [x, y] with both 0-1. */
type CurvePoint = [number, number];

/**
 * Wheels, curves and LUTs, applied after colorGrading in this order:
 * input LUT, wheels (offset, lift, gamma, gain), curves (master, red/green/blue, hue and luma keyed),
 * saturation, look LUT.
 */
interface ColorGrade {
  wheels?: { lift?: ColorBalance; gamma?: ColorBalance; gain?: ColorBalance; offset?: ColorBalance };
  curves?: {
    /** Tone curves map input to output; missing endpoints stay at (0,0) and (1,1). */
    master?: CurvePoint[];
    red?: CurvePoint[];
    green?: CurvePoint[];
    blue?: CurvePoint[];
    /** x is hue (0 red, 0.333 green, 0.667 blue; wraps), y an offset -1 to 1 (0 neutral). Anchor with 0s either side. */
    hueVsSat?: CurvePoint[];
    hueVsHue?: CurvePoint[];
    hueVsLum?: CurvePoint[];
    /** x is luma, y a saturation offset -1 to 1. */
    lumVsSat?: CurvePoint[];
  };
  /** 0-2 multiplier, 1 neutral. */
  saturation?: number;
  /**
   * One of preset or file. file is a bundle path from the header's luts list, e.g. "luts/film-1a2b3c4d.cube";
   * a path to a .cube on disk ("~/Downloads/film.cube") is imported into the project on apply and rewritten.
   * intensity 0-1, default 1. stage 'input' runs first (a log-to-Rec.709 LUT); the default 'look' runs last.
   */
  lut?: { preset?: LutPreset; file?: string; intensity?: number; stage?: 'input' | 'look' };
  /**
   * Resolved on apply into wheels, curves and saturation that move this item toward a reference, then removed; a lut
   * stays. reference is a media name or id, or a path to an image or video (at: one second of it, else 8 frames
   * across); frame is a timeline second whose topmost clip, as graded, is the reference, less any adjustment that
   * also grades this item. strength 0-1, default 1. A clip is measured on its own source, an adjustment on the clips
   * beneath it across its start-end, both after this item's colorGrading and input-stage lut.
   */
  match?: string | { reference: string; at?: number; strength?: number } | { frame: number; strength?: number };
}

type LutPreset =
  | 'cinematic'
  | 'black-and-white'
  | 'vintage'
  | 'cool'
  | 'warm'
  | 'high-contrast'
  | 'faded-film'
  | 'technicolor'
  | 'newsreel';

/** Attributes every item accepts. Unknown attributes are kept as written. */
interface ItemProps {
  /** Stable id. Omit on new items; Cardboard assigns one. */
  id?: string;
  /** Label on the timeline clip. Name every <code> graphic; unnamed ones all read "Motion graphic". */
  name?: string;
  /** Timeline position, seconds. */
  start: Seconds;
  end: Seconds;
  /** Source in/out points, seconds into the media. Default: in=0, out=in+(end-start). */
  in?: Seconds;
  out?: Seconds;
  transform?: Transform;
  crop?: Crop;
  opacity?: number;
  hidden?: boolean;
  captionComposition?: CaptionComposition;
  /**
   * Placeholder: the item takes its place on the timeline (shimmering, not rendered) while you finish it.
   * A pending <code> may omit codeComposition and a pending <clip>/<image>/<audio> may omit src.
   * Drop the attribute in a later write to fill the item in; export is blocked while any remain.
   */
  pending?: boolean;
  zIndex?: number;
  blendMode?: string;
  keyframeTracks?: KeyframeTrack[];
  transitionIn?: Transition;
  transitionOut?: Transition;
  effects?: Array<{ id: string; type: string; [option: string]: unknown }>;
  borderRadius?: number;
  gaussianBlur?: number;
  [attribute: string]: unknown;
}

interface MediaProps extends ItemProps {
  /** Media file name from the header, a media id, or a path to ingest. Required unless pending. */
  src?: string;
}

/** Color work; the method (measuring, matching a reference, recipes) is in cb docs color-grading. */
interface GradeProps {
  /** Quick sliders, applied first. Reach for colorGrade instead. */
  colorGrading?: ColorGrading;
  /** The grading tool: wheels, curves and saturation, a LUT, or match to fit all of them to a reference. */
  colorGrade?: ColorGrade;
}

interface SoundProps extends MediaProps {
  /** 0–200 percent, 100 is unity. */
  volume?: number;
  muted?: boolean;
  audioFadeIn?: AudioFade;
  audioFadeOut?: AudioFade;
  /** 1 is realtime. */
  playbackSpeed?: number;
  playbackDirection?: 'forward' | 'reverse';
}

interface ClipProps extends SoundProps, GradeProps {}

interface ImageProps extends MediaProps, GradeProps {}

interface TextProps extends ItemProps {
  textContent: string;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: string;
  fontStyle?: 'normal' | 'italic';
  color?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  lineHeight?: number;
  letterSpacing?: number;
  strokeColor?: string;
  strokeWidth?: number;
  shadowColor?: string;
  shadowBlur?: number;
  shadowOffsetX?: number;
  shadowOffsetY?: number;
  backgroundColor?: string;
  backgroundOpacity?: number;
  backgroundPadding?: number;
  textAnimation?: { preset: string; [option: string]: unknown };
}

interface CaptionProps extends ItemProps {
  captionText?: string;
  captionWordTimings?: Array<{ word: string; start: Seconds; end: Seconds }>;
  captionSegments?: Array<{
    id: string;
    text: string;
    startTime: Seconds;
    endTime: Seconds;
    wordTimings?: Array<{ word: string; start: Seconds; end: Seconds }>;
  }>;
  captionPresetId?: string;
  captionPosition?: 'top' | 'center' | 'bottom';
  captionFontSize?: number;
  captionFontFamily?: string;
  captionTextColor?: string;
  captionHighlightColor?: string;
}

/**
 * Project media handed to the composition as assets[name]; the value is a
 * media ref like src (file name, id, or path), or { src, in, loop } for
 * video: in is the media offset at composition time 0, loop wraps at the
 * media duration, otherwise the last frame holds. Video assets are silent.
 */
type CodeAsset = string | { src: string; in?: Seconds; loop?: boolean };

/**
 * A graphic from a template file: the template's `__PROPS__` placeholder is filled with
 * `props`, and a `// size: WxH` line in the template gives the default width and height.
 */
interface CodeTemplateComposition {
  template: string;
  props?: Record<string, unknown>;
  width?: number;
  height?: number;
  assets?: Record<string, CodeAsset>;
}

interface CodeProps extends ItemProps {
  /** Required unless pending. */
  codeComposition?:
    | { source: string; width: number; height: number; assets?: Record<string, CodeAsset> }
    | CodeTemplateComposition;
  /** Draw a matching foreground subject over this graphic using the underlying video's matte. */
  captionComposition?: { mode: 'behind-subject'; fallback: 'hide' | 'front' };
}

/** A color adjustment grades every clip on the tracks beneath it while it is active. */
interface AdjustmentProps extends ItemProps, GradeProps {
  adjustmentKind?: string;
  lutPresetId?: LutPreset;
  lutIntensity?: number;
}

/**
 * A shader from a .glsl file: the file is the source, and the entry for it in the `shaders.json` beside it
 * gives the controls and default params; `params` here override those defaults.
 */
interface ShaderTemplateComposition {
  template: string;
  params?: Record<string, number | number[]>;
  amount?: number;
  fadeIn?: number;
  fadeOut?: number;
  region?: 'all' | 'subject' | 'background';
  defaults?: Record<string, number | number[]>;
}

/**
 * A GLSL ES 3.00 fragment shader that redraws everything beneath it for its time range. Write
 * `void main()` and helpers; the renderer declares u_input (composite beneath), u_matte and
 * u_hasMatte (person matte of the video beneath), u_time, u_duration, u_progress, u_resolution,
 * v_uv and the output fragColor. Each param becomes a float/vec2/vec3/vec4 uniform; `controls`
 * (keyed by param) tell the editor how to show it.
 */
interface ShaderProps extends ItemProps {
  /** Required unless pending. */
  shaderComposition?: ShaderTemplateComposition | {
    source: string;
    params?: Record<string, number | number[]>;
    controls?: Record<
      string,
      {
        label?: string;
        min?: number;
        max?: number;
        step?: number;
        format?: 'percent' | 'seconds' | 'number' | 'color' | 'point';
        toggle?: boolean;
      }
    >;
    /** 0..1 blend over what is beneath; 1 when absent. */
    amount?: number;
    /** Seconds to ramp in from the start and out to the end. */
    fadeIn?: number;
    fadeOut?: number;
    /** Where it applies, by the person matte beneath. */
    region?: 'all' | 'subject' | 'background';
    /** Param values a reset in the editor returns to. */
    defaults?: Record<string, number | number[]>;
  };
}

interface TrackProps {
  id?: string;
  kind?: TrackKind;
  name?: string;
  locked?: boolean;
  visible?: boolean;
  muted?: boolean;
  children?: unknown;
  [attribute: string]: unknown;
}

interface TimelineProps {
  aspect?: Aspect;
  children?: unknown;
}

declare namespace JSX {
  type Element = unknown;
  interface IntrinsicElements {
    timeline: TimelineProps;
    track: TrackProps;
    /** A video clip. */
    clip: ClipProps;
    image: ImageProps;
    audio: SoundProps;
    text: TextProps;
    caption: CaptionProps;
    code: CodeProps;
    adjustment: AdjustmentProps;
    shader: ShaderProps;
  }
}
