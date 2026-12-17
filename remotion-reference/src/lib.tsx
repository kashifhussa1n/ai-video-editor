import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile} from 'remotion';
import {loadFont as loadMont} from '@remotion/google-fonts/Montserrat';
import {loadFont as loadBebas} from '@remotion/google-fonts/BebasNeue';
import ASSETS from './assets.json';

export const MONT = loadMont('normal', {weights: ['500', '600', '700', '800'], subsets: ['latin']}).fontFamily;
export const BEBAS = loadBebas('normal', {subsets: ['latin']}).fontFamily;

// Navy Blueprint look (editing-style/references/looks.md)
export const C = {
	bg: '#021532', bg2: '#031A3E', deep: '#010F24', acc: '#0753C5', accInk: '#5d9bff',
	yel: '#F5D90A', pos: '#2fbf5b', neg: '#e5484d', grey: '#9aa6bb', ink: '#0b1a33',
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const prog = (f: number, a: number, d: number, ease = Easing.out(Easing.cubic)) =>
	interpolate(f, [a, a + d], [0, 1], {...clamp, easing: ease});

/** pop-in: lands ~2 frames before trigger t (0 -> 107% -> 100% over 5 f) */
export const pop = (f: number, t: number): React.CSSProperties => {
	const s = t - 5;
	if (f < s) return {opacity: 0, transform: 'scale(0)'};
	const k = interpolate(f, [s, s + 3, s + 5], [0, 1.07, 1], clamp);
	return {opacity: interpolate(f, [s, s + 2], [0, 1], clamp), transform: `scale(${k})`};
};
/** slide up 30px + fade over 8 f, landing at t */
export const rise = (f: number, t: number, d = 8): React.CSSProperties => {
	const p = prog(f, t - d + 2, d);
	return {opacity: p, transform: `translateY(${(1 - p) * 30}px)`};
};
/** slam: 120% -> 100% over 3 f with a tiny blur, landing at t */
export const slam = (f: number, t: number): React.CSSProperties => {
	const s = t - 3;
	if (f < s) return {opacity: 0};
	const p = prog(f, s, 3);
	return {opacity: p, transform: `scale(${1.2 - 0.2 * p})`, filter: `blur(${(1 - p) * 6}px)`};
};
export const fade = (f: number, t: number, d = 10) => prog(f, t, d, Easing.linear);
export const countTo = (f: number, t0: number, t1: number, from: number, to: number) =>
	from + (to - from) * prog(f, t0, Math.max(1, t1 - t0), Easing.out(Easing.cubic));

export const abs = (x: number, y: number, extra: React.CSSProperties = {}): React.CSSProperties => ({
	position: 'absolute', left: x, top: y, ...extra,
});

/** full-screen navy blueprint background with slow push-in across the scene */
export const BG: React.FC<{f: number; s: number; e: number; children?: React.ReactNode}> = ({f, s, e, children}) => {
	const z = 1 + 0.04 * interpolate(f, [s, e], [0, 1], clamp);
	return (
		<AbsoluteFill style={{background: `radial-gradient(1300px 760px at 32% 36%, ${C.bg2}, ${C.bg} 60%, ${C.deep})`, fontFamily: MONT, color: '#fff'}}>
			<AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px)', backgroundSize: '80px 80px', transform: `scale(${z})`}} />
			{[[60, 30], [1820, 30], [60, 990], [1820, 990]].map(([x, y], i) => (
				<div key={i} style={abs(x, y, {color: 'rgba(255,255,255,.35)', fontSize: 44, fontWeight: 300})}>+</div>
			))}
			<AbsoluteFill style={{transform: `scale(${z})`}}>{children}</AbsoluteFill>
		</AbsoluteFill>
	);
};

export const Badge: React.FC<{f: number; t: number; x: number; y: number; icon: React.ReactNode; label: string; variant?: 'neg' | 'lit' | 'dim'; tick?: number}> = ({f, t, x, y, icon, label, variant, tick}) => {
	const ring: React.CSSProperties =
		variant === 'neg' ? {background: 'rgba(2,21,50,.35)', border: `6px dashed ${C.neg}`, color: C.neg}
			: variant === 'lit' ? {background: C.acc, color: '#fff', boxShadow: `0 0 50px ${C.acc}`}
				: {background: C.yel, color: C.ink};
	return (
		<div style={abs(x - 110, y, {width: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, fontFamily: MONT, opacity: variant === 'dim' ? 0.45 : 1, ...pop(f, t)})}>
			<div style={{width: 112, height: 112, borderRadius: '50%', display: 'grid', placeItems: 'center', boxShadow: '0 10px 26px rgba(0,0,0,.45)', position: 'relative', ...ring}}>
				{icon}
				{tick !== undefined && (
					<div style={{position: 'absolute', top: -8, right: -8, width: 44, height: 44, borderRadius: '50%', background: C.pos, display: 'grid', placeItems: 'center', color: '#fff', ...pop(f, tick)}}>✓</div>
				)}
			</div>
			<div style={{font: `700 32px ${MONT}`, color: '#fff', textShadow: '0 3px 12px rgba(0,0,0,.8)', textAlign: 'center'}}>{label}</div>
		</div>
	);
};

/** stacked condensed caps; each line slams in on its trigger */
export const Caps: React.FC<{f: number; x: number; y: number; lines: {t: number; node: React.ReactNode}[]; size?: number; align?: 'left' | 'center'}> = ({f, x, y, lines, size = 150, align = 'left'}) => (
	<div style={abs(x, y, {fontFamily: BEBAS, lineHeight: 0.95, color: '#fff', textShadow: '0 6px 26px rgba(0,0,0,.65)', textAlign: align, width: align === 'center' ? 1920 - 2 * x : undefined})}>
		{lines.map((l, i) => (
			<div key={i} style={{fontSize: size, transformOrigin: align === 'center' ? '50% 50%' : '0 50%', ...slam(f, l.t)}}>{l.node}</div>
		))}
	</div>
);

/** lower-centre key-sentence highlight (caps-caption); words pop on their own timing */
export const KeyLine: React.FC<{f: number; words: {text: string; t: number; acc?: boolean}[]; y?: number; size?: number}> = ({f, words, y = 860, size: size0 = 78}) => {
	// long lines shrink so they never pass two lines; block is bottom-anchored so a 2nd line grows upward
	const chars = words.reduce((n, w) => n + w.text.length + 1, 0);
	const size = Math.max(58, Math.min(size0, Math.round((size0 * 44) / Math.max(44, chars))));
	return (
	<div style={{position: 'absolute', left: 0, bottom: 1080 - y - size0 * 1.15, width: 1920, textAlign: 'center', padding: '0 140px', boxSizing: 'border-box'}}>
		<span style={{font: `800 ${size}px/1.15 ${MONT}`, color: '#fff', textShadow: '0 4px 20px rgba(0,0,0,.9), 0 0 2px rgba(0,0,0,.9)'}}>
			{words.map((w, i) => (
				<span key={i} style={{display: 'inline-block', marginRight: '0.28em', color: w.acc ? C.yel : '#fff', ...pop(f, w.t + 2)}}>{w.text}</span>
			))}
		</span>
	</div>
	);
};

/** typing text-card: each word dim (35%) 8 f before it is spoken, full white as it is said */
export const TypeText: React.FC<{f: number; x: number; y: number; w: number; size: number; words: {text: string; t: number; pill?: boolean; blue?: boolean}[]; lh?: number}> = ({f, x, y, w, size, words, lh = 1.25}) => (
	<div style={abs(x, y, {width: w, font: `700 ${size}px/${lh} ${MONT}`, color: '#fff'})}>
		{words.map((wd, i) => {
			const o = f < wd.t - 8 ? 0 : interpolate(f, [wd.t - 8, wd.t - 7, wd.t, wd.t + 5], [0, 0.35, 0.35, 1], clamp);
			return (
				<span key={i} style={{opacity: o, color: wd.blue ? C.accInk : '#fff', ...(wd.pill ? {background: C.acc, borderRadius: 14, padding: '0 16px', boxDecorationBreak: 'clone' as const} : {})}}>
					{wd.text}{' '}
				</span>
			);
		})}
	</div>
);

export const Card: React.FC<{x: number; y: number; w: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, style, children}) => (
	<div style={abs(x, y, {width: w, height: h, borderRadius: 26, background: 'rgba(7,25,58,.88)', border: '2px solid rgba(255,255,255,.14)', boxShadow: '0 24px 60px rgba(0,0,0,.45)', padding: '34px 42px', boxSizing: 'border-box', fontFamily: MONT, color: '#fff', ...style})}>{children}</div>
);

export const Sticker: React.FC<{x: number; y: number; text: string; bg?: string; color?: string; rot?: number; style?: React.CSSProperties}> = ({x, y, text, bg = C.neg, color = '#fff', rot = -4, style}) => (
	<div style={abs(x, y, {background: bg, color, font: `800 30px ${MONT}`, padding: '8px 18px', borderRadius: 8, transform: `rotate(${rot}deg)`, boxShadow: '0 6px 16px rgba(0,0,0,.4)', whiteSpace: 'nowrap', ...style})}>{text}</div>
);

/** red strike line that draws left -> right */
export const Strike: React.FC<{x: number; y: number; w: number; p: number; rot?: number}> = ({x, y, w, p, rot = -5}) => (
	<div style={abs(x, y, {width: w * p, height: 12, borderRadius: 6, background: C.neg, transform: `rotate(${rot}deg)`, transformOrigin: '0 50%', boxShadow: `0 0 18px ${C.neg}`})} />
);

const has = (n: string) => (ASSETS as string[]).includes(n);
const initials = (s: string) => s.split(/\s+/).map((x) => x[0]).join('').slice(0, 2).toUpperCase();

/** photo slot: uses public/assets/<slot>.jpg|png if present, otherwise a styled stand-in */
export const Photo: React.FC<{slot: string; name: string; sub?: string; x: number; y: number; w: number; h: number; rot?: number; style?: React.CSSProperties; sepia?: boolean}> = ({slot, name, sub, x, y, w, h, rot = 0, style, sepia}) => {
	const file = ['jpg', 'png', 'webp'].map((e) => `${slot}.${e}`).find(has);
	return (
		<div style={abs(x, y, {width: w, height: h, transform: `rotate(${rot}deg)`, borderRadius: 18, border: '7px solid #fff', boxShadow: '0 22px 55px rgba(0,0,0,.6)', overflow: 'hidden', background: 'linear-gradient(165deg,#41506b,#1b2333)', ...style})}>
			{file ? (
				<Img src={staticFile(`assets/${file}`)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: sepia ? 'sepia(.85)' : undefined}} />
			) : (
				<div style={{width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, fontFamily: MONT, color: '#e3e9f3'}}>
					<div style={{width: w < 200 ? w * 0.8 : w * 0.42, height: w < 200 ? w * 0.8 : w * 0.42, borderRadius: '50%', background: 'rgba(255,255,255,.12)', display: 'grid', placeItems: 'center', font: `800 ${w < 200 ? w * 0.32 : w * 0.15}px ${MONT}`}}>{initials(name)}</div>
					{w >= 200 && <div style={{font: `800 ${Math.min(40, w * 0.09)}px ${MONT}`, textAlign: 'center', padding: '0 12px'}}>{name}</div>}
					{sub && w >= 200 && <div style={{font: `600 ${Math.min(26, w * 0.06)}px ${MONT}`, opacity: 0.7}}>{sub}</div>}
				</div>
			)}
		</div>
	);
};

export const LowerThird: React.FC<{f: number; t: number; name: string; role: string; x?: number; y?: number}> = ({f, t, name, role, x = 96, y = 860}) => (
	<div style={abs(x, y, {paddingLeft: 24, borderLeft: `9px solid ${C.acc}`, fontFamily: MONT, ...rise(f, t, 6)})}>
		<div style={{font: `800 48px ${MONT}`, textShadow: '0 4px 14px rgba(0,0,0,.8)', color: '#fff'}}>{name}</div>
		<div style={{font: `600 30px ${MONT}`, color: '#dfe5ef', textShadow: '0 4px 14px rgba(0,0,0,.8)'}}>{role}</div>
	</div>
);

/** list-build top-left (pop mode: slides in from -20 px, 3 f early) */
export const List: React.FC<{f: number; title?: string; tTitle?: number; items: {t: number; text: string; icon: React.ReactNode; kind?: 'pos' | 'neg'}[]}> = ({f, title, tTitle = 0, items}) => (
	<div style={abs(80, 76, {fontFamily: MONT})}>
		{title && <div style={{display: 'inline-block', background: C.acc, font: `800 32px ${MONT}`, padding: '8px 22px', borderRadius: 12, marginBottom: 22, letterSpacing: 1, color: '#fff', ...rise(f, tTitle, 6)}}>{title}</div>}
		{items.map((it, i) => {
			const p = prog(f, it.t - 5, 5);
			return (
				<div key={i} style={{display: 'flex', gap: 18, alignItems: 'center', font: `700 46px ${MONT}`, color: '#fff', margin: '16px 0', textShadow: '0 4px 14px rgba(0,0,0,.8)', opacity: p, transform: `translateX(${(1 - p) * -24}px)`}}>
					<span style={{width: 54, height: 54, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: 'none', background: it.kind === 'pos' ? C.pos : it.kind === 'neg' ? C.neg : C.yel, color: it.kind ? '#fff' : C.ink}}>{it.icon}</span>
					{it.text}
				</div>
			);
		})}
	</div>
);

export const Counter: React.FC<{x: number; y: number; w?: number; value: string; label: string; style?: React.CSSProperties; size?: number; color?: string}> = ({x, y, w = 760, value, label, style, size = 190, color = '#fff'}) => (
	<div style={abs(x - w / 2, y, {width: w, textAlign: 'center', fontFamily: MONT, ...style})}>
		<div style={{font: `800 ${size}px/1 ${MONT}`, letterSpacing: -4, color}}>{value}</div>
		<div style={{font: `600 36px ${MONT}`, color: '#c7d0e0', marginTop: 12}}>{label}</div>
	</div>
);

export const YTChannel: React.FC<{x: number; y: number; w: number; name: string; subs: string; slot?: string; style?: React.CSSProperties}> = ({x, y, w, name, subs, slot, style}) => (
	<div style={abs(x, y, {width: w, background: '#fff', borderRadius: 22, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,.5)', fontFamily: 'Arial, sans-serif', color: '#0f0f0f', ...style})}>
		<div style={{height: w * 0.17, background: `linear-gradient(90deg,#1b2a47,${C.acc})`}} />
		<div style={{display: 'flex', gap: 24, alignItems: 'center', padding: '26px 30px'}}>
			<div style={{position: 'relative', width: 110, height: 110, flex: 'none'}}>
				<Photo slot={slot || 'none'} name={name} x={0} y={0} w={110} h={110} style={{borderRadius: '50%', border: '0', boxShadow: 'none'}} />
			</div>
			<div style={{flex: 1}}>
				<div style={{fontSize: 40, fontWeight: 700}}>{name}</div>
				<div style={{fontSize: 28, color: '#606060', marginTop: 4}}>{subs}</div>
			</div>
			<div style={{background: '#0f0f0f', color: '#fff', borderRadius: 40, padding: '14px 28px', fontSize: 26, fontWeight: 700}}>Subscribe</div>
		</div>
	</div>
);
