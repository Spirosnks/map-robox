import React from 'react';
import {AbsoluteFill, Audio, Img, Loop, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Aurora, BLUE, CREAM, FONT, Fonts, Foot, Frame, Glass, H, Icon, INK, Logo, Mark, P, Pill, Prompt, Rise, SERIF, SKY, Sfx, Tag, Typing, Bed, VFrame, clamp, ease, pop} from './kit';
import {Bento, Device, DateFilter, ReviewCard, Stars, PublishFlow, BuildCard, Chips, ExportCard, GAMES, GameCard, TenSeconds, ThumbTest, TrendCard, Updates, prog} from './blocks';

const Pad: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <AbsoluteFill style={{padding: '150px 72px 150px', ...style}}>{children}</AbsoluteFill>;
const float = (f: number, a = 10, s = 40, o = 0) => Math.sin(f / s + o) * a;

/* one word after another, each rising out of a blur */
const Words2: React.FC<{text: string; at: number; size?: number; align?: 'left' | 'center'; gap?: number}> = ({text, at, size = 104, align = 'center', gap = 3}) => {
  const f = useCurrentFrame(); let n = 0;
  return (
    <H size={size} align={align}>{text.split('\n').map((line, li) => (
      <div key={li}>{line.split(' ').map((w) => { const k = n++; const p = interpolate(f, [at + k * gap, at + k * gap + 16], [0, 1], {...clamp, easing: ease}); return <span key={k} style={{display: 'inline-block', marginRight: '0.24em', opacity: p, transform: `translateY(${(1 - p) * 46}px)`, filter: `blur(${(1 - p) * 12}px)`}}>{w}</span>; })}</div>
    ))}</H>
  );
};

/* 1 · brand card */
const Brand: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Aurora shape="lrise" base="#F6F8FF" lift={6} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 330}}>
        <Rise at={4}><Logo h={132} dark /></Rise>
        <Rise at={12}><P size={40} color="rgba(11,13,20,.7)" align="center" style={{marginTop: 34}}>Build Roblox games by chatting with AI</P></Rise>
      </AbsoluteFill>
      <Rise at={20} y={80} style={{position: 'absolute', left: 110, right: 110, bottom: -24}}>
        <Prompt dark w={860} text="Describe your game…" typed={interpolate(f, [34, 70], [0, 19], clamp)} lines={2} />
      </Rise>
    </AbsoluteFill>
  );
};

/* 2 · an open question: the prompt writes one idea after another, the genre chip follows */
const IDEAS: [string, number][] = [['A pizzeria tycoon where I hire chefs and unlock new ovens', 0], ['An obby over lava with checkpoints and a speed coil', 1], ['A pet simulator with eggs, trading and rare drops', 2]];
const CYC = 70;
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.min(2, Math.floor(f / CYC)), t = f - k * CYC, [text, chip] = IDEAS[k];
  const typed = k === 2 ? interpolate(t, [4, 40], [0, text.length], clamp) : interpolate(t, [4, 40, 58, 68], [0, text.length, text.length, 0], clamp);
  return (
    <AbsoluteFill>
      <Aurora shape="lrise" base="#F6F8FF" lift={34} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Rise at={2}><H size={104} align="center" color="#0B0D14">{'What will you\nbuild today?'}</H></Rise>
        <Rise at={12} y={60} style={{marginTop: 64}}><Prompt w={900} text={text} typed={typed} lines={2} /></Rise>
        <div style={{marginTop: 44}}><Chips items={['Tycoon', 'Obby', 'Simulator', 'Horror', 'Racing']} on={chip} at={20} light /></div>
      </AbsoluteFill>
      <Foot />
    </AbsoluteFill>
  );
};

/* 3 · "Your idea. Your game." — on "game", two rows of games made with Builblox slide in and keep scrolling */
const SHELF = ['img/game_moto.jpg', 'img/still_city.jpg', 'img/game_school.jpg', 'img/still_run.jpg', 'img/game_tower.jpg', 'img/still_arena.jpg', 'img/game_neon.jpg', 'img/game_jungle.jpg'];
const Idea: React.FC = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const AT = 30, W = 300, GAP = 24, STEP = W + GAP, LOOP = SHELF.length * STEP;
  const row = (r: number) => {
    const dir = r ? 1 : -1, shift = ((f * 3.2 * dir + r * 150) % LOOP + LOOP) % LOOP;
    return (
      <div style={{position: 'absolute', top: 540 + r * 336, left: -shift - LOOP * 0.5, display: 'flex', gap: GAP}}>
        {[...SHELF, ...SHELF, ...SHELF].map((_, i) => {
          const k = (i + r * 3) % SHELF.length, s = pop(f, fps, AT + 4 + ((i + r * 2) % 6) * 3, {damping: 14, stiffness: 170, mass: 0.7});
          return <div key={i} style={{transform: `scale(${0.6 + 0.4 * s}) translateY(${(1 - s) * 90}px)`, opacity: Math.min(1, s * 1.6), flex: 'none'}}><Frame src={SHELF[k]} w={W} h={312} r={36} pos="center 35%" style={{padding: 7}} /></div>;
        })}
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Aurora shape="rise" />
      {row(0)}{row(1)}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #07080C 0%, #07080C 30%, rgba(7,8,12,0) 42%)'}} />
      <Pad><Words2 at={2} size={132} align="left" text="Your idea." /><Words2 at={AT - 4} size={132} align="left" text="Your game." /></Pad>
      <Foot />
    </AbsoluteFill>
  );
};

/* 4 · TrackBlox, drawn: the date filter lit, three rising games with their real thumbnails and figures */
const Filters: React.FC<{at: number; size?: number}> = ({at, size = 34}) => {
  const f = useCurrentFrame(); const on = prog(f, at + 14, 10);
  return (
    <div style={{display: 'flex', gap: 16}}>
      <Rise at={at}><Pill size={size} glow={on > 0.5}><span style={{opacity: 0.6}}>Date</span><span style={{width: 2, height: size, background: 'rgba(255,255,255,.2)'}} /><span style={{color: on > 0.5 ? SKY : '#fff'}}>{on > 0.5 ? 'Last 30 days' : 'All time'}</span></Pill></Rise>
      <Rise at={at + 4}><Pill size={size}><span style={{opacity: 0.6}}>Sort</span><span style={{width: 2, height: size, background: 'rgba(255,255,255,.2)'}} />Growth</Pill></Rise>
    </div>
  );
};
const Zoom: React.FC = () => (
  <AbsoluteFill>
    <Aurora shape="lcorner" base="#F6F8FF" />
    <Pad style={{padding: '160px 72px'}}><Rise at={0}><Tag dark><Icon name="chart" size={28} color="#15161D" />TrackBlox</Tag></Rise><Rise at={6}><H size={96} color="#0B0D14" style={{marginTop: 30}}>{'Find the next game\nthat blows up.'}</H></Rise>
      <div style={{marginTop: 44}}><Filters at={14} /></div>
    </Pad>
    <div style={{position: 'absolute', left: 72, top: 628}}>
      {GAMES.map((g, i) => <Rise key={g.name} at={34 + i * 8} y={60} style={{marginBottom: 20}}><GameCard light g={g} at={34 + i * 8} i={i} /></Rise>)}
    </div>
    <Foot top dark />
  </AbsoluteFill>
);

/* 5 · statement in a serif italic, the frame flooded with blue */
const Serif: React.FC = () => (
  <AbsoluteFill>
    <Aurora shape="flood" />
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <Rise at={2}><Mark h={92} style={{margin: '0 auto 54px'}} /></Rise>
      <Rise at={8}><div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 500, fontSize: 168, lineHeight: 0.98, letterSpacing: '-0.035em', color: '#fff', textAlign: 'center'}}>No code<br />needed.</div></Rise>
      <Rise at={18}><P size={40} color="rgba(255,255,255,.9)" align="center" style={{marginTop: 50}}>You describe it. AI builds the game.</P></Rise>
    </AbsoluteFill>
    <Foot />
  </AbsoluteFill>
);

/* 6 · a real game being played, framed, running off the bottom edge */
const Game: React.FC = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const s = pop(f, fps, 12);
  return (
    <AbsoluteFill>
      <Aurora shape="rise" />
      <Pad><Rise at={0}><H size={100}>{'Describe a game.\nWe build\nthe rest.'}</H></Rise></Pad>
      <div style={{position: 'absolute', left: 150, top: 600 + (1 - s) * 200, opacity: Math.min(1, s * 1.5), transform: `rotate(${-3 + float(f, 0.6, 60)}deg)`}}>
        <div style={{position: 'relative', width: 780, height: 900}}>{['clips/g_city.mp4', 'clips/g_run.mp4', 'clips/g_arena.mp4'].map((v, i) => <Sequence key={v} from={i * 70} durationInFrames={70} layout="none"><div style={{position: 'absolute', inset: 0}}><VFrame src={v} w={780} h={900} r={48} /></div></Sequence>)}</div>
      </div>
      <Rise at={26} style={{position: 'absolute', left: 96, top: 1090}}><Tag style={{background: 'rgba(12,14,22,.8)'}}><span style={{width: 12, height: 12, borderRadius: 6, background: '#4ADE80'}} />Made with Builblox</Tag></Rise>
      <Foot top />
    </AbsoluteFill>
  );
};

/* 7 · light card: two generated thumbnails tested against each other */
const Thumbs: React.FC = () => (
  <AbsoluteFill style={{background: CREAM}}>
    <Pad style={{padding: '170px 72px'}}>
      <Rise at={0}><Tag dark><Icon name="image" size={28} color="#15161D" />Thumbnails</Tag></Rise>
      <Rise at={6}><H size={98} color="#111218" style={{marginTop: 34}}>{'Thumbnails\npeople want\nto click.'}</H></Rise>
    </Pad>
    <Rise at={10} y={70} style={{position: 'absolute', left: 36, right: 36, top: 690, height: 520, borderRadius: 64, overflow: 'hidden'}}><Aurora shape="flood" /></Rise>
    <div style={{position: 'absolute', left: 84, top: 770}}><ThumbTest at={16} w={912} /></div>
    <Foot dark />
  </AbsoluteFill>
);

/* 8 · 3D model: the goblin really moving in its frame, the chip of the running animation lit */
const ANIMS: [string, number][] = [['Idle', 0], ['Walk', 36], ['Run', 78], ['Attack', 120], ['Victory', 168]];
const animAt = (t: number) => { let k = 0; ANIMS.forEach(([, a], i) => { if (t >= a) k = i; }); return k; };
const Model: React.FC = () => {
  const f = useCurrentFrame();
  const on = animAt(f % 210);
  return (
    <AbsoluteFill>
      <Aurora shape="dome" lift={-10} />
      <Pad><Rise at={0}><Tag><Icon name="cube" size={28} />3D models</Tag></Rise><Rise at={6}><H size={86} style={{marginTop: 34}}>{'Type a character.\nWatch it move.'}</H></Rise></Pad>
      <Rise at={10} y={80} style={{position: 'absolute', left: 215, top: 540}}><VFrame src="clips/goblin.mp4" w={650} h={640} r={48} /></Rise>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1130, display: 'flex', justifyContent: 'center', gap: 14}}>
        {ANIMS.map(([c], i) => <Rise key={c} at={18 + i * 3}><Tag style={i === on ? {background: BLUE, boxShadow: '0 10px 40px rgba(58,99,255,.7)'} : {background: 'rgba(12,14,22,.78)'}}>{c}</Tag></Rise>)}
      </div>
      <Foot />
    </AbsoluteFill>
  );
};

/* 9 · the claim, set large over the glow: "code" is struck out and the answer is typed into a prompt */
const Words: React.FC = () => {
  const f = useCurrentFrame(); const strike = prog(f, 30, 14); const t = 'They describe.';
  return (
    <AbsoluteFill>
      <Aurora shape="flood" />
      <AbsoluteFill style={{background: 'radial-gradient(120% 80% at 50% 0%, rgba(7,8,12,.55), rgba(7,8,12,0) 70%)'}} />
      <AbsoluteFill style={{justifyContent: 'center', padding: '0 72px 60px'}}>
        <Rise at={0}><Mark h={70} style={{marginBottom: 54}} /></Rise>
        <Words2 at={4} size={118} align="left" text={'Roblox creators\ndon’t'} />
        <Rise at={18}><H size={118}><span style={{position: 'relative', display: 'inline-block', color: `rgba(255,255,255,${1 - strike * 0.55})`}}>code<span style={{position: 'absolute', left: -8, top: '54%', height: 12, borderRadius: 6, background: '#fff', width: `calc(${strike * 100}% + ${strike * 16}px)`, boxShadow: '0 0 30px rgba(255,255,255,.8)'}} /></span> anymore.</H></Rise>
        <Rise at={44} y={70} style={{marginTop: 64}}>
          <div style={{display: 'inline-flex', alignItems: 'center', gap: 26, height: 150, padding: '0 22px 0 46px', borderRadius: 75, background: '#fff', boxShadow: '0 40px 110px rgba(0,10,70,.55)', fontFamily: FONT}}>
            <div style={{fontSize: 92, fontWeight: 600, letterSpacing: '-0.045em', color: BLUE, minWidth: 560}}>{t.slice(0, Math.floor(interpolate(f, [52, 84], [0, t.length], clamp)))}<span style={{display: 'inline-block', width: 6, height: 86, background: BLUE, verticalAlign: '-12%', marginLeft: 4, opacity: f < 84 || Math.floor(f / 14) % 2 === 0 ? 1 : 0}} /></div>
            <div style={{width: 108, height: 108, borderRadius: 54, background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 14px 40px rgba(58,99,255,.6)'}}><Icon name="arrow" size={56} stroke={2.4} /></div>
          </div>
        </Rise>
      </AbsoluteFill>
      <Foot />
    </AbsoluteFill>
  );
};

/* 10 · the hand-off: an orb whose ring fills, three steps, then the game is live */
const Publish: React.FC = () => (
  <AbsoluteFill>
    <Aurora shape="lrise" base="#F6F8FF" lift={4} />
    <Pad><Rise at={0}><H size={112} color="#0B0D14">{'Download.\nPublish to Roblox.'}</H></Rise></Pad>
    <Rise at={8} y={80} style={{position: 'absolute', left: 72, top: 450}}><PublishFlow at={14} light /></Rise>
    <Foot dark />
  </AbsoluteFill>
);

/* 11 · the build as a bento: a sentence, beams, four tiles each making one part of the game */
const Build: React.FC = () => (
  <AbsoluteFill>
    <Aurora shape="rise" lift={4} />
    <Pad><Rise at={0}><H size={108}>{'One sentence in.\nA whole game out.'}</H></Rise></Pad>
    <Rise at={8} y={70} style={{position: 'absolute', left: 72, top: 444}}><Bento at={12} /></Rise>
    <Foot top />
  </AbsoluteFill>
);

/* carousels: a cover, four numbered slides each holding one drawn block, a closing call */
type Step = {title: string; sub: string; block: (f: number) => React.ReactNode};
const SNOW = 'A Christmas snowmobile game: I collect gifts, race rivals and hit a turbo boost';
const DECKS: Record<string, {tag: string; cover: string; coverSub: string; end: string; steps: Step[]; light?: boolean; plain?: boolean; coverArt?: () => React.ReactNode}> = {
  carousel: {tag: 'The guide', cover: 'Build your\nRoblox game\nin 4 steps.', coverSub: 'Without writing a single line of code.', end: 'Your turn.', steps: [
    {title: 'Find an idea\nthat already works', sub: 'TrackBlox shows you the games taking off right now.', block: () => <>{GAMES.map((g, i) => <Rise key={g.name} at={20 + i * 8} style={{marginBottom: 20}}><GameCard g={g} at={20 + i * 8} i={i} /></Rise>)}</>},
    {title: 'Describe your game\nin one sentence', sub: 'No code. Just write the way you talk.', block: (f) => <Prompt w={936} size={44} lines={3} text={SNOW} typed={interpolate(f, [24, 90], [0, SNOW.length], clamp)} />},
    {title: 'AI plans it\nand builds it', sub: 'Map, scripts, interface, sounds: all generated for you.', block: () => <div style={{marginTop: -40, transform: 'scale(.86)', transformOrigin: 'top left', width: 1088}}><Bento at={18} w={1088} /></div>},
    {title: 'Download and\npublish to Roblox', sub: 'One file, ready for Roblox Studio.', block: () => <ExportCard at={18} />},
  ]},
  viral: {tag: 'Playbook', cover: '4 ways to make\na Roblox game\ngo viral.', coverSub: 'What the games that blow up have in common.', end: 'Now build yours.', steps: [
    {title: 'Ride a trend\nwhile it’s early', sub: 'Spot the games that are climbing before everyone copies them.', block: () => <TrendCard at={18} />},
    {title: 'Hook players in\nthe first 10 seconds', sub: 'Give them a reward before they think about leaving.', block: () => <TenSeconds at={18} />},
    {title: 'Let the thumbnail\ndo the selling', sub: 'Make two. Keep the one people click.', block: () => <div style={{paddingTop: 30}}><ThumbTest at={18} /></div>},
    {title: 'Ship an update\nevery week', sub: 'Fresh content is what brings players back.', block: () => <Updates at={18} />},
  ]},
  what: {light: true, plain: true, tag: 'Explained', cover: 'What is\nBuilblox?', coverSub: 'The AI that builds Roblox games. Swipe.', end: 'Try it yourself.', steps: [
    {title: 'It tracks 400,000+\nRoblox games.', sub: 'Players, revenue and growth for each one, updated live. That part is called TrackBlox.', block: () => <>{GAMES.map((g, i) => <Rise key={g.name} at={20 + i * 8} style={{marginBottom: 20}}><GameCard light g={g} at={20 + i * 8} i={i} /></Rise>)}</>},
    {title: 'It helps you find\nyour game idea.', sub: 'See which games are rising right now, then make your own version.', block: () => <TrendCard at={18} />},
    {title: 'It builds your game\nfrom one sentence.', sub: 'Map, scripts, interface and sounds. No code.', block: () => <div style={{marginTop: -30, transform: 'scale(.86)', transformOrigin: 'top left', width: 1088}}><Bento at={18} w={1088} /></div>},
    {title: 'It makes your\nthumbnails too.', sub: 'And animated 3D models, ready for Roblox Studio.', block: () => <div style={{paddingTop: 30}}><ThumbTest at={18} light /></div>},
  ]},
  who: {plain: true, tag: 'Good question', cover: 'Who can use\nBuilblox?', coverSub: 'Short answer: anyone with an idea.', end: 'No code. No limits.', coverArt: () => <div style={{position: 'absolute', left: 72, top: 716, display: 'flex', alignItems: 'flex-end', gap: 30}}><Device kind="phone" s={0.39} at={10} /><Device kind="tablet" s={0.39} at={14} /><Device kind="laptop" s={0.39} at={18} /></div>, steps: [
    {title: 'On your phone.', sub: 'Type your idea on the bus. The game builds while you ride.', block: () => <div style={{marginLeft: 268, marginTop: -110}}><Device kind="phone" s={0.98} at={16} /></div>},
    {title: 'On your tablet.', sub: 'Same Builblox, bigger screen.', block: () => <div style={{marginLeft: 18, marginTop: -70}}><Device kind="tablet" at={16} /></div>},
    {title: 'On your computer.', sub: 'Then open the game in Roblox Studio and publish it.', block: () => <div style={{marginLeft: 8, marginTop: -70}}><Device kind="laptop" at={16} /></div>},
    {title: 'With zero coding\nexperience.', sub: 'If you can describe a game, you can make one.', block: () => <div style={{marginTop: 10}}><Chips items={['No code', 'Any age', 'Any idea']} on={0} at={18} /><div style={{marginTop: 40, marginLeft: 131, transform: 'scale(.72)', transformOrigin: 'top left', width: 936}}><Bento at={22} /></div></div>},
  ]},
  find: {tag: 'Step by step', cover: 'How to find\na viral\nRoblox game.', coverSub: '5 steps. About 5 minutes.', end: 'Your turn.', coverArt: () => <div style={{position: 'absolute', left: 72, bottom: 170, display: 'flex', gap: 16}}>{[1, 2, 3, 4, 5].map((n) => <Rise key={n} at={18 + n * 4}><Glass w={116} r={36} tint={0.16}><div style={{fontFamily: FONT, fontSize: 62, fontWeight: 600, color: '#fff', letterSpacing: '-0.04em'}}>{n}</div></Glass></Rise>)}</div>, steps: [
    {title: 'Open TrackBlox.', sub: 'It tracks 400,000+ Roblox games: players, revenue and growth.', block: () => <Rise at={18}><Prompt w={860} text="Search 400,000+ Roblox games" typed={99} lines={1} /></Rise>},
    {title: 'Set Date to\nLast 30 days.', sub: 'The old giants disappear. Only new games stay.', block: () => <DateFilter at={18} />},
    {title: 'Scroll what\nloaded.', sub: 'Every game here is new and already pulling players.', block: () => <div style={{transform: 'scale(.9)', transformOrigin: 'top left'}}>{GAMES.map((g, i) => <Rise key={g.name} at={20 + i * 8} style={{marginBottom: 18}}><GameCard g={g} at={20 + i * 8} i={i} /></Rise>)}</div>},
    {title: 'Open the one\nthat climbs.', sub: 'Check its live players, monthly revenue and game passes.', block: () => <div style={{transform: 'scale(.88)', transformOrigin: 'top left'}}><TrendCard at={18} /></div>},
    {title: 'Build your\nown version.', sub: 'Describe your twist. Builblox builds the game.', block: () => <div style={{marginLeft: 100, transform: 'scale(.78)', transformOrigin: 'top left', width: 936}}><Bento at={18} /></div>},
  ]},
};
const Slide: React.FC<{deck: string; i: number}> = ({deck, i}) => {
  const f = useCurrentFrame(); const D = DECKS[deck]; const L = !!D.light, last = D.steps.length + 1;
  const count = `${i + 1} / ${last + 1}`, ink = L ? '#0B0D14' : '#fff', soft = L ? 'rgba(11,13,20,.66)' : 'rgba(255,255,255,.78)';
  const bg = (dark: string, light: string, lift = 0) => <Aurora shape={L ? light : dark} base={L ? '#F6F8FF' : undefined} lift={lift} />;
  const num = (n: number) => L ? <div style={{width: 120, height: 120, borderRadius: 38, background: `linear-gradient(140deg, ${SKY}, ${BLUE})`, boxShadow: '0 20px 50px rgba(58,99,255,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 70, fontWeight: 600, color: '#fff', letterSpacing: '-0.04em'}}>{n}</div> : <Glass w={120} r={38} tint={0.16}><div style={{fontFamily: FONT, fontSize: 70, fontWeight: 600, color: '#fff', letterSpacing: '-0.04em'}}>{n}</div></Glass>;
  if (i === 0) return (
    <AbsoluteFill>{bg(deck === 'viral' ? 'corner' : 'rise', 'lrise')}
      <Pad><Rise at={0}><Tag dark={L}><Mark h={24} dark={L} />{D.tag}</Tag></Rise><Rise at={6}><H color={ink} size={D.plain ? 156 : deck === 'viral' ? 124 : 136} style={{marginTop: 40}}>{D.cover}</H></Rise><Rise at={14}><P size={42} style={{marginTop: 40}} color={soft}>{D.coverSub}</P></Rise></Pad>
      {D.coverArt ? D.coverArt() : null}
      {deck === 'viral' ? <div style={{position: 'absolute', left: 72, bottom: 170, display: 'flex', gap: 18}}>{[1, 2, 3, 4].map((n) => <Rise key={n} at={18 + n * 4}><Glass w={132} r={40} tint={0.16}><div style={{fontFamily: FONT, fontSize: 70, fontWeight: 600, color: '#fff', letterSpacing: '-0.04em'}}>{n}</div></Glass></Rise>)}</div> : null}
      {deck === 'what' ? <Rise at={18} y={70} style={{position: 'absolute', left: 72, top: 760}}><Prompt w={860} text="A pizzeria tycoon where I hire chefs" typed={interpolate(f, [24, 60], [0, 36], clamp)} lines={1} /></Rise> : null}
      <div style={{position: 'absolute', right: 72, bottom: 150}}>{L ? <div style={{width: 150, height: 150, borderRadius: 75, background: '#fff', boxShadow: '0 24px 60px rgba(0,10,70,.35)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{transform: 'rotate(90deg)'}}><Icon name="arrow" size={64} stroke={1.8} color={BLUE} /></div></div> : <Glass w={150} r={75} tint={0.16}><div style={{transform: 'rotate(90deg)'}}><Icon name="arrow" size={64} stroke={1.8} /></div></Glass>}</div>
      <Foot right={count} />
    </AbsoluteFill>
  );
  if (i === last) return (
    <AbsoluteFill>{bg('dome', 'lrise', L ? 30 : -4)}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Rise at={0}><H size={104} align="center" color={ink}>{D.end}</H></Rise>
        <Rise at={8} y={60} style={{marginTop: 60}}><Prompt w={900} text="Describe your first game…" typed={interpolate(f, [16, 50], [0, 25], clamp)} /></Rise>
        <Rise at={18}><Pill size={40} glow style={{marginTop: 70}}>builblox.com</Pill></Rise>
      </AbsoluteFill>
      <Foot right={count} />
    </AbsoluteFill>
  );
  const s = D.steps[i - 1];
  return (
    <AbsoluteFill>{bg(i % 2 ? 'corner' : 'rise', i % 2 ? 'lcorner' : 'lrise')}
      <Pad>
        {D.plain ? null : <Rise at={0}>{num(i)}</Rise>}
        <Rise at={6}><H size={96} color={ink} style={{marginTop: D.plain ? 20 : 36}}>{s.title}</H></Rise>
        <Rise at={12}><P size={38} color={soft} style={{marginTop: 22, maxWidth: 900}}>{s.sub}</P></Rise>
      </Pad>
      <Rise at={16} y={80} style={{position: 'absolute', left: 72, top: D.plain ? 620 : 690}}>{s.block(f)}</Rise>
      <Foot top dark={L} right={count} />
    </AbsoluteFill>
  );
};

export const POSTS: Record<string, React.FC> = {
  'post-1-brand': Brand, 'post-2-prompt': Ask, 'post-3-your-game': Idea, 'post-4-trackblox': Zoom, 'post-5-no-code': Serif,
  'post-6-game': Game, 'post-7-thumbnails': Thumbs, 'post-9-words': Words, 'post-10-publish': Publish, 'post-11-build': Build, 'post-12-reviews': () => <Reviews />, 'post-13-creators': () => <Creators />,
  ...Object.fromEntries(['carousel', 'viral', 'what', 'who'].flatMap((d) => [0, 1, 2, 3, 4, 5].map((i) => [`${d}-${i + 1}`, () => <Slide deck={d} i={i} />]))),
  ...Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((i) => [`find-${i + 1}`, () => <Slide deck="find" i={i} />])),
};
const REVIEWS = [
  {name: 'ZeqhixDev', since: 'Customer for 1 week', n: 5, img: 'img/rev/r1.jpg', text: "I just wanted to make a game for my friends. It's at 58,000 visits and earned its first Robux last Tuesday. I still can't believe it."},
  {name: 'kaelthebuilder', since: 'Customer for 1 month', n: 4, img: 'img/rev/r4.jpg', text: 'Not perfect on the first try, but I ask it to change one thing and it changes exactly that thing.'},
  {name: 'Skyzo', since: 'Customer for 2 months', n: 5, img: 'img/rev/r15.jpg', text: "Four games published, two really took off. One is at 74,000 visits and pays for itself. I hadn't shipped anything in three years."},
];
const Reviews: React.FC = () => (
  <AbsoluteFill><Aurora shape="rise" lift={10} />
    <AbsoluteFill style={{padding: '84px 72px 0'}}>
      <Rise at={0}><Tag><Mark h={24} />Reviews</Tag></Rise>
      <Rise at={6}><H size={100} style={{marginTop: 30}}>{'They say it better\nthan we do.'}</H></Rise>
      <Rise at={14}><div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 26, fontFamily: FONT, fontSize: 30, color: 'rgba(255,255,255,.8)'}}><Stars n={5} size={38} at={16} />Verified reviews from builblox.com</div></Rise>
    </AbsoluteFill>
    {REVIEWS.map((r, i) => <Rise key={r.name} at={24 + i * 12} y={90} style={{position: 'absolute', left: 72 + [0, 26, 0][i], top: 470 + [0, 284, 524][i]}}><ReviewCard r={r} at={24 + i * 12} w={910} tilt={[-1.2, 1, -0.8][i]} /></Rise>)}
  </AbsoluteFill>
);
const Creators: React.FC = () => {
  const f = useCurrentFrame(); const n = Math.round(interpolate(f, [8, 80], [61000, 89203], {...clamp, easing: ease}));
  return (
    <AbsoluteFill><Aurora shape="lrise" base="#F6F8FF" lift={10} />
      <AbsoluteFill style={{padding: '150px 72px 0'}}>
        <Rise at={0}><Tag dark><Mark h={24} dark />Community</Tag></Rise>
        <Rise at={6}><div style={{fontFamily: FONT, fontSize: 236, fontWeight: 600, letterSpacing: '-0.06em', lineHeight: 1, color: '#0B0D14', marginTop: 50, fontVariantNumeric: 'tabular-nums'}}>{n.toLocaleString('en-US')}<span style={{color: BLUE}}>+</span></div></Rise>
        <Rise at={14}><H size={80} color="#0B0D14" style={{marginTop: 26}}>{'creators already build\ntheir Roblox games here.'}</H></Rise>
        <Rise at={24}><div style={{display: 'flex', alignItems: 'center', marginTop: 56}}>
          {['r1', 'r4', 'r6', 'r15'].map((r, i) => <Img key={r} src={staticFile(`img/rev/${r}.jpg`)} style={{width: 108, height: 108, borderRadius: 54, border: '6px solid #fff', marginLeft: i ? -30 : 0, objectFit: 'cover', boxShadow: '0 10px 30px rgba(0,10,70,.25)'}} />)}
          <div style={{marginLeft: 26}}><Stars n={5} size={40} at={30} /><div style={{fontFamily: FONT, fontSize: 28, color: 'rgba(11,13,20,.66)', marginTop: 8}}>Verified reviews on builblox.com</div></div>
        </div></Rise>
      </AbsoluteFill>
      <Rise at={34} y={60} style={{position: 'absolute', left: 72, bottom: 150}}><Pill size={40} glow>Join them · builblox.com</Pill></Rise>
      <Foot right="builblox.com" />
    </AbsoluteFill>
  );
};
const TYPED: Record<string, [number, number][]> = {'post-1-brand': [[34, 70]], 'post-2-prompt': [[4, 40], [74, 110], [144, 180]], 'carousel-3': [[24, 90]], 'post-9-words': [[52, 84]], 'post-11-build': [[16, 46]], 'carousel-6': [[16, 50]], 'viral-6': [[16, 50]], 'what-6': [[16, 50]], 'who-6': [[16, 50]], 'what-1': [[24, 60]]};
const HITS: Record<string, [number, string, number][]> = {
  'post-3-your-game': [[2, 's_swish1', 0.35], [28, 's_thump', 0.4], [36, 's_pop', 0.35], [44, 's_pop', 0.3], [52, 's_pop', 0.25]],
  'post-4-trackblox': [[2, 's_swish1', 0.3], [28, 's_tap', 0.5], [36, 's_pop', 0.35], [44, 's_pop', 0.32], [52, 's_pop', 0.3], [92, 's_chime', 0.35]],
  'post-6-game': [[2, 's_swish1', 0.35], [14, 's_thump', 0.4], [70, 's_pop', 0.35], [140, 's_pop', 0.35]],
  'post-7-thumbnails': [[2, 's_swish1', 0.3], [18, 's_pop', 0.35], [26, 's_pop', 0.3], [50, 's_tap', 0.5], [56, 's_chime', 0.35]],
  'post-8-3d-model': [[2, 's_swish1', 0.35], [12, 's_thump', 0.4], [36, 's_pop', 0.35], [78, 's_pop', 0.35], [120, 's_pop', 0.35], [168, 's_chime', 0.4]],
  'post-9-words': [[2, 's_swish1', 0.3], [30, 's_swish2', 0.4], [44, 's_pop', 0.35], [88, 's_chime', 0.4]],
  'post-10-publish': [[2, 's_swish1', 0.3], [10, 's_thump', 0.35], [76, 's_chime', 0.4], [80, 's_ding', 0.3], [94, 's_ding', 0.3], [108, 's_ding', 0.3], [124, 's_pop', 0.45]],
  'post-11-build': [[2, 's_swish1', 0.3], [48, 'enter', 0.6], [52, 's_swish2', 0.35], [98, 's_ding', 0.3], [114, 's_ding', 0.3], [130, 's_ding', 0.3], [146, 's_chime', 0.42]],
};
const OWN_BED: Record<string, string> = {'post-13-creators': 'bed_6', 'post-12-reviews': 'bed_3', 'post-1-brand': 'bed_1', 'post-2-prompt': 'bed_2', 'post-3-your-game': 'bed_3', 'post-4-trackblox': 'bed_4', 'post-6-game': 'bed_5', 'post-7-thumbnails': 'bed_6', 'post-9-words': 'bed_7', 'post-10-publish': 'bed_8', 'post-11-build': 'bed_9'};
export const Post: React.FC<{id: string}> = ({id}) => {
  const C = POSTS[id]; const {durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: INK}}><Fonts /><Bed len={durationInFrames} name={OWN_BED[id] ?? 'bed_1'} />
      {(HITS[id] ?? [[2, 's_swish1', 0.35], [14, 's_pop', 0.35]]).map(([at, n, v], i) => <Sfx key={i} at={at} name={n} vol={v} />)}
      {(TYPED[id] ?? []).map(([a, b], i) => <Typing key={i} from={a} to={b} />)}
      <C />
    </AbsoluteFill>
  );
};

const Outro: React.FC<{p: number; line: string}> = ({p, line}) => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: p, transform: `scale(${0.92 + 0.08 * p})`}}>
    <Logo h={150} />
    <P size={50} color="rgba(255,255,255,.92)" align="center" style={{marginTop: 40}}>{line}</P>
    <Pill size={42} glow style={{marginTop: 64}}>builblox.com</Pill>
  </AbsoluteFill>
);

/* reel 1 · opens on a game being played, then shows the sentence it came from, then two more games */
const MORE: [src: string, title: string, kind: string][] = [['clips/g_run.mp4', 'So did this one.', 'Endless runner'], ['clips/g_arena.mp4', 'And this one.', 'Arena fighter']];
export const Reel: React.FC = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const text = 'An open-world city with cars, cops and a wanted level';
  const A = 80, SEND = A + 76, B = SEND + 14, CUT = 58, END = B + CUT * 2;
  const open = 1 - interpolate(f, [A - 4, A + 8], [0, 1], {...clamp, easing: ease});
  const surge = interpolate(f, [SEND, SEND + 10, SEND + 40], [0, 1, 0], clamp);
  const out = interpolate(f, [SEND + 4, SEND + 16], [0, 1], {...clamp, easing: ease});
  const press = interpolate(f, [SEND - 6, SEND, SEND + 8], [0, 1, 0], clamp);
  const gi = Math.min(1, Math.max(0, Math.floor((f - B) / CUT))), g0 = B + gi * CUT;
  const gp = pop(f, fps, g0, {damping: 15, stiffness: 180, mass: 0.7});
  const fin = interpolate(f, [END, END + 14], [0, 1], {...clamp, easing: ease});
  const kick = interpolate(f, [g0, g0 + 5, g0 + 22], [0, 1, 0], clamp);
  return (
    <AbsoluteFill style={{background: INK}}><Fonts />
      <Audio src={staticFile('sfx/music.wav')} volume={(fr) => 0.16 * interpolate(fr, [0, 12, 352, 372], [0, 1, 1, 0], clamp)} />
      <Sfx at={4} name="s_thump" vol={0.4} /><Sfx at={A - 4} name="s_swish2" vol={0.45} /><Typing from={A + 14} to={SEND - 12} /><Sfx at={SEND - 3} name="enter" vol={0.7} /><Sfx at={SEND + 4} name="s_swish1" vol={0.45} />
      {[0, 1].map((i) => <Sfx key={i} at={B + i * CUT} name="s_thump" vol={0.42} />)}<Sfx at={END - 2} name="s_swish3" vol={0.45} /><Sfx at={END + 8} name="s_chime" vol={0.5} />
      <Aurora shape="rise" power={1 + surge * 0.5 + kick * 0.2} lift={12 + surge * 26 + kick * 4} />
      <AbsoluteFill style={{background: '#DCE7FF', opacity: surge * 0.35}} />
      {open > 0 ? (
        <AbsoluteFill style={{opacity: open, transform: `scale(${1.1 - 0.1 * interpolate(f, [0, A], [0, 1], clamp) - (1 - open) * 0.2})`, borderRadius: (1 - open) * 120, overflow: 'hidden'}}>
          <OffthreadVideo src={staticFile('clips/g_city.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(7,8,12,.88) 0%, rgba(7,8,12,.5) 26%, rgba(7,8,12,0) 46%, rgba(7,8,12,0) 76%, rgba(7,8,12,.75) 100%)'}} />
        </AbsoluteFill>
      ) : null}
      {open > 0 ? <div style={{position: 'absolute', left: 72, right: 72, top: 210, opacity: open}}><Words2 at={6} size={124} align="left" text={'This game\nstarted as\none sentence.'} /></div> : null}
      {f >= A - 4 && out < 1 ? (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: 1 - out, transform: `scale(${1 - out * 0.12}) translateY(${-out * 80}px)`, filter: `blur(${out * 14}px)`}}>
          <Words2 at={A + 2} size={96} text="This sentence." />
          <Rise at={A + 8} y={70} style={{marginTop: 70}}><Prompt w={940} size={46} lines={2} text={text} typed={interpolate(f, [A + 14, SEND - 12], [0, text.length], clamp)} press={press} /></Rise>
        </AbsoluteFill>
      ) : null}
      {f >= B && fin < 1 ? (
        <AbsoluteFill style={{opacity: 1 - fin}}>
          <div key={gi} style={{position: 'absolute', left: 72, right: 72, top: 200}}><Words2 at={g0 + 2} size={120} align="left" text={MORE[gi][1]} /></div>
          <div style={{position: 'absolute', left: 150, top: 440, transform: `scale(${0.88 + 0.12 * gp}) rotate(${(gi % 2 ? 2 : -2) * (1.6 - 0.6 * gp)}deg) translateY(${(1 - gp) * 120}px)`, opacity: Math.min(1, gp * 2)}}>
            <Sequence from={g0} layout="none"><VFrame key={gi} src={MORE[gi][0]} w={780} h={1300} r={64}>
              <div style={{position: 'absolute', left: 24, bottom: 24}}><Tag style={{background: 'rgba(12,14,22,.72)'}}><span style={{width: 12, height: 12, borderRadius: 6, background: '#4ADE80'}} />{MORE[gi][2]}</Tag></div>
            </VFrame></Sequence>
          </div>
        </AbsoluteFill>
      ) : null}
      <Outro p={fin} line="What’s your sentence?" />
    </AbsoluteFill>
  );
};

/* reel 2 · opens on the character already moving; the prompt that made it only arrives at the end */
const LINES = ['Nobody\nmodeled him.', 'Nobody\nrigged him.', 'Nobody\nanimated him.', 'Someone just\ntyped this.', 'Someone just\ntyped this.'];
export const Reel3D: React.FC = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const text = 'A green goblin warrior with leather armor and big ears';
  const END = 214, T0 = 124, SEND = 176;
  const on = animAt(Math.min(209, f)), a0 = ANIMS[on][1];
  const gp = pop(f, fps, 0, {damping: 15, stiffness: 150, mass: 0.8});
  const kick = interpolate(f, [a0, a0 + 5, a0 + 20], [0, 1, 0], clamp);
  const pin = pop(f, fps, T0 - 6, {damping: 17, stiffness: 160, mass: 0.8});
  const press = interpolate(f, [SEND - 6, SEND, SEND + 8], [0, 1, 0], clamp);
  const fin = interpolate(f, [END, END + 14], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{background: INK}}><Fonts /><Bed len={300} name="bed_10" vol={0.55} />
      <Sfx at={2} name="s_thump" vol={0.45} />{ANIMS.slice(1, 4).map(([n, a]) => <Sfx key={n} at={a} name="s_pop" vol={0.38} />)}
      <Sfx at={T0 - 6} name="s_swish2" vol={0.4} /><Typing from={T0 + 4} to={SEND - 8} /><Sfx at={SEND - 3} name="enter" vol={0.7} /><Sfx at={SEND + 2} name="s_chime" vol={0.45} />
      <Sfx at={END - 2} name="s_swish3" vol={0.45} /><Sfx at={END + 8} name="s_chime" vol={0.5} />
      <Aurora shape="dome" power={1 + kick * 0.3} lift={-8 + kick * 4} />
      {fin < 1 ? (
        <AbsoluteFill style={{opacity: 1 - fin}}>
          <div key={Math.min(on, 3)} style={{position: 'absolute', left: 72, right: 72, top: 170}}><Words2 at={ANIMS[Math.min(on, 3)][1]} size={128} align="left" text={LINES[on]} /></div>
          <div style={{position: 'absolute', left: 120, top: 520 - pin * 40, transform: `scale(${0.86 + 0.14 * gp + kick * 0.015 - pin * 0.06})`, opacity: Math.min(1, gp * 2)}}>
            <VFrame src="clips/goblin.mp4" w={840} h={1000} r={64} />
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 1590, display: 'flex', justifyContent: 'center', gap: 16, opacity: 1 - pin}}>
            {ANIMS.map(([c], i) => <Tag key={c} style={{height: 72, padding: '0 30px', fontSize: 34, ...(i === on ? {background: BLUE, boxShadow: '0 10px 40px rgba(58,99,255,.7)', transform: `scale(${1 + kick * 0.08})`} : {background: 'rgba(12,14,22,.78)'})}}>{c}</Tag>)}
          </div>
          <div style={{position: 'absolute', left: 70, top: 1360 + (1 - pin) * 500, opacity: Math.min(1, pin * 1.5)}}><Prompt w={940} size={46} lines={2} chip="3D model" text={text} typed={interpolate(f, [T0 + 4, SEND - 8], [0, text.length], clamp)} press={press} /></div>
        </AbsoluteFill>
      ) : null}
      <Outro p={fin} line="Type it. Meet it." />
    </AbsoluteFill>
  );
};

/* reel 3 · TrackBlox, fully drawn: a claim, the filter switches to 30 days, three games count up */
export const ReelTrack: React.FC = () => {
  const f = useCurrentFrame();
  const A = 64, END = 250;
  const intro = 1 - interpolate(f, [A - 6, A + 6], [0, 1], {...clamp, easing: ease});
  const fin = interpolate(f, [END, END + 14], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{background: INK}}><Fonts /><Bed len={340} name="bed_b" vol={0.55} />
      <Sfx at={4} name="s_swish1" vol={0.35} /><Sfx at={A - 4} name="s_swish2" vol={0.4} /><Sfx at={A + 22} name="s_tap" vol={0.55} />
      {[0, 1, 2].map((i) => <Sfx key={i} at={A + 34 + i * 10} name="s_pop" vol={0.36} />)}<Sfx at={A + 100} name="s_chime" vol={0.4} /><Sfx at={END - 2} name="s_swish3" vol={0.45} /><Sfx at={END + 8} name="s_chime" vol={0.5} />
      <Aurora shape="corner" power={1.1} />
      {intro > 0 ? <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: intro, transform: `scale(${1 + (1 - intro) * 0.1})`, filter: `blur(${(1 - intro) * 14}px)`}}><Words2 at={6} size={128} text={'Every hit game\nwas tiny\n30 days ago.'} /></AbsoluteFill> : null}
      {f >= A - 6 && fin < 1 ? (
        <AbsoluteFill style={{opacity: 1 - fin}}>
          <div style={{position: 'absolute', left: 72, right: 72, top: 200}}>
            <Rise at={A}><Tag><Icon name="chart" size={28} />TrackBlox</Tag></Rise>
            <div style={{marginTop: 28}}><Words2 at={A + 2} size={104} align="left" text={'See them\nwhile they’re small.'} /></div>
            <div style={{marginTop: 50}}><Filters at={A + 8} size={40} /></div>
          </div>
          <div style={{position: 'absolute', left: 72, top: 800}}>
            {GAMES.map((g, i) => <Rise key={g.name} at={A + 32 + i * 10} y={70} style={{marginBottom: 24}}><GameCard g={g} at={A + 32 + i * 10} i={i} /></Rise>)}
          </div>
          <div style={{position: 'absolute', left: 72, right: 72, top: 1570}}><Words2 at={A + 110} size={112} align="left" text="Find it first." /></div>
        </AbsoluteFill>
      ) : null}
      <Outro p={fin} line="Then build your own." />
    </AbsoluteFill>
  );
};

/* carousel "top 5": the month's highest-earning games as TrackBlox estimates them, counted down, then the source */
const TOP: {img: string; name: string; by: string; rev: string; players: string; age: string}[] = [
  {img: 'img/top_0.jpg', name: 'Anime Pixel Legends', by: 'FairsGames', rev: '$762.4K', players: '717,941', age: '1 month old'},
  {img: 'img/top_2.jpg', name: 'Steal An Egg', by: 'and Collect Rare Pets', rev: '$662.1K', players: '369,509', age: '5 months old'},
  {img: 'img/top_3.jpg', name: 'Brookhaven RP', by: 'Voldex', rev: '$505.6K', players: '338,231', age: '6.6 years old'},
  {img: 'img/top_1.jpg', name: 'Adopt Me!', by: 'Uplift Games', rev: '$487.1K', players: '414,300', age: '9.4 years old'},
  {img: 'img/top_4.jpg', name: 'Blox Fruits', by: 'Gamer Robot Inc', rev: '$354.5K', players: '287,210', age: '7.9 years old'},
];
const Chip: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{display: 'flex', alignItems: 'center', gap: 12, height: 68, padding: '0 26px', borderRadius: 999, fontFamily: FONT, fontSize: 30, fontWeight: 500, color: '#fff', background: 'rgba(12,14,22,.72)', boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,.18)'}}>{children}</div>;
const TopSlide: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame(); const count = `${i + 1} / 7`;
  if (i === 0) return (
    <AbsoluteFill><Aurora shape="rise" />
      <Pad><Rise at={0}><Tag><Icon name="chart" size={28} />This month on Roblox</Tag></Rise><Rise at={6}><H size={112} style={{marginTop: 36}}>{'The 5 games\nthat made the\nmost money.'}</H></Rise></Pad>
      {[4, 3, 2, 1, 0].map((k) => { const p = prog(f, 14 + (4 - k) * 5, 28); return <div key={k} style={{position: 'absolute', left: 90 + k * 150, top: 760 + (1 - p) * 200 + Math.abs(k - 2) * 26, opacity: p, transform: `rotate(${(k - 2) * 5}deg)`, zIndex: 5 - Math.abs(k - 2)}}><Frame src={TOP[k].img} w={330} h={196} r={30} style={{padding: 7}} /></div>; })}
      <Rise at={34} style={{position: 'absolute', left: 72, top: 1050}}><P size={40} color="rgba(255,255,255,.88)">With the numbers. Swipe.</P></Rise>
      <Foot right={count} />
    </AbsoluteFill>
  );
  if (i === 6) return (
    <AbsoluteFill><Aurora shape="dome" lift={-6} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Rise at={0}><H size={128} align="center">How do I know?</H></Rise>
        <Rise at={10} y={60} style={{marginTop: 60}}>
          <div style={{width: 900, padding: 44, borderRadius: 48, boxSizing: 'border-box', background: 'linear-gradient(180deg, rgba(24,28,44,.92), rgba(11,13,21,.92))', boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,.2), inset 0 0 0 1.5px rgba(255,255,255,.09), 0 40px 100px rgba(0,6,40,.55)', textAlign: 'center'}}>
            <div style={{display: 'flex', justifyContent: 'center'}}><Tag><Icon name="chart" size={28} />TrackBlox</Tag></div>
            <H size={72} align="center" style={{marginTop: 26}}>{'I used TrackBlox\non builblox.com'}</H>
            <P size={34} align="center" style={{marginTop: 20}}>Every Roblox game, tracked live: players, revenue, growth.</P>
          </div>
        </Rise>
        <Rise at={22}><Pill size={40} glow style={{marginTop: 60}}>builblox.com</Pill></Rise>
      </AbsoluteFill>
      <Foot right={count} />
    </AbsoluteFill>
  );
  const rank = 6 - i, g = TOP[rank - 1];
  return (
    <AbsoluteFill><Aurora shape={i % 2 ? 'corner' : 'rise'} />
      <div style={{position: 'absolute', left: 72, top: 150, display: 'flex', alignItems: 'center', gap: 26}}>
        <Rise at={0}><Glass w={150} h={120} r={38} tint={0.16}><div style={{fontFamily: FONT, fontSize: 70, fontWeight: 600, color: '#fff', letterSpacing: '-0.04em'}}>#{rank}</div></Glass></Rise>
        <Rise at={4}><div><H size={70}>{g.name}</H><P size={32} style={{marginTop: 4}}>{g.by}</P></div></Rise>
      </div>
      <Rise at={8} y={70} style={{position: 'absolute', left: 72, top: 330}}><Frame src={g.img} w={936} h={536} r={48} /></Rise>
      <div style={{position: 'absolute', left: 72, right: 72, top: 900}}>
        <Rise at={16}><div style={{fontFamily: FONT, fontSize: 200, fontWeight: 600, letterSpacing: '-0.06em', lineHeight: 1, color: '#fff', textShadow: '0 20px 80px rgba(58,99,255,.8)'}}>{g.rev}</div></Rise>
        <Rise at={20}><P size={38} color="rgba(255,255,255,.85)" style={{marginTop: 8}}>estimated revenue this month</P></Rise>
        <Rise at={24} style={{display: 'flex', gap: 14, marginTop: 34}}><Chip><span style={{width: 12, height: 12, borderRadius: 6, background: '#4ADE80', boxShadow: '0 0 12px #4ADE80'}} />{g.players} playing now</Chip><Chip>{g.age}</Chip></Rise>
      </div>
      <Foot top right={count} />
    </AbsoluteFill>
  );
};
[0, 1, 2, 3, 4, 5, 6].forEach((i) => { POSTS[`top5-${i + 1}`] = () => <TopSlide i={i} />; });

/* the profile as it would look: stills stay still, motion posts and reels play in the grid, then the page scrolls */
const GRID: [string, 'v' | 'i', string][] = [['what', 'i', 'car'], ['reel-1', 'v', 'reel'], ['post-13', 'v', 'reel'], ['who', 'i', 'car'], ['post-2', 'v', 'reel'], ['post-12', 'v', 'reel'], ['post-9', 'v', 'reel'], ['steps', 'i', 'car'], ['post-4', 'v', 'reel'], ['find', 'i', 'car'], ['post-10', 'v', 'reel'], ['reel-3', 'v', 'reel'], ['post-7', 'v', 'reel'], ['top5', 'i', 'car'], ['post-5', 'i', ''], ['reel-2', 'v', 'reel'], ['post-1', 'v', 'reel'], ['ways', 'i', 'car'], ['post-11', 'v', 'reel'], ['post-3', 'v', 'reel'], ['post-6', 'v', 'reel']];
export const Profile: React.FC = () => {
  const f = useCurrentFrame(); const TW = 356, TH = 445, G = 6;
  const y = interpolate(f, [100, 330], [0, -1912], {...clamp, easing: ease});
  const ink = '#0c0d10';
  return (
    <AbsoluteFill style={{background: '#fff', fontFamily: 'system-ui, -apple-system, Helvetica, Arial, sans-serif', color: ink}}><Fonts />
      <div style={{transform: `translateY(${y}px)`}}>
        <div style={{height: 150, padding: '70px 44px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 58, fontWeight: 700, letterSpacing: '-0.02em'}}>builblox<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg></div>
        <div style={{display: 'flex', alignItems: 'center', padding: '30px 44px 0', gap: 60}}>
          <div style={{width: 230, height: 230, borderRadius: '50%', padding: 8, boxSizing: 'border-box', background: `linear-gradient(140deg, ${SKY}, ${BLUE}, #7B5CFF)`}}><div style={{width: '100%', height: '100%', borderRadius: '50%', border: '7px solid #fff', boxSizing: 'border-box', background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mark h={96} /></div></div>
          <div style={{flex: 1, display: 'flex', justifyContent: 'space-around', textAlign: 'center', fontSize: 38}}>{[['21', 'posts'], ['—', 'followers'], ['—', 'following']].map(([a, b]) => <div key={b}><div style={{fontSize: 50, fontWeight: 700}}>{a}</div>{b}</div>)}</div>
        </div>
        <div style={{padding: '30px 44px 0', fontSize: 40, lineHeight: 1.35}}><b>Builblox</b><br />Describe a game. We build the rest.<br />Build Roblox games by chatting with AI. No code.<br /><span style={{color: BLUE, fontWeight: 600}}>builblox.com</span></div>
        <div style={{display: 'flex', gap: 16, padding: '36px 44px 40px'}}><div style={{flex: 1, height: 92, borderRadius: 22, background: BLUE, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 600}}>Follow</div><div style={{flex: 1, height: 92, borderRadius: 22, background: '#EFEFF2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 600}}>Message</div></div>
        <div style={{display: 'grid', gridTemplateColumns: `repeat(3, ${TW}px)`, gap: G}}>
          {GRID.map(([n, k, b]) => (
            <div key={n} style={{width: TW, height: TH, position: 'relative', overflow: 'hidden', background: INK}}>
              {k === 'v' ? <Loop durationInFrames={n.startsWith('reel') ? 290 : 208}><OffthreadVideo src={staticFile(`mock/${n}.mp4`)} muted style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} /></Loop> : <Img src={staticFile(`mock/${n}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />}
              {b ? <svg width="44" height="44" viewBox="0 0 24 24" style={{position: 'absolute', right: 14, top: 14, filter: 'drop-shadow(0 2px 6px rgba(0,0,0,.5))'}}>{b === 'reel' ? <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="#fff" strokeWidth="2" /><path d="m10 8.5 5.5 3.5-5.500 3.500Z" fill="#fff" /></> : <><rect x="7" y="3" width="14" height="14" rx="3" fill="#fff" /><path d="M4 8v10a3 3 0 0 0 3 3h10" fill="none" stroke="#fff" strokeWidth="2" /></>}</svg> : null}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
