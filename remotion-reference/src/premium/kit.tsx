// Premium "Paper" kit: Inter + Playfair Display Italic, paper/ink grounds, spring blur-reveals, glass cards.
import React from 'react';
import {AbsoluteFill, Easing, getInputProps, Img, interpolate, spring, staticFile} from 'remotion';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadPlayfair} from '@remotion/google-fonts/PlayfairDisplay';
import ASSETS from '../assets.json';

export const SANS = loadInter('normal', {weights: ['400', '500', '600', '700', '800'], subsets: ['latin']}).fontFamily;
export const SERIF = loadPlayfair('italic', {weights: ['400', '500', '600'], subsets: ['latin']}).fontFamily;

export const P = {
	paper: '#F3F1EC', paper2: '#E9E6DF', ink: '#141414', ink2: '#3B3B3B', mute: '#86837C',
	acc: '#2B50E8', accLite: '#A9BCFF', dark: '#0D0E11', dark2: '#16181D',
	gold: '#FFD45C', sky: '#8FB4FF',
};
/** colour of the serif (display) words on video / dark grounds: warm yellow by default, input prop {"serif":"blue"} for the blue variant */
const IP = (() => { try { return getInputProps() as {serif?: string}; } catch { return {}; } })();
export const HI = IP.serif === 'blue' ? P.sky : P.gold;
const FPS = 25;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** critically-damped spring 0..1 starting at t (no overshoot = calm, expensive feel); softer + longer than v1 */
// dev hook: tools/animcheck.mjs records every animation window to find scenes that cut before they settle
const rec = (t: number, d: number) => (globalThis as {__anim?: (t: number, d: number) => void}).__anim?.(t, d);
export const sp = (f: number, t: number, d = 20) =>
	(rec(t, d), f < t) ? 0 : spring({frame: f - t, fps: FPS, config: {damping: 200, stiffness: 80, mass: 1}, durationInFrames: d});
export const lin = (f: number, a: number, d: number, ease = Easing.inOut(Easing.cubic)) =>
	(rec(a, d), interpolate)(f, [a, a + d], [0, 1], {...clamp, easing: ease});

/** blur-rise reveal landing on t (starts 3 f early so it is settled as the word is said) */
export const reveal = (f: number, t: number, o: {y?: number; x?: number; blur?: number; d?: number; s0?: number} = {}): React.CSSProperties => {
	const {y = 22, x = 0, blur = 12, d = 19, s0 = 1} = o;
	const p = sp(f, t - 4, d);
	if (p <= 0) return {opacity: 0};
	const sc = s0 + (1 - s0) * p;
	return {
		opacity: Math.min(1, p * 1.35),
		transform: `translate(${x * (1 - p)}px, ${y * (1 - p)}px)${sc !== 1 ? ` scale(${sc})` : ''}`,
		filter: p < 0.995 ? `blur(${blur * (1 - p)}px)` : undefined,
	};
};

export const abs = (x: number, y: number, extra: React.CSSProperties = {}): React.CSSProperties => ({position: 'absolute', left: x, top: y, ...extra});

/* ------------------------------------------------------------------ grounds */
const Grain: React.FC<{o: number; blend: 'multiply' | 'screen' | 'overlay'; seed?: number}> = ({o, blend, seed = 3}) => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o, mixBlendMode: blend, pointerEvents: 'none'}}>
		<filter id={`gr${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} seed={seed} stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
		<rect width="100%" height="100%" filter={`url(#gr${seed})`} />
	</svg>
);

/** soft window-light shadows drifting over the paper (gobo) */
const Gobo: React.FC<{f: number}> = ({f}) => {
	const dx = Math.sin(f / 140) * 30;
	return (
		<AbsoluteFill style={{filter: 'blur(38px)', mixBlendMode: 'multiply', opacity: 0.55, transform: `translateX(${dx}px)`}}>
			{[0, 1, 2].map((i) => (
				<div key={i} style={abs(980 + i * 300, -200, {width: 60, height: 1500, background: 'rgba(60,50,40,.13)', transform: 'rotate(28deg)', transformOrigin: '0 0'})} />
			))}
			<div style={abs(-300, 640, {width: 1400, height: 70, background: 'rgba(60,50,40,.10)', transform: 'rotate(-8deg)'})} />
		</AbsoluteFill>
	);
};

export type Tone = 'paper' | 'ink';
/** full-screen ground; camera slowly pushes in across the scene */
export const Ground: React.FC<{f: number; s: number; e: number; tone?: Tone; children?: React.ReactNode; push?: number}> = ({f, s, e, tone = 'paper', children, push = 0.025}) => {
	const z = 1 + push * interpolate(f, [s, e], [0, 1], clamp);
	const dark = tone === 'ink';
	return (
		<AbsoluteFill style={{background: dark ? `radial-gradient(1400px 900px at 50% 40%, ${P.dark2}, ${P.dark} 70%)` : `radial-gradient(1500px 900px at 45% 35%, #F8F7F3, ${P.paper} 55%, ${P.paper2})`, fontFamily: SANS, color: dark ? '#fff' : P.ink, overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `scale(${1 + push * 0.4 * interpolate(f, [s, e], [0, 1], clamp)})`, backgroundImage: `linear-gradient(${dark ? 'rgba(255,255,255,.045)' : 'rgba(20,20,20,.05)'} 1px,transparent 1px),linear-gradient(90deg,${dark ? 'rgba(255,255,255,.045)' : 'rgba(20,20,20,.05)'} 1px,transparent 1px)`, backgroundSize: '72px 72px', backgroundPosition: '-1px -1px'}} />
			{!dark && <Gobo f={f} />}
			<AbsoluteFill style={{transform: `scale(${z})`}}>{children}</AbsoluteFill>
			<AbsoluteFill style={{background: dark ? 'radial-gradient(1200px 800px at 50% 45%, transparent 55%, rgba(0,0,0,.55))' : 'radial-gradient(1300px 820px at 50% 45%, transparent 60%, rgba(70,60,45,.13))', pointerEvents: 'none'}} />
			<Grain o={dark ? 0.09 : 0.13} blend={dark ? 'screen' : 'multiply'} />
		</AbsoluteFill>
	);
};

/* ------------------------------------------------------------------ type */
export type Seg = {text: string; t: number; serif?: boolean; acc?: boolean; strike?: number};
export type Ln = {segs: Seg[]; size: number; small?: boolean; weight?: number; mt?: number};
export const STRIKE = '#FF453A';
// Playfair's italic "?" reads oddly at display sizes: set it (and the closing quote after it) in Inter
const serifWord = (wd: string, size: number): React.ReactNode => {
	const m = wd.match(/^(.*?)(\?[”"]?)$/);
	if (!m) return wd;
	return <>{m[1]}<span style={{font: `500 ${size * 0.86}px ${SANS}`, letterSpacing: 0, marginLeft: '0.04em'}}>{m[2]}</span></>;
};
/**
 * Two-font phrase (Inter + Playfair italic). Hero lines are big; small lines sit in the gaps above/below.
 * Words of each segment reveal with a short stagger from the segment's t. Each line has a fixed height
 * (hero 0.98em, small 1.16em) and hero glyphs are lifted 0.22em (they sit low in their box), so the
 * stack reads as one tight unit whatever the font metrics.
 * A segment with `strike` gets a centred red line drawn through exactly that segment from that frame.
 */
export const Phrase: React.FC<{f: number; lines: Ln[]; x?: number; y: number; w?: number; align?: 'left' | 'center'; onVideo?: boolean; dark?: boolean; dimFrom?: number}> = ({f, lines, x = 0, y, w = 1920, align = 'center', onVideo, dark, dimFrom}) => {
	const light = onVideo || dark;
	const ink = light ? '#fff' : P.ink;
	const small = light ? 'rgba(255,255,255,.85)' : P.ink2;
	const dim = dimFrom !== undefined ? interpolate(f, [dimFrom, dimFrom + 12], [1, 0.32], clamp) : 1;
	return (
		<div style={abs(x, y, {width: w, textAlign: align, opacity: dim, textShadow: onVideo ? '0 2px 30px rgba(0,0,0,.45), 0 1px 3px rgba(0,0,0,.35)' : undefined})}>
			{lines.map((l, i) => (
				<div key={i} style={{marginTop: l.mt ?? 0, height: Math.round(l.size * (l.small ? 1.16 : 0.98)), lineHeight: l.small ? 1.12 : 0.9, whiteSpace: 'nowrap', ...(l.small ? {} : {position: 'relative', top: -Math.round(l.size * 0.22)})}}>
					{l.segs.map((sg, j) => {
						const words = sg.text.split(' ');
						const fs = sg.serif ? l.size * (l.small ? 1.08 : 1.1) : l.size;
						const spans = words.map((wd, k) => (
							<span key={`${j}-${k}`} style={{
								display: 'inline-block', marginRight: k < words.length - 1 || (j < l.segs.length - 1 && sg.strike === undefined) ? '0.24em' : 0,
								font: sg.serif ? `italic 500 ${fs}px ${SERIF}` : `${l.weight ?? (l.small ? 500 : 700)} ${l.size}px ${SANS}`,
								letterSpacing: sg.serif ? '-0.01em' : l.small ? '-0.01em' : '-0.04em',
								color: sg.serif || sg.acc ? (light ? HI : P.acc) : l.small ? small : ink,
								...reveal(f, sg.t + k * (l.small ? 2 : 3), {y: l.small ? 14 : 24, blur: l.small ? 8 : 14}),
							}}>{sg.serif ? serifWord(wd, fs) : wd}</span>
						));
						if (sg.strike === undefined) return spans;
						const p = lin(f, sg.strike, 10, Easing.out(Easing.cubic));
						return (
							<span key={j} style={{position: 'relative', display: 'inline-block', marginRight: j < l.segs.length - 1 ? '0.24em' : 0}}>
								{spans}
								<span style={{position: 'absolute', left: '-3%', width: '106%', top: '54%', height: Math.max(4, fs * 0.05), marginTop: -Math.max(2, fs * 0.025), borderRadius: 4, background: STRIKE, boxShadow: '0 2px 10px rgba(0,0,0,.3)', transformOrigin: 'left center', transform: `scaleX(${p})`, opacity: p > 0 ? 1 : 0}} />
							</span>
						);
					})}
				</div>
			))}
		</div>
	);
};

/** small tracked label, e.g. LESSON 01 */
export const Label: React.FC<{text: string; color?: string; size?: number; style?: React.CSSProperties}> = ({text, color = P.mute, size = 22, style}) => (
	<div style={{font: `600 ${size}px ${SANS}`, letterSpacing: '0.22em', textTransform: 'uppercase', color, ...style}}>{text}</div>
);

/* ------------------------------------------------------------------ surfaces */
export const glass: React.CSSProperties = {
	background: 'rgba(255,255,255,.7)', backdropFilter: 'blur(18px)', borderRadius: 28,
	border: '1px solid rgba(255,255,255,.95)', outline: '1px solid rgba(20,20,20,.06)',
	boxShadow: '0 1px 2px rgba(20,20,20,.05), 0 14px 34px rgba(20,20,20,.08), 0 44px 90px rgba(20,20,20,.07)',
};
/** smoked glass for cards that sit on the A-roll */
export const glassDark: React.CSSProperties = {
	background: 'rgba(14,15,18,.5)', backdropFilter: 'blur(22px)', borderRadius: 26, color: '#fff',
	border: '1px solid rgba(255,255,255,.14)', boxShadow: '0 20px 60px rgba(0,0,0,.35)',
};

export const has = (n: string) => (ASSETS as string[]).includes(n);
/** portrait slot on paper: real photo if public/assets/<slot>.jpg exists, else a quiet monogram plate */
export const Portrait: React.FC<{slot: string; name: string; w: number; h: number}> = ({slot, name, w, h}) => {
	const file = ['jpg', 'png', 'webp'].map((e) => `${slot}.${e}`).find(has);
	const ini = name.split(/\s+/).map((x) => x[0]).join('').slice(0, 2);
	return (
		<div style={{width: w, height: h, borderRadius: 22, overflow: 'hidden', position: 'relative', background: 'linear-gradient(165deg,#E7E3DB,#CFC9BE)'}}>
			{file ? <Img src={staticFile(`assets/${file}`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 22%', filter: 'grayscale(.12) contrast(1.04)'}} />
				: <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', font: `italic 500 ${w * 0.34}px ${SERIF}`, color: 'rgba(20,20,20,.28)'}}>{ini}</div>}
			<Grain o={0.18} blend="multiply" seed={7} />
		</div>
	);
};

/** thin accent line drawn from a to b with a dot at its head */
export const DrawLine: React.FC<{d: string; p: number; color?: string; w?: number; dot?: boolean; len?: number}> = ({d, p, color = P.acc, w = 3, dot = true}) => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
		<path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
		{dot && p > 0.02 && <PathDot d={d} p={p} color={color} />}
	</svg>
);
// dot at the head of a straight 2-point path ("M x y L x y")
const PathDot: React.FC<{d: string; p: number; color: string}> = ({d, p, color}) => {
	const n = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
	const x = n[0] + (n[n.length - 2] - n[0]) * p, y = n[1] + (n[n.length - 1] - n[1]) * p;
	return <><circle cx={x} cy={y} r={14} fill={color} opacity={0.18} /><circle cx={x} cy={y} r={6.5} fill={color} /></>;
};
