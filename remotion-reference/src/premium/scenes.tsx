// Training Take 2 — full premium edit. Speaker centred + static (no zooms), voice only (no SFX / music).
// Type scale is compact: small line ≈ 46 px, hero ≈ 90–112 px; serif (display) words carry the colour.
import React from 'react';
import {Img, interpolate, OffthreadVideo, staticFile} from 'remotion';
import {
	IconArrowUp, IconBell, IconBrandInstagram, IconBrandTiktok, IconBrandYoutube, IconCheck, IconClock, IconCode, IconCoin,
	IconDeviceTv, IconDroplet, IconEye, IconFilter, IconGift, IconHammer, IconMessageCircleQuestion, IconPhoneCall, IconPlayerPlay,
	IconPointer, IconSearch, IconShovel, IconUser, IconUsers, IconVideo,
} from '@tabler/icons-react';
import {at, endOf, TOTAL, wordsOf} from '../timing';
import {abs, DrawLine, glass, glassDark, Ground, has, HI, Label, lin, P, Phrase, Portrait, reveal, SANS, SERIF, sp} from './kit';

export type PScene = {id: string; s: number; e: number; fs?: boolean; shade?: 'bottom' | 'sides' | 'none'; safe?: number; r: (f: number) => React.ReactNode; /** zoom-safe scenes: centred layer drawn unscaled (not split to the edges) */ rc?: (f: number) => React.ReactNode};
/** side cards on video are drawn at full size, then scaled toward frame centre by this much (zoom-safe) */
const SAFE = 0.78;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const S = (text: string, t: number, o: {serif?: boolean; acc?: boolean} = {}) => ({text, t, ...o});
const VS = 46, VH = 90; // on-video: small / hero
const PS = 46, PH = 112; // paper: small / hero

/* roadmap geometry, shared by the preview, chapter cards and recap */
const RY = 700;
const RX = [330, 750, 1170, 1590];
const TITLES: [string, string][] = [['Attention is the', 'new oil'], ['Content is', 'leverage'], ['Two', 'phases'], ['Delay the', 'ask']];

const Roadmap: React.FC<{f: number; draw: number; lit: number[]; labels?: number; only?: number; others?: number; titles?: boolean}> = ({f, draw, lit, labels = 1, only, others = 1, titles}) => (
	<>
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
			<line x1={-400} y1={RY} x2={2320} y2={RY} stroke="rgba(20,20,20,.12)" strokeWidth={2} strokeDasharray="2 10" strokeLinecap="round" />
			<line x1={-400} y1={RY} x2={-400 + 2720 * draw} y2={RY} stroke={P.acc} strokeWidth={3} strokeLinecap="round" />
			{RX.map((x, i) => {
				const on = sp(f, lit[i], 12);
				return (
					<g key={i} transform={`translate(${x} ${RY})`} opacity={only === undefined || only === i ? 1 : others}>
						<circle r={30 * on} fill={P.acc} opacity={0.14} />
						<circle r={11} fill={on > 0.5 ? P.acc : P.paper} stroke={on > 0 ? P.acc : 'rgba(20,20,20,.25)'} strokeWidth={3} />
					</g>
				);
			})}
		</svg>
		{RX.map((x, i) => (
			<div key={i} style={abs(x - 100, RY - 120, {width: 200, textAlign: 'center', opacity: labels})}>
				<div style={{font: `italic 500 64px ${SERIF}`, color: P.ink, lineHeight: 1, ...reveal(f, lit[i], {y: 16})}}>{`0${i + 1}`}</div>
			</div>
		))}
		{titles && RX.map((x, i) => (
			<div key={`t${i}`} style={abs(x - 180, RY + 44, {width: 360, textAlign: 'center', ...reveal(f, lit[i] + 4, {y: 14})})}>
				<div style={{font: `500 30px ${SANS}`, color: P.ink2, letterSpacing: '-0.01em'}}>{TITLES[i][0]}</div>
				<div style={{font: `italic 500 44px ${SERIF}`, color: P.acc, lineHeight: 1.1}}>{TITLES[i][1]}</div>
			</div>
		))}
	</>
);

export function buildPremium(): PScene[] {
	const L: PScene[] = [];
	const add = (x: PScene) => L.push(x);

	/* ============================== HOOK ============================== */
	{ // 1 — opening ON HER: Hormozi card left, quote -> 80 a week right; she stays clear in the middle
		const s = 0, e = at('in this video'), tP = Math.max(8, at('alex hormozi')), tL = at('he went from'), tS = at('screw content'), tR = at('just run ads'), tT = at('to posting'), t80 = at('80 times a week');
		add({id: '01 opening', s, e,shade: 'sides', safe: SAFE, r: (f) => {
			const n = Math.round(interpolate(f, [t80 - 6, t80 + 10], [0, 80], clamp));
			return (
				<>
					<div style={abs(120, 215, {...glass, padding: 12, transform: 'rotate(-2deg)', ...reveal(f, tP, {y: 40, blur: 18, d: 20, s0: 0.96})})}>
						<Portrait slot="hormozi" name="Alex Hormozi" w={330} h={400} />
						<div style={{padding: '14px 6px 2px', display: 'flex', flexDirection: 'column', gap: 2, color: P.ink}}>
							<span style={{font: `700 26px ${SANS}`, letterSpacing: '-0.02em'}}>Alex Hormozi</span>
							<span style={{font: `italic 400 22px ${SERIF}`, color: P.mute}}>Acquisition.com</span>
						</div>
					</div>
					<div style={abs(1270, 215, {width: 610, height: 590, ...glassDark, ...reveal(f, Math.max(8, tL - 4), {y: 30, blur: 16, d: 18, s0: 0.97})})} />
					<Phrase f={f} x={1310} y={250} w={560} align="left" onVideo dimFrom={tT} lines={[
						{segs: [S('he went from literally saying', Math.max(10, tL))], size: 38, small: true},
						{segs: [S('“Screw content,', tS, {serif: true})], size: 70, mt: 6},
						{segs: [S('just run ads.”', tR)], size: 56, weight: 600, mt: 2},
					]} />
					<DrawLine d="M 1326 470 L 1326 570" p={lin(f, tT - 4, 10)} color={HI} />
					<div style={abs(1310, 585, {width: 580, color: '#fff', textShadow: '0 2px 30px rgba(0,0,0,.45)'})}>
						<div style={{font: `500 38px ${SANS}`, color: 'rgba(255,255,255,.85)', ...reveal(f, tT, {y: 14, blur: 8})}}>to posting</div>
						<div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 2, ...reveal(f, t80 - 4, {y: 26})}}>
							<span style={{font: `800 124px ${SANS}`, letterSpacing: '-0.05em', lineHeight: 1, color: HI}}>{n}</span>
							<span style={{font: `italic 500 56px ${SERIF}`}}>times a week.</span>
						</div>
					</div>
				</>
			);
		}});
	}
	{ // 2 — roadmap preview (paper): first full-screen graphic
		const t = at('top four lessons'), s = t - 4, e = at('when it comes to content creation'), tI = at('i learned from');
		const lit = [0, 1, 2, 3].map((i) => tI + 4 + i * 5);
		add({id: '02 roadmap', s, e, fs: true, r: (f) => (
			<Ground f={f} s={s} e={e}>
				<Phrase f={f} y={250} lines={[
					{segs: [S('the top', t)], size: PS, small: true},
					{segs: [S('four lessons', t + 3, {serif: true})], size: 120, mt: 2},
					{segs: [S('I learned from Alex Hormozi', tI)], size: PS, small: true, mt: 14},
				]} />
				<Roadmap f={f} draw={lin(f, tI - 2, 26)} lit={lit} />
			</Ground>
		)});
	}
	{ // 3 — "just be consistent" struck (on her)
		const s = at('surface level') - 3, e = at('these are the actual'), tJ = at('just be consistent'), tR = at('regurgitating');
		add({id: '03 strike', s, e, r: (f) => (
				<Phrase f={f} y={760} onVideo lines={[
					{segs: [S('these aren’t the surface-level', s + 3)], size: VS, small: true},
					{segs: [{...S('“just be consistent”', tJ, {serif: true}), strike: tR}], size: VH, mt: 2},
				]} />
		)});
	}
	{ // 4 — strategic mindset shifts (on her)
		const s = at('these are the actual') - 2, e = at('because heres the thing'), tS = at('strategic mindset');
		add({id: '04 mindset', s, e, r: (f) => (
			<Phrase f={f} y={770} onVideo lines={[
				{segs: [S('these are the actual', s + 2)], size: VS, small: true},
				{segs: [S('strategic', tS), S('mindset shifts', tS + 6, {serif: true})], size: VH, mt: 2},
			]} />
		)});
	}
	{ // 5 — split: checklist panel + speaker card
		const s = at('youve invested') - 4, e = at('its like you built'), tO = at('offer'), tF = at('funnel'), tS = at('sales team'), tW = at('its all working'), tM = at('leaving money'), tC = at('content layer');
		const rows: [React.FC<any>, string, number][] = [[IconGift, 'Your offer', tO], [IconFilter, 'Your funnel', tF], [IconUsers, 'Your sales team', tS]];
		add({id: '05 split', s, e, fs: true, r: (f) => (
			<Ground f={f} s={s} e={e} push={0.015}>
				<div style={abs(150, 150, {width: 820, ...reveal(f, tO - 4, {y: 30})})}>
					<Label text="You’ve invested in" />
					<div style={{marginTop: 26, ...glass, padding: '14px 34px'}}>
						{rows.map(([I, label, t], i) => (
							<div key={label} style={{display: 'flex', alignItems: 'center', gap: 26, padding: '26px 0', borderBottom: '1px solid rgba(20,20,20,.07)', ...reveal(f, t, {x: -18, y: 0})}}>
								<div style={{width: 64, height: 64, borderRadius: 18, background: '#fff', boxShadow: '0 4px 14px rgba(20,20,20,.08)', display: 'grid', placeItems: 'center', color: P.ink}}><I size={32} stroke={1.8} /></div>
								<div style={{flex: 1, font: `600 44px ${SANS}`, letterSpacing: '-0.03em'}}>{label}</div>
								<div style={{width: 46, height: 46, borderRadius: '50%', background: P.acc, display: 'grid', placeItems: 'center', color: '#fff', transform: `scale(${sp(f, tW + i * 3, 10)})`}}><IconCheck size={26} stroke={3} /></div>
							</div>
						))}
						<div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '26px 0', ...reveal(f, tC, {x: -18, y: 0})}}>
							<div style={{width: 64, height: 64, borderRadius: 18, border: `2px dashed ${P.acc}`, display: 'grid', placeItems: 'center', color: P.acc}}><IconVideo size={32} stroke={1.8} /></div>
							<div style={{flex: 1, font: `600 44px ${SANS}`, letterSpacing: '-0.03em'}}>Content layer</div>
							<div style={{font: `italic 500 44px ${SERIF}`, color: P.acc}}>missing</div>
						</div>
					</div>
					<div style={{marginTop: 34, ...reveal(f, tM)}}>
						<span style={{font: `500 38px ${SANS}`, color: P.ink2}}>you’re leaving </span>
						<span style={{font: `italic 500 46px ${SERIF}`, color: P.acc}}>money on the table.</span>
					</div>
				</div>
				<SpeakerCard f={f} s={s} x={1090} y={120} w={680} h={840} />
			</Ground>
		)});
	}
	{ // 6 — Ferrari line-art + half-engine gauge (paper)
		const s = at('its like you built'), e = at('and every month'), tF = at('ferrari'), tO = at('only using'), tH = at('half the engine');
		add({id: '06 ferrari', s, e, fs: true, r: (f) => (
			<Ground f={f} s={s} e={e}>
				<div style={abs(120, 250)}><CarLine p={lin(f, s + 2, 30)} /></div>
				<div style={abs(330, 720, {...reveal(f, tO, {y: 20})})}><Gauge p={lin(f, tH - 4, 16) * 0.5} /></div>
				<Phrase f={f} x={1110} y={330} w={760} align="left" lines={[
					{segs: [S('it’s like you built a', s + 3)], size: PS, small: true},
					{segs: [S('Ferrari', tF, {serif: true})], size: PH, mt: 4},
					{segs: [S('and you’re only using', tO)], size: PS, small: true, mt: 34},
					{segs: [S('half the engine.', tH)], size: 76, mt: 4},
				]} />
			</Ground>
		)});
	}
	{ // 7 — more expensive (on her)
		const s = at('and every month') - 2, e = at('weve seen this'), tM = at('more expensive');
		add({id: '07 expensive', s, e, r: (f) => (
			<Phrase f={f} y={730} onVideo lines={[
				{segs: [S('every month you wait, it just gets', s + 4)], size: VS, small: true},
				{segs: [S('more expensive', tM, {serif: true})], size: VH, mt: 0},
				{segs: [S('to catch up.', at('to catch up'))], size: VS, small: true, mt: 2},
			]} />
		)});
	}
	{ // 8 — results graph (ink)
		const s = at('it allowed us to get') - 2, e = at('this works'), t50 = at('50x'), tH = at('half a million'), t2 = at('200 subscribers');
		add({id: '08 results', s, e, fs: true, r: (f) => <Results f={f} s={s} e={e} keys={[s + 4, t50, tH, t2]} />});
	}
	let whyEnd = 0;
	{ // 9 — understand the why (on her): two beats, "the why." then "not just the tactics."
		const s = at('but you need to understand') - 2, tW = at('the why', s), tN = at('not just the tactics', s), tT = at('the tactics', tN), e = Math.max(at('lesson number one') - 2, tT + 3 + 19 + 22);
		whyEnd = e;
		add({id: '09 why', s, e, r: (f) => {
			const sw = lin(f, tN - 2, 10);
			return (
				<>
					<div style={{position: 'absolute', inset: 0, opacity: 1 - sw, filter: sw > 0.01 ? `blur(${sw * 8}px)` : undefined}}>
						<Phrase f={f} y={760} onVideo lines={[
							{segs: [S('you need to understand', s + 2)], size: VS, small: true},
							{segs: [S('the', tW), S('why.', tW + 3, {serif: true})], size: 96},
						]} />
					</div>
					{f >= tN - 2 && <Phrase f={f} y={760} onVideo lines={[
						{segs: [S('not just', tN)], size: VS, small: true},
						{segs: [S('the tactics.', tT)], size: 90},
					]} />}
				</>
			);
		}});
	}

	/* ============================== LESSON 1 ============================== */
	const chapter = (n: number, phrase: string, minS = 0) => {
		const s = Math.max(at(phrase) - 2, minS), e = s + 92;
		add({id: `ch${n + 1}`, s, e, fs: true, r: (f) => <ChapterP f={f} s={s} e={e} n={n} />});
	};
	chapter(0, 'lesson number one', whyEnd);
	{ // quotes, text only (paper)
		const s = at('i dont want to be known') - 3, e = at('which is obviously'), t2 = at('screw content', s), tR = at('just rich'), tA = at('just run ads', s);
		add({id: '10 quotes', s, e, fs: true, r: (f) => {
			const sw = lin(f, t2 - 7, 8);
			return (
				<Ground f={f} s={s} e={e}>
					<div style={{position: 'absolute', inset: 0, opacity: 1 - sw, filter: sw > 0.01 ? `blur(${sw * 10}px)` : undefined}}>
						<Phrase f={f} y={330} lines={[
							{segs: [S('“I don’t want to be known,', s + 3)], size: 72, weight: 600},
							{segs: [S('just rich.”', tR, {serif: true})], size: 120, mt: 8},
						]} />
					</div>
					{f >= t2 - 7 && <Phrase f={f} y={330} lines={[
						{segs: [S('“Screw content,', t2 - 2)], size: 72, weight: 600},
						{segs: [S('just run ads.”', tA, {serif: true})], size: 120, mt: 8},
					]} />}
					<div style={abs(0, 640, {width: 1920, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, ...reveal(f, tR + 8, {y: 10})})}>
						<div style={{width: 40, height: 2, background: P.mute}} />
						<Label text="Alex Hormozi, in the past" />
					</div>
				</Ground>
			);
		}});
	}
	{ // oil vs attention (paper split)
		const s = at('last centurys wealth'), e = at('alex breaks it down'), tO = at('oil', s), tT = at('this centurys'), tA = at('attention', tT);
		const col = (f: number, x: number, t: number, I: React.FC<any>, label: string, word: string, tw: number, dim?: number) => (
			<div style={abs(x, 0, {width: 960, height: 1080})}>
				<div style={abs(380, 250, {width: 200, height: 200, ...glass, borderRadius: '50%', display: 'grid', placeItems: 'center', color: P.ink, ...reveal(f, t, {y: 30, s0: 0.94})})}><I size={88} stroke={1.3} /></div>
				<div style={abs(0, 500, {width: 960, display: 'flex', justifyContent: 'center'})}><Label text={label} style={reveal(f, t + 2, {y: 10})} /></div>
				<Phrase f={f} w={960} y={548} dimFrom={dim} lines={[{segs: [S(word, tw, {serif: true})], size: 130}]} />
			</div>
		);
		add({id: '11 oil-attention', s, e, fs: true, r: (f) => (
			<Ground f={f} s={s} e={e}>
				<DrawLine d="M 960 230 L 960 850" p={lin(f, tT - 8, 14)} color="rgba(20,20,20,.18)" w={2} dot={false} />
				{col(f, 0, s + 2, IconDroplet, 'Last century', 'oil.', tO, tA)}
				{col(f, 960, tT, IconEye, 'This century', 'attention.', tA)}
			</Ground>
		)});
	}
	{ // built on media / attention (on her)
		// two beats: "the biggest brands today / built on media." then "built on / attention."
		const s = at('the biggest brands') - 3, tM = at('built on media', s), tA = at('built on attention', s), tAt = at('attention', tA), e = Math.max(at('and last centurys wealthiest'), tAt + 3 + 19 + 20);
		add({id: '12 media', s, e, r: (f) => {
			const sw = lin(f, tA - 2, 10);
			return (
				<>
					<div style={{position: 'absolute', inset: 0, opacity: 1 - sw, filter: sw > 0.01 ? `blur(${sw * 8}px)` : undefined}}>
						<Phrase f={f} y={760} onVideo lines={[
							{segs: [S('the biggest brands today', s + 3)], size: VS, small: true},
							{segs: [S('built on', tM), S('media.', tM + 4, {serif: true})], size: 90},
						]} />
					</div>
					{f >= tA - 2 && <Phrase f={f} y={760} onVideo lines={[
						{segs: [S('built on', tA)], size: VS, small: true},
						{segs: [S('attention.', tAt, {serif: true})], size: 96},
					]} />}
				</>
			);
		}});
	}
	{ // app chips either side of her
		const tT = at('tiktok'), tI = at('instagram', tT), tY = at('youtube', tT), s = tT - 8, e = at('even tv commercials');
		add({id: '13 apps', s, e,shade: 'sides', safe: SAFE, r: (f) => (
			<>
				<AppChip f={f} t={tT} x={150} y={330} I={IconBrandTiktok} label="TikTok" />
				<AppChip f={f} t={tI} x={1420} y={330} I={IconBrandInstagram} label="Instagram" />
				<AppChip f={f} t={tY} x={150} y={560} I={IconBrandYoutube} label="YouTube" />
			</>
		)});
	}
	{ // 3x bar chart (paper)
		const s = at('but on youtube'), e = at('why because'), t3 = at('three times');
		add({id: '14 3x', s, e, fs: true, r: (f) => {
			const hT = 170 * lin(f, s + 4, 14), hY = 510 * lin(f, t3 - 14, 18);
			const bar = (x: number, h: number, c: string) => <div style={abs(x, 860 - h, {width: 260, height: h, background: c, borderRadius: '18px 18px 4px 4px'})} />;
			return (
				<Ground f={f} s={s} e={e}>
					<div style={abs(0, 120, {width: 1920, display: 'flex', justifyContent: 'center'})}><Label text="Sponsored ad views" style={reveal(f, s + 2, {y: 10})} /></div>
					<div style={abs(0, 860, {width: 1920, height: 2, background: 'rgba(20,20,20,.14)'})} />
					{bar(640, hT, 'rgba(20,20,20,.14)')}
					{bar(1020, hY, P.acc)}
					{([[640, IconDeviceTv, 'TV', s + 4], [1020, IconBrandYoutube, 'YouTube', s + 8]] as const).map(([x, I, l, t]) => (
						<div key={l} style={abs(x, 890, {width: 260, display: 'flex', gap: 12, justifyContent: 'center', alignItems: 'center', font: `600 36px ${SANS}`, color: P.ink2, ...reveal(f, t, {y: 10})})}><I size={38} stroke={1.6} /> {l}</div>
					))}
					<div style={abs(640, 860 - hT - 92, {width: 260, textAlign: 'center', font: `800 72px ${SANS}`, letterSpacing: '-0.04em', ...reveal(f, s + 14)})}>1×</div>
					<div style={abs(1020, 860 - 510 - 140, {width: 260, textAlign: 'center', font: `800 110px ${SANS}`, letterSpacing: '-0.04em', color: P.acc, ...reveal(f, t3, {y: 24})})}>3×</div>
				</Ground>
			);
		}});
	}
	{ // attention is the new oil (on her)
		const s = at('attention is the new oil'), e = at('and if youre sitting'), tN = at('new oil', s);
		add({id: '15 new-oil', s, e, r: (f) => (
			<Phrase f={f} y={770} onVideo lines={[
				{segs: [S('attention is the', s + 1)], size: VS, small: true},
				{segs: [S('new oil.', tN, {serif: true})], size: 96, mt: -4},
			]} />
		)});
	}
	{ // wells vs shovel (paper, line art)
const tD = at('drill wells'), tY = at('while youre still'), s = at('youre watching your competitors'), e = Math.max(at('the best time'), at('looking for a', tY) + 34);
		add({id: '16 wells', s, e, fs: true, r: (f) => {
			const sw = lin(f, tY - 4, 8);
			return (
				<Ground f={f} s={s} e={e}>
					<div style={{position: 'absolute', inset: 0, opacity: 1 - sw * 0.75}}>
						{[[130, 0, 0.95], [470, 20, 1.15], [840, 40, 0.9]].map(([x, ph, sc], i) => (
							<div key={i} style={abs(x, 800 - 300 * sc, {...reveal(f, s + 6 + i * 4, {y: 30})})}><Pumpjack f={f} ph={ph} sc={sc} /></div>
						))}
						<div style={abs(130, 830, {width: 1000, ...reveal(f, s + 10, {y: 10})})}><Label text="Your competitors" /></div>
					</div>
					<div style={abs(1380, 470, {color: P.ink, ...reveal(f, tY + 2, {y: 30})})}><IconShovel size={300} stroke={0.9} /></div>
					<div style={abs(1380, 830, {...reveal(f, tY + 4, {y: 10})})}><Label text="You" color={P.acc} /></div>
					<div style={{position: 'absolute', inset: 0, opacity: 1 - sw, filter: sw > 0.01 ? `blur(${sw * 8}px)` : undefined}}>
						<Phrase f={f} y={120} lines={[
							{segs: [S('your competitors are', s + 2)], size: PS, small: true},
							{segs: [S('drilling wells', tD, {serif: true})], size: 100, mt: 2},
						]} />
					</div>
					{f >= tY - 4 && <Phrase f={f} y={120} lines={[
						{segs: [S('while you’re still', tY)], size: PS, small: true},
						{segs: [S('looking for a shovel.', at('looking for a', tY), {serif: true})], size: 100, mt: 2},
					]} />}
				</Ground>
			);
		}});
	}
	{ // best time (on her)
		const s = at('the best time to start') - 2, e = at('and look it is a long'), tY = at('yesterday'), tN = at('the next best'), tNow = at('is now', tN);
		add({id: '17 best-time', s, e, r: (f) => (
			<Phrase f={f} y={760} onVideo lines={[
				{segs: [S('the best time to start was', s + 2), S('yesterday.', tY, {serif: true})], size: VS, small: true},
				{segs: [S('the next best time is', tN), S('now.', tNow + 1, {serif: true})], size: 84, mt: 4},
			]} />
		)});
	}
	{ // results take time (paper timeline)
const s = at('you might not see results'), t6 = at('six months'), tY = at('a year', t6), e = Math.max(at('but the ones that'), tY + 30);
		add({id: '18 timeline', s, e, fs: true, r: (f) => {
			const X0 = 260, W = 1400, Y = 660;
			const fill = lin(f, s + 6, Math.max(12, tY + 6 - s - 6));
			return (
				<Ground f={f} s={s} e={e}>
					<Phrase f={f} y={220} lines={[
						{segs: [S('you might not see results for', s + 2)], size: PS, small: true},
						{segs: [S('a while.', s + 10, {serif: true})], size: PH, mt: 2},
					]} />
					<div style={abs(X0, Y, {width: W, height: 2, background: 'rgba(20,20,20,.14)'})} />
					<div style={abs(X0, Y - 1, {width: W * fill, height: 4, borderRadius: 2, background: P.acc})} />
					<div style={abs(X0 + W * fill - 9, Y - 8, {width: 18, height: 18, borderRadius: '50%', background: P.acc, boxShadow: `0 0 0 10px rgba(43,80,232,.14)`, opacity: fill > 0.01 ? 1 : 0})} />
					{[0, 3, 6, 9, 12].map((m, i) => (
						<div key={m} style={abs(X0 + i * 350 - 40, Y + 26, {width: 80, textAlign: 'center', font: `500 28px ${SANS}`, color: P.mute})}>{m}m</div>
					))}
					{([[X0 + 700, t6, '6 months'], [X0 + 1400, tY, 'a year']] as const).map(([x, t, l]) => (
						<div key={l} style={abs(x - 150, Y - 110, {width: 300, textAlign: 'center', font: `italic 500 52px ${SERIF}`, color: P.acc, ...reveal(f, t, {y: 14})})}>{l}</div>
					))}
				</Ground>
			);
		}});
	}
	{ // the pie (paper)
		const s = at('or you wait until'), e = at('lesson number two') + 30, tP = at('the pie'), tT = at('so thin', s), tB = at('get a bite');
		add({id: '19 pie', s, e, fs: true, r: (f) => (
			<Ground f={f} s={s} e={e}>
				<div style={abs(250, 240, {...reveal(f, s + 4, {y: 30, s0: 0.95})})}><PieLines r={300} n={interpolate(f, [tP, tB], [3, 36], clamp)} /></div>
				<Phrase f={f} x={1020} y={360} w={820} align="left" lines={[
					{segs: [S('or you wait until', s + 2)], size: PS, small: true},
					{segs: [S('the pie is', tP)], size: 84, mt: 6},
					{segs: [S('sliced so thin', tT, {serif: true})], size: 96, mt: 0},
					{segs: [S('you can’t even get a bite.', tB)], size: PS, small: true, mt: 12},
				]} />
			</Ground>
		)});
	}

	/* ============================== LESSON 2 ============================== */
	chapter(1, 'lesson number two', at('lesson number two') + 30);
	{ // Naval + four types of leverage, either side of her
		const tN = at('naval'), s = tN - 6, tL = at('labor'), tC = at('capital'), tS = at('software'), tM = at('then theres media'), e = Math.max(at('now the reason brands'), tM + 40);
		const rows: [React.FC<any>, string, number][] = [[IconHammer, 'Labor', tL], [IconCoin, 'Capital', tC], [IconCode, 'Software', tS], [IconVideo, 'Media', tM]];
		add({id: '20 leverage', s, e,shade: 'sides', safe: SAFE, r: (f) => (
			<>
				<div style={abs(120, 190, {...glass, padding: 12, transform: 'rotate(-2deg)', ...reveal(f, tN, {y: 40, blur: 16, d: 18, s0: 0.96})})}>
<Portrait slot="naval" name="Naval Ravikant" w={300} h={380} />
					<div style={{padding: '14px 6px 2px', color: P.ink}}>
						<div style={{font: `700 26px ${SANS}`, letterSpacing: '-0.02em'}}>The Almanack</div>
						<div style={{font: `italic 400 24px ${SERIF}`, color: P.mute}}>of Naval Ravikant</div>
					</div>
				</div>
				<div style={abs(1360, 230, {width: 440, ...glassDark, padding: '28px 30px 14px', ...reveal(f, tL - 6, {y: 30})})}>
					<Label text="Four types of leverage" color="rgba(255,255,255,.6)" size={20} />
					{rows.map(([I, l, t]) => {
						const media = l === 'Media', dim = !media && f >= tM + 2 ? 0.38 : 1;
						return (
							<div key={l} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 0', borderTop: '1px solid rgba(255,255,255,.1)', marginTop: l === 'Labor' ? 16 : 0, opacity: dim, ...reveal(f, t, {x: 16, y: 0})}}>
								<I size={34} stroke={1.6} color={media ? HI : '#fff'} />
								<span style={media ? {font: `italic 500 50px ${SERIF}`, color: HI} : {font: `600 40px ${SANS}`, letterSpacing: '-0.02em'}}>{l}</span>
							</div>
						);
					})}
				</div>
			</>
		)});
	}
	{ // one video -> many people (paper)
const s = at('you can create one video'), tP = at('more than one person'), e = Math.max(at('and when you look at it'), Math.round(tP + 14 * 1.6 + 30));
		const pos = Array.from({length: 15}, (_, i) => [1010 + (i % 5) * 170, 250 + Math.floor(i / 5) * 220]);
		add({id: '21 fan-out', s, e, fs: true, r: (f) => (
			<Ground f={f} s={s} e={e}>
				<div style={abs(170, 360, {width: 400, ...glass, padding: '36px 30px', textAlign: 'center', ...reveal(f, s + 4, {y: 30, s0: 0.96})})}>
					<div style={{width: 110, height: 110, borderRadius: '50%', background: P.acc, color: '#fff', display: 'grid', placeItems: 'center', margin: '0 auto'}}><IconPlayerPlay size={52} stroke={1.8} /></div>
					<div style={{font: `700 54px ${SANS}`, letterSpacing: '-0.04em', marginTop: 22}}>1 video</div>
					<div style={{font: `italic 500 34px ${SERIF}`, color: P.acc}}>do the work once</div>
				</div>
				<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
					{pos.map(([x, y], i) => (
						<path key={i} d={`M 570 540 C 760 540, 780 ${y + 50}, ${x - 52} ${y + 50}`} stroke="rgba(43,80,232,.35)" strokeWidth={2} fill="none" pathLength={1} strokeDasharray="1 1"strokeDashoffset={1 - lin(f, tP + i * 1.6 - 6, 10)} />
					))}
				</svg>
				{pos.map(([x, y], i) => (
					<div key={i} style={abs(x - 48, y + 2, {width: 96, height: 96, borderRadius: '50%', ...glass, display: 'grid', placeItems: 'center', color: P.ink,...reveal(f, tP + i * 1.6, {y: 12, s0: 0.8})})}><IconUser size={44} stroke={1.5} /></div>
				))}
				<div style={abs(1010, 930, {...reveal(f, tP + 6, {y: 10})})}><span style={{font: `500 34px ${SANS}`, color: P.ink2}}>and more than </span><span style={{font: `italic 500 40px ${SERIF}`, color: P.acc}}>one person can view it.</span></div>
			</Ground>
		)});
	}
	{ // the output is the audience (paper, text only)
const s = at('the output is the audience'), w = wordsOf('the output is the audience'), e = Math.max(at('you now have something'), w[3] + 40);
		add({id: '22 output', s, e, fs: true, r: (f) => (
			<Ground f={f} s={s} e={e}>
				<Phrase f={f} y={390} lines={[
					{segs: [S('the output is', w[0])], size: 56, small: true},
					{segs: [S('the audience.', w[3], {serif: true})], size: 130, mt: 2},
				]} />
			</Ground>
		)});
	}
	{ // URL card beside her (twice)
		const s = at('check out my training') - 3, e = at('but heres the kicker');
		add({id: '23a url', s, e,shade: 'sides', safe: SAFE, r: (f) => <UrlCard f={f} s={s} />});
		const s2 = at('check out the training over') - 3, e2 = at('so to recap');
		add({id: '23b url', s: s2, e: e2,shade: 'sides', safe: SAFE, r: (f) => <UrlCard f={f} s={s2} />});
	}
	{ // MrBeast quote (paper)
		const s = at('right now a lot of the content'), e = at('but people will figure'), tSub = at('subpar'), tM = at('mr beast');
		add({id: '24 mrbeast', s, e, fs: true, r: (f) => (
			<Ground f={f} s={s} e={e}>
				<Phrase f={f} y={340} lines={[
					{segs: [S('a lot of the content on YouTube is', s + 4)], size: 64, weight: 600},
					{segs: [S('subpar.', tSub, {serif: true})], size: 130, mt: 8},
				]} />
				<div style={abs(0, 650, {width: 1920, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, ...reveal(f, Math.max(tSub + 6, tM), {y: 10})})}>
					{has('mrbeast.jpg') ? <Img src={staticFile('assets/mrbeast.jpg')} style={{width: 92, height: 92, borderRadius: '50%', objectFit: 'cover', objectPosition: 'center 25%', boxShadow: '0 8px 24px rgba(20,20,20,.15)', border: '3px solid #fff'}} /> : <div style={{width: 40, height: 2, background: P.mute}} />}
					<Label text="according to MrBeast" />
				</div>
			</Ground>
		)});
	}

	/* ============================== LESSON 3 ============================== */
	chapter(2, 'lesson number three');
	{ // two phases board (paper)
		const s = at('if youre in phase one'), e = at('and look if youre doing'), tLN = at('lead nurturing', s), tFu = at('fuel for your', s);
		add({id: '25a phase1', s, e, fs: true, r: (f) => <PhaseBoard f={f} s={s} active={1} t1={[tLN, tFu, tFu + 14]} t2={[]} />});
		const s2 = at('phase two', at('library of your best')) - 3, e2 = at('now its time to crank');
		add({id: '25b phase2', s: s2, e: e2, fs: true, r: (f) => <PhaseBoard f={f} s={s2} active={2} t1={[-99, -99, -99]} t2={[s2 + 30, s2 + 60, s2 + 90]} />});
	}
	{ // 1,000% consistent content (on her)
		const t = at('1 000'), s = t - 4, e = at('weve seen this time');
		add({id: '26 1000', s, e, r: (f) => (
			<Phrase f={f} y={770} onVideo lines={[
				{segs: [S('you need', s + 2)], size: VS, small: true},
				{segs: [S('1,000%', t, {serif: true}), S('consistent content.', at('consistent content', s))], size: 84, mt: 2},
			]} />
		)});
	}
	{ // stats again: smoked-glass cards left of her
		const s0 = at('weve seen this time'), s = at('it allowed us', s0), e = at('conversion rates');
		const t50 = at('50x', s), tH = at('half a million', s), t2 = at('200 subscribers', s);
		add({id: '27 stats', s, e,shade: 'sides', safe: SAFE, r: (f) => (
			<>
				{([[t50, '50×', 'return on cold email'], [tH, '$500K+', 'annual run rate'], [t2, '< 200', 'YouTube subscribers']] as const).map(([t, big, sm], i) => (
					<div key={big} style={abs(110, 210 + i * 220, {width: 470, ...glassDark, padding: '24px 32px', ...reveal(f, t, {x: -20, y: 0})})}>
						<div style={{font: `800 70px ${SANS}`, letterSpacing: '-0.05em', lineHeight: 1}}>{big}</div>
						<div style={{font: `italic 500 34px ${SERIF}`, color: HI, marginTop: 6}}>{sm}</div>
					</div>
				))}
			</>
		)});
	}
	{ // what goes up: list right of her
		const s = at('conversion rates') - 4, e = at('now at this stage');
		add({id: '28 goes-up', s, e,shade: 'sides', safe: SAFE, r: (f) => (
			<SideList f={f} x={1350} title="What goes up" tTitle={s + 2} icon={IconArrowUp} items={[[at('conversion rates'), 'Conversion rates'], [at('booking rates'), 'Booking rates'], [at('and the quality'), 'Lead quality']]} />
		)});
	}
	{ // google -> instagram -> grandma (paper)
		const s = at('they google you'), tI = at('instagram profile'), tG = at('grandma'), t6 = at('six months ago'), tMo = at('moving on', s), e = Math.max(at('quickly', s) + 10, tMo + 34);
		add({id: '29 google-insta', s, e, fs: true, r: (f) => <GoogleInsta f={f} s={s} tI={tI} tG={tG} t6={t6} tMo={tMo} />});
	}
	{ // sales team ammo: list left of her
		const s = at('keeping a library') - 3, e = at('phase two', s) - 3;
		add({id: '30 ammo', s, e,shade: 'sides', safe: SAFE, r: (f) => (
			<SideList f={f} x={110} title="Sales team ammo" tTitle={at('objection handling') - 8} items={[[at('objection handling'), 'Objection handling', IconMessageCircleQuestion], [at('frequently asked'), 'FAQs', IconCheck], [at('following up'), 'Lead follow-ups', IconPhoneCall]]} />
		)});
	}
	{ // 10x input -> 7 to 80 a week (ink)
const s = at('alex said they 10x'), e = at('now again'), tRs = at('10x their results'), tI = at('10x their input'), t7 = at('seven times'), t80 = at('80 times', t7);
		add({id: '31 7to80', s, e, fs: true, r: (f) => {
			const n = Math.round(interpolate(f, [t7 + 4, t80 + 4], [7, 80], clamp));
			return (
				<Ground f={f} s={s} e={e} tone="ink">
					<Phrase f={f} y={180} dark lines={[
						{segs: [S('10× the results', tRs, {serif: true})], size: 92},
						{segs: [S('when they 10× the input.', tI)], size: 52, small: true, mt: 10},
					]} />
					<div style={abs(0, 470, {width: 1920, textAlign: 'center', ...reveal(f, t7, {y: 24})})}>
						<div style={{font: `800 230px ${SANS}`, letterSpacing: '-0.06em', lineHeight: 1, color: '#fff'}}>{f < t7 ? 7 : n}</div>
						<div style={{font: `italic 500 46px ${SERIF}`, color: HI, marginTop: 8}}>posts a week</div>
					</div>
				</Ground>
			);
		}});
	}
	{ // Hormozi + Cardone vs 3 hrs a day
		const s = at('guys like alex') - 4, e = at('this is what weve'), tA = at('alex', s), tG = at('grant cardone'), tH = at('three hours a day');
		add({id: '32 cardone', s, e,shade: 'sides', safe: SAFE, r: (f) => (
			<>
				{([['hormozi', 'Alex Hormozi', 100, 170, -3, tA], ['grant_cardone', 'Grant Cardone', 330, 330, 3, tG]] as const).map(([slot, name, x, y, r, t]) => (
					<div key={slot} style={abs(x, y, {...glass, padding: 10, transform: `rotate(${r}deg)`, ...reveal(f, t, {y: 40, blur: 16, d: 18, s0: 0.96})})}>
						<Portrait slot={slot} name={name} w={240} h={300} />
						<div style={{padding: '10px 4px 0', font: `700 22px ${SANS}`, color: P.ink}}>{name}</div>
					</div>
				))}
				<div style={abs(1380, 400, {width: 420, ...glassDark, padding: '26px 30px', ...reveal(f, tH, {y: 24})})}>
					<div style={{display: 'flex', alignItems: 'center', gap: 18}}><IconClock size={46} stroke={1.5} /><span style={{font: `700 52px ${SANS}`, letterSpacing: '-0.03em'}}>3 hrs a day</span></div>
					<div style={{font: `italic 500 32px ${SERIF}`, color: HI, marginTop: 6, ...reveal(f, tH + 14, {y: 8})}}>making reels themselves</div>
				</div>
				<DrawLine d="M 1395 470 L 1785 452" p={lin(f, tH + 14, 8)} color="#fff" w={4} dot={false} />
			</>
		)});
	}
	{ // control the conversation / no one will ever know (on her)
		const s = at('content allows you') - 2, e = at('and unfortunately'), tC = at('control the conversation');
		add({id: '33 conversation', s, e, r: (f) => (
			<Phrase f={f} y={770} onVideo lines={[
				{segs: [S('content allows you to', s + 2)], size: VS, small: true},
				{segs: [S('control', tC), S('the conversation.', tC + 5, {serif: true})], size: 84, mt: 2},
			]} />
		)});
			const s2 = at('no one will ever know'), tE = at('ever know', s2), tD = at('if you cant dominate'), tM = at('it doesnt matter', tD), e2 = Math.min(at('so the point here') + 4, tM + 40);
			add({id: '34 no-one', s: s2, e: e2, r: (f) => {
				const sw = lin(f, tD - 2, 10);
				return (
					<>
						<div style={{position: 'absolute', inset: 0, opacity: 1 - sw, filter: sw > 0.01 ? `blur(${sw * 8}px)` : undefined}}>
							<Phrase f={f} y={760} onVideo lines={[
								{segs: [S('no one will', s2 + 1)], size: VS, small: true},
								{segs: [S('ever know.', tE, {serif: true})], size: 96, mt: -4},
							]} />
						</div>
						{f >= tD - 2 && <Phrase f={f} y={760} onVideo lines={[
							{segs: [S('if you can’t dominate that conversation,', tD)], size: VS, small: true},
							{segs: [S('it doesn’t matter.', tM, {serif: true})], size: 96, mt: -4},
						]} />}
					</>
				);
			}});
	}
	{ // A / B cards either side of her
		const tA = at('start posting something'), tB = at('if you already have'), s = tA - 10, e = at('and finally lesson');
		add({id: '35 a-or-b', s, e,shade: 'sides', safe: SAFE, r: (f) => (
			<>
				<OptCard f={f} t={tA} x={110} k="A" title="Start posting" sub="and be consistent" />
				<OptCard f={f} t={tB} x={1340} k="B" title="Amplify volume" sub="already consistent?" />
			</>
		)});
	}

	/* ============================== LESSON 4 ============================== */
	chapter(3, 'lesson number four');
	{ // ROI question -> give value (paper)
		const s = at('how do i make sure'), tAc = at('actually brings in', s), tR = at('roi', s), tV = at('give value'), e = Math.max(at('but theres a strategic'), tV + 34);
		add({id: '36 roi', s, e, fs: true, r: (f) => (
			<Ground f={f} s={s} e={e}>
				<Phrase f={f} y={230} lines={[
					{segs: [S('“How do I make sure my content', s + 1)], size: 60, weight: 600},
					{segs: [S('actually brings in an', tAc), S('ROI?”', tR, {serif: true})], size: 60, weight: 600, mt: 6},
				]} />
				<div style={abs(0, 520, {width: 1920, display: 'flex', justifyContent: 'center'})}><Label text="The answer" style={reveal(f, tV - 6, {y: 10})} /></div>
				<Phrase f={f} y={570} lines={[{segs: [S('Give value.', tV, {serif: true})], size: 140}]} />
			</Ground>
		)});
	}
	{ // Kylie / Rock / Conor (paper)
		const tK = at('kylie'), s = tK - 9, e = at('and look ironically'), tR = at('the rock'), tC = at('conor');
		add({id: '37 brands', s, e, fs: true, r: (f) => (
			<Ground f={f} s={s} e={e}>
				{([['kylie_jenner', 'Kylie Jenner', 'Forbes cover', tK, 200, -2], ['the_rock', 'The Rock', 'tequila', tR, 730, 1.5], ['conor_mcgregor', 'Conor McGregor', 'whiskey', tC, 1260, -1.5]] as const).map(([slot, name, tag, t, x, r]) => (
					<div key={slot} style={abs(x, 170, {...glass, padding: 12, transform: `rotate(${r}deg)`, ...reveal(f, t, {y: 60, blur: 18, d: 20, s0: 0.96})})}>
						<Portrait slot={slot} name={name} w={436} h={520} />
						<div style={{padding: '16px 6px 4px', display: 'flex', flexDirection: 'column', gap: 2}}>
							<span style={{font: `700 30px ${SANS}`, letterSpacing: '-0.02em'}}>{name}</span>
							<span style={{font: `italic 500 30px ${SERIF}`, color: P.acc}}>{tag}</span>
						</div>
					</div>
				))}
			</Ground>
		)});
	}
	{ // give for years -> ask -> $100M / $1B (paper)
		const s = at('each one of them delayed'), e = at('and thats only because'), tGive = at('they gave to their audience'), tYrs = at('for years'), tAsk = at('make an ask', tYrs), tM = at('hundred million'), tB = at('billion dollar', tM);
		// ON HER: the line sits under her first, then "years of giving" (left) and the valuation (right)
		add({id: '38 delay', s, e, shade: 'sides', safe: SAFE, rc: (f) => {
			const out = lin(f, tGive - 8, 12);
			return (
				<div style={{position: 'absolute', inset: 0, opacity: 1 - out, filter: out > 0.01 ? `blur(${out * 8}px)` : undefined}}>
					<Phrase f={f} y={760} onVideo lines={[
						{segs: [S('each one of them', s + 2)], size: VS, small: true},
						{segs: [S('delayed the ask.', s + 10, {serif: true})], size: VH},
					]} />
				</div>
			);
		}, r: (f) => {
			const nf = interpolate(f, [tGive, tYrs + 14], [0, 6], clamp);
			const big = f < tB - 3 ? '$100M' : '$1B';
			return (
				<>
					<div style={abs(110, 270, {width: 520, ...glassDark, padding: '28px 30px 30px', ...reveal(f, tGive - 4, {y: 30})})}>
						<Label text="Years of giving" color="rgba(255,255,255,.6)" size={20} />
						<div style={{display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginTop: 20}}>
							{Array.from({length: 6}, (_, i) => {
								const a = Math.min(1, Math.max(0, nf - i));
								return (
									<div key={i} style={{position: 'relative', height: 72, borderRadius: 16, border: '1.5px dashed rgba(255,255,255,.22)'}}>
										<div style={{position: 'absolute', inset: -1.5, borderRadius: 16, background: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.22)', display: 'grid', placeItems: 'center', font: `600 30px ${SANS}`, color: '#fff', opacity: a, transform: `scale(${0.9 + 0.1 * a})`}}>give</div>
									</div>
								);
							})}
						</div>
						<div style={{marginTop: 12, height: 84, borderRadius: 16, background: HI, color: P.ink, display: 'grid', placeItems: 'center', font: `italic 600 46px ${SERIF}`, ...reveal(f, tAsk, {y: 16, s0: 0.92})}}>then, ask.</div>
					</div>
					<div style={abs(1290, 330, {width: 520, ...glassDark, padding: '30px 34px 34px', textAlign: 'center', ...reveal(f, tM, {y: 30})})}>
						<Label text="When they finally asked" color="rgba(255,255,255,.6)" size={20} />
						<div style={{font: `800 132px ${SANS}`, letterSpacing: '-0.06em', lineHeight: 1, marginTop: 18, ...(f >= tB - 3 ? reveal(f, tB, {y: 14, blur: 10}) : {})}}>{big}</div>
						<div style={{font: `italic 500 46px ${SERIF}`, color: HI, marginTop: 8}}>valuation</div>
					</div>
				</>
			);
		}});
	}
	{ // 80/20 ON HER: donut left, split right
		const s = at('follow the 80'), e = endOf('always give more than you ask') + 16, tAl = at('always give more');
		add({id: '39 80-20', s, e, shade: 'sides', safe: SAFE, r: (f) => (
			<>
				<div style={abs(110, 250, {width: 520, height: 520, ...glassDark, display: 'grid', placeItems: 'center', ...reveal(f, s + 2, {y: 30, s0: 0.96})})}>
					<div style={{width: 600, height: 600, transform: 'scale(.76)'}}><Donut p={lin(f, s + 4, 26)} dark /></div>
				</div>
				<div style={abs(1290, 290, {width: 520, ...glassDark, padding: '32px 36px 34px', ...reveal(f, s + 8, {y: 30})})}>
					<div style={{display: 'flex', alignItems: 'baseline', gap: 20, ...reveal(f, s + 10)}}>
						<span style={{font: `800 104px ${SANS}`, letterSpacing: '-0.05em', color: HI, lineHeight: 1}}>80%</span>
						<span style={{font: `italic 500 64px ${SERIF}`}}>give</span>
					</div>
					<div style={{display: 'flex', alignItems: 'baseline', gap: 20, marginTop: 8, ...reveal(f, s + 18)}}>
						<span style={{font: `800 104px ${SANS}`, letterSpacing: '-0.05em', color: '#fff', lineHeight: 1}}>20%</span>
						<span style={{font: `italic 500 64px ${SERIF}`}}>ask</span>
					</div>
					<div style={{marginTop: 24, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,.12)', font: `italic 500 38px ${SERIF}`, color: HI, lineHeight: 1.15, ...reveal(f, tAl, {y: 12})}}>always give more<br />than you ask.</div>
				</div>
			</>
		)});
	}
	{ // every 4th/5th video = a real ask (paper)
		const s = at('then maybe every fourth'), e = at('although its worth'), t5 = at('fifth video'), tR = at('real ask');
		add({id: '40 thumbs', s, e, fs: true, r: (f) => (
			<Ground f={f} s={s} e={e}>
				<Phrase f={f} y={180} lines={[
					{segs: [S('then maybe every fourth or fifth video,', s + 2)], size: PS, small: true},
					{segs: [S('a real', tR - 4), S('ask.', tR, {serif: true})], size: 96, mt: 2},
				]} />
				{Array.from({length: 5}, (_, i) => {
					const lit = i === 4 && f >= t5;
					return (
						<div key={i} style={abs(160 + i * 330, 520, {...reveal(f, s + 6 + i * 3, {y: 24})})}>
							<div style={{width: 300, height: 170, borderRadius: 20, ...(lit ? {background: P.acc, color: '#fff', boxShadow: '0 20px 50px rgba(43,80,232,.35)'} : {...glass, color: P.ink}), display: 'grid', placeItems: 'center'}}><IconPlayerPlay size={56} stroke={1.5} /></div>
							<div style={{marginTop: 18, textAlign: 'center', font: `italic 500 40px ${SERIF}`, color: i === 4 ? P.acc : P.mute}}>{i === 4 ? 'ask' : 'give'}</div>
						</div>
					);
				})}
			</Ground>
		)});
	}
	{ // Hook -> Teach -> CTA struck, then CTAs injected (paper)
		const s = at('moving away from the traditional'), e = at('he said that this'), tH = at('heres the hook'), tT = at('heres the thing', tH), tC = at('heres the call'), tX = at('and instead'), tI = at('injecting ctas');
		const marks: [string, number, number][] = [['Follow', at('follow me or subscribe'), 0.16], ['Share', at('share this'), 0.38], ['Book', at('my book'), 0.6], ['Course', at('free course'), 0.82]];
		// the old framework gets struck on paper, then we go back to her and the CTAs are injected beside her
		const sw = tX + 38;
		add({id: '41a framework', s, e: sw, fs: true, r: (f) => <Inject f={f} s={s} tH={tH} tT={tT} tC={tC} tX={tX} tI={1e9} marks={[]} />});
		add({id: '41b inject', s: sw - 14, e, shade: 'sides', safe: SAFE, r: (f) => <InjectSide f={f} s={sw} tI={tI} marks={marks} />});
	}
	{ // put your audience first / content machine (on her)
			const s = at('put your audience first') - 2, tA = at('audience first', s), tO = at('obsess over', s), tS = at('serve them', tO), e = Math.max(at('rather than worrying') + 10, tS + 36);
			add({id: '42 audience', s, e, r: (f) => {
				const sw = lin(f, tO - 2, 10);
				return (
					<>
						<div style={{position: 'absolute', inset: 0, opacity: 1 - sw, filter: sw > 0.01 ? `blur(${sw * 8}px)` : undefined}}>
							<Phrase f={f} y={760} onVideo lines={[
								{segs: [S('put your', s + 2)], size: VS, small: true},
								{segs: [S('audience first.', tA, {serif: true})], size: 96, mt: -4},
							]} />
						</div>
						{f >= tO - 2 && <Phrase f={f} y={760} onVideo lines={[
							{segs: [S('obsess over how you can', tO)], size: VS, small: true},
							{segs: [S('serve them.', tS, {serif: true})], size: 96, mt: -4},
						]} />}
					</>
				);
			}});
		const s2 = at('from inconsistent posting') - 2, e2 = at('without you spending'), tM = at('content machine');
		add({id: '43 machine', s: s2, e: e2, r: (f) => (
			<Phrase f={f} y={770} onVideo lines={[
				{segs: [S('from inconsistent posting to a', s2 + 2)], size: VS, small: true},
				{segs: [S('content machine.', tM, {serif: true})], size: 100, mt: 0},
			]} />
		)});
	}

	/* ============================== RECAP / OUTRO ============================== */
	{ // recap: the whole roadmap with titles (paper)
		const s = at('so to recap'), e = at('be willing to put');
		const lit = [0, 1, 2, 3].map((i) => s + 14 + i * 20);
		add({id: '44 recap', s, e, fs: true, r: (f) => (
			<Ground f={f} s={s} e={e}>
				<Phrase f={f} y={210} lines={[
					{segs: [S('so to recap,', s + 2)], size: PS, small: true},
					{segs: [S('the four lessons', s + 8, {serif: true})], size: 104, mt: 2},
				]} />
				<Roadmap f={f} draw={lin(f, s + 6, 70)} lit={lit} titles />
			</Ground>
		)});
	}
	{ // subscribe (on her)
		const t = at('subscribe button'), s = t - 10, e = TOTAL;
		add({id: '45 subscribe', s, e, r: (f) => <Subscribe f={f} s={s} click={t + 6} />});
	}

	const HOLD: Record<string, number> = {
		'01 opening': 5, '02 roadmap': 26, '06 ferrari': 28, '07 expensive': 24, '10 quotes': 22, '11 oil-attention': 27,
		'13 apps': 20, '16 wells': 18, '17 best-time': 25, '18 timeline': 13, '21 fan-out': 14, '22 output': 6, '24 mrbeast': 26,
		'25a phase1': 24, '29 google-insta': 9, '33 conversation': 6, '34 no-one': 17, '36 roi': 12, '42 audience': 2,
	};
	L.forEach((x) => { x.e += HOLD[x.id] ?? 0; });
	L.forEach((x) => { if (!(x.e > x.s)) throw new Error(`scene ${x.id} has e<=s (${x.s}..${x.e})`); });
	return L.sort((a, b) => a.s - b.s);
}

/* ------------------------------------------------------------------ pieces */
const SpeakerCard: React.FC<{f: number; s: number; x: number; y: number; w: number; h: number}> = ({f, s, x, y, w, h}) => {
	const k = 1300 / 1080; // video scaled to 1300 px tall inside the card, face centred
	return (
		<div style={abs(x, y, {width: w, height: h, borderRadius: 30, overflow: 'hidden', ...glass, padding: 0, ...reveal(f, s + 2, {y: 40, blur: 16, d: 18, s0: 0.97})})}>
			<div style={{position: 'absolute', left: w / 2 - 1035 * k, top: 300 - 380 * k, width: 1920 * k, height: 1300}}>
				<OffthreadVideo muted src={staticFile('aroll.mp4')} style={{width: '100%', height: '100%'}} />
			</div>
		</div>
	);
};

/** minimal ink line-art sports car that draws on */
const CarLine: React.FC<{p: number}> = ({p}) => {
	const st = (d: number) => ({pathLength: 1, strokeDasharray: '1 1', strokeDashoffset: 1 - Math.min(1, Math.max(0, p * 1.4 - d))});
	return (
		<svg width={900} height={450} viewBox="0 0 760 380" fill="none" stroke={P.ink} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
			<ellipse cx="380" cy="334" rx="320" ry="10" fill="rgba(20,20,20,.06)" stroke="none" opacity={p} />
			<path {...st(0)} d="M60 270 C 70 220, 120 205, 190 198 L 280 150 C 330 125, 440 120, 500 140 L 590 190 C 650 196, 700 210, 712 250 L 716 285 C 716 300, 700 305, 690 305 L 650 305 M 150 305 L 80 305 C 66 305, 58 295, 60 270 Z" />
			<path {...st(0.15)} d="M300 158 C 340 140, 430 138, 480 152 L 545 192 L 285 196 Z" />
			<path {...st(0.25)} d="M260 305 L 540 305 M 90 255 L 200 250 M 600 232 L 700 240" />
			{[200, 600].map((cx, i) => (
				<g key={cx}>
					<circle {...st(0.3 + i * 0.05)} cx={cx} cy={300} r={52} />
					<circle {...st(0.4 + i * 0.05)} cx={cx} cy={300} r={22} stroke={P.acc} />
				</g>
			))}
		</svg>
	);
};

/** semicircle engine gauge, p = 0..1 */
const Gauge: React.FC<{p: number}> = ({p}) => {
	const R = 120, a = Math.PI * (1 - p);
	return (
		<div style={{display: 'flex', alignItems: 'flex-end', gap: 30}}>
			<svg width={280} height={150} viewBox="-140 -130 280 150">
				<path d={`M ${-R} 0 A ${R} ${R} 0 0 1 ${R} 0`} fill="none" stroke="rgba(20,20,20,.1)" strokeWidth={16} strokeLinecap="round" />
				<path d={`M ${-R} 0 A ${R} ${R} 0 0 1 ${R} 0`} fill="none" stroke={P.acc} strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
				<line x1={0} y1={0} x2={Math.cos(a) * (R - 34)} y2={-Math.sin(a) * (R - 34)} stroke={P.ink} strokeWidth={4} strokeLinecap="round" />
				<circle r={9} fill={P.ink} />
			</svg>
			<div style={{paddingBottom: 6}}>
				<div style={{font: `800 64px ${SANS}`, letterSpacing: '-0.05em', lineHeight: 1}}>{Math.round(p * 100)}%</div>
				<div style={{font: `italic 400 30px ${SERIF}`, color: P.mute}}>of the engine</div>
			</div>
		</div>
	);
};

/** ink graph: glowing line + ball climbing through three stats */
const Results: React.FC<{f: number; s: number; e: number; keys: number[]}> = ({f, s, e, keys}) => {
	const pts: [number, number][] = [[170, 900], [560, 700], [1000, 520], [1440, 300]];
	let seg = 0, u = 0;
	for (let k = 0; k < 3; k++) {
		const a = keys[k], b = keys[k + 1] - 1;
		if (f >= a) { seg = k; u = lin(f, a, Math.max(6, b - a)); }
	}
	const [x0, y0] = pts[seg], [x1, y1] = pts[seg + 1];
	const hx = x0 + (x1 - x0) * u, hy = y0 + (y1 - y0) * u;
	const poly = [...pts.slice(0, seg + 1), [hx, hy]].map((p) => p.join(' ')).join(' L ');
	const stat = (t: number, x: number, y: number, big: string, small: string) => (
		<div style={abs(x, y, {...reveal(f, t, {y: 18})})}>
			<div style={{font: `800 92px ${SANS}`, letterSpacing: '-0.05em', lineHeight: 1}}>{big}</div>
			<div style={{font: `italic 500 38px ${SERIF}`, color: HI, marginTop: 6}}>{small}</div>
		</div>
	);
	return (
		<Ground f={f} s={s} e={e} tone="ink">
			<div style={abs(170, 140)}><Label text="What organic content did for us" color="rgba(255,255,255,.5)" style={reveal(f, s + 4)} /></div>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<defs><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7" /></filter></defs>
				<line x1={170} y1={900} x2={1760} y2={900} stroke="rgba(255,255,255,.22)" strokeWidth={1.5} />
				<path d={`M ${poly}`} fill="none" stroke={P.acc} strokeWidth={9} opacity={0.6} filter="url(#glow)" strokeLinejoin="round" />
				<path d={`M ${poly}`} fill="none" stroke="#7d97ff" strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />
				{pts.slice(1, seg + (u > 0.98 ? 2 : 1)).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#fff" />)}
				<circle cx={hx} cy={hy} r={26} fill={P.acc} opacity={0.35} filter="url(#glow)" />
				<circle cx={hx} cy={hy} r={11} fill="#9fb2ff" />
			</svg>
			{stat(keys[1], 600, 730, '50×', 'return on cold email')}
			{stat(keys[2], 1040, 550, '$500K+', 'annual run rate')}
			{stat(keys[3], 1480, 330, '< 200', 'subscribers on YouTube')}
		</Ground>
	);
};

/** chapter: camera glides along the roadmap to node n and zooms; title sets beside it */
export const ChapterP: React.FC<{f: number; s: number; e: number; n: number}> = ({f, s, e, n}) => {
	const fromX = n === 0 ? -120 : RX[n - 1];
	const p = lin(f, s, 34);
	const cx = fromX + (RX[n] - fromX) * p;
	const Z = 1 + 0.75 * lin(f, s + 4, 34);
	const lit = RX.map((_, i) => (i < n ? -999 : i === n ? s + 28 : 1e9));
	const [a, b] = TITLES[n];
	const tt = s + 34;
	return (
		<Ground f={f} s={s} e={e} push={0.01}>
			<div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${470 - cx * Z}px, ${540 - RY * Z}px) scale(${Z})`}}>
				<Roadmap f={f} draw={Math.min(1, (cx + 400) / 2720)} lit={lit} labels={1 - lin(f, s + 14, 10)} only={n} others={1 - lin(f, s + 14, 12)} />
			</div>
			<div style={abs(560, 452)}><Label text={`Lesson 0${n + 1}`} color={P.acc} style={reveal(f, tt, {y: 12})} /></div>
			<Phrase f={f} x={556} y={490} w={1300} align="left" lines={[{segs: [S(a, tt + 3), S(b, tt + 3 + a.split(' ').length * 2 + 2, {serif: true})], size: 92}]} />
		</Ground>
	);
};

/** white glass app chip on video */
const AppChip: React.FC<{f: number; t: number; x: number; y: number; I: React.FC<any>; label: string}> = ({f, t, x, y, I, label}) => (
	<div style={abs(x, y, {display: 'flex', alignItems: 'center', gap: 20, ...glass, background: 'rgba(255,255,255,.86)', padding: '20px 34px 20px 22px', color: P.ink, ...reveal(f, t, {y: 24, s0: 0.95})})}>
		<div style={{width: 76, height: 76, borderRadius: 20, background: P.ink, color: '#fff', display: 'grid', placeItems: 'center'}}><I size={44} stroke={1.6} /></div>
		<span style={{font: `600 44px ${SANS}`, letterSpacing: '-0.03em'}}>{label}</span>
	</div>
);

/** ink line-art pumpjack, beam nods */
const Pumpjack: React.FC<{f: number; ph: number; sc?: number}> = ({f, ph, sc = 1}) => {
	const a = Math.sin((f + ph) / 9) * 10;
	const dy = 110 * Math.sin((a * Math.PI) / 180);
	return (
		<svg width={340 * sc} height={300 * sc} viewBox="0 0 340 300" fill="none" stroke={P.ink} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
			<path d="M20 296 L320 296" stroke="rgba(20,20,20,.35)" />
			<path d="M150 296 L175 120 L200 296 M158 230 L192 230" />
			<g transform={`rotate(${a} 175 120)`}>
				<path d="M40 120 L285 120" strokeWidth={5} />
				<path d="M285 98 C 312 104, 312 140, 285 146 Z" fill={P.paper} />
				<rect x={42} y={128} width={36} height={26} rx={4} />
			</g>
			<path d={`M300 ${146 + dy} L300 296`} stroke={P.acc} />
			<circle cx={60} cy={250} r={28} />
			<path d={`M60 250 L60 ${154 - dy * 0.9}`} />
		</svg>
	);
};

/** pie drawn in hairlines, sliced into n pieces */
const PieLines: React.FC<{r: number; n: number}> = ({r, n}) => {
	const k = Math.floor(n);
	return (
		<svg width={r * 2 + 20} height={r * 2 + 20} viewBox={`${-r - 10} ${-r - 10} ${r * 2 + 20} ${r * 2 + 20}`}>
			<circle r={r} fill="rgba(255,255,255,.65)" stroke={P.ink} strokeWidth={2.4} />
			{Array.from({length: k}, (_, i) => {
				const a = (i / k) * Math.PI * 2 - Math.PI / 2;
				return <line key={i} x1={0} y1={0} x2={Math.cos(a) * r} y2={Math.sin(a) * r} stroke={P.ink} strokeWidth={1.6} opacity={0.75} />;
			})}
			<path d={`M0 0 L0 ${-r} A ${r} ${r} 0 0 1 ${Math.cos(Math.PI * 2 / Math.max(3, k) - Math.PI / 2) * r} ${Math.sin(Math.PI * 2 / Math.max(3, k) - Math.PI / 2) * r} Z`} fill={P.acc} opacity={0.85} />
			<circle r={5} fill={P.ink} />
		</svg>
	);
};

/** white glass URL card beside her */
const UrlCard: React.FC<{f: number; s: number}> = ({f, s}) => (
	<div style={abs(1300, 360, {width: 560, ...glass, background: 'rgba(255,255,255,.88)', padding: '30px 34px', color: P.ink, ...reveal(f, s + 3, {y: 30, s0: 0.96})})}>
		<Label text="Free training" color={P.acc} />
		<div style={{font: `600 40px ${SANS}`, letterSpacing: '-0.03em', marginTop: 16, lineHeight: 1.1}}>get.sandboxcreative.com</div>
		<div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4}}>
			<span style={{font: `italic 500 56px ${SERIF}`, color: P.acc}}>/learn</span>
			<div style={{width: 64, height: 64, borderRadius: '50%', background: P.ink, color: '#fff', display: 'grid', placeItems: 'center', font: `500 34px ${SANS}`}}>→</div>
		</div>
	</div>
);

/** two-phase board (paper) */
const PhaseBoard: React.FC<{f: number; s: number; active: 1 | 2; t1: number[]; t2: number[]}> = ({f, s, active, t1, t2}) => {
	const col = (k: 1 | 2, x: number, title: string, items: string[], ts: number[]) => {
		const on = active === k;
		return (
			<div style={abs(x, 330, {width: 700, ...glass, padding: '36px 44px', opacity: on ? 1 : 0.42, ...(on ? {outline: `2px solid ${P.acc}`} : {}), ...reveal(f, s + (k === 1 ? 4 : 8), {y: 30})})}>
				<Label text={`Phase 0${k}`} color={on ? P.acc : P.mute} />
				<div style={{font: `italic 500 84px ${SERIF}`, color: on ? P.acc : P.ink, lineHeight: 1.1, marginTop: 6}}>{title}</div>
				<div style={{marginTop: 18}}>
					{items.map((it, i) => (
						<div key={it} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 0', borderTop: '1px solid rgba(20,20,20,.07)', ...(ts.length ? reveal(f, ts[i], {x: -14, y: 0}) : {opacity: 0})}}>
							<div style={{width: 10, height: 10, borderRadius: '50%', background: on ? P.acc : P.mute}} />
							<span style={{font: `500 38px ${SANS}`, letterSpacing: '-0.02em'}}>{it}</span>
						</div>
					))}
				</div>
			</div>
		);
	};
	return (
		<Ground f={f} s={s} e={s + 10000}>
			<div style={abs(0, 170, {width: 1920, display: 'flex', justifyContent: 'center'})}><Label text="Two phases of content" style={reveal(f, s + 2, {y: 10})} /></div>
			{col(1, 220, 'Consistency', ['Lead nurturing', 'Fuel for your sales team', 'The doors are still open'], t1)}
			{col(2, 1000, 'Volume', ['Client acquisition', '10× the output', 'A content machine'], t2)}
		</Ground>
	);
};

/** smoked-glass list beside her */
const SideList: React.FC<{f: number; x: number; title: string; tTitle: number; icon?: React.FC<any>; items: [number, string, React.FC<any>?][]}> = ({f, x, title, tTitle, icon, items}) => (
	<div style={abs(x, 280, {width: 520, whiteSpace: 'nowrap', ...glassDark, padding: '28px 32px 12px', ...reveal(f, tTitle, {y: 30})})}>
		<Label text={title} color="rgba(255,255,255,.6)" size={20} />
		<div style={{marginTop: 12}}>
			{items.map(([t, label, I0]) => {
				const I = I0 || icon!;
				return (
					<div key={label} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '20px 0', borderTop: '1px solid rgba(255,255,255,.1)', ...reveal(f, t, {x: 16, y: 0})}}>
						<div style={{width: 52, height: 52, borderRadius: '50%', background: HI, color: P.ink, display: 'grid', placeItems: 'center'}}><I size={28} stroke={2} /></div>
						<span style={{font: `600 40px ${SANS}`, letterSpacing: '-0.02em'}}>{label}</span>
					</div>
				);
			})}
		</div>
	</div>
);

/** google search -> instagram profile -> grandma post (paper) */
const GoogleInsta: React.FC<{f: number; s: number; tI: number; tG: number; t6: number; tMo: number}> = ({f, s, tI, tG, t6, tMo}) => {
	const q = 'your business name';
	const n = Math.floor(interpolate(f, [s + 4, s + 4 + q.length], [0, q.length], clamp));
	const c = lin(f, tG - 2, 12);
	return (
		<Ground f={f} s={s} e={s + 10000}>
			<div style={abs(150, 330, {width: 720, ...glass, padding: 40, ...reveal(f, s + 2, {y: 30})})}>
				<div style={{font: `600 64px ${SANS}`, letterSpacing: '-0.03em', marginBottom: 26}}>{[['G', '#4285F4'], ['o', '#EA4335'], ['o', '#FBBC05'], ['g', '#4285F4'], ['l', '#34A853'], ['e', '#EA4335']].map(([ch, col], i) => <span key={i} style={{color: col}}>{ch}</span>)}</div>
				<div style={{background: '#fff', border: '1px solid rgba(20,20,20,.1)', borderRadius: 40, padding: '18px 26px', font: `400 36px ${SANS}`, display: 'flex', gap: 16, alignItems: 'center', color: P.ink}}>
					<IconSearch size={36} stroke={1.6} color={P.mute} />{q.slice(0, n)}<span style={{width: 2, height: 40, background: P.ink, opacity: Math.floor(f / 6) % 2}} />
				</div>
			</div>
			<div style={abs(1010, 150, {width: 700, ...glass, padding: 28, color: P.ink, ...reveal(f, tI, {y: 30})})}>
				<div style={{display: 'flex', gap: 20, alignItems: 'center', height: 96, marginBottom: 20}}>
					<div style={{width: 96, height: 96, borderRadius: '50%', background: 'linear-gradient(45deg,#feda75,#d62976,#4f5bd5)', padding: 4, boxSizing: 'border-box'}}><div style={{width: '100%', height: '100%', borderRadius: '50%', background: P.paper2, border: '3px solid #fff', boxSizing: 'border-box'}} /></div>
					<div style={{font: `600 36px ${SANS}`, letterSpacing: '-0.02em'}}>yourbusiness</div>
					<div style={{marginLeft: 'auto'}}><IconBrandInstagram size={44} stroke={1.5} /></div>
				</div>
				<div style={{display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8}}>
					{Array.from({length: 6}, (_, i) => (
						<div key={i} style={{aspectRatio: '1', borderRadius: 8, overflow: 'hidden', background: 'rgba(20,20,20,.06)', ...reveal(f, tI + 3 + i * 2, {y: 8, blur: 6})}}>
							{has(`ig${i}.jpg`) && <Img src={staticFile(`assets/ig${i}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: i ? 'saturate(.85)' : undefined}} />}
						</div>
					))}
				</div>
			</div>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><ellipse cx={1142} cy={404} rx={140} ry={132} stroke={P.acc} strokeWidth={4} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - c} transform="rotate(-8 1142 404)" /></svg>
			<div style={abs(1010, 52, {font: `italic 500 52px ${SERIF}`, color: P.acc, whiteSpace: 'nowrap', ...reveal(f, t6, {y: 14})})}>six months ago</div>
			<div style={abs(1010, 820, {font: `500 40px ${SANS}`, color: P.ink2, ...reveal(f, tMo, {y: 12})})}>they’re moving on.</div>
		</Ground>
	);
};

/** A / B option card beside her */
const OptCard: React.FC<{f: number; t: number; x: number; k: string; title: string; sub: string}> = ({f, t, x, k, title, sub}) => (
	<div style={abs(x, 330, {width: 470, ...glassDark, padding: '30px 34px', ...reveal(f, t, {y: 30})})}>
		<div style={{width: 64, height: 64, borderRadius: '50%', background: HI, color: P.ink, display: 'grid', placeItems: 'center', font: `italic 600 40px ${SERIF}`}}>{k}</div>
		<div style={{font: `700 52px ${SANS}`, letterSpacing: '-0.03em', marginTop: 20, lineHeight: 1.1}}>{title}</div>
		<div style={{font: `italic 500 36px ${SERIF}`, color: HI, marginTop: 6}}>{sub}</div>
	</div>
);

/** 80/20 donut */
const Donut: React.FC<{p: number; dark?: boolean}> = ({p, dark}) => {
	const R = 230, C = 2 * Math.PI * R;
	return (
		<svg width={600} height={600} viewBox="-300 -300 600 600">
			<circle r={R} fill="none" stroke={dark ? 'rgba(255,255,255,.1)' : 'rgba(20,20,20,.08)'} strokeWidth={64} />
			<circle r={R} fill="none" stroke={dark ? '#fff' : P.ink} strokeWidth={64} strokeDasharray={`${C * 0.2 * p} ${C}`} strokeDashoffset={-C * 0.8 * p} transform="rotate(-90)" />
			<circle r={R} fill="none" stroke={dark ? HI : P.acc} strokeWidth={64} strokeDasharray={`${Math.max(0, C * 0.8 * p - 6)} ${C}`} transform="rotate(-90)" />
		</svg>
	);
};

/** ON HER: "CTAs injected throughout" left; a long-form video bar right with each CTA dropping in on cue */
const InjectSide: React.FC<{f: number; s: number; tI: number; marks: [string, number, number][]}> = ({f, s, tI, marks}) => {
	const X = 1290, Y = 220, W = 520, H = 560, BX = 64, B0 = 128, BL = H - B0 - 48;
	const draw = lin(f, s + 2, 40);
	return (
		<>
			<div style={abs(110, 330, {width: 520, height: 340, ...glassDark, ...reveal(f, Math.min(s, tI - 6), {y: 30})})} />
			<div style={abs(150, 366)}><Label text="Alex’s method" color="rgba(255,255,255,.6)" size={20} style={reveal(f, Math.min(s, tI - 6) + 2, {y: 10})} /></div>
			<Phrase f={f} x={150} y={410} w={460} align="left" onVideo lines={[
				{segs: [S('CTAs', tI)], size: 64, weight: 700},
				{segs: [S('injected', tI + 3, {serif: true})], size: 80, mt: 8},
				{segs: [S('throughout.', tI + 7)], size: 56, weight: 600, mt: 20},
			]} />
			<div style={abs(X, Y, {width: W, height: H, ...glassDark, ...reveal(f, s, {y: 30})})}>
				<div style={abs(34, 30, {display: 'flex', alignItems: 'center', gap: 16})}>
					<div style={{width: 44, height: 44, borderRadius: '50%', background: HI, color: P.ink, display: 'grid', placeItems: 'center'}}><IconPlayerPlay size={20} stroke={2} fill={P.ink} style={{marginLeft: 3}} /></div>
					<Label text="One long-form video" color="rgba(255,255,255,.75)" size={20} />
				</div>
				<div style={abs(34, 98, {width: W - 68, height: 1, background: 'rgba(255,255,255,.12)'})} />
				<div style={abs(BX - 2, B0, {width: 4, height: BL, borderRadius: 2, background: 'rgba(255,255,255,.12)'})} />
				<div style={abs(BX - 2, B0, {width: 4, height: BL * draw, borderRadius: 2, background: HI})} />
				{marks.map(([lab, t, p], i) => (
					<div key={lab} style={abs(BX - 11, B0 + BL * p - 32, {width: W - 34 - (BX - 11), height: 64, display: 'flex', alignItems: 'center', gap: 24, ...reveal(f, t, {x: 18, y: 0})})}>
						<div style={{flex: 'none', width: 22, height: 22, borderRadius: '50%', background: HI, boxShadow: '0 0 0 7px rgba(255,212,92,.16)'}} />
						<div style={{flex: 1, height: 64, padding: '0 22px', borderRadius: 14, background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.14)', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
							<span style={{font: `italic 500 40px ${SERIF}`, color: HI, whiteSpace: 'nowrap'}}>{lab}</span>
							<span style={{font: `600 17px ${SANS}`, letterSpacing: '0.12em', color: 'rgba(255,255,255,.4)'}}>{`CTA 0${i + 1}`}</span>
						</div>
					</div>
				))}
			</div>
		</>
	);
};

/** Hook -> Teach -> CTA struck; then CTAs injected along a timeline (paper) */
const Inject: React.FC<{f: number; s: number; tH: number; tT: number; tC: number; tX: number; tI: number; marks: [string, number, number][]}> = ({f, s, tH, tT, tC, tX, tI, marks}) => {
	const sw = lin(f, tI - 6, 8);
	return (
		<Ground f={f} s={s} e={s + 10000}>
			<div style={{position: 'absolute', inset: 0, opacity: 1 - sw, filter: sw > 0.01 ? `blur(${sw * 10}px)` : undefined}}>
				<div style={abs(0, 230, {width: 1920, display: 'flex', justifyContent: 'center'})}><Label text="The traditional framework" style={reveal(f, s + 2, {y: 10})} /></div>
				<div style={abs(0, 420, {width: 1920, display: 'flex', justifyContent: 'center', gap: 28, alignItems: 'center'})}>
					{([['Hook', tH], ['Teach', tT], ['CTA', tC]] as const).map(([t, tt], i) => (
						<React.Fragment key={t}>
							{i > 0 && <span style={{font: `400 48px ${SANS}`, color: P.mute, ...reveal(f, tt - 2, {y: 0, x: -10})}}>→</span>}
							<span style={{...glass, padding: '22px 48px', font: `600 56px ${SANS}`, letterSpacing: '-0.03em', ...reveal(f, tt, {y: 20})}}>{t}</span>
						</React.Fragment>
					))}
				</div>
				<DrawLine d="M 520 480 L 1400 470" p={lin(f, tX, 10)} color={P.acc} w={5} dot={false} />
			</div>
			{f >= tI - 6 && <>
				<Phrase f={f} y={200} lines={[{segs: [S('CTAs', tI), S('injected', tI + 3, {serif: true}), S('throughout', tI + 7)], size: 92}]} />
				<div style={abs(170, 700, {width: 1580, height: 3, background: 'rgba(20,20,20,.12)', ...reveal(f, tI + 2, {y: 0})})} />
				<div style={abs(170, 699, {width: 1580 * lin(f, tI + 2, 50), height: 5, borderRadius: 3, background: P.acc})} />
				{marks.map(([lab, t, p]) => (
					<div key={lab} style={abs(170 + 1580 * p - 100, 470, {width: 200, textAlign: 'center', ...reveal(f, t, {y: 20})})}>
						<div style={{...glass, borderRadius: 18, padding: '16px 0', font: `italic 500 44px ${SERIF}`, color: P.acc}}>{lab}</div>
						<div style={{width: 2, height: 120, background: P.acc, margin: '0 auto'}} />
						<div style={{width: 16, height: 16, borderRadius: '50%', background: P.acc, margin: '-8px auto 0'}} />
					</div>
				))}
			</>}
		</Ground>
	);
};

/** subscribe pill under her, with a cursor click */
const Subscribe: React.FC<{f: number; s: number; click: number}> = ({f, s, click}) => {
	const done = f >= click;
	const cur = lin(f, s + 4, click - s - 4);
	const press = f >= click && f < click + 4 ? 0.95 : 1;
	return (
		<div style={abs(0, 820, {width: 1920, display: 'flex', justifyContent: 'center', ...reveal(f, s + 2, {y: 30})})}>
			<div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 18, padding: '22px 44px', borderRadius: 999, transform: `scale(${press})`, ...(done ? {background: P.ink, color: '#fff', border: '1px solid rgba(255,255,255,.2)'} : {...glass, background: 'rgba(255,255,255,.9)', borderRadius: 999, color: P.ink})}}>
				<IconBell size={40} stroke={1.6} color={done ? HI : P.ink} />
				<span style={{font: `600 46px ${SANS}`, letterSpacing: '-0.02em'}}>{done ? 'Subscribed' : 'Subscribe'}</span>
				<div style={{position: 'absolute', left: 260 + 140 * (1 - cur), top: 60 + 90 * (1 - cur), color: '#fff', filter: 'drop-shadow(0 3px 6px rgba(0,0,0,.45))', opacity: lin(f, s + 4, 6)}}><IconPointer size={56} stroke={1.6} fill="#fff" color={P.ink} /></div>
			</div>
		</div>
	);
};
