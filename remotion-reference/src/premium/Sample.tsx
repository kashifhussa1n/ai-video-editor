import React, {useMemo} from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {buildPremium, PScene} from './scenes';
import {lin, sp} from './kit';

/**
 * A-roll framing: the speaker's face sits at x=1035 in the source. Scale 1.09 about the centre and
 * shift left 81.75 px so she is dead-centre with no black edges. Fixed for the whole video:
 * no zoom moves (the user adds smooth zooms in Premiere). No music / SFX: voice only.
 * Scenes with `safe` scale their side cards toward the centre so a ~120% Premiere punch-in (with a little
 * pan) never crops them.
 */
export const AROLL_TRANSFORM = 'translateX(-81.75px) scale(1.09)';
/** side cards scale toward this inset from their own frame edge (user pans the Premiere zoom toward the card) */
const EDGE = 50;

export const Premium: React.FC = () => {
	const f = useCurrentFrame();
	const scenes = useMemo(() => {
		const sc = buildPremium();
		// a full-screen scene that hands straight to another one stays up under it while the next dissolves in
		return sc.map((x) => ({...x, chained: !!x.fs && sc.some((y) => y !== x && y.fs && Math.abs(y.s - x.e) <= 2)}));
	}, []);
	const endOf = (s: PScene & {chained: boolean}) => (s.chained ? s.e + 16 : s.e);
	const active = scenes.filter((s) => f >= s.s && f < endOf(s));

	const wrap = (s: PScene & {chained: boolean}, node: React.ReactNode) => {
		const i = s.fs && s.s > 0 ? sp(f, s.s, 16) : 1;
		const q = s.chained ? 0 : lin(f, s.e - 10, 10);
		const op = Math.min(i, 1 - q);
		const blur = s.fs ? 14 * (1 - i) + 10 * q : 8 * q;
		const sc = s.fs ? 1.035 - 0.035 * i - 0.015 * q : 1;
		return (
			<AbsoluteFill key={s.id} style={{opacity: op, filter: blur > 0.05 ? `blur(${blur}px)` : undefined, transform: sc !== 1 ? `scale(${sc})` : undefined}}>{node}</AbsoluteFill>
		);
	};

	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={{transform: AROLL_TRANSFORM}}>
				<OffthreadVideo src={staticFile('aroll.mp4')} />
			</AbsoluteFill>
			{active.filter((s) => !s.fs).map((s) => wrap(s, <>
				{s.shade !== 'none' && <AbsoluteFill style={{background: s.shade === 'sides'
					? 'linear-gradient(90deg, rgba(0,0,0,.5) 0%, rgba(0,0,0,0) 34%, rgba(0,0,0,0) 66%, rgba(0,0,0,.5) 100%)'
					: 'linear-gradient(180deg, transparent 45%, rgba(0,0,0,.45) 100%)', opacity: lin(f, s.s, 8)}} />}
				{s.safe ? <>
					{/* left-half cards shrink toward the left edge, right-half cards toward the right edge: smaller, but still out wide */}
					<AbsoluteFill style={{clipPath: 'inset(0 50% 0 0)', transform: `scale(${s.safe})`, transformOrigin: `${EDGE}px 540px`}}>{s.r(f)}</AbsoluteFill>
					<AbsoluteFill style={{clipPath: 'inset(0 0 0 50%)', transform: `scale(${s.safe})`, transformOrigin: `${1920 - EDGE}px 540px`}}>{s.r(f)}</AbsoluteFill>
					{s.rc?.(f)}
				</> : s.r(f)}
			</>))}
			{active.filter((s) => s.fs).map((s) => wrap(s, s.r(f)))}
		</AbsoluteFill>
	);
};
