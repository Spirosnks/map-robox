import React from 'react';
import {Img, Loop, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {WORDS} from './words_dev';
import {BLUE, Big, Box, Cap, Cfg, Corner, Emo, GREEN, INK, In, Logo, Mark, Rec, Roblox, Roll, Row, SANS, SKY, Shell, Stage, Tag, WH, WW, Win, ci, sp} from './Kit';
import {Landing, Site} from './Common';

/* « Les créateurs de jeux Roblox veulent pas que tu saches ça » : a TikTok link pasted into Builblox */
export const DEV_DUR = 1163;
export const LINK = 'vm.tiktok.com/ZGd4gQP3g';
const cfg: Cfg = {
  src: 'src/dev.mp4', dur: DEV_DUR, words: WORDS as any,
  hot: /^(Roblox|saches|concurrence|l'argent|gagnes|soirée|coder|TikTok|cartonne|builblox\.com|lien|Prompt|L'IA|scène|map|minutes|prêt|télécharger|publier|rémunère|simple|tiers|mois|million|GO|étape)[.,?!»]*$/i,
  splits: [[203, 322], [385, 737], [742, 843], [891, 1072]],
  sfx: [['s_alert', 0, 0.5], ['s_swish2', 86, 0.18], ['s_thump', 142, 0.24], ['s_swish3', 203, 0.2], ['s_pop', 216, 0.22], ['s_pop', 277, 0.22], ['s_pop', 301, 0.22], ['s_thump', 325, 0.24],
    ['s_swish1', 385, 0.2], ['s_pop', 409, 0.2], ['s_ding', 467, 0.2], ['s_swish2', 484, 0.18], ['s_tap', 533, 0.3], ['s_tap', 560, 0.26], ['s_swish3', 566, 0.18], ['s_ding', 600, 0.16], ['s_ding', 611, 0.16], ['s_ding', 622, 0.16], ['s_ding', 633, 0.16],
    ['s_swish1', 640, 0.18], ['s_chime', 727, 0.24], ['s_swish2', 742, 0.2], ['s_pop', 761, 0.22], ['s_pop', 782, 0.22], ['s_chime', 827, 0.22], ['s_thump', 846, 0.26], ['s_swish3', 891, 0.2], ['s_chime', 925, 0.2], ['s_pop', 971, 0.2], ['s_swish1', 1009, 0.16], ['s_chime', 1048, 0.24], ['s_thump', 1076, 0.3], ['s_ding', 1106, 0.18]],
};

/* a phone-shaped tile that plays a vertical clip, with the TikTok mark */
const Phone: React.FC<{f: number; at: number; w: number; scan?: boolean}> = ({f, at, w, scan}) => {
  const h = w * 1.78;
  return (
    <div style={{position: 'relative', width: w, height: h, borderRadius: w * 0.14, overflow: 'hidden', border: '5px solid #fff', background: '#000', boxShadow: '0 0 60px rgba(79,116,255,0.6), 0 30px 70px -20px #000', flexShrink: 0}}>
      <Sequence from={at} layout="none"><Loop durationInFrames={86}><OffthreadVideo muted src={staticFile('clips/g_run.mp4')} style={{width: w, height: h, objectFit: 'cover', display: 'block'}} /></Loop></Sequence>
      <div style={{position: 'absolute', left: 10, top: 10}}><Logo b="tiktok" size={w * 0.2} flat /></div>
      {scan ? <div style={{position: 'absolute', left: 0, right: 0, top: `${((f - at) * 2.6) % 100}%`, height: 6, background: '#7C9DFF', boxShadow: '0 0 26px 8px rgba(79,116,255,0.9)'}} /> : null}
    </div>
  );
};
const Link: React.FC<{size?: number; dark?: boolean}> = ({size = 30, dark}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, height: size * 2, padding: `0 ${size * 0.8}px 0 ${size * 0.4}px`, borderRadius: size, background: dark ? '#EEF2FF' : '#fff', border: dark ? '2px solid #C9D5FF' : 'none', color: INK, fontFamily: SANS, fontSize: size, fontWeight: 700, whiteSpace: 'nowrap'}}>
    <Logo b="tiktok" size={size * 1.4} flat />{LINK}
  </div>
);

const panel = (f: number) => {
  if (f < 322) return (
    <Stage>
      <In f={f} at={205} out={321}><Cap>Aujourd'hui</Cap></In>
      <Row f={f} at={216} emo="🧑‍💻" label="Seul dans sa chambre" val="" w={620} />
      <Row f={f} at={277} emo="🌙" label="Un jeu Roblox en" val="1 soirée" w={620} />
      <Row f={f} at={301} emo="✅" label="Sans savoir coder" val="0 ligne" w={620} />
    </Stage>
  );
  if (f < 481) return (
    <Stage scale={1} top={120}>
      <div style={{display: 'flex', alignItems: 'center', gap: 44}}>
        <In f={f} at={388} out={480}><Phone f={f} at={388} w={300} /></In>
        <div style={{display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'flex-start'}}>
          <In f={f} at={409} out={480}><Tag><Emo c="🔥" size={30} /> un jeu Roblox qui cartonne</Tag></In>
          <In f={f} at={400} out={480}><Box style={{padding: '24px 26px', width: 560}}>
            <Cap>Le lien de la vidéo</Cap>
            <div style={{marginTop: 14}}><Link size={31} /></div>
            <div style={{marginTop: 18, display: 'inline-flex', alignItems: 'center', height: 56, padding: '0 22px', borderRadius: 28, fontFamily: SANS, fontSize: 28, fontWeight: 700, background: f >= 467 ? '#12B76A' : BLUE, color: '#fff', transform: `scale(${1 - 0.1 * ci(f, [463, 467, 472], [0, 1, 0])})`}}>{f >= 467 ? 'Lien copié ✓' : 'Copier le lien'}</div>
          </Box></In>
        </div>
      </div>
    </Stage>
  );
  if (f < 566) {
    const pasted = f >= 533, press = ci(f, [557, 560, 565], [0, 1, 0]);
    return (
      <>
        <Site f={f} at={486} out={566} />
        <Landing f={f} at={484} out={524} />
        {f >= 520 ? (
          <Win f={f} at={520} out={566}>
            <div style={{position: 'absolute', inset: 0, background: '#fff', fontFamily: SANS, color: INK}}>
              <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontSize: 64, fontWeight: 700, letterSpacing: '-0.04em'}}>Décris un jeu.<div style={{color: BLUE}}>On construit tout le reste.</div></div>
              <div style={{position: 'absolute', left: 60, right: 60, top: 300, height: 290, borderRadius: 34, border: '2.5px solid #D9DEEC', boxShadow: `0 0 0 ${pasted ? 10 : 0}px rgba(79,116,255,0.18), 0 30px 70px -30px rgba(79,116,255,0.7)`, background: '#fff'}}>
                <div style={{position: 'absolute', left: 30, top: 30, transform: `scale(${pasted ? 0.8 + 0.2 * sp(f, 533, 10, 260) : 0})`, transformOrigin: '0 50%'}}><Link size={34} dark /></div>
                {!pasted ? <div style={{position: 'absolute', left: 34, top: 40, fontSize: 36, color: '#A3A7B5'}}>Décris ton jeu ou colle un lien…</div> : null}
                <div style={{position: 'absolute', left: 30, bottom: 28, display: 'flex', alignItems: 'center', gap: 12, fontSize: 28, fontWeight: 600, color: '#5B6072'}}><span style={{padding: '4px 14px', borderRadius: 10, background: INK, color: '#fff', opacity: ci(f, [526, 530, 548, 554], [0, 1, 1, 0.25])}}>⌘ V</span>cadre Prompt</div>
                <div style={{position: 'absolute', right: 28, bottom: 24, width: 76, height: 76, borderRadius: 38, background: pasted ? BLUE : '#D6DAE6', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.16 * press})`}}><svg width={36} height={36} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg></div>
              </div>
            </div>
          </Win>
        ) : null}
      </>
    );
  }
  if (f < 640) return (
    <>
      <Win f={f} at={566} out={640}>
        <div style={{position: 'absolute', inset: 0, background: '#F5F7FC', fontFamily: SANS, color: INK}}>
          <div style={{position: 'absolute', left: 36, top: 28, display: 'flex', alignItems: 'center', gap: 14, fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em'}}><Logo b="builblox" size={56} />L'IA analyse la vidéo<span style={{color: BLUE}}>{'.'.repeat(1 + (Math.floor(f / 6) % 3))}</span></div>
          <div style={{position: 'absolute', left: 36, top: 118}}><Phone f={f} at={566} w={290} scan /></div>
          <div style={{position: 'absolute', left: 366, top: 118, right: 36, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18}}>
            {[1, 2, 3, 4].map((i) => { const at = 589 + i * 11, ok = f >= at, p = sp(f, at - 8, 14, 200); return (
              <div key={i} style={{height: 244, borderRadius: 22, background: '#fff', border: `2.5px solid ${ok ? '#12B76A' : '#E0E4EF'}`, padding: 10, boxSizing: 'border-box', opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 30}px)`}}>
                <Img src={staticFile(`cap/sc_${i}.jpg`)} style={{width: '100%', height: 170, objectFit: 'cover', borderRadius: 14, display: 'block'}} />
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, fontSize: 28, fontWeight: 700, whiteSpace: 'nowrap'}}>Scène {i}<span style={{color: ok ? '#12B76A' : '#B4B8C6', fontSize: 30}}>{ok ? '✓' : '…'}</span></div>
              </div>
            ); })}
          </div>
          <div style={{position: 'absolute', left: 36, right: 36, bottom: 26, height: 14, borderRadius: 7, background: '#E0E4EF', overflow: 'hidden'}}><div style={{height: '100%', width: `${ci(f, [570, 636], [4, 100])}%`, background: 'linear-gradient(90deg,#4F74FF,#9DB4FF)', borderRadius: 7}} /></div>
        </div>
      </Win>
    </>
  );
  if (f < 737) return (
    <>
      <Site f={f} at={640} out={737} />
      <Rec f={f} at={640} out={696} name="09-creategame" from={5.5} rate={1.5} />
      <Rec f={f} at={696} out={737} name="09-creategame" from={8.4} rate={1} />
      <Corner f={f} at={646} out={694}>l'IA crée la map au complet</Corner>
      <Corner f={f} at={700} out={737} green>✓ le jeu est prêt</Corner>
    </>
  );
  if (f < 843) return (
    <Stage>
      <Row f={f} at={761} emo="⬇️" label="Tu le télécharges" val="1 clic" color={SKY} w={640} />
      <Row f={f} at={782} emo="🚀" label="Tu le publies sur Roblox" val="en ligne" color={SKY} w={640} />
      <In f={f} at={813} out={842} hold><Box style={{width: 640, padding: '22px 26px', display: 'flex', alignItems: 'center', gap: 18, fontSize: 38, fontWeight: 700, fontFamily: SANS, boxSizing: 'border-box', border: '2px solid rgba(31,212,135,0.7)'}} beam={GREEN}><Roblox size={46} />Roblox te rémunère<span style={{flex: 1}} /><Emo c="💰" size={56} style={{transform: `rotate(${Math.sin(f / 5) * 10}deg)`}} /></Box></In>
    </Stage>
  );
  if (f < 1009) return (
    <Stage>
      <In f={f} at={893} out={1008}><Big cap={<><Emo c="🏆" size={26} /> Top 1 000 des jeux Roblox</>} w={700} size={170}>1 / 3</Big></In>
      <In f={f} at={967} out={1008}><Tag><Emo c="🗓" size={30} /> sortis il y a moins de 3 mois</Tag></In>
    </Stage>
  );
  return (
    <Stage>
      <In f={f} at={1011} out={1072}><Big cap="Ils gagnent en moyenne" color={GREEN} w={760} size={150}>+ <Roll text="1" f={f} at={1042} gap={2} dur={12} /> M<span style={{fontSize: 54, color: '#fff'}}> / an</span></Big></In>
    </Stage>
  );
};
const full = (f: number) => (
  <>
    <Mark f={f} a={0} b={84} now icon="eye" small="Les créateurs Roblox ne veulent pas" big="que tu saches ça" emo="🔒" />
    <Mark f={f} a={86} b={140} icon="trend" small="Sinon, il y aura" big="trop de concurrence" hot />
    <Mark f={f} a={142} b={201} icon="coin" small="Ils perdent de l'argent," big="toi t'en gagnes" emo="💸" />
    <Mark f={f} a={325} b={383} icon="bolt" small="Je vais te dire" big="comment faire" />
    <Mark f={f} a={846} b={889} icon="check" small="C'est aussi" big="simple que ça" />
    <Mark f={f} a={1076} b={1163} icon="bell" small="Commente" big="GO" sub="je t'envoie le guide étape par étape" hot />
  </>
);
export const Dev: React.FC = () => <Shell cfg={cfg} full={full} panel={panel} />;
