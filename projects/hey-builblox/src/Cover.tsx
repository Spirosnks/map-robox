import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {SANS, RobloxMark} from './lib';

/* Vertical cover (1080x1920) for the horizontal film; everything that matters sits inside the 3:4 centre the profile grid shows. */
const RED = '#FF3B4E';
const Shot: React.FC<{src: string; w: number; x: number; y: number; rot: number; dim?: number; glow?: string}> = ({src, w, x, y, rot, dim = 0, glow = '51,95,255'}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: w * 9 / 16, borderRadius: 34, overflow: 'hidden', transform: `rotate(${rot}deg)`, border: '3px solid rgba(255,255,255,0.85)', boxShadow: `0 0 90px rgba(${glow},0.55), 0 50px 110px -30px #000`}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    {dim ? <div style={{position: 'absolute', inset: 0, background: `rgba(5,6,8,${dim})`}} /> : null}
  </div>
);
export const Cover: React.FC<{fr?: boolean}> = ({fr}) => (
  <AbsoluteFill style={{background: '#050608', fontFamily: SANS, color: '#fff'}}>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(900px 700px at 12% 8%, rgba(51,95,255,0.75), transparent 70%), radial-gradient(900px 800px at 100% 48%, rgba(43,85,245,0.55), transparent 70%), radial-gradient(1000px 700px at 30% 100%, rgba(255,59,78,0.32), transparent 70%)'}} />
    <div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.10) 1.5px, transparent 1.5px)', backgroundSize: '36px 36px', maskImage: 'radial-gradient(closest-side, #000, transparent)'}} />

    <div style={{position: 'absolute', left: 0, right: 0, top: 290, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 34}}>
      <Img src={staticFile('thumbs/bb-app.png')} style={{width: 170, height: 170, borderRadius: 42, boxShadow: '0 0 80px rgba(51,95,255,0.9), 0 30px 60px -20px #000'}} />
      <span style={{fontSize: 70, fontWeight: 500, color: 'rgba(255,255,255,0.6)'}}>×</span>
      <div style={{width: 170, height: 170, borderRadius: 42, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 70px rgba(255,255,255,0.35), 0 30px 60px -20px #000'}}><RobloxMark size={104} color="#0B0D12" /></div>
    </div>

    <div style={{position: 'absolute', left: 0, right: 0, top: 520, textAlign: 'center', letterSpacing: '-0.045em', lineHeight: 1.02, textShadow: '0 6px 40px rgba(0,0,0,0.7)'}}>
      <div style={{fontSize: 132, fontWeight: 700}}>Hey Builblox,</div>
      <div style={{fontSize: fr ? 98 : 104, fontWeight: 600, marginTop: 14}}>{fr ? 'crée ' : 'build '}<span style={{color: RED, textShadow: '0 0 50px rgba(255,59,78,0.8)'}}>Tokyo Ghoul</span></div>
      <div style={{fontSize: fr ? 98 : 104, fontWeight: 600}}>{fr ? 'sur Roblox.' : 'in Roblox.'}</div>
    </div>

    <div style={{position: 'absolute', left: 90, top: 930, width: 900, height: 150, borderRadius: 40, background: 'linear-gradient(180deg, rgba(20,23,33,0.96), rgba(10,12,17,0.96))', border: '2px solid rgba(124,157,255,0.7)', boxShadow: '0 0 60px rgba(51,95,255,0.6), 0 40px 80px -30px #000', display: 'flex', alignItems: 'center', padding: '0 30px', gap: 22}}>
      <div style={{width: 86, height: 86, borderRadius: 43, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 0 36px rgba(255,59,78,0.9)'}}>
        <svg width={44} height={44} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><rect x={9} y={2.5} width={6} height={11} rx={3} /><path d="M5 11a7 7 0 0 0 14 0M12 18v3.5" /></svg>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0}}>{[18, 40, 26, 58, 34, 70, 30, 52, 22, 44, 16].map((h, i) => <div key={i} style={{width: 7, height: h, borderRadius: 4, background: i % 3 ? '#7C9DFF' : '#fff'}} />)}</div>
      <div style={{fontSize: 34, fontWeight: 500, lineHeight: 1.2, letterSpacing: '-0.02em', color: '#E6EBFA'}}>{fr ? '« Tu peux transformer Tokyo Ghoul en jeu Roblox ? »' : '“Can you turn Tokyo Ghoul into a Roblox game?”'}</div>
    </div>

    <Shot src="thumbs/tg/cov_b.jpg" w={520} x={30} y={1150} rot={-8} dim={0.25} />
    <Shot src="thumbs/tg/cov_c.jpg" w={520} x={530} y={1150} rot={8} dim={0.25} glow="255,59,78" />
    <Shot src="thumbs/tg/cov_a.jpg" w={800} x={140} y={1190} rot={-2} glow="255,59,78" />
    <div style={{position: 'absolute', left: 0, right: 0, top: 1610, display: 'flex', justifyContent: 'center'}}>
      <div style={{height: 76, padding: '0 30px', borderRadius: 38, background: 'linear-gradient(180deg,#5B82FF,#2B55F5)', display: 'flex', alignItems: 'center', gap: 14, fontSize: 34, fontWeight: 600, letterSpacing: '-0.02em', boxShadow: '0 0 50px rgba(51,95,255,0.9), 0 20px 40px -14px #000'}}>
        <Img src={staticFile('thumbs/bb-app.png')} style={{width: 44, height: 44, borderRadius: 11, border: '1.5px solid rgba(255,255,255,0.6)'}} />{fr ? 'Créé avec Builblox AI' : 'Built with Builblox AI'}
      </div>
    </div>
  </AbsoluteFill>
);
