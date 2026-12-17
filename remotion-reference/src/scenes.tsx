import React from 'react';
import {AbsoluteFill, interpolate, OffthreadVideo, staticFile} from 'remotion';
import {
	IconArrowUp, IconBell, IconBrandInstagram, IconBrandTiktok, IconBrandYoutube, IconCheck, IconClock, IconCode, IconCoin,
	IconDeviceTv, IconFilter, IconGift, IconHammer, IconLock, IconMessageCircleQuestion, IconPlayerPlay, IconPointerFilled,
	IconSearch, IconUser, IconUsers, IconVideo, IconX, IconRepeat, IconPhoneCall,
} from '@tabler/icons-react';
import {
	abs, Badge, BEBAS, BG, C, Card, Caps, Counter, countTo, fade, KeyLine, List, LowerThird, MONT, Photo, pop, prog, rise,
	Sticker, Strike, TypeText, YTChannel,
} from './lib';
import {Chapter, Derrick, Ferrari, NODES, Phone, Pie, Pumpjack, RoadmapSVG, ShovelGuy} from './art';
import {at, endOf, line, TOTAL, wordsOf} from './timing';
import ASSETS from './assets.json';

export type Mode = 'wide' | 'med' | 'tight' | 'right' | 'punch';
export type Sfx = 'pop' | 'whoosh' | 'click' | 'tick' | 'slam' | 'ding';
export type Scene = {id: string; s: number; e: number; fs?: boolean; mode?: Mode; r: (f: number) => React.ReactNode; sfx?: [number, Sfx][]};

const ic = (I: React.FC<any>, size = 60, color?: string) => <I size={size} stroke={2.2} color={color} />;
const hasVid = (n: string) => (ASSETS as string[]).includes(n);

/** literal b-roll slot: plays public/assets/<file> if supplied, otherwise the illustrated fallback */
const BRoll: React.FC<{file: string; fallback: React.ReactNode}> = ({file, fallback}) =>
	hasVid(file) ? <OffthreadVideo muted src={staticFile(`assets/${file}`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <>{fallback}</>;

const LogoTile: React.FC<{f: number; t: number; x: number; y: number; icon: React.ReactNode; label: string}> = ({f, t, x, y, icon, label}) => (
	<div style={abs(x - 100, y, {width: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, ...pop(f, t)})}>
		<div style={{width: 140, height: 140, borderRadius: 32, background: '#fff', display: 'grid', placeItems: 'center', boxShadow: '0 14px 34px rgba(0,0,0,.45)'}}>{icon}</div>
		<div style={{font: `700 32px ${MONT}`, color: '#fff', textShadow: '0 3px 12px rgba(0,0,0,.85)'}}>{label}</div>
	</div>
);

const UrlCTA: React.FC<{f: number; s: number}> = ({f, s}) => {
	const d = prog(f, s + 4, 10);
	return (
		<>
			<div style={abs(0, 770, {width: 1920, textAlign: 'center', ...pop(f, s + 4)})}>
				<div style={{font: `800 36px ${MONT}`, letterSpacing: 4, color: C.yel, marginBottom: 14, textShadow: '0 3px 12px rgba(0,0,0,.7)'}}>FREE TRAINING</div>
				<div style={{display: 'inline-block', background: C.acc, borderRadius: 24, padding: '18px 44px', font: `800 58px ${MONT}`, color: '#fff', boxShadow: `0 14px 40px rgba(0,0,0,.5), 0 0 44px rgba(7,83,197,.7)`}}>get.sandboxcreative.com/learn</div>
			</div>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round">
				<path d="M330 760 C 330 860, 380 900, 440 905" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - d} />
				<path d="M1590 760 C 1590 860, 1540 900, 1480 905" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - d} />
				{d > 0.95 && <><path d="M424 890 l20 15 -22 10" /><path d="M1496 890 l-20 15 22 10" /></>}
			</svg>
		</>
	);
};

const PhaseBoard: React.FC<{f: number; s: number; active: 1 | 2}> = ({f, s, active}) => {
	const col = (n: 1 | 2, title: string, items: string[]) => (
		<div style={{flex: 1, opacity: active === n ? 1 : 0.32}}>
			<div style={{display: 'inline-block', font: `800 28px ${MONT}`, letterSpacing: 3, padding: '6px 16px', borderRadius: 10, background: active === n ? C.acc : 'transparent', border: active === n ? 'none' : '2px solid #fff'}}>PHASE {n}</div>
			<div style={{font: `800 50px ${MONT}`, margin: '16px 0 12px'}}>{title}</div>
			{items.map((x) => <div key={x} style={{font: `600 30px/1.6 ${MONT}`, color: '#c7d0e0'}}>• {x}</div>)}
		</div>
	);
	return (
		<Card x={70} y={70} w={780} style={{...rise(f, s + 2)}}>
			<div style={{display: 'flex', gap: 34}}>
				{col(1, 'Consistency', ['Lead nurturing', 'Sales team fuel', '"Doors still open"'])}
				{col(2, 'Volume', ['Client acquisition', '10× the output', 'A content machine'])}
			</div>
		</Card>
	);
};

const Subscribe: React.FC<{f: number; s: number; click: number}> = ({f, s, click}) => {
	const done = f >= click;
	const cx = interpolate(f, [click - 14, click - 2], [1500, 1290], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const cy = interpolate(f, [click - 14, click - 2], [1050, 912], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<>
			<div style={abs(560, 860, {width: 800, height: 110, background: '#fff', borderRadius: 26, display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px', boxSizing: 'border-box', boxShadow: '0 18px 50px rgba(0,0,0,.5)', fontFamily: 'Arial, sans-serif', ...rise(f, s + 4)})}>
				<div style={{width: 72, height: 72, borderRadius: '50%', background: '#c9d3e3', display: 'grid', placeItems: 'center', color: '#334'}}>{ic(IconUser, 40)}</div>
				<div style={{flex: 1, fontSize: 32, fontWeight: 700, color: '#111'}}>Subscribe for the next video</div>
				<div style={{background: done ? '#e5e5e5' : '#cc0000', color: done ? '#333' : '#fff', borderRadius: 40, padding: '14px 28px', fontSize: 26, fontWeight: 700}}>{done ? 'SUBSCRIBED' : 'SUBSCRIBE'}</div>
				<div style={{color: '#333', transform: done ? `rotate(${Math.sin((f - click) / 2) * 18 * Math.max(0, 1 - (f - click) / 20)}deg)` : undefined}}>{ic(IconBell, 44)}</div>
			</div>
			{f >= click - 14 && f < click + 20 && <div style={abs(cx, cy, {color: '#fff', filter: 'drop-shadow(0 3px 6px rgba(0,0,0,.6))'})}>{ic(IconPointerFilled, 64)}</div>}
		</>
	);
};

/* ======================================================================= */
export function buildScenes(): Scene[] {
	const S: Scene[] = [];
	const add = (x: Scene) => S.push(x);

	/* ---------- HOOK ---------- */
	{ // 1A Then / Now contrast
		const s = 0, e = at('in this video'), tP = at('hormozi'), tThen = at('screw content'), tNow = at('to posting'), t80 = at('80 times a week');
		add({id: '01 then-now', s, e, fs: true, sfx: [[tP - 4, 'pop'], [tThen - 4, 'pop'], [tNow - 4, 'pop'], [t80, 'ding']], r: (f) => (
			<BG f={f} s={s} e={e}>
				<div style={pop(f, tP)}><Photo slot="hormozi" name="Alex Hormozi" sub="Acquisition.com" x={140} y={210} w={500} h={620} rot={-3} /></div>
				<Card x={760} y={190} w={1000} h={300} style={{borderColor: C.neg, ...rise(f, tThen)}}>
					<div style={{font: `800 28px ${MONT}`, letterSpacing: 4, color: C.neg}}>THEN</div>
					<div style={{font: `800 64px/1.2 ${MONT}`, marginTop: 14}}>"Screw content,<br />just run ads."</div>
				</Card>
				<Card x={760} y={530} w={1000} h={300} style={{borderColor: C.pos, ...rise(f, tNow)}}>
					<div style={{font: `800 28px ${MONT}`, letterSpacing: 4, color: C.pos}}>NOW</div>
					<div style={{display: 'flex', alignItems: 'baseline', gap: 26}}>
						<span style={{font: `800 160px/1 ${MONT}`, color: C.yel}}>{Math.round(countTo(f, tNow, t80 + 2, 0, 80))}</span>
						<span style={{font: `800 56px/1.15 ${MONT}`}}>posts<br />a week</span>
					</div>
				</Card>
			</BG>
		)});
	}
	{ // 2A roadmap preview
		const t = at('top four lessons'), s = t - 3, e = at('when it comes to content creation');
		const lit = [0, 1, 2, 3].map((i) => t + i * 6);
		add({id: '02 roadmap-preview', s, e, fs: true, sfx: [[s, 'whoosh'], ...lit.map((x) => [x - 3, 'pop'] as [number, Sfx])], r: (f) => (
			<BG f={f} s={s} e={e}><RoadmapSVG f={f} nodeLit={lit} draw={prog(f, s, 18)} /></BG>
		)});
	}
	{ // just be consistent -> struck
		const s = at('surface level') - 2, e = at('these are the actual'), w = line('just be consistent'), tS = at('regurgitating');
		add({id: '02b strike', s, e, mode: 'med', sfx: [[w[0].t, 'slam'], [tS, 'whoosh']], r: (f) => (
			<>
				<KeyLine f={f} words={[{text: '"JUST', t: w[0].t}, {text: 'BE', t: w[1].t}, {text: 'CONSISTENT"', t: w[2].t}]} y={850} size={96} />
				<Strike x={490} y={905} w={940} p={prog(f, tS, 8)} rot={-3} />
			</>
		)});
	}
	{ // key line
		const s = at('strategic mindset') - 3, e = at('because heres the thing');
		add({id: '02c mindset', s, e, sfx: [[s + 3, 'slam']], r: (f) => <KeyLine f={f} words={line('strategic mindset shifts', 0, ['mindset', 'shifts'])} size={92} />});
	}
	{ // 3A badges + missing content layer
		const s = at('your offer') - 6, e = at('its like you built'), tw = at('its all working');
		const tO = at('offer'), tF = at('funnel'), tS = at('sales team'), tC = at('content layer');
		add({id: '03 badges', s, e, mode: 'wide', sfx: [[tO - 4, 'pop'], [tF - 4, 'pop'], [tS - 4, 'pop'], [tw, 'ding'], [tC - 4, 'slam']], r: (f) => (
			<>
				<Badge f={f} t={tO} x={540} y={170} icon={ic(IconGift)} label="Offer" tick={tw} />
				<Badge f={f} t={tF} x={420} y={470} icon={ic(IconFilter)} label="Funnel" tick={tw + 3} />
				<Badge f={f} t={tS} x={1520} y={170} icon={ic(IconUsers)} label="Sales team" tick={tw + 6} />
				<Badge f={f} t={tC} x={1600} y={470} icon={ic(IconVideo, 60, C.neg)} label="Content?" variant="neg" />
			</>
		)});
	}
	{ // 4B illustrated Ferrari card
		const s = at('its like you built'), e = at('and every month'), tF = at('ferrari'), tH = at('half the engine');
		add({id: '04 ferrari', s, e, fs: true, sfx: [[s, 'whoosh'], [tH - 3, 'pop']], r: (f) => (
			<BG f={f} s={s} e={e}>
				<div style={abs(150, 330, {...rise(f, s + 6, 10)})}><Ferrari w={820} /></div>
				<div style={abs(1040, 340, {width: 800, font: `800 72px/1.25 ${MONT}`})}>
					<div style={rise(f, tF)}>You built a <span style={{color: C.yel}}>Ferrari</span>…</div>
					<div style={{color: C.accInk, ...rise(f, tH)}}>…and only use half the engine.</div>
				</div>
			</BG>
		)});
	}
	{
		const s = at('and every month') - 2, e = at('weve seen this with our clients');
		add({id: '04b expensive', s, e, mode: 'med', sfx: [[at('more expensive') - 2, 'slam']], r: (f) => <KeyLine f={f} words={line('it just gets more expensive to catch up', s, ['more', 'expensive'])} size={84} />});
	}
	{ // 5A three counters + channel
		const s = at('it allowed us to get'), e = at('this works'), t50 = at('50x'), tH = at('half a million'), t200 = at('200 subscribers');
		add({id: '05 stats', s, e, fs: true, sfx: [[s, 'whoosh'], [t50 + 2, 'ding'], [tH + 6, 'ding'], [t200 - 4, 'pop']], r: (f) => (
			<BG f={f} s={s} e={e}>
				<Counter x={560} y={150} value={`${Math.round(countTo(f, t50 - 14, t50 + 2, 0, 50))}×`} label="return on cold email" color={C.yel} style={rise(f, s + 1)} />
				<Counter x={1360} y={150} value={`$${Math.round(countTo(f, tH - 6, tH + 10, 0, 500))}K+`} label="annual run rate" style={rise(f, Math.min(s + 6, tH - 4))} />
				<YTChannel x={580} y={600} w={760} name="Our YouTube channel" subs="< 200 subscribers" style={rise(f, t200)} />
				<div style={pop(f, t200 + 8)}><Sticker x={1250} y={570} text="ONLY 200!" /></div>
			</BG>
		)});
	}

	/* ---------- LESSON 1 ---------- */
	const chapter = (n: number, phrase: string) => {
		const s = at(phrase) - 2, e = s + 88;
		add({id: `ch${n + 1}`, s, e, fs: true, sfx: [[s, 'whoosh'], [s + 38, 'pop'], ...[0, 4, 8, 12, 16, 20].map((k) => [s + 46 + k * 2, 'tick'] as [number, Sfx])], r: (f) => <BG f={f} s={s} e={e}><Chapter f={f} s={s} n={n} /></BG>});
	};
	chapter(0, 'lesson number one');
	{ // 6A quote cards
		const s = at('i dont want to be known') - 3, e = at('which is obviously'), t2 = at('screw content', s), tR = at('just rich'), tA = at('just run ads', s);
		add({id: '06 quotes', s, e, fs: true, sfx: [[s, 'whoosh'], [t2 - 2, 'whoosh']], r: (f) => {
			const first = f < t2 - 2;
			const [l1, l2, t1, tt2] = first ? ['"I don\'t want to be known,', 'just rich."', s + 3, tR] : ['"Screw content,', 'just run ads."', t2 - 2, tA];
			return (
				<BG f={f} s={s} e={e}>
					<div style={abs(260, 330, {width: 1400, font: `800 92px/1.2 ${MONT}`})}>
						<div style={{opacity: fade(f, t1, 8)}}>{l1}</div>
						<div style={{color: C.accInk, opacity: fade(f, tt2 - 3, 8)}}>{l2}</div>
						<div style={{font: `italic 500 38px ${MONT}`, color: C.grey, textAlign: 'right', marginTop: 34, opacity: fade(f, tt2 + 8, 8)}}>— Alex Hormozi</div>
					</div>
				</BG>
			);
		}});
	}
	{ // 7A split oil vs attention
		const s = at('last centurys wealth'), e = at('alex breaks it down'), tO = at('oil', s), tT = at('this centurys'), tA = at('attention', tT);
		add({id: '07 oil-attention', s, e, fs: true, sfx: [[s, 'whoosh'], [tT - 4, 'whoosh'], [tA - 2, 'slam']], r: (f) => {
			const slide = prog(f, tT - 6, 10);
			return (
				<AbsoluteFill style={{background: C.deep}}>
					<div style={abs(0, 0, {width: 960, height: 1080, background: 'linear-gradient(170deg,#7a5a33,#3b2a17)', display: 'grid', placeItems: 'center', overflow: 'hidden'})}>
						<div style={{display: 'flex', gap: 30, alignItems: 'flex-end', marginTop: -120}}><Derrick color="#f1d9a8" w={170} /><Derrick color="#f1d9a8" w={240} /><Derrick color="#f1d9a8" w={150} /></div>
					</div>
					<div style={abs(960 + (1 - slide) * 960, 0, {width: 960, height: 1080, background: `radial-gradient(600px 600px at 50% 40%, #0d3f9c, ${C.deep})`, display: 'grid', placeItems: 'center'})}>
						<div style={{marginTop: -140}}><Phone /></div>
					</div>
					<div style={abs(954, 0, {width: 12, height: 1080 * slide, background: C.acc, boxShadow: `0 0 30px ${C.acc}`})} />
					<div style={abs(0, 800, {width: 960, textAlign: 'center', font: `800 110px ${MONT}`, color: '#fff', textShadow: '0 6px 24px rgba(0,0,0,.6)', ...pop(f, tO)})}>OIL</div>
					<div style={abs(960, 800, {width: 960, textAlign: 'center', font: `800 110px ${MONT}`, color: C.accInk, textShadow: '0 6px 24px rgba(0,0,0,.6)', ...pop(f, tA)})}>ATTENTION</div>
					<div style={abs(0, 120, {width: 960, textAlign: 'center', font: `700 40px ${MONT}`, color: '#f1d9a8', opacity: fade(f, s + 4)})}>LAST CENTURY</div>
					<div style={abs(960, 120, {width: 960, textAlign: 'center', font: `700 40px ${MONT}`, color: C.accInk, opacity: fade(f, tT)})}>THIS CENTURY</div>
				</AbsoluteFill>
			);
		}});
	}
	{
		const s = at('the biggest brands') - 3, e = at('and last centurys wealthiest');
		add({id: '07b media', s, e, mode: 'right', sfx: [[at('built on media') - 3, 'slam'], [at('built on attention') - 3, 'slam']], r: (f) => (
			<Caps f={f} x={110} y={330} size={130} lines={[{t: at('built on media'), node: <>BUILT ON <span style={{color: C.yel}}>MEDIA.</span></>}, {t: at('built on attention'), node: <>BUILT ON <span style={{color: C.accInk}}>ATTENTION.</span></>}]} />
		)});
	}
	{ // 8B app logos
		const tT = at('tiktok'), tI = at('instagram', tT), tY = at('youtube', tT), s = tT - 8, e = at('even tv commercials');
		add({id: '08 apps', s, e, mode: 'wide', sfx: [[tT - 4, 'pop'], [tI - 4, 'pop'], [tY - 4, 'pop']], r: (f) => (
			<>
				<LogoTile f={f} t={tT} x={500} y={210} icon={ic(IconBrandTiktok, 96, '#111')} label="TikTok" />
				<LogoTile f={f} t={tI} x={1520} y={210} icon={ic(IconBrandInstagram, 96, '#d62976')} label="Instagram" />
				<LogoTile f={f} t={tY} x={430} y={520} icon={ic(IconBrandYoutube, 96, '#ff0000')} label="YouTube" />
			</>
		)});
	}
	{ // 9A bar chart
		const s = at('but on youtube'), e = at('why because'), t3 = at('three times');
		add({id: '09 3x', s, e, fs: true, sfx: [[s, 'whoosh'], [t3, 'ding']], r: (f) => {
			const hT = 200 * prog(f, s + 4, 12), hY = 600 * prog(f, t3 - 14, 16);
			return (
				<BG f={f} s={s} e={e}>
					<div style={abs(0, 90, {width: 1920, textAlign: 'center', font: `800 58px ${MONT}`, opacity: fade(f, s + 2)})}>Sponsored ad views</div>
					<div style={abs(600, 880 - hT, {width: 300, height: hT, background: '#5b6578', borderRadius: '16px 16px 0 0'})} />
					<div style={abs(1020, 880 - hY, {width: 300, height: hY, background: C.acc, borderRadius: '16px 16px 0 0', boxShadow: `0 0 50px ${C.acc}`})} />
					<div style={abs(600, 900, {width: 300, textAlign: 'center', font: `700 44px ${MONT}`, display: 'flex', gap: 12, justifyContent: 'center', alignItems: 'center'})}>{ic(IconDeviceTv, 48)} TV</div>
					<div style={abs(1020, 900, {width: 300, textAlign: 'center', font: `700 44px ${MONT}`, display: 'flex', gap: 12, justifyContent: 'center', alignItems: 'center'})}>{ic(IconBrandYoutube, 48)} YouTube</div>
					<div style={abs(600, 880 - hT - 100, {width: 300, textAlign: 'center', font: `800 76px ${MONT}`, opacity: fade(f, s + 14)})}>1×</div>
					<div style={abs(1020, 880 - 600 - 130, {width: 300, textAlign: 'center', font: `800 110px ${MONT}`, color: C.yel, ...pop(f, t3)})}>3×</div>
				</BG>
			);
		}});
	}
	{ // 10C punch-in + key line
		const s = at('attention is the new oil'), e = at('and if youre sitting');
		add({id: '10 new-oil', s, e, mode: 'punch', sfx: [[s, 'slam']], r: (f) => <KeyLine f={f} words={line('attention is the new oil', s, ['the', 'new', 'oil'])} size={100} y={840} />});
	}
	{ // 11B wells (b-roll slot, illustrated fallback)
		const s = at('youre watching your competitors'), e = at('the best time'), tY = at('while youre still');
		add({id: '11 wells', s, e, fs: true, sfx: [[s, 'whoosh'], [tY, 'whoosh']], r: (f) => f < tY ? (
			<AbsoluteFill style={{background: 'linear-gradient(180deg,#f0a35c 0%,#a5483a 55%,#2b1626 100%)'}}>
				<BRoll file="broll_wells.mp4" fallback={<>
					<div style={abs(0, 820, {width: 1920, height: 260, background: '#1c0f1a'})} />
					{[[120, 0, 1.2], [700, 20, 1], [1260, 40, 1.35]].map(([x, ph, sc], i) => <div key={i} style={abs(x, 820 - 300 * sc, {})}><Pumpjack f={f} phase={ph} color="#1c0f1a" scale={sc} /></div>)}
				</>} />
				<div style={abs(0, 110, {width: 1920, textAlign: 'center', font: `800 80px ${MONT}`, color: '#fff', textShadow: '0 6px 24px rgba(0,0,0,.6)', ...rise(f, at('drill wells'))})}>Your competitors are drilling</div>
			</AbsoluteFill>
		) : (
			<AbsoluteFill style={{background: 'linear-gradient(180deg,#9fb6cf 0%,#5d6f86 60%,#2c3442 100%)'}}>
				<BRoll file="broll_shovel.mp4" fallback={<>
					<div style={abs(0, 820, {width: 1920, height: 260, background: '#2c2a26'})} />
					<div style={abs(820, 450, {})}><ShovelGuy color="#1d1c1a" /></div>
				</>} />
				<div style={abs(0, 110, {width: 1920, textAlign: 'center', font: `800 80px ${MONT}`, color: '#fff', textShadow: '0 6px 24px rgba(0,0,0,.6)', ...rise(f, tY + 4)})}>…you're still looking for a shovel</div>
			</AbsoluteFill>
		)});
	}
	{
		const s = at('the best time to start') - 2, e = at('and look it is a long');
		add({id: '11b best-time', s, e, mode: 'med', sfx: [[at('yesterday') - 2, 'slam'], [at('is now') , 'slam']], r: (f) => (
			<KeyLine f={f} y={790} size={78} words={line('the best time to start was yesterday the next best time is now', s, ['yesterday', 'now'])} />
		)});
	}
	{ // 12A timeline, then pie
		const s = at('you might not see results'), e = at('but the ones that'), t6 = at('six months'), tY = at('a year', t6);
		add({id: '12a timeline', s, e, fs: true, sfx: [[s, 'whoosh'], [t6, 'pop'], [tY, 'pop']], r: (f) => {
			const fill = prog(f, s + 4, Math.max(10, tY - s));
			return (
				<BG f={f} s={s} e={e}>
					<div style={abs(0, 210, {width: 1920, textAlign: 'center', font: `800 72px ${MONT}`, ...rise(f, s + 4)})}>Results take <span style={{color: C.yel}}>time</span></div>
					<div style={abs(260, 500, {width: 1400, height: 48, borderRadius: 24, background: 'rgba(255,255,255,.14)'})} />
					<div style={abs(260, 500, {width: 1400 * fill, height: 48, borderRadius: 24, background: C.acc, boxShadow: `0 0 30px ${C.acc}`})} />
					<div style={abs(960, 500, {width: 700, height: 48, borderRadius: '0 24px 24px 0', background: C.yel, opacity: fade(f, t6, 6)})} />
					{[0, 3, 6, 9, 12].map((m, i) => <div key={m} style={abs(230 + i * 350, 580, {width: 60, textAlign: 'center', font: `700 36px ${MONT}`, color: '#c7d0e0'})}>{m}m</div>)}
					<div style={abs(960, 380, {font: `800 44px ${MONT}`, color: C.yel, ...pop(f, t6)})}>6 months…</div>
					<div style={abs(1450, 380, {font: `800 44px ${MONT}`, color: C.yel, ...pop(f, tY)})}>…a year</div>
				</BG>
			);
		}});
		const s2 = at('or you wait until'), e2 = at('lesson number two'), tP = at('the pie'), tB = at('get a bite');
		add({id: '12b pie', s: s2, e: e2, fs: true, sfx: [[s2, 'whoosh'], [tP, 'pop'], [tB - 4, 'pop']], r: (f) => (
			<BG f={f} s={s2} e={e2}>
				<div style={abs(330, 210, {...pop(f, s2 + 6)})}><Pie r={320} n={interpolate(f, [tP, tB], [4, 36], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} /></div>
				<div style={abs(1100, 380, {width: 700, font: `800 76px/1.2 ${MONT}`})}>
					<div style={rise(f, tP)}>The pie gets</div>
					<div style={{color: C.yel, ...rise(f, at('so thin', s2))}}>sliced thinner.</div>
				</div>
			</BG>
		)});
	}

	/* ---------- LESSON 2 ---------- */
	chapter(1, 'lesson number two');
	{ // 13A Naval book + leverage badges
		const tN = at('naval'), s = tN - 6, e = at('now the reason brands'), tL = at('labor'), tC = at('capital'), tS = at('software'), tM = at('then theres media');
		const dimAfter = (t: number, f: number) => (f >= tM + 2 ? 'dim' : undefined) as any;
		add({id: '13 leverage', s, e, mode: 'wide', sfx: [[tN - 4, 'pop'], [tL - 4, 'pop'], [tC - 4, 'pop'], [tS - 4, 'pop'], [tM, 'ding']], r: (f) => (
			<>
				<div style={rise(f, tN)}><Photo slot="naval_almanack" name="The Almanack" sub="of Naval Ravikant" x={90} y={80} w={270} h={380} rot={-4} /></div>
				{f < tL + 20 && <LowerThird f={f} t={tN} name="Naval Ravikant" role="The Almanack of Naval Ravikant" />}
				<Badge f={f} t={tL} x={560} y={520} icon={ic(IconHammer)} label="Labor" variant={dimAfter(tL, f)} />
				<Badge f={f} t={tC} x={560} y={230} icon={ic(IconCoin)} label="Capital" variant={dimAfter(tC, f)} />
				<Badge f={f} t={tS} x={1520} y={230} icon={ic(IconCode)} label="Software" variant={dimAfter(tS, f)} />
				<Badge f={f} t={tM} x={1580} y={520} icon={ic(IconVideo)} label="Media" variant={f >= tM ? 'lit' : undefined} />
			</>
		)});
	}
	{ // 14A fan-out, then text card
		const s = at('you can create one video'), e = at('and when you look at it'), tP = at('more than one person');
		const pos = Array.from({length: 15}, (_, i) => [1000 + (i % 5) * 170, 230 + Math.floor(i / 5) * 230]);
		add({id: '14a fan-out', s, e, fs: true, sfx: [[s, 'whoosh'], [s + 2, 'pop'], ...[0, 4, 8].map((k) => [tP + k * 3, 'pop'] as [number, Sfx])], r: (f) => (
			<BG f={f} s={s} e={e}>
				<Card x={200} y={380} w={420} h={300} style={{textAlign: 'center', ...pop(f, s + 4)}}>
					<div style={{color: C.yel}}>{ic(IconPlayerPlay, 120)}</div>
					<div style={{font: `800 54px ${MONT}`}}>1 video</div>
				</Card>
				<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
					{pos.map(([x, y], i) => {
						const t = tP + i * 3;
						return (
							<g key={i} opacity={fade(f, t - 4, 5)}>
								<path d={`M620 530 C 800 530, 820 ${y + 55}, ${x - 60} ${y + 55}`} stroke="rgba(93,155,255,.55)" strokeWidth={4} strokeDasharray="12 10" fill="none" />
								<circle cx={x} cy={y + 55} r={58} fill="#0a2a5a" stroke={C.acc} strokeWidth={5} />
							</g>
						);
					})}
				</svg>
				{pos.map(([x, y], i) => <div key={i} style={abs(x - 28, y + 27, {color: '#fff', opacity: fade(f, tP + i * 3 - 4, 5)})}>{ic(IconUser, 56)}</div>)}
				<div style={abs(1000, 940, {font: `700 40px ${MONT}`, color: '#c7d0e0', opacity: fade(f, tP + 10)})}>…viewed by more and more people</div>
			</BG>
		)});
		const s2 = at('the output is the audience'), e2 = at('you now have something');
		const w = wordsOf('the output is the audience');
		add({id: '14b output', s: s2, e: e2, fs: true, sfx: [[s2, 'whoosh']], r: (f) => (
			<BG f={f} s={s2} e={e2}>
				<TypeText f={f} x={330} y={420} w={1300} size={104} words={[{text: 'The', t: w[0]}, {text: 'output', t: w[1]}, {text: 'is', t: w[2]}, {text: 'the audience.', t: w[3], pill: true}]} />
			</BG>
		)});
	}
	{ // 15A URL CTA (twice; on-screen URL always includes /learn)
		const s = at('check out my training') - 3, e = at('but heres the kicker');
		add({id: '15a url', s, e, mode: 'wide', sfx: [[s + 1, 'pop']], r: (f) => <UrlCTA f={f} s={s} />});
		const s2 = at('check out the training over') - 3, e2 = at('so to recap');
		add({id: '15b url', s: s2, e: e2, mode: 'wide', sfx: [[s2 + 1, 'pop']], r: (f) => <UrlCTA f={f} s={s2} />});
	}
	{ // 16B MrBeast channel card
		const s = at('right now a lot of the content'), e = at('but people will figure'), tM = at('mr beast'), tSub = at('subpar');
		add({id: '16 mrbeast', s, e, fs: true, sfx: [[s, 'whoosh'], [tSub - 3, 'pop']], r: (f) => (
			<BG f={f} s={s} e={e}>
				<YTChannel x={510} y={250} w={900} name="MrBeast" subs="YouTube's biggest creator" slot="mrbeast" style={rise(f, s + 6)} />
				<div style={abs(0, 640, {width: 1920, textAlign: 'center', font: `800 70px ${MONT}`, ...rise(f, tSub)})}>"Most YouTube content is <span style={{color: C.yel}}>subpar</span>."</div>
				<div style={abs(0, 750, {width: 1920, textAlign: 'center', font: `italic 500 36px ${MONT}`, color: C.grey, opacity: fade(f, Math.max(tSub, tM) + 6)})}>— MrBeast</div>
			</BG>
		)});
	}

	/* ---------- LESSON 3 ---------- */
	chapter(2, 'lesson number three');
	{ // 17A phase board (returns for phase 2)
		const s = at('if youre in phase one'), e = at('and look if youre doing');
		add({id: '17a phase1', s, e, mode: 'right', sfx: [[s, 'pop']], r: (f) => <PhaseBoard f={f} s={s} active={1} />});
		const s2 = at('phase two', at('library of your best')) - 3, e2 = at('now its time to crank');
		add({id: '17b phase2', s: s2, e: e2, mode: 'right', sfx: [[s2, 'pop']], r: (f) => <PhaseBoard f={f} s={s2} active={2} />});
	}
	{
		const t = at('1 000'), s = t - 4, e = at('weve seen this time');
		add({id: '17c 1000', s, e, mode: 'right', sfx: [[t - 3, 'slam']], r: (f) => (
			<Caps f={f} x={110} y={290} size={170} lines={[{t, node: <span style={{color: C.yel}}>1,000%</span>}, {t: at('consistent content', s), node: <span style={{fontSize: 110}}>CONSISTENT CONTENT</span>}]} />
		)});
	}
	{
		const s0 = at('weve seen this time'), s = at('it allowed us', s0), e = at('conversion rates');
		const t50 = at('50x', s), tH = at('half a million', s), t2 = at('200 subscribers', s);
		add({id: '17d stats-again', s, e, mode: 'right', sfx: [[t50 - 3, 'slam'], [tH - 3, 'slam'], [t2 - 3, 'slam']], r: (f) => (
			<Caps f={f} x={110} y={230} size={140} lines={[{t: t50, node: <><span style={{color: C.yel}}>50×</span> RETURN</>}, {t: tH, node: <><span style={{color: C.yel}}>$500K+</span> ARR</>}, {t: t2, node: <><span style={{color: C.yel}}>&lt;200</span> SUBS</>}]} />
		)});
	}
	{ // 18A what goes up
		const s = at('conversion rates') - 4, e = at('now at this stage');
		add({id: '18 goes-up', s, e, mode: 'right', sfx: [[at('conversion rates') - 3, 'pop'], [at('booking rates') - 3, 'pop'], [at('and the quality') - 3, 'pop']], r: (f) => (
			<List f={f} title="WHAT GOES UP" tTitle={s + 2} items={[
				{t: at('conversion rates'), text: 'Conversion rates', icon: ic(IconArrowUp, 34), kind: 'pos'},
				{t: at('booking rates'), text: 'Booking rates', icon: ic(IconArrowUp, 34), kind: 'pos'},
				{t: at('and the quality'), text: 'Lead quality', icon: ic(IconArrowUp, 34), kind: 'pos'},
			]} />
		)});
	}
	{ // 19A Google -> Instagram -> grandma
		const s = at('they google you'), e = at('quickly', s), tI = at('instagram profile'), tG = at('grandma'), t6 = at('six months ago');
		add({id: '19 google-insta', s, e, fs: true, sfx: [[s, 'whoosh'], [tI - 4, 'pop'], [tG, 'pop'], [t6, 'slam']], r: (f) => {
			const q = 'your business name';
			const n = Math.floor(interpolate(f, [s + 4, s + 4 + q.length], [0, q.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
			const c = prog(f, tG - 2, 10);
			return (
				<BG f={f} s={s} e={e}>
					<div style={abs(140, 300, {width: 760, background: '#fff', borderRadius: 22, padding: 40, boxSizing: 'border-box', boxShadow: '0 24px 60px rgba(0,0,0,.5)', fontFamily: 'Arial, sans-serif', ...rise(f, s + 4)})}>
						<div style={{font: '700 70px Arial', marginBottom: 26}}>{[['G', '#4285F4'], ['o', '#EA4335'], ['o', '#FBBC05'], ['g', '#4285F4'], ['l', '#34A853'], ['e', '#EA4335']].map(([ch, col], i) => <span key={i} style={{color: col}}>{ch}</span>)}</div>
						<div style={{border: '2px solid #ddd', borderRadius: 40, padding: '18px 26px', fontSize: 38, display: 'flex', gap: 16, alignItems: 'center', color: '#222'}}>{ic(IconSearch, 40, '#666')}{q.slice(0, n)}<span style={{width: 3, height: 44, background: '#222', opacity: Math.floor(f / 6) % 2}} /></div>
					</div>
					<div style={abs(1000, 140, {width: 720, background: '#fff', borderRadius: 22, padding: 28, boxSizing: 'border-box', boxShadow: '0 24px 60px rgba(0,0,0,.5)', fontFamily: 'Arial, sans-serif', color: '#111', ...rise(f, tI)})}>
						<div style={{display: 'flex', gap: 20, alignItems: 'center', height: 100, marginBottom: 22}}>
							<div style={{width: 100, height: 100, borderRadius: '50%', background: 'linear-gradient(45deg,#feda75,#d62976,#4f5bd5)'}} />
							<div style={{fontSize: 36, fontWeight: 700}}>yourbusiness</div>
							<div style={{marginLeft: 'auto', color: '#d62976'}}>{ic(IconBrandInstagram, 52, '#d62976')}</div>
						</div>
						<div style={{display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8}}>
							{Array.from({length: 6}, (_, i) => <div key={i} style={{aspectRatio: '1', background: i ? '#e7eaf0' : 'linear-gradient(160deg,#e2cfa9,#b99a6c)', display: 'grid', placeItems: 'center', fontSize: 24, fontWeight: 700, color: '#5b4a2e', textAlign: 'center'}}>{i ? '' : <span>you +<br />grandma</span>}</div>)}
						</div>
					</div>
					<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><ellipse cx={1136} cy={398} rx={140} ry={128} stroke={C.neg} strokeWidth={9} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - c} /></svg>
					<div style={pop(f, t6)}><Sticker x={1040} y={540} text="6 MONTHS AGO" style={{fontSize: 34}} /></div>
				</BG>
			);
		}});
	}
	{ // sales ammo list
		const s = at('keeping a library') - 3, e = at('phase two', s) - 3;
		add({id: '19b ammo', s, e, mode: 'right', sfx: [[at('objection handling') - 3, 'pop'], [at('frequently asked') - 3, 'pop'], [at('following up') - 3, 'pop']], r: (f) => (
			<List f={f} title="SALES TEAM AMMO" tTitle={s + 2} items={[
				{t: at('objection handling'), text: 'Objection handling', icon: ic(IconMessageCircleQuestion, 32)},
				{t: at('frequently asked'), text: 'FAQs', icon: ic(IconCheck, 32)},
				{t: at('following up'), text: 'Lead follow-ups', icon: ic(IconPhoneCall, 32)},
			]} />
		)});
	}
	{ // 20A 7 -> 80
		const s = at('alex said they 10x'), e = at('now again'), t7 = at('seven times'), t80 = at('80 times', t7), tI = at('10x their input');
		add({id: '20 7to80', s, e, fs: true, sfx: [[s, 'whoosh'], [tI, 'slam'], [t80 + 4, 'ding']], r: (f) => (
			<BG f={f} s={s} e={e}>
				<Counter x={960} y={200} w={1400} size={250} value={`${Math.round(countTo(f, t7 + 6, t80 + 4, 7, 80))}`} label="posts per week" color={C.yel} style={rise(f, s + 4)} />
				<div style={abs(0, 700, {width: 1920, textAlign: 'center', font: `800 76px ${MONT}`, ...rise(f, tI)})}>10× INPUT = <span style={{color: C.accInk}}>10× RESULTS</span></div>
			</BG>
		)});
	}
	{ // 21A Hormozi + Cardone, 3 hrs/day struck
		const s = at('guys like alex') - 4, e = at('this is what weve'), tA = at('alex', s), tG = at('grant cardone'), tH = at('three hours a day');
		add({id: '21 cardone', s, e, mode: 'wide', sfx: [[tA - 4, 'pop'], [tG - 4, 'pop'], [tH - 4, 'pop'], [tH + 12, 'slam']], r: (f) => (
			<>
				<div style={pop(f, tA)}><Photo slot="hormozi" name="Alex Hormozi" x={90} y={130} w={320} h={400} rot={-4} /></div>
				<div style={pop(f, tG)}><Photo slot="grant_cardone" name="Grant Cardone" x={450} y={300} w={320} h={400} rot={3} /></div>
				<Badge f={f} t={tH} x={1440} y={150} icon={ic(IconClock)} label="3 hrs / day" />
				<Strike x={1320} y={220} w={260} p={prog(f, tH + 12, 6)} rot={-20} />
			</>
		)});
	}
	{
		const s = at('content allows you') - 2, e = at('and unfortunately');
		add({id: '21b conversation', s, e, mode: 'med', sfx: [[at('control the conversation') - 2, 'slam']], r: (f) => <KeyLine f={f} size={80} words={line('content allows you to control the conversation', s, ['control', 'conversation'])} />});
		const s2 = at('no one will ever know'), e2 = at('if you cant dominate');
		add({id: '21c no-one', s: s2, e: e2, mode: 'punch', sfx: [[s2, 'slam']], r: (f) => <KeyLine f={f} size={100} y={840} words={line('no one will ever know', s2, ['ever', 'know'])} />});
	}
	{ // A / B options
		const tA = at('start posting something'), tB = at('if you already have'), s = tA - 10, e = at('and finally lesson');
		const opt = (f0: number, x: number, t: number, k: string, a: string, b: string) => (
			<Card x={x} y={240} w={560} style={{...rise(f0, t)}}>
				<div style={{display: 'inline-block', background: C.yel, color: C.ink, font: `800 40px ${MONT}`, width: 64, height: 64, borderRadius: 16, textAlign: 'center', lineHeight: '64px'}}>{k}</div>
				<div style={{font: `800 52px/1.15 ${MONT}`, marginTop: 18}}>{a}</div>
				<div style={{font: `600 32px ${MONT}`, color: '#c7d0e0', marginTop: 10}}>{b}</div>
			</Card>
		);
		add({id: '21d a-or-b', s, e, mode: 'wide', sfx: [[tA - 3, 'pop'], [tB - 3, 'pop']], r: (f) => <>{opt(f, 80, tA, 'A', 'Start posting', 'Be consistent')}{opt(f, 1300, tB, 'B', 'Amplify volume', 'Already consistent?')}</>});
	}

	/* ---------- LESSON 4 ---------- */
	chapter(3, 'lesson number four');
	{ // 22A question card -> give value
		const s = at('how do i make sure'), e = at('but theres a strategic'), w = wordsOf('how do i make sure my content actually brings in an roi'), tV = at('give value');
		const txt = 'How do I make sure my content actually brings in an ROI?'.split(' ');
		add({id: '22 roi', s, e, fs: true, sfx: [[s, 'whoosh'], [tV - 3, 'slam']], r: (f) => (
			<BG f={f} s={s} e={e}>
				<TypeText f={f} x={260} y={260} w={1400} size={86} words={txt.map((t, i) => ({text: t, t: w[Math.min(i, w.length - 1)], blue: i >= 6}))} />
				<div style={abs(260, 640, {background: C.yel, color: C.ink, font: `800 96px ${MONT}`, padding: '12px 40px', borderRadius: 20, transformOrigin: '0 50%', ...pop(f, tV)})}>GIVE VALUE</div>
			</BG>
		)});
	}
	{ // 23A Kylie / Rock / Conor
		const tK = at('kylie'), s = tK - 9, e = at('and look ironically'), tR = at('the rock'), tC = at('conor');
		add({id: '23 brands', s, e, fs: true, sfx: [[s, 'whoosh'], [tK - 4, 'whoosh'], [tR - 4, 'whoosh'], [tC - 4, 'whoosh']], r: (f) => {
			const fly = (t: number, x: number, r: number) => {
				const p = prog(f, t - 6, 7);
				return {opacity: p, transform: `translateY(${(1 - p) * 500}px) rotate(${r * p}deg)`};
			};
			return (
				<BG f={f} s={s} e={e}>
					{([['kylie_jenner', 'Kylie Jenner', 'FORBES COVER', tK, 170, -5, C.neg], ['the_rock', 'The Rock', 'TEQUILA', tR, 730, 3, C.acc], ['conor_mcgregor', 'Conor McGregor', 'WHISKEY', tC, 1290, -3, '#b4790c']] as const).map(([slot, name, tag, t, x, r, bg]) => (
						<div key={slot} style={{position: 'absolute', inset: 0, ...fly(t, x, r)}}>
							<Photo slot={slot} name={name} x={x} y={200} w={460} h={580} />
							<Sticker x={x + 40} y={740} text={tag} bg={bg} />
						</div>
					))}
				</BG>
			);
		}});
	}
	{ // 24A give -> ask -> $1B, then 80/20 pie
		const s = at('each one of them delayed'), e = at('and thats only because'), tGive = at('they gave to their audience'), tYrs = at('for years'), tAsk = at('make an ask', tYrs), tM = at('hundred million'), tB = at('billion dollar', tM);
		add({id: '24a delay', s, e, fs: true, sfx: [[s, 'whoosh'], [tAsk - 3, 'slam'], [tB, 'ding']], r: (f) => {
			const n = Math.round(interpolate(f, [tGive, tYrs + 12], [0, 6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
			const v = f < tM ? 0 : f < tB - 4 ? 100 : 1000;
			return (
				<BG f={f} s={s} e={e}>
					<div style={abs(170, 160, {font: `700 36px ${MONT}`, color: C.grey, opacity: fade(f, tGive)})}>years of giving →</div>
					<div style={abs(170, 220, {display: 'flex', gap: 12})}>
						{Array.from({length: 6}, (_, i) => <div key={i} style={{width: 190, height: 96, borderRadius: 14, background: C.acc, display: 'grid', placeItems: 'center', font: `800 34px ${MONT}`, opacity: i < n ? 1 : 0.08}}>GIVE</div>)}
						<div style={{width: 190, height: 96, borderRadius: 14, background: C.yel, color: C.ink, display: 'grid', placeItems: 'center', font: `800 40px ${MONT}`, ...pop(f, tAsk)}}>ASK</div>
					</div>
					{f >= tM - 4 && <Counter x={960} y={480} w={1400} size={230} color={C.yel} value={v >= 1000 ? '$1B' : '$100M'} label="valuation" style={pop(f, v >= 1000 ? tB : tM)} />}
				</BG>
			);
		}});
		const s2 = at('follow the 80'), e2 = endOf('always give more than you ask') + 12;
		add({id: '24b 80-20', s: s2, e: e2, fs: true, sfx: [[s2, 'whoosh']], r: (f) => {
			const p = prog(f, s2 + 2, 18);
			const a = 0.8 * p * 2 * Math.PI;
			return (
				<BG f={f} s={s2} e={e2}>
					<svg width={760} height={760} viewBox="-380 -380 760 760" style={{position: 'absolute', left: 230, top: 160}}>
						<circle r={330} fill={C.yel} />
						<path d={`M0 0 L0 -330 A330 330 0 ${a > Math.PI ? 1 : 0} 1 ${330 * Math.sin(a)} ${-330 * Math.cos(a)} Z`} fill={C.acc} />
					</svg>
					<div style={abs(1100, 380, {font: `800 84px/1.25 ${MONT}`})}>
						<div style={rise(f, s2 + 8)}><span style={{color: C.accInk}}>80%</span> give</div>
						<div style={rise(f, s2 + 16)}><span style={{color: C.yel}}>20%</span> ask</div>
					</div>
				</BG>
			);
		}});
	}
	{ // 25A thumbnails -> injected CTAs
		const s = at('then maybe every fourth'), e = at('although its worth'), t5 = at('fifth video'), tR = at('real ask');
		add({id: '25a thumbs', s, e, fs: true, sfx: [[s, 'whoosh'], [t5, 'pop'], [tR - 3, 'slam']], r: (f) => (
			<BG f={f} s={s} e={e}>
				{Array.from({length: 5}, (_, i) => {
					const lit = i === 4 && f >= t5;
					return <div key={i} style={abs(160 + i * 330, 380, {width: 300, height: 169, borderRadius: 16, background: lit ? C.acc : '#1d2a44', border: `4px solid ${lit ? C.yel : 'rgba(255,255,255,.2)'}`, display: 'grid', placeItems: 'center', color: '#fff', boxShadow: lit ? `0 0 50px ${C.acc}` : undefined, ...pop(f, s + 4 + i * 3)})}>{ic(IconPlayerPlay, 70)}</div>;
				})}
				<div style={pop(f, tR)}><Sticker x={1500} y={330} text="REAL ASK" bg={C.yel} color={C.ink} /></div>
				{[0, 1, 2, 3].map((i) => <div key={i} style={abs(160 + i * 330, 580, {width: 300, textAlign: 'center', font: `700 32px ${MONT}`, color: C.grey, opacity: fade(f, s + 10)})}>give</div>)}
			</BG>
		)});
		const s2 = at('moving away from the traditional'), e2 = at('he said that this'), tH = at('heres the hook'), tT = at('heres the thing'), tC = at('heres the call'), tX = at('and instead'), tI = at('injecting ctas');
		const marks: [string, number, number][] = [['Follow', at('follow me or subscribe'), 0.16], ['Share', at('share this'), 0.38], ['Book', at('my book'), 0.6], ['Course', at('free course'), 0.82]];
		add({id: '25b inject', s: s2, e: e2, fs: true, sfx: [[s2, 'whoosh'], [tH - 3, 'pop'], [tT - 3, 'pop'], [tC - 3, 'pop'], [tX, 'slam'], ...marks.map(([, t]) => [t - 3, 'pop'] as [number, Sfx])], r: (f) => {
			const oldOut = f >= tI - 2;
			return (
				<BG f={f} s={s2} e={e2}>
					{!oldOut && <>
						<div style={abs(0, 300, {width: 1920, display: 'flex', justifyContent: 'center', gap: 30, alignItems: 'center', font: `800 64px ${MONT}`})}>
							{([['Hook', tH], ['Teach', tT], ['CTA', tC]] as const).map(([t, tt], i) => (
								<React.Fragment key={t}>
									{i > 0 && <span style={{opacity: fade(f, tt - 4, 4), color: C.grey}}>→</span>}
									<span style={{background: '#1d2a44', border: '3px solid rgba(255,255,255,.25)', padding: '16px 40px', borderRadius: 20, ...pop(f, tt)}}>{t}</span>
								</React.Fragment>
							))}
						</div>
						<Strike x={420} y={345} w={1080} p={prog(f, tX, 8)} rot={-2} />
						<div style={abs(0, 520, {width: 1920, textAlign: 'center', font: `700 40px ${MONT}`, color: C.grey, opacity: fade(f, tX + 4)})}>the old framework</div>
					</>}
					{oldOut && <>
						<div style={abs(0, 180, {width: 1920, textAlign: 'center', font: `800 64px ${MONT}`, ...rise(f, tI)})}>CTAs <span style={{color: C.yel}}>injected</span> throughout</div>
						<div style={abs(170, 600, {width: 1580, height: 40, borderRadius: 20, background: 'rgba(255,255,255,.18)', ...rise(f, tI + 2)})} />
						<div style={abs(170, 600, {width: 1580 * prog(f, tI + 2, 40), height: 40, borderRadius: 20, background: C.acc})} />
						{marks.map(([lab, t, p]) => (
							<div key={lab} style={abs(170 + 1580 * p - 90, 430, {width: 180, textAlign: 'center', ...pop(f, t)})}>
								<div style={{background: C.yel, color: C.ink, font: `800 32px ${MONT}`, borderRadius: 12, padding: '8px 0'}}>{lab}</div>
								<div style={{width: 8, height: 120, background: C.yel, margin: '0 auto'}} />
							</div>
						))}
					</>}
				</BG>
			);
		}});
	}
	{
		const s = at('put your audience first') - 2, e = at('obsess over');
		add({id: '25c audience', s, e, mode: 'med', sfx: [[s + 2, 'slam']], r: (f) => <KeyLine f={f} size={96} words={line('put your audience first', s, ['audience', 'first'])} />});
		const s2 = at('from inconsistent posting') - 2, e2 = at('without you spending');
		add({id: '25d machine', s: s2, e: e2, mode: 'med', sfx: [[at('content machine') - 2, 'slam']], r: (f) => <KeyLine f={f} size={84} words={line('from inconsistent posting to a content machine', s2, ['content', 'machine'])} />});
	}

	/* ---------- RECAP / OUTRO ---------- */
	{ // 26A roadmap fly-over
		const s = at('so to recap'), e = at('be willing to put');
		const lit = [0, 1, 2, 3].map((i) => s + 12 + i * 22);
		add({id: '26 recap', s, e, fs: true, sfx: [[s, 'whoosh'], ...lit.map((t) => [t - 3, 'pop'] as [number, Sfx])], r: (f) => {
			const z = interpolate(f, [s, s + 40], [1.25, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
			return (
				<BG f={f} s={s} e={e}>
					<div style={{position: 'absolute', inset: 0, transform: `scale(${z})`}}><RoadmapSVG f={f} nodeLit={lit} titles={[true, true, true, true]} /></div>
					<div style={abs(0, 60, {width: 1920, textAlign: 'center', font: `800 44px ${MONT}`, letterSpacing: 8, color: C.accInk, opacity: fade(f, s + 4)})}>RECAP</div>
				</BG>
			);
		}});
	}
	{
		const t = at('subscribe button'), s = t - 10, e = TOTAL;
		add({id: '27 subscribe', s, e, mode: 'wide', sfx: [[s + 2, 'pop'], [t + 6, 'click']], r: (f) => <Subscribe f={f} s={s} click={t + 6} />});
	}

	// sanity: no zero-length scenes, sorted
	S.forEach((x) => {
		if (!(x.e > x.s)) throw new Error(`scene ${x.id} has e<=s (${x.s}..${x.e})`);
	});
	return S.sort((a, b) => a.s - b.s);
}

export const NODE_POS = NODES; // re-export for debugging
export {IconX, IconLock, IconRepeat, BEBAS};
