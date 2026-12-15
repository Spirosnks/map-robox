import React from 'react';
import {Img, Loop, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {WORDS as WA} from './words_astra_a';
import {WORDS as WB} from './words_astra_b';
import {BLUE, Box, Cap, Cfg, ci, Corner, Emo, GREEN, In, INK, Logo, Mark, Rec, Row, SANS, Shell, SKY, sp, Stage, Tag, Win} from './Kit';
import {Billion, Landing, Site} from './Common';
import {Devices} from './Devices';

/* two face-camera videos about the new model: plain captions, illustrations in the top panel */
export const ASTRA_A_DUR = 1454, ASTRA_B_DUR = 1473;
const LINK = 'vm.tiktok.com/ZGd4gQP3g';

/* a 16:9 clip in a rounded card, in the top panel */
const Clip: React.FC<{f: number; at: number; out: number; name: string; from?: number; rate?: number; loop?: number}> = ({f, at, out, name, from = 0, rate = 1, loop}) => {
  if (f < at || f >= out) return null;
  const p = sp(f, at, 16, 150);
  const v = <OffthreadVideo muted src={staticFile(`clips/${name}.mp4`)} startFrom={from} playbackRate={rate} style={{width: 960, height: 540, objectFit: 'cover', display: 'block'}} />;
  return (
    <div style={{position: 'absolute', left: 60, top: 200, width: 960, height: 540, borderRadius: 30, overflow: 'hidden', background: '#000', boxShadow: '0 40px 110px -30px rgba(79,116,255,0.6), 0 0 0 2px rgba(255,255,255,0.16)', opacity: p * (1 - ci(f, [out - 5, out], [0, 1])), transform: `translateY(${(1 - p) * 50}px) scale(${0.95 + 0.05 * p})`}}>
      <Sequence from={at} layout="none">{loop ? <Loop durationInFrames={loop}>{v}</Loop> : v}</Sequence>
    </div>
  );
};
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
const Link: React.FC<{size?: number}> = ({size = 30}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, height: size * 2, padding: `0 ${size * 0.8}px 0 ${size * 0.4}px`, borderRadius: size, background: '#fff', color: INK, fontFamily: SANS, fontSize: size, fontWeight: 700, whiteSpace: 'nowrap'}}>
    <Logo b="tiktok" size={size * 1.4} flat />{LINK}
  </div>
);
/* four frames of a video: lit one after the other (before), or all at once (now) */
const Frames: React.FC<{f: number; at: number; step: number; all?: number}> = ({f, at, step, all = 99999}) => (
  <div style={{display: 'flex', gap: 14}}>
    {[1, 2, 3, 4].map((i) => {
      const on = f >= all || (f >= at + (i - 1) * step && f < at + i * step);
      return <Img key={i} src={staticFile(`cap/sc_${i}.jpg`)} style={{width: 150, height: 190, objectFit: 'cover', borderRadius: 16, border: `4px solid ${on ? (f >= all ? GREEN : SKY) : 'rgba(255,255,255,0.14)'}`, opacity: on ? 1 : 0.35, transform: `scale(${on ? 1.04 : 1})`}} />;
    })}
  </div>
);

/* ---------- A · « Les devs Roblox, OpenAI vient de sortir GPT 6.3 Astra » ---------- */
const cfgA: Cfg = {
  src: 'src/astra_a.mp4', dur: ASTRA_A_DUR, words: WA as any, hot: /^$/, plain: true,
  splits: [[176, 452], [527, 1385]],
  sfx: [['s_alert', 0, 0.45], ['s_thump', 69, 0.22], ['s_swish3', 176, 0.18], ['s_pop', 249, 0.2], ['s_pop', 288, 0.2], ['s_swish1', 350, 0.14], ['s_thump', 454, 0.22], ['s_swish2', 527, 0.18], ['s_pop', 557, 0.18], ['s_chime', 640, 0.18],
    ['s_swish1', 690, 0.14], ['s_swish3', 753, 0.16], ['s_tap', 806, 0.2], ['s_swish2', 811, 0.16], ['s_swish1', 892, 0.14], ['s_swish3', 940, 0.14], ['s_chime', 989, 0.18], ['s_swish2', 1063, 0.14], ['s_pop', 1082, 0.16], ['s_pop', 1141, 0.16],
    ['s_swish1', 1177, 0.14], ['s_pop', 1210, 0.18], ['s_swish3', 1250, 0.14], ['s_chime', 1340, 0.16], ['s_thump', 1388, 0.26]],
};
const panelA = (f: number) => {
  if (f < 350) return (
    <Stage scale={1.5}>
      <In f={f} at={180} out={349}><Tag><Logo b="chatgpt" size={34} flat /> Astra 6.3 · le plus gros changement</Tag></In>
      <Row f={f} at={249} emo="🔊" label="Comprend le son" val="directement" w={660} />
      <Row f={f} at={288} emo="🎬" label="Toutes les images" val="en même temps" w={660} />
    </Stage>
  );
  if (f < 452) return (
    <Stage scale={1.5}>
      <In f={f} at={351} out={451}><Tag light={false}>Avant</Tag></In>
      <In f={f} at={356} out={451}><Frames f={f} at={372} step={17} /></In>
      <In f={f} at={420} out={451}><Tag><Emo c="🧠" size={28} /> une image à la fois</Tag></In>
    </Stage>
  );
  if (f < 690) return (
    <Stage scale={1} top={120}>
      <div style={{display: 'flex', alignItems: 'center', gap: 44}}>
        <In f={f} at={530} out={689}><Phone f={f} at={530} w={300} scan={f >= 600} /></In>
        <div style={{display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'flex-start'}}>
          <In f={f} at={557} out={689}><Tag><Emo c="🎮" size={30} /> une vidéo de gameplay entière</Tag></In>
          <Row f={f} at={604} emo="🎬" label="Toutes les images" val="✓" w={520} />
          <Row f={f} at={640} emo="🔊" label="Le son aussi" val="✓" w={520} />
        </div>
      </div>
    </Stage>
  );
  if (f < 753) return (
    <>
      <Site f={f} at={694} out={753} />
      <Landing f={f} at={690} out={753} />
    </>
  );
  if (f < 811) return (
    <>
      <Clip f={f} at={753} out={811} name="as_menu" from={24} rate={1.25} />
      <Corner f={f} at={757} out={811}><Logo b="chatgpt" size={30} flat /> tu sélectionnes Astra 6.3</Corner>
    </>
  );
  if (f < 892) return (
    <Stage scale={1} top={120}>
      <div style={{display: 'flex', alignItems: 'center', gap: 44}}>
        <In f={f} at={813} out={891}><Phone f={f} at={813} w={300} /></In>
        <div style={{display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'flex-start'}}>
          <In f={f} at={848} out={891}><Tag><Emo c="🔥" size={30} /> un jeu Roblox que t'as vu</Tag></In>
          <In f={f} at={818} out={891}><Box style={{padding: '24px 26px', width: 560}}>
            <Cap>Tu colles le lien TikTok</Cap>
            <div style={{marginTop: 14}}><Link size={31} /></div>
            <div style={{marginTop: 18, display: 'inline-flex', alignItems: 'center', height: 56, padding: '0 22px', borderRadius: 28, fontFamily: SANS, fontSize: 28, fontWeight: 700, background: f >= 836 ? '#12B76A' : BLUE, color: '#fff', transform: `scale(${1 - 0.1 * ci(f, [832, 836, 841], [0, 1, 0])})`}}>{f >= 836 ? 'Lien collé ✓' : 'Coller le lien'}</div>
          </Box></In>
        </div>
      </div>
    </Stage>
  );
  if (f < 940) return (
    <Win f={f} at={892} out={940}>
      <div style={{position: 'absolute', inset: 0, background: '#F5F7FC', fontFamily: SANS, color: INK}}>
        <div style={{position: 'absolute', left: 36, top: 28, display: 'flex', alignItems: 'center', gap: 14, fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em'}}><Logo b="builblox" size={56} />L'IA analyse toute la vidéo<span style={{color: BLUE}}>{'.'.repeat(1 + (Math.floor(f / 6) % 3))}</span></div>
        <div style={{position: 'absolute', left: 36, top: 118}}><Phone f={f} at={892} w={290} scan /></div>
        <div style={{position: 'absolute', left: 366, top: 118, right: 36, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18}}>
          {[1, 2, 3, 4].map((i) => { const ok = f >= 918, p = sp(f, 896 + i * 3, 14, 200); return (
            <div key={i} style={{height: 244, borderRadius: 22, background: '#fff', border: `2.5px solid ${ok ? '#12B76A' : '#E0E4EF'}`, padding: 10, boxSizing: 'border-box', opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 30}px)`}}>
              <Img src={staticFile(`cap/sc_${i}.jpg`)} style={{width: '100%', height: 170, objectFit: 'cover', borderRadius: 14, display: 'block'}} />
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, fontSize: 28, fontWeight: 700, whiteSpace: 'nowrap'}}>Scène {i}<span style={{color: ok ? '#12B76A' : '#B4B8C6', fontSize: 30}}>{ok ? '✓' : '…'}</span></div>
            </div>
          ); })}
        </div>
        <div style={{position: 'absolute', left: 36, right: 36, bottom: 26, height: 14, borderRadius: 7, background: '#E0E4EF', overflow: 'hidden'}}><div style={{height: '100%', width: `${ci(f, [894, 920], [4, 100])}%`, background: 'linear-gradient(90deg,#4F74FF,#9DB4FF)', borderRadius: 7}} /></div>
      </div>
    </Win>
  );
  if (f < 1063) return (
    <>
      <Rec f={f} at={940} out={1010} name="09-creategame" from={3.2} rate={1.4} />
      <Rec f={f} at={1010} out={1063} name="09-creategame" from={8.6} rate={1} />
      <Corner f={f} at={944} out={986}>elle te propose un plan</Corner>
      <Corner f={f} at={989} out={1014} green>✓ tu l'acceptes</Corner>
      <Corner f={f} at={1018} out={1063}>elle construit le jeu en entier</Corner>
    </>
  );
  if (f < 1177) return (
    <>
      <Clip f={f} at={1063} out={1082} name="ny_c" from={190} />
      <Rec f={f} at={1082} out={1141} name="08-model3d" from={3.4} rate={1.5} />
      <Rec f={f} at={1141} out={1177} name="07-thumbnail" from={7.5} rate={1} />
      <Corner f={f} at={1064} out={1081}>la map</Corner>
      <Corner f={f} at={1084} out={1108}>les modèles 3D</Corner>
      <Corner f={f} at={1110} out={1140}>les animations</Corner>
      <Corner f={f} at={1143} out={1177}>et même la miniature</Corner>
    </>
  );
  if (f < 1250) return (
    <Stage scale={1.5}>
      <Row f={f} at={1179} emo="📱" label="Tu postes tes gameplays" val="TikTok" color={SKY} w={660} />
      <Row f={f} at={1210} emo="🚀" label="Tu publies ton jeu" val="sur Roblox" color={SKY} w={660} />
    </Stage>
  );
  return (
    <>
      <Rec f={f} at={1250} out={1322} name="08-model3d" from={5.2} rate={1} />
      <Clip f={f} at={1322} out={1385} name="ny_c" from={300} />
      <Corner f={f} at={1256} out={1312}>modèles 3D</Corner>
      <Corner f={f} at={1314} out={1338} green>✓ beaucoup plus précis</Corner>
      <Corner f={f} at={1342} out={1385}>des jeux encore plus propres</Corner>
    </>
  );
};
const fullA = (f: number) => (
  <>
    <Mark f={f} a={0} b={67} now icon="bell" small="Les devs Roblox," big="OpenAI vient de sortir" />
    <Mark f={f} a={69} b={150} logo="chatgpt" small="Le nouveau modèle" big="GPT 6.3 Astra" />
    <Mark f={f} a={152} b={176} icon="bolt" small="Et c'est" big="complètement fou" hot />
    <Mark f={f} a={454} b={527} icon="pad" small="Pour créer des jeux Roblox" big="ça change tout" />
    <Mark f={f} a={1388} b={ASTRA_A_DUR} icon="bell" small="Commente" big="GO" sub="je t'envoie l'accès à Builblox" hot />
  </>
);
export const AstraA: React.FC = () => <Shell cfg={cfgA} full={fullA} panel={panelA} />;

/* ---------- B · « Ça y est, les devs Roblox sont finis » ---------- */
const cfgB: Cfg = {
  src: 'src/astra_b.mp4', dur: ASTRA_B_DUR, words: WB as any, hot: /^$/, plain: true,
  splits: [[204, 400], [620, 1425]],
  sfx: [['s_alert', 0, 0.45], ['s_thump', 63, 0.22], ['s_swish3', 204, 0.18], ['s_pop', 233, 0.16], ['s_pop', 247, 0.16], ['s_pop', 272, 0.16], ['s_chime', 338, 0.18], ['s_thump', 402, 0.22], ['s_thump', 513, 0.22], ['s_thump', 566, 0.22],
    ['s_swish2', 620, 0.18], ['s_swish3', 677, 0.16], ['s_tap', 738, 0.2], ['s_swish1', 773, 0.14], ['s_tap', 817, 0.22], ['s_swish2', 836, 0.14], ['s_chime', 877, 0.18], ['s_swish3', 916, 0.14], ['s_swish1', 975, 0.16], ['s_pop', 1005, 0.18], ['s_pop', 1027, 0.18],
    ['s_swish2', 1090, 0.16], ['s_pop', 1110, 0.18], ['s_pop', 1146, 0.18], ['s_chime', 1233, 0.22], ['s_swish3', 1255, 0.16], ['s_chime', 1332, 0.2], ['s_thump', 1427, 0.26]],
};
const GP = ['gp_vip', 'gp_pets', 'gp_vehicle'];
const panelB = (f: number) => {
  if (f < 400) return (
    <>
      <Clip f={f} at={204} out={400} name="ny_c" from={150} />
      <Corner f={f} at={208} out={231}>regarde ce jeu</Corner>
      <Corner f={f} at={233} out={246}>la map</Corner>
      <Corner f={f} at={247} out={271}>les modèles 3D</Corner>
      <Corner f={f} at={272} out={292}>les animations</Corner>
      <Corner f={f} at={294} out={336}>0 ligne de code</Corner>
      <Corner f={f} at={338} out={400} green><Logo b="chatgpt" size={30} flat /> fait par Astra en quelques minutes</Corner>
    </>
  );
  if (f < 677) return (
    <>
      <Site f={f} at={624} out={677} />
      <Landing f={f} at={620} out={677} />
    </>
  );
  if (f < 773) return (
    <>
      <Clip f={f} at={677} out={773} name="as_menu" from={16} rate={0.9} />
      <Corner f={f} at={681} out={773}><Logo b="chatgpt" size={30} flat /> tu sélectionnes ChatGPT Astra 6.3</Corner>
    </>
  );
  if (f < 975) return (
    <>
      <Rec f={f} at={773} out={836} name="09-creategame" from={0.3} rate={1.2} />
      <Rec f={f} at={836} out={916} name="09-creategame" from={3.2} rate={1.25} />
      <Rec f={f} at={916} out={975} name="09-creategame" from={8.6} rate={1} />
      <Corner f={f} at={777} out={815}>tu tapes ton idée de jeu</Corner>
      <Corner f={f} at={817} out={836}>Générer</Corner>
      <Corner f={f} at={840} out={875}>l'IA te propose un plan</Corner>
      <Corner f={f} at={877} out={914} green>✓ tu l'acceptes</Corner>
      <Corner f={f} at={918} out={975}>elle construit tout le jeu</Corner>
    </>
  );
  if (f < 1090) return (
    <>
      <Devices f={f} t={[1005, 1027, 99999]} />
      <Corner f={f} at={1070} out={1090}>plus besoin d'un PC</Corner>
    </>
  );
  if (f < 1255) return (
    <Stage scale={1.5}>
      <In f={f} at={1108} out={1254}>
        <div style={{display: 'flex', gap: 16}}>{GP.map((g, i) => <Img key={g} src={staticFile(`cap/${g}.jpg`)} style={{width: 150, height: 150, borderRadius: 24, border: '3px solid rgba(255,255,255,0.2)', transform: `scale(${sp(f, 1110 + i * 4, 12, 200)})`}} />)}</div>
      </In>
      <Row f={f} at={1146} emo="🚀" label="Tu publies sur Roblox" val="en ligne" color={SKY} w={640} />
      <Row f={f} at={1195} emo="🛒" label="Un joueur achète un Game Pass" val="" w={640} />
      <Row f={f} at={1233} emo="💰" label="T'es payé" val="à chaque achat" w={640} />
    </Stage>
  );
  return <Billion f={f} at={1312} out={1425} c0={1317} c1={1340} tag={1355} />;
};
const fullB = (f: number) => (
  <>
    <Mark f={f} a={0} b={61} now icon="ban" small="Ça y est, les devs Roblox" big="sont finis" hot />
    <Mark f={f} a={63} b={159} logo="chatgpt" small="ChatGPT sort son modèle" big="le plus puissant" />
    <Mark f={f} a={161} b={204} logo="chatgpt" small="Pour créer des jeux Roblox" big="Astra 6.3" />
    <Mark f={f} a={402} b={463} icon="code" small="Avant, il fallait" big="des mois" hot />
    <Mark f={f} a={465} b={511} icon="code" small="Une équipe de devs et" big="savoir coder" hot />
    <Mark f={f} a={513} b={564} icon="bolt" small="Aujourd'hui, il te faut juste" big="une idée" emo="💡" />
    <Mark f={f} a={566} b={620} icon="check" small="Et le plus fou :" big="tu peux déjà l'utiliser" />
    <Mark f={f} a={1427} b={ASTRA_B_DUR} icon="bell" small="Commente" big="JEU" sub="je t'envoie le lien" hot />
  </>
);
export const AstraB: React.FC = () => <Shell cfg={cfgB} full={fullB} panel={panelB} />;
