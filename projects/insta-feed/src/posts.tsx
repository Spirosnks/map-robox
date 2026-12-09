import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Aurora, BLUE, CREAM, FONT, Fonts, Foot, Frame, Glass, H, Icon, INK, Logo, Mark, P, Pill, Prompt, Rise, SERIF, SKY, Tag, clamp, ease, pop} from './kit';

const Pad: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <AbsoluteFill style={{padding: '150px 72px 150px', ...style}}>{children}</AbsoluteFill>;
const float = (f: number, a = 10, s = 40, o = 0) => Math.sin(f / s + o) * a;

/* 1 · brand card: the wordmark over the glow, a dark prompt peeking from the bottom */
const Brand: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Aurora shape="rise" />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 330}}>
        <Rise at={4}><Logo h={132} /></Rise>
        <Rise at={12}><P size={40} color="rgba(255,255,255,.86)" align="center" style={{marginTop: 34}}>Crée des jeux Roblox en discutant avec l'IA</P></Rise>
      </AbsoluteFill>
      <Rise at={20} y={80} style={{position: 'absolute', left: 110, right: 110, bottom: -24}}>
        <Prompt dark w={860} text="Décris ton jeu…" typed={interpolate(f, [34, 70], [0, 15], clamp)} lines={2} />
      </Rise>
    </AbsoluteFill>
  );
};

/* 2 · the call: a question, and the white prompt box sitting on the horizon */
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const t = 'Demande à Builblox de créer un tycoon de pizzeria';
  return (
    <AbsoluteFill>
      <Aurora shape="dome" lift={-4} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Rise at={2}><H size={92} align="center">{'Prêt à donner vie\nà ton jeu ?'}</H></Rise>
        <Rise at={12} y={60} style={{marginTop: 64}}><Prompt w={900} text={t} typed={interpolate(f, [26, 96], [0, t.length], clamp)} /></Rise>
      </AbsoluteFill>
      <Foot />
    </AbsoluteFill>
  );
};

/* 3 · glass icon: one object, lit from below */
const GlassPost: React.FC<{icon?: string; title?: string; shape?: string}> = ({icon = 'gamepad', title = 'Ton idée.\nTon jeu.', shape = 'rise'}) => {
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

/* 4 · interface, zoomed: a filter pill and the top of a list, cropped by the frame */
const Zoom: React.FC = () => {
  const f = useCurrentFrame();
  const rows: [string, string, string][] = [['Snipe For Animals', '154 464 joueurs', '+66 %'], ['One Block Horrors', '76 239 joueurs', '+42 %'], ['Throw An Egg', '37 766 joueurs', '+31 %']];
  return (
    <AbsoluteFill>
      <Aurora shape="corner" />
      <Pad><Rise at={0}><Tag><Icon name="chart" size={28} />TrackBlox</Tag></Rise><Rise at={6}><H size={100} style={{marginTop: 34}}>{'Trouve le prochain\njeu qui cartonne.'}</H></Rise></Pad>
      <div style={{position: 'absolute', left: 72, top: 640, transform: `translateX(${interpolate(f, [10, 40], [120, 0], {...clamp, easing: ease})}px)`, opacity: interpolate(f, [10, 30], [0, 1], clamp)}}>
        <Pill size={58} glow><span style={{opacity: 0.6}}>Date</span><span style={{width: 2, height: 54, background: 'rgba(255,255,255,.2)'}} /><span style={{color: SKY}}>30 derniers jours</span></Pill>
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
      <Rise at={8}><div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 500, fontSize: 168, lineHeight: 0.98, letterSpacing: '-0.035em', color: '#fff', textAlign: 'center'}}>Plus besoin<br />de coder.</div></Rise>
      <Rise at={18}><P size={40} color="rgba(255,255,255,.9)" align="center" style={{marginTop: 50}}>Tu décris. L'IA construit le jeu.</P></Rise>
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
      <Pad><Rise at={0}><H size={100}>{'Décris un jeu.\nOn construit\ntout le reste.'}</H></Rise></Pad>
      <div style={{position: 'absolute', left: 150, top: 600 + (1 - s) * 200, opacity: Math.min(1, s * 1.5), transform: `rotate(${-3 + float(f, 0.6, 60)}deg)`}}>
        <Frame src={src} w={780} h={900} r={48} pos="center 30%" />
      </div>
      <Rise at={26} style={{position: 'absolute', left: 96, top: 1090}}><Tag style={{background: 'rgba(12,14,22,.8)'}}><span style={{width: 12, height: 12, borderRadius: 6, background: '#4ADE80'}} />Créé avec Builblox</Tag></Rise>
      <Foot top />
    </AbsoluteFill>
  );
};

/* 7 · light card: cream paper, black type, the aurora held inside a rounded window */
const Thumbs: React.FC = () => (
  <AbsoluteFill style={{background: CREAM}}>
    <Pad style={{padding: '170px 72px'}}>
      <Rise at={0}><Tag dark><Icon name="image" size={28} color="#15161D" />Miniatures</Tag></Rise>
      <Rise at={6}><H size={98} color="#111218" style={{marginTop: 34}}>{'Des miniatures qui\ndonnent envie\nde cliquer.'}</H></Rise>
    </Pad>
    <Rise at={14} y={70} style={{position: 'absolute', left: 72, right: 72, top: 690, height: 500, borderRadius: 56, overflow: 'hidden'}}>
      <Aurora shape="flood" />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}><Frame src="img/thumbs.jpg" w={850} h={266} r={30} fit="cover" /></AbsoluteFill>
    </Rise>
    <Foot dark />
  </AbsoluteFill>
);

/* 8 · 3D model: the goblin in a glass frame, its animations as chips */
const Model: React.FC = () => {
  const f = useCurrentFrame();
  const chips = ['Attente', 'Marche', 'Course', 'Attaque', 'Victoire'];
  const on = Math.floor(f / 18) % chips.length;
  return (
    <AbsoluteFill>
      <Aurora shape="dome" lift={-10} />
      <Pad><Rise at={0}><Tag><Icon name="cube" size={28} />Modèles 3D</Tag></Rise><Rise at={6}><H size={100} style={{marginTop: 34}}>{'Un modèle 3D animé.\nEn une phrase.'}</H></Rise></Pad>
      <Rise at={14} y={80} style={{position: 'absolute', left: 190, top: 560}}><Frame src="img/goblin.jpg" w={700} h={620} r={48} pos="center 55%" /></Rise>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1130, display: 'flex', justifyContent: 'center', gap: 14}}>
        {chips.map((c, i) => <Rise key={c} at={24 + i * 4}><Tag style={i === on ? {background: BLUE, boxShadow: '0 10px 40px rgba(58,99,255,.7)'} : {background: 'rgba(12,14,22,.78)'}}>{c}</Tag></Rise>)}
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
      <Rise at={6}><H size={118} color="#111218">{'Les créateurs\nRoblox ne codent\nplus. '}<span style={{color: BLUE}}>Ils décrivent.</span></H></Rise>
    </AbsoluteFill>
    <Foot dark />
  </AbsoluteFill>
);

/* carousel: "4 étapes" — cover, four steps, a closing call */
const STEPS: {n: string; title: string; sub: string; kind: 'img' | 'prompt' | 'down'; src?: string; pos?: string}[] = [
  {n: '1', title: 'Trouve une idée\nqui marche déjà', sub: 'TrackBlox te montre les jeux récents qui explosent.', kind: 'img', src: 'img/track.jpg', pos: 'left top'},
  {n: '2', title: 'Décris ton jeu\nen une phrase', sub: 'Pas de code. Tu écris comme tu parles.', kind: 'prompt'},
  {n: '3', title: "L'IA écrit le plan\net construit", sub: 'Carte, scripts, interface, sons : tout est généré.', kind: 'img', src: 'img/plan.jpg', pos: 'left bottom'},
  {n: '4', title: 'Télécharge et\npublie sur Roblox', sub: 'Un fichier prêt pour Roblox Studio.', kind: 'down', src: 'img/game_school.jpg'},
];
const Slide: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const count = `${i + 1} / 6`;
  if (i === 0) return (
    <AbsoluteFill><Aurora shape="rise" />
      <Pad><Rise at={0}><Tag><Icon name="spark" size={28} />Le guide</Tag></Rise><Rise at={6}><H size={136} style={{marginTop: 40}}>{'Crée ton jeu\nRoblox en\n4 étapes.'}</H></Rise><Rise at={14}><P size={42} style={{marginTop: 40}} color="rgba(255,255,255,.85)">Sans écrire une ligne de code.</P></Rise></Pad>
      <div style={{position: 'absolute', right: 72, bottom: 150}}><Glass w={150} r={75} tint={0.16}><div style={{transform: 'rotate(90deg)'}}><Icon name="arrow" size={64} stroke={1.8} /></div></Glass></div>
      <Foot right={count} />
    </AbsoluteFill>
  );
  if (i === 5) return (
    <AbsoluteFill><Aurora shape="dome" lift={-4} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Rise at={0}><H size={104} align="center">{'À toi de jouer.'}</H></Rise>
        <Rise at={8} y={60} style={{marginTop: 60}}><Prompt w={900} text="Décris ton premier jeu…" typed={interpolate(f, [16, 50], [0, 23], clamp)} /></Rise>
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
        {s.kind === 'prompt' ? <Prompt w={936} size={44} lines={3} text="Un jeu de motoneige de Noël : je ramasse des cadeaux, avec des rivaux et un turbo" typed={interpolate(f, [24, 90], [0, 90], clamp)} />
          : s.kind === 'down' ? <div style={{position: 'relative'}}><Frame src={s.src!} w={936} h={440} r={48} pos="center 45%" /><div style={{position: 'absolute', left: 40, bottom: -44}}><Pill size={40} glow style={{background: BLUE}}><Icon name="down" size={44} stroke={2} />Télécharger pour Roblox Studio</Pill></div></div>
            : <Frame src={s.src!} w={1100} h={700} r={48} pos={s.pos} />}
      </Rise>
      <Foot top right={count} />
    </AbsoluteFill>
  );
};

export const POSTS: Record<string, React.FC> = {
  'post-1-marque': Brand, 'post-2-prompt': Ask, 'post-3-verre': () => <GlassPost />, 'post-4-trackblox': Zoom, 'post-5-sans-code': Serif,
  'post-6-jeu': () => <Game />, 'post-7-miniatures': Thumbs, 'post-8-modele-3d': Model, 'post-9-phrase': Words,
  'post-10-publie': () => <GlassPost icon="down" title={'Télécharge.\nPublie sur Roblox.'} shape="dome" />,
  ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [`carrousel-${i + 1}`, () => <Slide i={i} />])),
};
export const Post: React.FC<{id: string}> = ({id}) => { const C = POSTS[id]; return <AbsoluteFill style={{background: INK}}><Fonts /><C /></AbsoluteFill>; };

/* reel 9:16 — question, prompt typed and sent, the glow surges, games appear, wordmark */
const GAMES = ['img/game_moto.jpg', 'img/game_school.jpg', 'img/game_neon.jpg', 'img/game_tower.jpg', 'img/game_jungle.jpg'];
export const Reel: React.FC = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const text = 'Un jeu de motoneige de Noël avec des rivaux et un turbo';
  const SEND = 132, SHOW = 150, END = 262;
  const surge = interpolate(f, [SEND, SEND + 10, SEND + 40], [0, 1, 0], clamp);
  const out = interpolate(f, [SEND + 4, SEND + 20], [0, 1], {...clamp, easing: ease});
  const press = interpolate(f, [SEND - 6, SEND, SEND + 8], [0, 1, 0], clamp);
  const gi = Math.min(GAMES.length - 1, Math.max(0, Math.floor((f - SHOW) / 22)));
  const gp = pop(f, fps, SHOW + gi * 22, {damping: 14, stiffness: 190, mass: 0.7});
  const fin = interpolate(f, [END, END + 14], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{background: INK}}><Fonts />
      <Aurora shape="rise" power={1 + surge * 0.5} lift={12 + surge * 26} />
      <AbsoluteFill style={{background: '#DCE7FF', opacity: surge * 0.35}} />
      {/* act 1: the question and the prompt */}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: 1 - out, transform: `scale(${1 - out * 0.12}) translateY(${-out * 80}px)`, filter: `blur(${out * 14}px)`}}>
        <Rise at={6}><Logo h={46} style={{marginBottom: 80, opacity: 0.9}} /></Rise>
        <Rise at={12}><H size={108} align="center">{'Prêt à créer\nton jeu Roblox ?'}</H></Rise>
        <Rise at={30} y={70} style={{marginTop: 80}}><Prompt w={940} size={44} lines={2} text={text} typed={interpolate(f, [48, 120], [0, text.length], clamp)} press={press} /></Rise>
      </AbsoluteFill>
      {/* act 2: games built with it, one after another */}
      {f >= SHOW && fin < 1 ? (
        <AbsoluteFill style={{opacity: 1 - fin}}>
          <div style={{position: 'absolute', left: 72, right: 72, top: 230}}><Rise at={SHOW}><H size={100}>{'On construit\ntout le reste.'}</H></Rise></div>
          <div style={{position: 'absolute', left: 120, top: 640, transform: `scale(${0.86 + 0.14 * gp}) rotate(${(gi % 2 ? 2.5 : -2.5) * (1.4 - 0.4 * gp)}deg)`, opacity: Math.min(1, gp * 2)}}>
            <Frame src={GAMES[gi]} w={840} h={1000} r={56} pos="center 35%" />
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 1700, display: 'flex', justifyContent: 'center', gap: 14}}>
            {GAMES.map((_, i) => <div key={i} style={{width: i === gi ? 54 : 16, height: 16, borderRadius: 8, background: i === gi ? '#fff' : 'rgba(255,255,255,.4)'}} />)}
          </div>
        </AbsoluteFill>
      ) : null}
      {/* act 3: wordmark */}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: fin, transform: `scale(${0.92 + 0.08 * fin})`}}>
        <Logo h={150} />
        <P size={46} color="rgba(255,255,255,.9)" align="center" style={{marginTop: 40}}>Décris un jeu. On construit tout le reste.</P>
        <Pill size={42} glow style={{marginTop: 64}}>builblox.com</Pill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
