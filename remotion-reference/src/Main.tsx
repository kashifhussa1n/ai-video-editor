import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {buildScenes, Mode, Scene} from './scenes';
import {CUTS} from './timing';

export const FACE = '1035px 380px'; // speaker's face in the 1920x1080 A-roll
export const ZOOM: Record<Mode, string> = {
	wide: 'scale(1)',
	med: 'scale(1.14)',
	tight: 'scale(1.27)',
	punch: 'scale(1.36)',
	right: 'translateX(240px) scale(1.25)', // translate must stay <= 1035*(scale-1) or a black bar shows on the left
};
// alternate framing on every jump cut so cuts read as camera changes
export const PATTERN: Mode[] = ['wide', 'med', 'wide', 'tight', 'med'];
const VOL: Record<string, number> = {pop: 0.32, whoosh: 0.28, click: 0.5, tick: 0.12, slam: 0.4, ding: 0.22};

export const segIndex = (f: number) => {
	let lo = 0, hi = CUTS.length - 1;
	while (lo < hi) {
		const m = (lo + hi + 1) >> 1;
		if (CUTS[m] <= f) lo = m; else hi = m - 1;
	}
	return lo;
};

export const Main: React.FC = () => {
	const f = useCurrentFrame();
	const scenes = useMemo(buildScenes, []);
	const sfx = useMemo(() => scenes.flatMap((s) => (s.sfx || []).map(([t, n], i) => ({t: Math.max(0, t), n, k: `${s.id}-${i}`}))), [scenes]);
	const active = scenes.filter((s) => f >= s.s && f < s.e);
	const full = active.filter((s) => s.fs);
	const over = active.filter((s) => !s.fs);
	const ov: Scene | undefined = over.find((s) => s.mode);
	const mode: Mode = ov?.mode || PATTERN[segIndex(f) % PATTERN.length];

	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={{transformOrigin: FACE, transform: ZOOM[mode]}}>
				<OffthreadVideo src={staticFile('aroll.mp4')} />
			</AbsoluteFill>
			{over.map((s) => (
				<AbsoluteFill key={s.id} style={{opacity: interpolate(f, [s.e - 5, s.e], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>{s.r(f)}</AbsoluteFill>
			))}
			{full.map((s) => (
				<AbsoluteFill key={s.id}>{s.r(f)}</AbsoluteFill>
			))}
			{sfx.map((x) => (
				<Sequence key={x.k} from={x.t} durationInFrames={20} layout="none">
					<Audio src={staticFile(`sfx/${x.n}.wav`)} volume={VOL[x.n]} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
