// First 7 s of Training Take 2 (Dec 9 request): clean A-roll, except 3:01–6:22 (frames 76–172),
// which cuts to Alex Hormozi on DOAC in black and white with house-style text in colour.
//   76–128  shot A (him left, black right): “Screw content, just run ads.” stacked in the black space
//  129–172  shot B (him centred): "to posting / 80 times a week." centred low
// Her voice runs underneath the whole time (Hormozi clips are muted). Hard cuts on word boundaries.
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {AROLL_TRANSFORM} from './Sample';
import {abs, HI, reveal, SANS, SERIF} from './kit';

export const FIRST7_FRAMES = 175;
const A0 = 76, B0 = 129, B1 = 173; // 3:01, cut on "to", 6:22 inclusive
// word starts (frames, from timing.json)
const W = {screw: 80, content: 89, just: 105, run: 113, ads: 121, to: 129, n80: 147, times: 154};

const shadow = '0 2px 36px rgba(0,0,0,.55)';

const ShotA: React.FC = () => {
	const f = useCurrentFrame() + A0; // absolute frame so the word times read as-is
	return (
		<AbsoluteFill>
			<OffthreadVideo muted src={staticFile('doac/hormozi_a_bw.mp4')} />
			<div style={abs(1330, 200, {width: 540, color: '#fff', textShadow: shadow, lineHeight: 1})}>
				<div style={{font: `italic 500 150px ${SERIF}`, color: HI, letterSpacing: '-0.01em', ...reveal(f, W.screw, {y: 30, blur: 16})}}>“Screw</div>
				<div style={{font: `800 112px ${SANS}`, letterSpacing: '-0.045em', marginTop: 6, ...reveal(f, W.content, {y: 26, blur: 14})}}>content,</div>
				<div style={{font: `600 76px ${SANS}`, letterSpacing: '-0.03em', marginTop: 34, color: 'rgba(255,255,255,.92)', ...reveal(f, W.just, {y: 22, blur: 12})}}>just run</div>
				<div style={{font: `italic 500 150px ${SERIF}`, color: HI, letterSpacing: '-0.01em', marginTop: 4, ...reveal(f, W.ads, {y: 30, blur: 16})}}>ads.”</div>
			</div>
		</AbsoluteFill>
	);
};

const ShotB: React.FC = () => {
	const f = useCurrentFrame() + B0;
	return (
		<AbsoluteFill>
			<OffthreadVideo muted src={staticFile('doac/hormozi_b_bw.mp4')} style={{transform: 'translateX(28px) scale(1.04)'}} />
			<AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 42%, rgba(0,0,0,.62) 100%)'}} />
			<div style={abs(0, 640, {width: 1920, textAlign: 'center', color: '#fff', textShadow: shadow})}>
				<div style={{font: `600 64px ${SANS}`, letterSpacing: '-0.03em', ...reveal(f, W.to + 2, {y: 18, blur: 10})}}>to posting</div>
				<div style={{display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 26, marginTop: -6}}>
					<span style={{font: `800 210px ${SANS}`, letterSpacing: '-0.06em', lineHeight: 1, color: HI, ...reveal(f, W.n80, {y: 30, blur: 16})}}>80</span>
					<span style={{font: `italic 500 104px ${SERIF}`, ...reveal(f, W.times, {y: 24, blur: 14})}}>times a week.</span>
				</div>
			</div>
		</AbsoluteFill>
	);
};

export const First7: React.FC = () => (
	<AbsoluteFill style={{background: '#000'}}>
		{/* her A-roll (and her voice) for the full 7 s, framed exactly like the final */}
		<AbsoluteFill style={{transform: AROLL_TRANSFORM}}>
			<OffthreadVideo src={staticFile('aroll.mp4')} />
		</AbsoluteFill>
		<Sequence from={A0} durationInFrames={B0 - A0}><ShotA /></Sequence>
		<Sequence from={B0} durationInFrames={B1 - B0}><ShotB /></Sequence>
	</AbsoluteFill>
);
