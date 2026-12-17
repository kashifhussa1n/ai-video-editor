import React from 'react';
import {Easing, interpolate} from 'remotion';
import {C, MONT, prog} from './lib';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/* ---------------- roadmap (chapter device / callback) ---------------- */
export const NODES: [number, number][] = [[300, 760], [760, 380], [1180, 700], [1620, 330]];
export const TITLES = ['Attention is the new oil', 'Content is leverage', 'Two phases', 'Delay the ask'];
const PATH = 'M120 900 C 260 700, 240 820, 300 760 S 600 300, 760 380 S 1000 820, 1180 700 S 1500 260, 1620 330 S 1820 240, 1880 200';

const Glow = () => (
	<defs>
		<filter id="gl" x="-50%" y="-50%" width="200%" height="200%">
			<feGaussianBlur stdDeviation="9" result="b" />
			<feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
		</filter>
	</defs>
);

/** nodeLit[i] = frame node i lights (Infinity = stays dim). draw = 0..1 path draw-on. */
export const RoadmapSVG: React.FC<{f: number; nodeLit: number[]; draw?: number; titles?: boolean[]}> = ({f, nodeLit, draw = 1, titles}) => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
		<Glow />
		<path d={PATH} stroke="rgba(7,83,197,.25)" strokeWidth={14} fill="none" strokeLinecap="round" />
		<path d={PATH} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} stroke={C.acc} strokeWidth={14} fill="none" filter="url(#gl)" strokeLinecap="round" />
		{NODES.map(([x, y], i) => {
			const lit = f >= nodeLit[i];
			const k = lit ? interpolate(f, [nodeLit[i] - 4, nodeLit[i], nodeLit[i] + 3], [0.6, 1.15, 1], clamp) : 1;
			const tp = titles?.[i] && lit ? prog(f, nodeLit[i], 10) : 0;
			return (
				<g key={i}>
					<g transform={`translate(${x} ${y}) scale(${k})`} opacity={lit ? 1 : 0.4}>
						<circle r={58} fill={lit ? C.acc : '#0a1f45'} stroke="#fff" strokeWidth={5} filter={lit ? 'url(#gl)' : undefined} />
						<text y={18} textAnchor="middle" fontFamily={MONT} fontWeight={800} fontSize={50} fill="#fff">0{i + 1}</text>
					</g>
					{tp > 0 && (
						<text x={x + (i === 3 ? 0 : 90)} y={y + (i % 2 ? -95 : 125)} textAnchor={i === 3 ? 'middle' : 'start'} fontFamily={MONT} fontWeight={800} fontSize={42} fill="#fff" opacity={tp}>{TITLES[i]}</text>
					)}
				</g>
			);
		})}
	</svg>
);

/** chapter transition: camera flies along the path to node n, title types on beside it */
export const Chapter: React.FC<{f: number; s: number; n: number}> = ({f, s, n}) => {
	const from = n === 0 ? [120, 900] : NODES[n - 1];
	const to = NODES[n];
	const p = interpolate(f, [s, s + 45], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const cx = from[0] + (to[0] - from[0]) * p;
	const cy = from[1] + (to[1] - from[1]) * p;
	const Z = 1.7;
	const lit = NODES.map((_, i) => (i < n ? -999 : i === n ? s + 40 : Infinity));
	const title = `0${n + 1}  ${TITLES[n]}`;
	const chars = Math.floor(interpolate(f, [s + 44, s + 44 + title.length * 1.1], [0, title.length], clamp));
	return (
		<>
			<div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${420 - cx * Z}px, ${560 - cy * Z}px) scale(${Z})`}}>
				<RoadmapSVG f={f} nodeLit={lit} draw={1} />
			</div>
			<div style={{position: 'absolute', left: 560, top: 510, font: `800 72px ${MONT}`, color: '#fff', whiteSpace: 'pre', textShadow: '0 6px 30px rgba(0,0,0,.6)'}}>
				<span style={{color: C.yel}}>{title.slice(0, Math.min(chars, 2))}</span>
				{title.slice(2, chars)}
				{chars < title.length && f > s + 40 && <span style={{opacity: Math.floor(f / 6) % 2 ? 1 : 0}}>|</span>}
			</div>
			<div style={{position: 'absolute', left: 566, top: 460, font: `700 30px ${MONT}`, letterSpacing: 6, color: C.accInk, opacity: prog(f, s + 40, 8)}}>LESSON {n + 1} OF 4</div>
		</>
	);
};

/* ---------------- illustrations ---------------- */
export const Ferrari: React.FC<{w?: number}> = ({w = 760}) => (
	<svg width={w} height={w * 0.5} viewBox="0 0 760 380">
		<ellipse cx="380" cy="330" rx="330" ry="22" fill="rgba(0,0,0,.35)" />
		<path d="M60 270 C 70 220, 120 205, 190 198 L 280 150 C 330 125, 440 120, 500 140 L 590 190 C 650 196, 700 210, 712 250 L 716 285 C 716 300, 700 305, 690 305 L 80 305 C 66 305, 58 295, 60 270 Z" fill="#d4161c" />
		<path d="M300 158 C 340 140, 430 138, 480 152 L 545 192 L 285 196 Z" fill="#9fd3ff" opacity=".85" />
		<path d="M398 150 L 404 196" stroke="#d4161c" strokeWidth="9" />
		<path d="M80 262 L 700 262" stroke="#a20f14" strokeWidth="6" />
		<rect x="640" y="228" width="58" height="16" rx="6" fill="#ffe680" />
		{[200, 600].map((x) => (
			<g key={x}>
				<circle cx={x} cy={300} r={58} fill="#111" />
				<circle cx={x} cy={300} r={32} fill="#bfc6d1" />
				<circle cx={x} cy={300} r={10} fill="#333" />
			</g>
		))}
	</svg>
);

export const Derrick: React.FC<{color: string; w?: number}> = ({color, w = 220}) => (
	<svg width={w} height={w * 2.2} viewBox="0 0 100 220" fill="none" stroke={color} strokeWidth="4" strokeLinejoin="round">
		<path d="M10 215 L50 10 L90 215" />
		<path d="M22 155 L78 155 M28 115 L72 115 M35 75 L65 75 M42 40 L58 40" />
		<path d="M22 155 L72 115 M28 115 L65 75 M35 75 L58 40 M78 155 L28 115 M72 115 L35 75" opacity=".7" />
		<rect x="40" y="2" width="20" height="10" fill={color} />
	</svg>
);

/** rocking oil pumpjack */
export const Pumpjack: React.FC<{f: number; phase?: number; color?: string; scale?: number}> = ({f, phase = 0, color = C.yel, scale = 1}) => {
	const a = Math.sin((f + phase) / 9) * 14;
	return (
		<svg width={420 * scale} height={300 * scale} viewBox="0 0 420 300" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
			<path d="M20 290 L400 290" />
			<path d="M150 290 L210 120 L270 290" />
			<g transform={`rotate(${a} 210 120)`}>
				<path d="M40 120 L360 120" strokeWidth="14" />
				<path d="M40 95 C 10 110, 10 140, 40 150 Z" fill={color} />
				<path d="M360 120 L360 230" strokeWidth="4" />
			</g>
			<circle cx="330" cy="250" r="22" />
			<path d="M330 250 L330 290" />
		</svg>
	);
};

export const ShovelGuy: React.FC<{color?: string}> = ({color = '#fff'}) => (
	<svg width={260} height={380} viewBox="0 0 260 380" fill="none" stroke={color} strokeWidth="12" strokeLinecap="round">
		<circle cx="100" cy="60" r="44" fill={color} stroke="none" />
		<path d="M100 104 L100 250 M100 250 L60 360 M100 250 L140 360 M100 150 L190 200" />
		<path d="M190 70 L190 300" stroke="#9aa6bb" strokeWidth="10" />
		<path d="M160 300 h60 v50 q-30 26 -60 0z" fill="#9aa6bb" stroke="none" />
	</svg>
);

export const Phone: React.FC = () => (
	<svg width={340} height={600} viewBox="0 0 340 600">
		<defs>
			<radialGradient id="pg" cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#5d9bff" /><stop offset="1" stopColor="#0753C5" /></radialGradient>
			<filter id="pglow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="30" /></filter>
		</defs>
		<rect x="40" y="40" width="260" height="520" rx="40" fill={C.acc} filter="url(#pglow)" opacity=".8" />
		<rect x="40" y="40" width="260" height="520" rx="40" fill="#0b1220" stroke="#cfd8e6" strokeWidth="8" />
		<rect x="60" y="80" width="220" height="440" rx="18" fill="url(#pg)" />
		<g fill="none" stroke="#fff" strokeWidth="12"><ellipse cx="170" cy="300" rx="80" ry="48" /></g>
		<circle cx="170" cy="300" r="26" fill="#fff" />
		<circle cx="170" cy="300" r="12" fill={C.ink} />
	</svg>
);

/** pie with n equal slices (n animates) */
export const Pie: React.FC<{r: number; n: number; colors?: [string, string]}> = ({r, n, colors = [C.acc, '#0a3a8a']}) => {
	const N = Math.max(1, Math.round(n));
	return (
		<svg width={r * 2 + 20} height={r * 2 + 20} viewBox={`${-r - 10} ${-r - 10} ${r * 2 + 20} ${r * 2 + 20}`}>
			{Array.from({length: N}, (_, i) => {
				const a = (i / N) * 2 * Math.PI - Math.PI / 2;
				const b = ((i + 1) / N) * 2 * Math.PI - Math.PI / 2;
				const large = b - a > Math.PI ? 1 : 0;
				return N === 1 ? <circle key={i} r={r} fill={colors[0]} /> : (
					<path key={i} d={`M0 0 L${r * Math.cos(a)} ${r * Math.sin(a)} A${r} ${r} 0 ${large} 1 ${r * Math.cos(b)} ${r * Math.sin(b)} Z`} fill={colors[i % 2]} stroke={C.bg} strokeWidth={6} />
				);
			})}
		</svg>
	);
};
