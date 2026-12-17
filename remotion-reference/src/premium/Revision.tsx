// Dec 9 revision of Training Take 2 (reviewer's Loom + user notes): a b-roll layer on top of the PREMIUM_v3 edit.
// House style unchanged (Inter + Playfair, gold on video, same scene wrapper/transitions). Inserted footage is
// black and white so the colour text reads; every insert keys off her words in timing.json.
// The scene list = buildPremium() with some scenes swapped and some added; PremiumRev renders it with the same
// wrapper as Premium, so frames outside the changes are identical to the final. Patches = frame ranges of this
// composition that the user lays on V2 over PREMIUM_v3.mp4 in Premiere (see renders/patches/DROP_LIST.md).
import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {IconCode, IconCoin, IconHammer, IconVideo} from '@tabler/icons-react';
import {at} from '../timing';
import {buildPremium, PScene} from './scenes';
import {AROLL_TRANSFORM} from './Sample';
import {abs, glassDark, HI, Label, lin, Phrase, reveal, SANS, SERIF, sp} from './kit';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const S = (text: string, t: number, o: {serif?: boolean} = {}) => ({text, t, ...o});
const TS = '0 2px 30px rgba(0,0,0,.5), 0 1px 3px rgba(0,0,0,.35)';

/* ------------------------------------------------------------------ b-roll primitives */
type Shot = {src: string; a: number; b: number; pos?: string; z0?: number; z1?: number};
/** one clip from public/broll, playing from its first frame at `a`, slow push-in across the shot */
const ShotV: React.FC<{f: number; sh: Shot}> = ({f, sh}) => {
	const z = interpolate(f, [sh.a, sh.b], [sh.z0 ?? 1, sh.z1 ?? 1.05], clamp);
	return (
		<Sequence from={sh.a} durationInFrames={sh.b - sh.a}>
			<AbsoluteFill style={{transform: `scale(${z})`}}>
				<OffthreadVideo muted src={staticFile(`broll/${sh.src}.mp4`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: sh.pos ?? '50% 50%'}} />
			</AbsoluteFill>
		</Sequence>
	);
};
const Shots: React.FC<{f: number; shots: Shot[]}> = ({f, shots}) => <>{shots.map((sh) => <ShotV key={sh.src + sh.a} f={f} sh={sh} />)}</>;
/** hard-cut sequence of clips filling [s, e): cuts at the given frames */
const seq = (s: number, e: number, srcs: string[], cuts: number[] = []): Shot[] => {
	const pts = [s, ...cuts, e];
	return srcs.map((src, i) => ({src, a: pts[i], b: pts[i + 1]}));
};
const Scrim: React.FC<{css: string}> = ({css}) => <AbsoluteFill style={{background: css}} />;
const BOTTOM = 'linear-gradient(180deg, rgba(0,0,0,0) 38%, rgba(0,0,0,.72) 100%)';
const RIGHT = 'linear-gradient(90deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.7) 100%)';

/** plain full-screen b-roll insert (no text) */
const broll = (id: string, s: number, e: number, srcs: string[], cuts: number[] = []): PScene =>
	({id, s, e, fs: true, r: (f) => <AbsoluteFill style={{background: '#000'}}><Shots f={f} shots={seq(s, e, srcs, cuts)} /></AbsoluteFill>});

/* ------------------------------------------------------------------ the revision */
export function buildRevision(): PScene[] {
	const base = buildPremium();
	const get = (id: string) => {
		const x = base.find((y) => y.id === id);
		if (!x) throw new Error(`revision: no scene ${id}`);
		return x;
	};
	const swap = new Map<string, PScene>();
	const add: PScene[] = [];

	/* P01 — 1:12–1:35: Hormozi changed his mind, the two quotes on him, his epiphany, oil vs attention on real footage */
	const ch1 = get('ch1'), q = get('10 quotes'), oa = get('11 oil-attention');
	add.push(broll('r10a hormozi-change', ch1.e - 2, q.s, ['h_change']));
	{
		const {s, e} = q, t2 = at('screw content', s), tR = at('just rich'), tA = at('just run ads', s);
		swap.set('10 quotes', {id: '10 quotes', s, e, fs: true, r: (f) => {
			const sw = f >= t2 - 2 ? 1 : 0; // hard swap to the second quote
			return (
				<AbsoluteFill style={{background: '#000'}}>
					<Shots f={f} shots={[{src: 'h_quote', a: s, b: e + 1}]} />
					<Scrim css={RIGHT} />
					<div style={{position: 'absolute', inset: 0, opacity: 1 - sw}}>
						<Phrase f={f} x={1230} w={660} y={360} align="left" onVideo lines={[
							{segs: [S('“I don’t want to be known,', s + 3)], size: 44, small: true},
							{segs: [S('just rich.”', tR, {serif: true})], size: 118, mt: 12},
						]} />
					</div>
					{f >= t2 - 2 && <Phrase f={f} x={1230} w={660} y={360} align="left" onVideo lines={[
						{segs: [S('“Screw content,', t2 - 2)], size: 44, small: true},
						{segs: [S('just run ads.”', tA, {serif: true})], size: 106, mt: 12},
					]} />}
					<div style={abs(1232, 560, {display: 'flex', alignItems: 'center', gap: 16, ...reveal(f, tR + 8, {y: 10})})}>
						<div style={{width: 36, height: 2, background: 'rgba(255,255,255,.6)'}} />
						<Label text="Alex Hormozi, in the past" color="rgba(255,255,255,.72)" />
					</div>
				</AbsoluteFill>
			);
		}});
	}
	add.push(broll('r11a epiphany', at('he recently walked') - 3, oa.s, ['h_side']));
	{
		const {s, e} = oa, tO = at('oil', s), tT = at('this centurys'), tA = at('attention', tT);
		const side = (f: number, x: number, t: number, src: string, label: string, word: string, tw: number, dim?: number) => {
			const o = f >= t - 2 ? 1 : 0; // hard cut in, a beat before the word
			return (
				<div style={abs(x, 0, {width: 960, height: 1080, overflow: 'hidden', opacity: o})}>
					<Shots f={f} shots={[{src, a: Math.min(s, t - 4), b: e + 1}]} />
					<Scrim css="radial-gradient(900px 600px at 50% 52%, rgba(0,0,0,.45), rgba(0,0,0,.2) 70%)" />
					<div style={abs(0, 420, {width: 960, display: 'flex', justifyContent: 'center'})}><Label text={label} color="rgba(255,255,255,.8)" style={reveal(f, t + 2, {y: 10})} /></div>
					<Phrase f={f} w={960} y={468} onVideo dimFrom={dim} lines={[{segs: [S(word, tw, {serif: true})], size: 138}]} />
				</div>
			);
		};
		swap.set('11 oil-attention', {id: '11 oil-attention', s, e, fs: true, r: (f) => (
			<AbsoluteFill style={{background: '#000'}}>
				{side(f, 0, s + 2, 'oil_sunset', 'Last century', 'oil.', tO, tA)}
				{side(f, 960, tT, 'ph_crowd', 'This century', 'attention.', tA)}
				<div style={abs(959, 0, {width: 2, height: 1080, background: 'rgba(255,255,255,.35)', opacity: f >= tT - 2 ? 1 : 0})} />
			</AbsoluteFill>
		)});
	}

	/* P02 — 1:38–2:01: oil b-roll on "wealthiest names were created on oil…", then people glued to their phones */
	{
		const s = at('and last centurys wealthiest') + 2, e = at('and today that resource');
		add.push(broll('r12a oil', s, e, ['oil_aerial', 'oil_jack', 'oil_fields'], [at('because back then'), at('it was hard to get')]));
		const s2 = at('peoples attention spans') - 2, e2 = get('13 apps').s;
		add.push(broll('r12b phones', s2, e2, ['ph_street', 'ph_group', 'yt_scroll'], [at('everyone is absolutely') - 2, at('and on their phones') - 2]));
	}
	/* P03 — 2:17: "they don't have a second phone…" */
	add.push(broll('r14a second-phone', at('they dont have a second') - 2, at('so all this to say'), ['yt_night']));

	/* P04 — 3:15–3:32: Naval full screen, the four types of leverage on top */
	{
		const lv = get('20 leverage'), {s, e} = lv, tN = at('naval'), tL = at('labor'), tC = at('capital'), tS = at('software'), tM = at('then theres media');
		const rows: [React.FC<any>, string, number][] = [[IconHammer, 'Labor', tL], [IconCoin, 'Capital', tC], [IconCode, 'Software', tS], [IconVideo, 'Media', tM]];
		const cut = s + 175;
		swap.set('20 leverage', {id: '20 leverage', s, e, fs: true, r: (f) => (
			<AbsoluteFill style={{background: '#000'}}>
				<Shots f={f} shots={[{src: 'naval_close', a: s, b: cut}, {src: 'naval_wide', a: cut, b: e + 1}]} />
				<Scrim css="linear-gradient(90deg, rgba(0,0,0,.72) 0%, rgba(0,0,0,.45) 30%, rgba(0,0,0,0) 52%)" />
				<div style={abs(110, 110, {color: '#fff', textShadow: TS, ...reveal(f, tN, {y: 20})})}>
					<div style={{font: `600 30px ${SANS}`, letterSpacing: '-0.01em', color: 'rgba(255,255,255,.88)'}}>The Almanack of</div>
					<div style={{font: `italic 500 64px ${SERIF}`, color: HI, lineHeight: 1.05}}>Naval Ravikant</div>
				</div>
				<div style={abs(110, 290, {width: 520, ...glassDark, padding: '32px 36px 16px', ...reveal(f, tL - 6, {y: 30})})}>
					<Label text="Four types of leverage" color="rgba(255,255,255,.7)" size={22} />
					{rows.map(([I, l, t]) => {
						const media = l === 'Media', dim = !media && f >= tM + 2 ? 0.38 : 1;
						return (
							<div key={l} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '20px 0', borderTop: '1px solid rgba(255,255,255,.1)', marginTop: l === 'Labor' ? 16 : 0, opacity: dim, ...reveal(f, t, {x: 16, y: 0})}}>
								<I size={40} stroke={1.6} color={media ? HI : '#fff'} />
								<span style={media ? {font: `italic 500 60px ${SERIF}`, color: HI} : {font: `600 48px ${SANS}`, letterSpacing: '-0.02em', color: '#fff'}}>{l}</span>
							</div>
						);
					})}
				</div>
			</AbsoluteFill>
		)});
	}

	/* P05 — 4:19–4:25: MrBeast says it */
	{
		const {s, e} = get('24 mrbeast'), tSub = at('subpar'), tM = at('mr beast');
		swap.set('24 mrbeast', {id: '24 mrbeast', s, e, fs: true, r: (f) => (
			<AbsoluteFill style={{background: '#000'}}>
				<Shots f={f} shots={[{src: 'mrbeast', a: s, b: e + 1}]} />
				<Scrim css={BOTTOM} />
				<Phrase f={f} y={640} onVideo lines={[
					{segs: [S('a lot of the content on YouTube is', s + 4)], size: 52, weight: 600},
					{segs: [S('subpar.', tSub, {serif: true})], size: 140, mt: 10},
				]} />
				<div style={abs(0, 942, {width: 1920, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, ...reveal(f, Math.max(tSub + 6, tM), {y: 10})})}>
					<div style={{width: 36, height: 2, background: 'rgba(255,255,255,.6)'}} />
					<Label text="according to MrBeast" color="rgba(255,255,255,.75)" />
				</div>
			</AbsoluteFill>
		)});
	}

	/* P06 — 4:53: "so Alex breaks down two phases" -> into the phase board */
	add.push(broll('r25a hormozi-phases', at('so alex breaks down') - 3, get('25a phase1').s, ['h_phases']));
	/* P07 — 5:54: "when they get hit with your ad or an outbound message" -> into the Google/Instagram (grandma) scene */
	add.push(broll('r29a notif', at('whats the first thing') - 2, get('29 google-insta').s, ['notif']));

	/* P08 — 6:13: "as Alex puts it, the doors are still open, you're still in business" */
	{
		const s = at('as alex puts it') - 3, tD = at('the doors are still open'), tB = at('youre still in business'), e = at('thats typically all') + 10;
		add.push({id: 'r30a doors', s, e, fs: true, r: (f) => (
			<AbsoluteFill style={{background: '#000'}}>
				<Shots f={f} shots={[{src: 'h_doors', a: s, b: e + 1}]} />
				<Scrim css={BOTTOM} />
				<Phrase f={f} y={650} onVideo lines={[
					{segs: [S('as Alex puts it,', s + 3)], size: 46, small: true},
					{segs: [S('“the doors are still open.”', tD, {serif: true})], size: 118, mt: 8},
					{segs: [S('you’re still in business.', tB)], size: 46, small: true, mt: 18},
				]} />
			</AbsoluteFill>
		)});
	}

	/* P09 — 7:09–7:17: Hormozi | Grant Cardone split screen vs "3 hours a day making reels" */
	{
		const {s, e} = get('32 cardone'), tA = at('alex', s), tG = at('grant cardone'), tH = at('three hours a day');
		const half = (f: number, x: number, t: number, src: string, pos: string, name: string) => (
			<div style={abs(x, 0, {width: 958, height: 1080, overflow: 'hidden', opacity: f >= t - 2 ? 1 : 0})}>
				<Shots f={f} shots={[{src, a: Math.min(s, t - 4), b: e + 1, pos}]} />
				<Scrim css={BOTTOM} />
				<div style={abs(0, 985, {width: 958, display: 'flex', justifyContent: 'center'})}><Label text={name} color="rgba(255,255,255,.85)" size={24} style={reveal(f, t + 4, {y: 8})} /></div>
			</div>
		);
		swap.set('32 cardone', {id: '32 cardone', s, e, fs: true, r: (f) => (
			<AbsoluteFill style={{background: '#000'}}>
				{half(f, 0, Math.max(s + 2, tA), 'h_split', '47% 50%', 'Alex Hormozi')}
				{half(f, 962, tG, 'cardone', '50% 50%', 'Grant Cardone')}
				<div style={abs(660, 370, {width: 600, ...glassDark, padding: '30px 34px', textAlign: 'center', ...reveal(f, tH, {y: 24})})}>
					<div style={{display: 'inline-block', position: 'relative'}}>
						<span style={{font: `700 76px ${SANS}`, letterSpacing: '-0.03em', color: '#fff'}}>3 hrs a day</span>
						<div style={{position: 'absolute', left: '-4%', top: '54%', width: '108%', height: 6, borderRadius: 4, background: '#fff', transformOrigin: 'left center', transform: `scaleX(${lin(f, tH + 14, 8)})`}} />
					</div>
					<div style={{font: `italic 500 46px ${SERIF}`, color: HI, marginTop: 8, ...reveal(f, tH + 14, {y: 8})}}>making reels themselves</div>
				</div>
			</AbsoluteFill>
		)});
	}

	/* P10 — 8:10–8:19: Kylie / The Rock / Conor on real footage (was photo cards) */
	{
		const {s, e} = get('37 brands'), tK = at('kylie'), tR = at('the rock'), tC = at('conor');
		const strips: [string, string, string, number][] = [['kylie', 'Kylie Jenner', 'Forbes cover', tK], ['rock', 'The Rock', 'tequila', tR], ['conor', 'Conor McGregor', 'whiskey', tC]];
		swap.set('37 brands', {id: '37 brands', s, e, fs: true, r: (f) => (
			<AbsoluteFill style={{background: '#000'}}>
				{strips.map(([src, name, tag, t], i) => {
					const o = f >= t - 2 ? 1 : 0;
					return (
						<div key={src} style={abs(i * 642, 0, {width: 636, height: 1080, overflow: 'hidden', opacity: o})}>
							<Shots f={f} shots={[{src, a: t - 4, b: e + 1}]} />
							<Scrim css={BOTTOM} />
							<div style={abs(44, 900, {color: '#fff', textShadow: TS})}>
								<div style={{font: `700 40px ${SANS}`, letterSpacing: '-0.02em', ...reveal(f, t + 2, {y: 12})}}>{name}</div>
								<div style={{font: `italic 500 40px ${SERIF}`, color: HI, ...reveal(f, t + 6, {y: 10})}}>{tag}</div>
							</div>
						</div>
					);
				})}
			</AbsoluteFill>
		)});
	}

	/* P11 — 10:50: "in my next video, I'm breaking down the exact content system…" */
	add.push(broll('r45a system', at('in my next video') - 3, at('ill be breaking'), ['cr_desk']));

	const out = base.map((x) => swap.get(x.id) ?? x);
	return [...out, ...add].sort((a, b) => a.s - b.s);
}

/* ------------------------------------------------------------------ composition (same wrapper as Premium) */
const EDGE = 50;
const REPLACED = new Set(['10 quotes', '11 oil-attention', '20 leverage', '24 mrbeast', '32 cardone', '37 brands']);
export const PremiumRev: React.FC = () => {
	const f = useCurrentFrame();
	const scenes = useMemo(() => {
		const sc = buildRevision();
		const NEW = new Set(sc.filter((x) => REPLACED.has(x.id) || x.id.startsWith('r')).map((x) => x.id));
		// hard cuts (Dec 10, user): every insert cuts in and out with no fade; so does a scene an insert cuts straight into
		const hard = (x: PScene) => NEW.has(x.id) || (!!x.fs && sc.some((y) => NEW.has(y.id) && Math.abs(y.e - x.s) <= 2));
		return sc.map((x) => ({...x, hard: hard(x), chained: !!x.fs && sc.some((y) => y !== x && y.fs && Math.abs(y.s - x.e) <= 2)}));
	}, []);
	const endOf = (s: PScene & {chained: boolean; hard: boolean}) => (s.chained ? s.e + 16 : s.e);
	const active = scenes.filter((s) => f >= s.s && f < endOf(s));
	const wrap = (s: PScene & {chained: boolean; hard: boolean}, node: React.ReactNode) => {
		const i = s.hard ? 1 : s.fs && s.s > 0 ? sp(f, s.s, 16) : 1;
		const q = s.hard || s.chained ? 0 : lin(f, s.e - 10, 10);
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
					<AbsoluteFill style={{clipPath: 'inset(0 50% 0 0)', transform: `scale(${s.safe})`, transformOrigin: `${EDGE}px 540px`}}>{s.r(f)}</AbsoluteFill>
					<AbsoluteFill style={{clipPath: 'inset(0 0 0 50%)', transform: `scale(${s.safe})`, transformOrigin: `${1920 - EDGE}px 540px`}}>{s.r(f)}</AbsoluteFill>
					{s.rc?.(f)}
				</> : s.r(f)}
			</>))}
			{active.filter((s) => s.fs).map((s) => wrap(s, s.r(f)))}
		</AbsoluteFill>
	);
};

