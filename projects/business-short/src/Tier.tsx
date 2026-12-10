import React from 'react';
import {Img, staticFile} from 'remotion';
import {WORDS} from './words_tier';
import {AMBER, BLUE, Big, Box, Brand, CARD, Cap, Cfg, Corner, EDGE, EXPO, Emo, GREEN, INK, In, Logo, MUTE, Mark, RED, Rec, Roblox, SANS, SERIF, SKY, Shell, Stage, Stamp, Tag, ci, nb, sp} from './Kit';

/* « Nul, bien, parfait : créer un jeu Roblox en 2026 » — ChatGPT, Claude, Builblox */
export const TIER_DUR = 1055;
const TIERS: [Brand, string, string][] = [['chatgpt', 'Nul', RED], ['claude', 'Bien', AMBER], ['builblox', 'Parfait', SKY]];
const cfg: Cfg = {
  src: 'src/tier.mp4', dur: TIER_DUR, words: WORDS as any,
  hot: /^(nul|bien|parfait|Roblox|ChatGPT|Claude|Builblox|Buildblocks|conseils|jeu|code|bloqué|explosent|viraux|cartonnent|idée|minutes|coder|téléphone|tablette|PC|lien|400)[.,?!»]*$/i,
  splits: [[124, 222], [252, 392], [426, 795], [838, 1055]],
  sfx: [['s_pop', 2, 0.26], ['s_pop', 14, 0.26], ['s_chime', 27, 0.22], ['s_swish1', 43, 0.18], ['s_thump', 103, 0.26], ['s_swish2', 124, 0.2], ['s_pop', 132, 0.2], ['s_pop', 160, 0.18], ['s_pop', 170, 0.18], ['s_pop', 180, 0.18], ['s_thump', 202, 0.3],
    ['s_swish3', 222, 0.18], ['s_pop', 227, 0.24], ['s_swish1', 252, 0.2], ['s_ding', 290, 0.16], ['s_thump', 331, 0.26], ['s_thump', 370, 0.3], ['s_swish2', 392, 0.18], ['s_chime', 398, 0.24], ['s_swish3', 426, 0.2], ['s_tap', 454, 0.26], ['s_pop', 482, 0.22], ['s_ding', 506, 0.18],
    ['s_swish1', 540, 0.18], ['s_chime', 586, 0.2], ['s_pop', 640, 0.2], ['s_swish2', 672, 0.2], ['s_tap', 706, 0.26], ['s_chime', 732, 0.22], ['s_tap', 776, 0.3], ['s_swish3', 795, 0.2], ['s_thump', 812, 0.24], ['s_swish1', 838, 0.2],
    ['s_pop', 882, 0.24], ['s_pop', 902, 0.24], ['s_pop', 922, 0.24], ['s_thump', 978, 0.28], ['s_swish2', 1000, 0.18], ['s_tap', 1022, 0.26], ['s_ding', 1040, 0.18]],
};

/* the three tiers, always visible at the top of the panel */
const Tabs: React.FC<{f: number; cur: number}> = ({cur}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 92, display: 'flex', justifyContent: 'center', gap: 12}}>
    {TIERS.map(([b, l, c], i) => (
      <div key={l} style={{display: 'flex', alignItems: 'center', gap: 10, height: 56, padding: '0 20px 0 8px', borderRadius: 28, background: i === cur ? '#fff' : CARD, border: `1.5px solid ${i === cur ? '#fff' : EDGE}`, opacity: i === cur ? 1 : 0.55, fontFamily: SANS, fontSize: 25, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: i === cur ? INK : MUTE}}>
        <Logo b={b} size={40} flat />{l}{i === cur ? <span style={{width: 12, height: 12, borderRadius: 6, background: c === SKY ? BLUE : c}} /> : null}
      </div>
    ))}
  </div>
);

const Hook: React.FC<{f: number}> = ({f}) => {
  if (f >= 100) return null;
  const o = 1 - ci(f, [94, 100], [0, 1]);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 96, opacity: o, fontFamily: SANS, textShadow: '0 4px 24px rgba(0,0,0,0.9)'}}>
      <div style={{display: 'flex', justifyContent: 'center', gap: 64}}>
        {TIERS.map(([b, l, c], i) => {
          const at = [2, 14, 27][i], p = sp(f, at, 10, 230);
          return (
            <div key={l} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 250, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 40}px) scale(${0.7 + 0.3 * p})`}}>
              <Logo b={b} size={150} />
              <div style={{fontSize: 84, fontWeight: 700, textTransform: 'uppercase', color: c, transform: 'scaleX(0.74)', marginTop: 12, lineHeight: 1, whiteSpace: 'nowrap'}}>{l}</div>
            </div>
          );
        })}
      </div>
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, marginTop: 30, opacity: sp(f, 43), transform: `translateY(${(1 - sp(f, 43, 14, 180)) * 20}px) scaleX(0.8)`}}>
        <Roblox size={46} /><span style={{fontSize: 52, fontWeight: 700, letterSpacing: '0.03em', textTransform: 'uppercase', color: '#fff', whiteSpace: 'nowrap'}}>Créer un jeu Roblox · <span style={{color: SKY}}>2026</span></span>
      </div>
    </div>
  );
};

const CODE = ['local Players = game:GetService("Players")', '', 'local function onJoin(player)', '  giveCoins(player, 100)', 'end', '', 'Players.PlayerAdded:Connect(onJoin)'];
const Device: React.FC<{f: number; at: number; w: number; h: number; label: string; r?: number; base?: boolean}> = ({f, at, w, h, label, r = 22, base}) => {
  const p = sp(f, at, 10, 220);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, opacity: Math.min(1, p * 2.5), transform: `translateY(${(1 - p) * 40}px) scale(${0.8 + 0.2 * p})`}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: 230}}>
        <div style={{width: w, height: h, borderRadius: r, border: '5px solid #fff', background: `linear-gradient(160deg, ${BLUE}, #2A3FA8)`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 50px -16px rgba(79,116,255,0.7)', boxSizing: 'border-box'}}><Img src={staticFile('cap/bb-icon-white.png')} style={{height: Math.min(w, h) * 0.34}} /></div>
        {base ? <div style={{width: w + 50, height: 12, borderRadius: '0 0 12px 12px', background: '#fff'}} /> : null}
      </div>
      <div style={{fontFamily: SANS, fontSize: 28, fontWeight: 700, color: '#fff'}}>{label}</div>
      <div style={{width: 36, height: 36, borderRadius: 18, background: GREEN, color: INK, fontFamily: SANS, fontSize: 24, fontWeight: 700, textAlign: 'center', lineHeight: '36px', transform: `scale(${sp(f, at + 6, 9, 260)})`}}>✓</div>
    </div>
  );
};

const panel = (f: number) => {
  if (f < 222) return (
    <>
      <Tabs f={f} cur={0} />
      <Stage top={190}>
        <In f={f} at={126} out={221}><Box style={{width: 680, padding: '22px 26px 26px', position: 'relative'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 28, fontWeight: 700}}><Logo b="chatgpt" size={44} flat />ChatGPT</div>
          <In f={f} at={132} hold style={{marginTop: 16, marginLeft: 'auto', width: 'fit-content', padding: '12px 20px', borderRadius: 22, background: BLUE, fontSize: 27, fontWeight: 600}}>J'ai une idée de jeu Roblox…</In>
          {['Conseil 1 · pense au gameplay', 'Conseil 2 · choisis un thème', 'Conseil 3 · apprends Roblox Studio'].map((t, i) => <In key={i} f={f} at={160 + i * 10} hold style={{marginTop: 10, width: 'fit-content', padding: '11px 18px', borderRadius: 18, background: '#2B2D38', fontSize: 25, fontWeight: 500, color: '#D5D8E4'}}>{t}</In>)}
          <div style={{position: 'absolute', right: 20, top: -24}}><Stamp f={f} at={202}>toujours pas de jeu</Stamp></div>
        </Box></In>
        <In f={f} at={202} out={221}><Tag light={false}><Emo c="🎮" size={28} /> jeux créés : <b style={{color: RED}}>0</b></Tag></In>
      </Stage>
    </>
  );
  if (f < 392) {
    const n = Math.round(ci(f, [262, 322], [0, CODE.join('\n').length])), txt = CODE.join('\n').slice(0, n).split('\n'), err = f >= 331;
    return (
      <>
        <Tabs f={f} cur={1} />
        <Stage top={190}>
          <In f={f} at={254} out={391}><Box style={{width: 700, padding: 0, overflow: 'hidden', position: 'relative', background: '#181920'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, height: 54, padding: '0 18px', background: '#22232D', fontSize: 23, fontWeight: 600, color: MUTE}}>
              {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <span key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />)}<span style={{marginLeft: 10}}>jeu.lua</span><span style={{flex: 1}} /><Logo b="claude" size={34} flat /><span style={{color: '#fff'}}>Claude</span>
            </div>
            <div style={{padding: '16px 20px 20px', fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 23, lineHeight: 1.5, height: 316, whiteSpace: 'pre'}}>
              {txt.map((l, i) => <div key={i} style={{color: err && i === 3 ? RED : '#C9D1F5', background: err && i === 3 ? 'rgba(255,122,107,0.14)' : undefined}}><span style={{color: '#555869', marginRight: 16}}>{i + 1}</span>{l}</div>)}
            </div>
            {err ? <In f={f} at={331} style={{position: 'absolute', left: 16, right: 16, bottom: 14, padding: '12px 18px', borderRadius: 14, background: '#3A1F22', border: `2px solid ${RED}`, color: RED, fontFamily: SANS, fontSize: 24, fontWeight: 600}}><Emo c="⚠" size={26} /> Erreur ligne 4 · attempt to call a nil value</In> : null}
            <div style={{position: 'absolute', right: 24, top: 120}}><Stamp f={f} at={370}>bloqué</Stamp></div>
          </Box></In>
          <div style={{height: 50}}>
            {f < 329 ? <In f={f} at={290} out={329}><Tag style={{color: '#0A7A45'}}>✓ du vrai code</Tag></In> : <In f={f} at={336}><Tag light={false}>pas développeur ? <Emo c="🤯" size={28} /></Tag></In>}
          </div>
        </Stage>
      </>
    );
  }
  if (f < 540) return (
    <>
      <Tabs f={f} cur={2} />
      <Stage top={190}>
        <In f={f} at={430} out={539}><Box style={{width: 680, padding: '28px 34px', textAlign: 'center'}}>
          <div style={{position: 'relative', display: 'inline-block', fontSize: 50, fontWeight: 700, letterSpacing: '-0.03em', color: f >= 456 ? MUTE : '#fff'}}>Fait pour coder
            <div style={{position: 'absolute', left: -8, top: '52%', height: 7, borderRadius: 4, background: RED, width: `${ci(f, [452, 462], [0, 104], EXPO)}%`, transform: 'rotate(-2deg)'}} />
          </div>
          <In f={f} at={480} hold style={{fontSize: 56, fontWeight: 700, letterSpacing: '-0.035em', marginTop: 10, lineHeight: 1.1}}>Fait pour créer des jeux<br /><span style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 500, fontSize: 74, color: SKY, opacity: sp(f, 503)}}>qui explosent</span></In>
        </Box></In>
        <In f={f} at={503} out={539} style={{display: 'flex', alignItems: 'flex-end', gap: 9, height: 84}}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((y) => <div key={y} style={{width: 44, height: (10 + y * y * 1.1) * sp(f, 503 + y * 3, 11, 220), borderRadius: 8, background: GREEN, opacity: 0.35 + 0.65 * (y / 8)}} />)}
          <Emo c="📈" size={50} style={{marginLeft: 10, transform: `scale(${sp(f, 524, 9, 240)})`}} />
        </In>
      </Stage>
    </>
  );
  if (f < 672) return (
    <>
      <Tabs f={f} cur={2} />
      <Stage top={190}>
        <In f={f} at={542} out={671}><Big cap={<><Logo b="builblox" size={30} flat /> Leur IA a analysé</>} w={700} size={120}>
          <span style={{display: 'inline-block', transform: `scale(${1 + 0.07 * ci(f, [586, 590, 600], [0, 1, 0], EXPO)})`}}>{nb(ci(f, [556, 586], [0, 400000], EXPO))} +</span>
          <div style={{fontSize: 34, fontWeight: 700, letterSpacing: '-0.02em', color: '#fff', marginTop: 2}}>jeux viraux</div>
        </Big></In>
        <In f={f} at={560} out={671} style={{width: 700, overflow: 'hidden', borderRadius: 18, height: 92}}>
          <div style={{display: 'flex', gap: 10, transform: `translateX(${-(f - 560) * 3.2}px)`}}>
            {Array.from({length: 24}, (_, i) => <Img key={i} src={staticFile(`thumbs/g0${i % 8}.jpg`)} style={{width: 92, height: 92, objectFit: 'cover', borderRadius: 16, flexShrink: 0}} />)}
          </div>
        </In>
        <In f={f} at={640} out={671}><Tag><Emo c="🔥" size={28} /> pour créer des jeux qui cartonnent</Tag></In>
      </Stage>
    </>
  );
  if (f < 795) {
    const pub = f >= 778;
    return (
      <>
        <Rec f={f} at={672} out={706} name="09-creategame" from={0.5} rate={1.7} />
        <Rec f={f} at={706} out={730} name="09-creategame" from={6.2} rate={1} />
        <Rec f={f} at={730} out={795} name="09-creategame" from={8.4} rate={0.9} />
        <Corner f={f} at={676} out={706}>1 · décris ton idée</Corner>
        <Corner f={f} at={708} out={730}>2 · l'IA construit tout</Corner>
        <Corner f={f} at={732} out={795} green>✓ un vrai jeu</Corner>
        {f >= 752 ? <div style={{position: 'absolute', left: 96, top: 716, display: 'flex', alignItems: 'center', gap: 12, padding: '18px 30px', borderRadius: 22, background: pub ? '#12B76A' : BLUE, color: '#fff', fontFamily: SANS, fontSize: 36, fontWeight: 700, boxShadow: '0 16px 40px -10px rgba(0,0,0,0.8)', transform: `scale(${sp(f, 752, 12, 220) * (1 - 0.08 * ci(f, [776, 779, 784], [0, 1, 0]))})`, transformOrigin: '0 100%'}}><Roblox size={38} />{pub ? 'Publié sur Roblox ✓' : 'Publier sur Roblox'}</div> : null}
      </>
    );
  }
  if (f < 1000) return (
    <>
      <Tabs f={f} cur={2} />
      <Stage top={170} scale={1.12}>
        <In f={f} at={842} out={999}><Cap style={{display: 'flex', alignItems: 'center', gap: 10}}><Logo b="builblox" size={30} flat /> Builblox marche sur</Cap></In>
        <div style={{display: 'flex', gap: 54, alignItems: 'flex-start', height: 330, opacity: 1 - 0.55 * ci(f, [950, 962], [0, 1])}}>
          <Device f={f} at={880} w={112} h={214} label="Téléphone" r={24} />
          <Device f={f} at={900} w={190} h={230} label="Tablette" />
          <Device f={f} at={920} w={280} h={180} label="PC" r={16} base />
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, height: 64}}>
          <In f={f} at={950} hold style={{display: 'flex', alignItems: 'center', gap: 12}}><Cap>Les autres</Cap><Logo b="chatgpt" size={54} flat /><Logo b="claude" size={54} flat /></In>
          <Stamp f={f} at={978}>PC obligatoire</Stamp>
        </div>
      </Stage>
    </>
  );
  const typed = 'Roblox'.slice(0, Math.max(0, Math.round((f - 1004) / 2.2)));
  return (
    <Stage top={150}>
      <In f={f} at={1001}><Cap style={{fontSize: 26}}>Commente</Cap></In>
      <In f={f} at={1003} style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 500, fontSize: 150, color: SKY, lineHeight: 1}}>Roblox</In>
      <In f={f} at={1004}><Box light style={{width: 620, padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 16}}>
        <Logo b="builblox" size={56} flat />
        <div style={{flex: 1, height: 58, borderRadius: 29, border: '2px solid #E3E4EA', padding: '0 22px', fontSize: 30, fontWeight: 600, lineHeight: '56px', textAlign: 'left'}}>{typed}<span style={{color: BLUE, opacity: f % 14 < 8 ? 1 : 0}}>|</span></div>
        <div style={{width: 58, height: 58, borderRadius: 29, background: f >= 1022 ? '#12B76A' : BLUE, color: '#fff', fontSize: 30, fontWeight: 700, textAlign: 'center', lineHeight: '58px', transform: `scale(${1 - 0.15 * ci(f, [1020, 1023, 1028], [0, 1, 0])})`}}>{f >= 1022 ? '✓' : '↑'}</div>
      </Box></In>
      <In f={f} at={1036}><Tag style={{color: '#0A7A45'}}><Emo c="✅" size={28} /> je t'envoie le lien</Tag></In>
    </Stage>
  );
};

const full = (f: number) => (
  <>
    <Hook f={f} />
    <Mark f={f} a={101} b={124} logo="chatgpt" small="ChatGPT" big="Nul" hot />
    <Mark f={f} a={225} b={252} logo="claude" small="Claude" big="Bien" color={AMBER} />
    <Mark f={f} a={396} b={426} logo="builblox" small="Builblox" big="Parfait" />
    <Mark f={f} a={797} b={838} icon="code" small="Pas besoin de savoir" big="coder" hot />
  </>
);
export const Tier: React.FC = () => <Shell cfg={cfg} full={full} panel={panel} />;
