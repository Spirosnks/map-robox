import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Aurora, BLUE, CREAM, FONT, Fonts, Foot, Frame, Glass, H, Icon, INK, Logo, Mark, P, Pill, Prompt, Rise, SERIF, SKY, Sfx, Tag, Typing, Bed, VFrame, clamp, ease, pop} from './kit';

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
/* 1 · brand card: the wordmark over the glow, a dark prompt peeking from the bottom */
const Brand: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Aurora shape="rise" />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 330}}>
        <Rise at={4}><Logo h={132} /></Rise>
        <Rise at={12}><P size={40} color="rgba(255,255,255,.86)" align="center" style={{marginTop: 34}}>Build Roblox games by chatting with AI</P></Rise>
      </AbsoluteFill>
      <Rise at={20} y={80} style={{position: 'absolute', left: 110, right: 110, bottom: -24}}>
        <Prompt dark w={860} text="Describe your game…" typed={interpolate(f, [34, 70], [0, 19], clamp)} lines={2} />
      </Rise>
    </AbsoluteFill>
  );
};

/* 2 · the call: a question, and the white prompt box sitting on the horizon */
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = 'Ask Builblox to build a pizzeria tycoon game';
  return (
    <AbsoluteFill>
      <Aurora shape="dome" lift={-4} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Rise at={2}><H size={92} align="center">{'Ready to bring\nyour game to life?'}</H></Rise>
        <Rise at={12} y={60} style={{marginTop: 64}}><Prompt w={900} text={t} typed={interpolate(f, [26, 96], [0, t.length], clamp)} /></Rise>
      </AbsoluteFill>
      <Foot />
    </AbsoluteFill>
  );
};

/* 3 · glass icon: one object, lit from below */
const GlassPost: React.FC<{icon?: string; title?: string; shape?: string}> = ({icon = 'gamepad', title = 'Your idea.\nYour game.', shape = 'rise'}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = pop(f, fps, 8);
  return (
    <AbsoluteFill>
      <Aurora shape={shape} />
      <Pad><Rise at={0}><H size={124}>{title}</H></Rise></Pad>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingTop: 270}}>
        <div style={{transform: `translateY(${float(f, 12)}px) scale(${0.7 + 0.3 * s}) rotate(${-6 + float(f, 1.5, 55)}deg)`, opacity: Math.min(1, s * 1.4)}}>
          <Glass w={440} tint={0.14}>
            <Glass w={300} r={84} tint={0.2} style={{boxShadow: 'inset 0 1.500px 0 rgba(255,255,255,.7), inset 0 0 0 1.500px rgba(255,255,255,.2), 0 20px 50px rgba(0,6,60,.45)'}}>
              <Icon name={icon} size={170} stroke={1.35} draw={interpolate(f, [12, 44], [0, 1], clamp)} />
            </Glass>
          </Glass>
        </div>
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

/* 4 · interface, zoomed: a filter pill and the top of a list, cropped by the frame */
const Zoom: React.FC = () => {
  const f = useCurrentFrame();
  const rows: [string, string, string][] = [['Snipe For Animals', '154,464 players', '+66%'], ['One Block Horrors', '76,239 players', '+42%'], ['Throw An Egg', '37,766 players', '+31%']];
  return (
    <AbsoluteFill>
      <Aurora shape="corner" />
      <Pad><Rise at={0}><Tag><Icon name="chart" size={28} />TrackBlox</Tag></Rise><Rise at={6}><H size={100} style={{marginTop: 34}}>{'Find the next game\nthat blows up.'}</H></Rise></Pad>
      <div style={{position: 'absolute', left: 72, top: 640, transform: `translateX(${interpolate(f, [10, 40], [120, 0], {...clamp, easing: ease})}px)`, opacity: interpolate(f, [10, 30], [0, 1], clamp)}}>
        <Pill size={58} glow><span style={{opacity: 0.6}}>Date</span><span style={{width: 2, height: 54, background: 'rgba(255,255,255,.2)'}} /><span style={{color: SKY}}>Last 30 days</span></Pill>
      </div>
      <div style={{position: 'absolute', left: 150, top: 830, width: 1100}}>
        {rows.map(([n, p, g], i) => (
          <Rise key={n} at={22 + i * 7} y={50}>
            <div style={{display: 'flex', alignItems: 'center', gap: 30, height: 150, marginBottom: 22, padding: '0 40px', borderRadius: 40, background: 'rgba(14,16,24,.8)', boxShadow: 'inset 0 0 0 1.500px rgba(255,255,255,.12)', fontFamily: FONT}}>
              <div style={{width: 84, height: 84, borderRadius: 24, background: `linear-gradient(135deg, ${[BLUE, '#7B5CFF', '#3CCBFF'][i]}, #0B1030)`}} />
              <div><div style={{fontSize: 44, fontWeight: 600, color: '#fff', letterSpacing: '-0.03em'}}>{n}</div><div style={{fontSize: 30, color: 'rgba(255,255,255,.55)', marginTop: 4}}>{p}</div></div>
              <div style={{flex: 1}} /><div style={{fontSize: 44, fontWeight: 600, color: '#4ADE80', marginRight: 240}}>{g}</div>
            </div>
          </Rise>
        ))}
      </div>
      <Foot top />
    </AbsoluteFill>
  );
};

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

/* 6 · product proof: a real game built with Builblox, framed, running off the bottom edge */
const Game: React.FC<{src?: string}> = ({src = 'img/game_moto.jpg'}) => {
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

/* 7 · light card: cream paper, black type, the aurora held inside a rounded window */
const Thumbs: React.FC = () => (
  <AbsoluteFill style={{background: CREAM}}>
    <Pad style={{padding: '170px 72px'}}>
      <Rise at={0}><Tag dark><Icon name="image" size={28} color="#15161D" />Thumbnails</Tag></Rise>
      <Rise at={6}><H size={98} color="#111218" style={{marginTop: 34}}>{'Thumbnails\npeople want\nto click.'}</H></Rise>
    </Pad>
    <Rise at={14} y={70} style={{position: 'absolute', left: 72, right: 72, top: 690, height: 500, borderRadius: 56, overflow: 'hidden'}}>
      <Aurora shape="flood" />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}><Frame src="img/thumbs.jpg" w={850} h={266} r={30} fit="cover" /></AbsoluteFill>
    </Rise>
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
      <Pad><Rise at={0}><Tag><Icon name="cube" size={28} />3D models</Tag></Rise><Rise at={6}><H size={100} style={{marginTop: 34}}>{'An animated 3D model.\nFrom one sentence.'}</H></Rise></Pad>
      <Rise at={10} y={80} style={{position: 'absolute', left: 215, top: 540}}><VFrame src="clips/goblin.mp4" w={650} h={640} r={48} /></Rise>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1130, display: 'flex', justifyContent: 'center', gap: 14}}>
        {ANIMS.map(([c], i) => <Rise key={c} at={18 + i * 3}><Tag style={i === on ? {background: BLUE, boxShadow: '0 10px 40px rgba(58,99,255,.7)'} : {background: 'rgba(12,14,22,.78)'}}>{c}</Tag></Rise>)}
      </div>
      <Foot />
    </AbsoluteFill>
  );
};

/* 9 · words only, on paper */
const Words: React.FC = () => (
  <AbsoluteFill style={{background: CREAM}}>
    <AbsoluteFill style={{justifyContent: 'center', padding: '0 72px'}}>
      <Rise at={0}><div style={{width: 150, height: 150, borderRadius: 44, overflow: 'hidden', position: 'relative', marginBottom: 60, boxShadow: '0 30px 60px rgba(40,70,220,.35)'}}><Aurora shape="flood" /><AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}><Mark h={78} /></AbsoluteFill></div></Rise>
      <Rise at={6}><H size={118} color="#111218">{'Roblox creators\ndon\'t code\nanymore. '}<span style={{color: BLUE}}>They describe.</span></H></Rise>
    </AbsoluteFill>
    <Foot dark />
  </AbsoluteFill>
);

/* carousel: "4 steps" — cover, four steps, a closing call */
const STEPS: {n: string; title: string; sub: string; kind: 'img' | 'prompt' | 'down'; src?: string; pos?: string}[] = [
  {n: '1', title: 'Find an idea\nthat already works', sub: 'TrackBlox shows you the new games taking off right now.', kind: 'img', src: 'img/track.jpg', pos: 'left top'},
  {n: '2', title: 'Describe your game\nin one sentence', sub: 'No code. Just write the way you talk.', kind: 'prompt'},
  {n: '3', title: 'AI writes the plan\nand builds it', sub: 'Map, scripts, UI, sounds: all generated for you.', kind: 'img', src: 'img/plan.jpg', pos: 'left bottom'},
  {n: '4', title: 'Download and\npublish to Roblox', sub: 'One file, ready for Roblox Studio.', kind: 'down', src: 'img/game_school.jpg'},
];
const Slide: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const count = `${i + 1} / 6`;
  if (i === 0) return (
    <AbsoluteFill><Aurora shape="rise" />
      <Pad><Rise at={0}><Tag><Icon name="spark" size={28} />The guide</Tag></Rise><Rise at={6}><H size={136} style={{marginTop: 40}}>{'Build your\nRoblox game\nin 4 steps.'}</H></Rise><Rise at={14}><P size={42} style={{marginTop: 40}} color="rgba(255,255,255,.85)">Without writing a single line of code.</P></Rise></Pad>
      <div style={{position: 'absolute', right: 72, bottom: 150}}><Glass w={150} r={75} tint={0.16}><div style={{transform: 'rotate(90deg)'}}><Icon name="arrow" size={64} stroke={1.8} /></div></Glass></div>
      <Foot right={count} />
    </AbsoluteFill>
  );
  if (i === 5) return (
    <AbsoluteFill><Aurora shape="dome" lift={-4} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Rise at={0}><H size={104} align="center">{'Your turn.'}</H></Rise>
        <Rise at={8} y={60} style={{marginTop: 60}}><Prompt w={900} text="Describe your first game…" typed={interpolate(f, [16, 50], [0, 25], clamp)} /></Rise>
        <Rise at={18}><Pill size={40} glow style={{marginTop: 70}}>builblox.com</Pill></Rise>
      </AbsoluteFill>
      <Foot right={count} />
    </AbsoluteFill>
  );
  const s = STEPS[i - 1];
  return (
    <AbsoluteFill><Aurora shape={i % 2 ? 'corner' : 'rise'} />
      <Pad>
        <Rise at={0}><Glass w={132} r={40} tint={0.16}><div style={{fontFamily: FONT, fontSize: 76, fontWeight: 600, color: '#fff', letterSpacing: '-0.04em'}}>{s.n}</div></Glass></Rise>
        <Rise at={6}><H size={104} style={{marginTop: 44}}>{s.title}</H></Rise>
        <Rise at={12}><P size={40} style={{marginTop: 28, maxWidth: 860}}>{s.sub}</P></Rise>
      </Pad>
      <Rise at={18} y={80} style={{position: 'absolute', left: 72, top: 760}}>
        {s.kind === 'prompt' ? <Prompt w={936} size={44} lines={3} text="A Christmas snowmobile game: I collect gifts, race rivals and hit a turbo boost" typed={interpolate(f, [24, 90], [0, 90], clamp)} />
          : s.kind === 'down' ? <div style={{position: 'relative'}}><Frame src={s.src!} w={936} h={440} r={48} pos="center 45%" /><div style={{position: 'absolute', left: 40, bottom: -44}}><Pill size={40} glow style={{background: BLUE}}><Icon name="down" size={44} stroke={2} />Download for Roblox Studio</Pill></div></div>
            : <Frame src={s.src!} w={1100} h={700} r={48} pos={s.pos} />}
      </Rise>
      <Foot top right={count} />
    </AbsoluteFill>
  );
};

export const POSTS: Record<string, React.FC> = {
  'post-1-brand': Brand, 'post-2-prompt': Ask, 'post-3-your-game': Idea, 'post-4-trackblox': Zoom, 'post-5-no-code': Serif,
  'post-6-game': () => <Game />, 'post-7-thumbnails': Thumbs, 'post-8-3d-model': Model, 'post-9-words': Words,
  'post-10-publish': () => <GlassPost icon="down" title={'Download.\nPublish to Roblox.'} shape="dome" />,
  ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [`carousel-${i + 1}`, () => <Slide i={i} />])),
};
const TYPED: Record<string, [number, number]> = {'post-1-brand': [34, 70], 'post-2-prompt': [26, 96], 'carousel-3': [24, 90], 'carousel-6': [16, 50]};
const HITS: Record<string, [number, string, number][]> = {
  'post-3-your-game': [[2, 's_swish1', 0.35], [28, 's_thump', 0.4], [36, 's_pop', 0.35], [44, 's_pop', 0.3], [52, 's_pop', 0.25]],
  'post-6-game': [[2, 's_swish1', 0.35], [14, 's_thump', 0.4], [70, 's_pop', 0.35], [140, 's_pop', 0.35]],
  'post-8-3d-model': [[2, 's_swish1', 0.35], [12, 's_thump', 0.4], [36, 's_pop', 0.35], [78, 's_pop', 0.35], [120, 's_pop', 0.35], [168, 's_chime', 0.4]],
};
export const Post: React.FC<{id: string}> = ({id}) => {
  const C = POSTS[id]; const {durationInFrames} = useVideoConfig(); const t = TYPED[id];
  return (
    <AbsoluteFill style={{background: INK}}><Fonts /><Bed len={durationInFrames} />
      {(HITS[id] ?? [[2, 's_swish1', 0.35], [14, 's_pop', 0.35]]).map(([at, n, v], i) => <Sfx key={i} at={at} name={n} vol={v} />)}
      {t ? <><Typing from={t[0]} to={t[1]} /><Sfx at={t[1] + 6} name="s_chime" vol={0.35} /></> : null}
      <C />
    </AbsoluteFill>
  );
};

const Outro: React.FC<{p: number; line: string}> = ({p, line}) => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: p, transform: `scale(${0.92 + 0.08 * p})`}}>
    <Logo h={150} />
    <P size={46} color="rgba(255,255,255,.9)" align="center" style={{marginTop: 40}}>{line}</P>
    <Pill size={42} glow style={{marginTop: 64}}>builblox.com</Pill>
  </AbsoluteFill>
);

/* reel 1 · 9:16 — a prompt is typed and sent, the glow surges, then three real games being played, then the wordmark */
const PLAYS: [src: string, title: string, kind: string][] = [['clips/g_city.mp4', 'An open city.', 'Open world'], ['clips/g_arena.mp4', 'An anime arena.', 'Fighting'], ['clips/g_run.mp4', 'An endless runner.', 'Runner']];
export const Reel: React.FC = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const text = 'An open-world city game with cars, cops and a wanted level';
  const SEND = 118, SHOW = 134, CUT = 62, END = SHOW + CUT * 3;
  const surge = interpolate(f, [SEND, SEND + 10, SEND + 40], [0, 1, 0], clamp);
  const out = interpolate(f, [SEND + 4, SEND + 18], [0, 1], {...clamp, easing: ease});
  const press = interpolate(f, [SEND - 6, SEND, SEND + 8], [0, 1, 0], clamp);
  const gi = Math.min(2, Math.max(0, Math.floor((f - SHOW) / CUT))), g0 = SHOW + gi * CUT;
  const gp = pop(f, fps, g0, {damping: 15, stiffness: 180, mass: 0.7});
  const fin = interpolate(f, [END, END + 14], [0, 1], {...clamp, easing: ease});
  const kick = interpolate(f, [g0, g0 + 5, g0 + 22], [0, 1, 0], clamp);
  return (
    <AbsoluteFill style={{background: INK}}><Fonts />
      <Audio src={staticFile('sfx/music.wav')} volume={(fr) => 0.16 * interpolate(fr, [0, 12, 352, 372], [0, 1, 1, 0], clamp)} />
      <Sfx at={10} name="s_swish1" vol={0.35} /><Sfx at={30} name="s_pop" vol={0.4} /><Typing from={44} to={108} /><Sfx at={SEND - 2} name="s_tap" vol={0.55} /><Sfx at={SEND + 4} name="s_swish2" vol={0.5} />
      {[0, 1, 2].map((i) => <Sfx key={i} at={SHOW + i * CUT} name="s_thump" vol={0.42} />)}{[0, 1, 2].map((i) => <Sfx key={'p' + i} at={SHOW + i * CUT + 8} name="s_pop" vol={0.3} />)}
      <Sfx at={END - 2} name="s_swish3" vol={0.45} /><Sfx at={END + 8} name="s_chime" vol={0.5} />
      <Aurora shape="rise" power={1 + surge * 0.5 + kick * 0.2} lift={12 + surge * 26 + kick * 4} />
      <AbsoluteFill style={{background: '#DCE7FF', opacity: surge * 0.35}} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: 1 - out, transform: `scale(${1 - out * 0.12}) translateY(${-out * 80}px)`, filter: `blur(${out * 14}px)`}}>
        <Rise at={4}><Logo h={46} style={{marginBottom: 80, opacity: 0.9}} /></Rise>
        <Words2 at={10} size={108} text={'Ready to build\nyour Roblox game?'} />
        <Rise at={30} y={70} style={{marginTop: 80}}><Prompt w={940} size={44} lines={2} text={text} typed={interpolate(f, [44, 108], [0, text.length], clamp)} press={press} /></Rise>
      </AbsoluteFill>
      {f >= SHOW && fin < 1 ? (
        <AbsoluteFill style={{opacity: 1 - fin}}>
          <div style={{position: 'absolute', left: 72, right: 72, top: 170}}>
            <Rise at={SHOW}><Tag><span style={{width: 12, height: 12, borderRadius: 6, background: '#4ADE80'}} />Made with Builblox</Tag></Rise>
            <div key={gi} style={{marginTop: 30}}><Words2 at={g0 + 2} size={112} align="left" text={PLAYS[gi][1]} /></div>
          </div>
          <div style={{position: 'absolute', left: 150, top: 520, transform: `scale(${0.88 + 0.12 * gp}) rotate(${(gi % 2 ? 2 : -2) * (1.6 - 0.6 * gp)}deg) translateY(${(1 - gp) * 120}px)`, opacity: Math.min(1, gp * 2)}}>
            <Sequence from={g0} layout="none"><VFrame key={gi} src={PLAYS[gi][0]} w={780} h={1220} r={64}>
              <div style={{position: 'absolute', left: 24, bottom: 24}}><Tag style={{background: 'rgba(12,14,22,.72)'}}>{PLAYS[gi][2]}</Tag></div>
            </VFrame></Sequence>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 1790, display: 'flex', justifyContent: 'center', gap: 14}}>
            {PLAYS.map((_, i) => <div key={i} style={{width: i === gi ? 54 : 16, height: 16, borderRadius: 8, background: i === gi ? '#fff' : 'rgba(255,255,255,.4)'}} />)}
          </div>
        </AbsoluteFill>
      ) : null}
      <Outro p={fin} line="Describe a game. We build the rest." />
    </AbsoluteFill>
  );
};

/* reel 2 · 9:16 — one sentence in, a rigged 3D character out: it idles, walks, runs, attacks, cheers, each with its word */
const LINES = ['It breathes.', 'It walks.', 'It runs.', 'It fights.', 'It wins.'];
export const Reel3D: React.FC = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const text = 'A green goblin warrior with leather armor and big ears';
  const SEND = 104, SHOW = 120, END = SHOW + 210;
  const surge = interpolate(f, [SEND, SEND + 10, SEND + 40], [0, 1, 0], clamp);
  const out = interpolate(f, [SEND + 4, SEND + 18], [0, 1], {...clamp, easing: ease});
  const press = interpolate(f, [SEND - 6, SEND, SEND + 8], [0, 1, 0], clamp);
  const t = Math.max(0, Math.min(209, f - SHOW)), on = animAt(t), a0 = SHOW + ANIMS[on][1];
  const gp = pop(f, fps, SHOW, {damping: 15, stiffness: 150, mass: 0.8});
  const kick = interpolate(f, [a0, a0 + 5, a0 + 20], [0, 1, 0], clamp);
  const fin = interpolate(f, [END, END + 14], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{background: INK}}><Fonts />
      <Audio src={staticFile('sfx/music.wav')} volume={(fr) => 0.16 * interpolate(fr, [0, 12, 362, 384], [0, 1, 1, 0], clamp)} />
      <Sfx at={8} name="s_swish1" vol={0.35} /><Sfx at={26} name="s_pop" vol={0.4} /><Typing from={38} to={96} /><Sfx at={SEND - 2} name="s_tap" vol={0.55} /><Sfx at={SEND + 4} name="s_swish2" vol={0.5} /><Sfx at={SHOW + 2} name="s_thump" vol={0.45} />
      {ANIMS.slice(1).map(([n, a]) => <Sfx key={n} at={SHOW + a} name="s_pop" vol={0.38} />)}
      <Sfx at={END - 2} name="s_swish3" vol={0.45} /><Sfx at={END + 8} name="s_chime" vol={0.5} />
      <Aurora shape="dome" power={1 + surge * 0.5 + kick * 0.25} lift={-8 + surge * 22 + kick * 3} />
      <AbsoluteFill style={{background: '#DCE7FF', opacity: surge * 0.35}} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: 1 - out, transform: `scale(${1 - out * 0.12}) translateY(${-out * 80}px)`, filter: `blur(${out * 14}px)`}}>
        <Rise at={2}><Tag style={{marginBottom: 50}}><Icon name="cube" size={28} />3D models</Tag></Rise>
        <Words2 at={8} size={104} text={'One sentence.\nOne 3D character.'} />
        <Rise at={26} y={70} style={{marginTop: 80}}><Prompt w={940} size={44} lines={2} chip="3D model" text={text} typed={interpolate(f, [38, 96], [0, text.length], clamp)} press={press} /></Rise>
      </AbsoluteFill>
      {f >= SHOW && fin < 1 ? (
        <AbsoluteFill style={{opacity: 1 - fin}}>
          <div style={{position: 'absolute', left: 72, right: 72, top: 190}}><div key={on}><Words2 at={a0} size={150} align="left" text={LINES[on]} /></div></div>
          <div style={{position: 'absolute', left: 120, top: 500, transform: `scale(${0.86 + 0.14 * gp + kick * 0.015}) translateY(${(1 - gp) * 140}px)`, opacity: Math.min(1, gp * 2)}}>
            <Sequence from={SHOW} layout="none"><VFrame src="clips/goblin.mp4" w={840} h={1000} r={64} /></Sequence>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 1560, display: 'flex', justifyContent: 'center', gap: 16}}>
            {ANIMS.map(([c], i) => <Tag key={c} style={{height: 72, padding: '0 30px', fontSize: 34, ...(i === on ? {background: BLUE, boxShadow: '0 10px 40px rgba(58,99,255,.7)', transform: `scale(${1 + kick * 0.08})`} : {background: 'rgba(12,14,22,.78)'})}}>{c}</Tag>)}
          </div>
          <P size={40} align="center" color="rgba(255,255,255,.85)" style={{position: 'absolute', left: 0, right: 0, top: 1690}}>Rigged and animated, ready for Roblox Studio.</P>
        </AbsoluteFill>
      ) : null}
      <Outro p={fin} line="Describe it. We build it." />
    </AbsoluteFill>
  );
};
