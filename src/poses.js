// Pittogrammi BJJ: manichini a capsule. Coordinate nel viewBox 320x200, tatami a y=172.
// Giunti: h=testa, s=spalle, p=bacino, e1/e2=gomiti, w1/w2=mani, k1/k2=ginocchia, f1/f2=piedi
// Indice 1 = arto lontano (disegnato prima, più scuro), 2 = arto vicino.
const POSES = {
  piedi: { // due atleti in base, uno di fronte all'altro
    you:  {h:[118,48],s:[114,66],p:[104,114],e1:[130,92],w1:[150,84],e2:[124,96],w2:[146,98],k1:[124,142],f1:[134,172],k2:[92,142],f2:[80,172]},
    partner:{h:[202,48],s:[206,66],p:[216,114],e1:[190,92],w1:[170,84],e2:[196,96],w2:[174,98],k1:[196,142],f1:[186,172],k2:[228,142],f2:[240,172]},
    top:'you'
  },
  solo_piedi: { // solo tu, postura di base
    you:{h:[162,46],s:[158,64],p:[150,112],e1:[176,88],w1:[186,72],e2:[170,94],w2:[182,82],k1:[172,140],f1:[184,172],k2:[136,140],f2:[122,172]},
    top:'you'
  },
  doppia_gamba: {
    partner:{h:[214,46],s:[212,64],p:[208,112],e1:[192,82],w1:[180,98],e2:[200,86],w2:[188,104],k1:[200,142],f1:[196,172],k2:[220,142],f2:[226,172]},
    you:{h:[196,104],s:[176,108],p:[122,126],e1:[198,128],w1:[216,146],e2:[192,132],w2:[206,152],k1:[168,168],f1:[134,172],k2:[112,152],f2:[84,172]},
    top:'you'
  },
  osoto: {
    partner:{h:[196,54],s:[198,72],p:[206,118],e1:[180,92],w1:[166,86],e2:[188,98],w2:[170,104],k1:[214,146],f1:[222,172],k2:[200,146],f2:[206,172]},
    you:{h:[164,46],s:[162,64],p:[160,112],e1:[180,72],w1:[196,74],e2:[176,88],w2:[192,92],k1:[150,142],f1:[146,172],k2:[194,128],f2:[226,140]},
    top:'you'
  },
  tirare_guardia: { // tu ti siedi tirando il partner nella guardia
    partner:{h:[206,52],s:[204,70],p:[212,116],e1:[188,92],w1:[174,104],e2:[194,98],w2:[180,110],k1:[200,144],f1:[196,172],k2:[222,144],f2:[230,172]},
    you:{h:[118,96],s:[126,112],p:[132,160],e1:[150,98],w1:[176,82],e2:[150,108],w2:[176,96],k1:[170,138],f1:[196,124],k2:[160,150],f2:[194,160]},
    top:'you'
  },
  supino: { // partner disteso, tu niente (posizione base a terra)
    you:{h:[78,148],s:[96,154],p:[168,158],e1:[104,132],w1:[124,120],e2:[110,136],w2:[132,128],k1:[202,132],f1:[226,170],k2:[208,138],f2:[236,172]},
    top:'you'
  },
  monta: {
    partner:{h:[62,150],s:[82,156],p:[160,158],e1:[92,136],w1:[112,128],e2:[98,140],w2:[118,134],k1:[196,138],f1:[222,170],k2:[202,142],f2:[232,172]},
    you:{h:[138,58],s:[142,76],p:[164,128],e1:[124,104],w1:[106,134],e2:[128,108],w2:[112,140],k1:[132,164],f1:[182,168],k2:[128,166],f2:[178,170]},
    top:'you'
  },
  monta_sotto: { // tu sotto in monta (fughe)
    you:{h:[62,150],s:[82,156],p:[160,158],e1:[92,136],w1:[112,128],e2:[98,140],w2:[118,134],k1:[196,138],f1:[214,170],k2:[202,142],f2:[222,172]},
    partner:{h:[138,58],s:[142,76],p:[164,128],e1:[124,104],w1:[106,134],e2:[128,108],w2:[112,140],k1:[132,164],f1:[182,168],k2:[128,166],f2:[178,170]},
    top:'partner'
  },
  ponte: { // upa: tu sotto ponti col bacino alto, partner sbilanciato
    you:{h:[62,158],s:[82,160],p:[150,118],e1:[94,146],w1:[110,132],e2:[100,150],w2:[116,138],k1:[186,116],f1:[196,170],k2:[190,122],f2:[204,172]},
    partner:{h:[92,62],s:[106,76],p:[148,104],e1:[94,98],w1:[74,124],e2:[100,104],w2:[80,130],k1:[118,140],f1:[170,150],k2:[112,144],f2:[164,154]},
    top:'partner'
  },
  guardia_chiusa: { // tu sotto, partner in ginocchio dentro la guardia
    partner:{h:[200,66],s:[204,84],p:[216,140],e1:[184,112],w1:[160,136],e2:[190,116],w2:[168,142],k1:[182,170],f1:[236,172],k2:[176,168],f2:[230,170]},
    you:{h:[56,152],s:[76,156],p:[148,152],e1:[110,132],w1:[150,122],e2:[114,140],w2:[160,134],k1:[196,124],f1:[238,122],k2:[192,130],f2:[234,128]},
    top:'partner'
  },
  guardia_sopra: { // tu dentro la guardia del partner (postura, passaggi)
    you:{h:[200,66],s:[204,84],p:[216,140],e1:[184,112],w1:[160,136],e2:[190,116],w2:[168,142],k1:[182,170],f1:[236,172],k2:[176,168],f2:[230,170]},
    partner:{h:[56,152],s:[76,156],p:[148,152],e1:[110,132],w1:[150,122],e2:[114,140],w2:[160,134],k1:[196,124],f1:[238,122],k2:[192,130],f2:[234,128]},
    top:'you'
  },
  guardia_in_piedi: { // tu in piedi dentro la guardia chiusa per aprirla
    partner:{h:[60,154],s:[80,158],p:[150,148],e1:[110,128],w1:[150,96],e2:[114,134],w2:[156,104],k1:[184,108],f1:[218,120],k2:[180,114],f2:[214,126]},
    you:{h:[196,40],s:[194,58],p:[196,108],e1:[178,84],w1:[164,112],e2:[184,88],w2:[170,118],k1:[184,140],f1:[180,172],k2:[214,140],f2:[222,172]},
    top:'partner'
  },
  passaggio: { // partner sotto con gambe aperte, tu in piedi controlli le ginocchia (toreando)
    partner:{h:[60,154],s:[80,158],p:[146,154],e1:[96,136],w1:[112,124],e2:[100,140],w2:[118,130],k1:[176,120],f1:[200,104],k2:[170,128],f2:[196,114]},
    you:{h:[226,52],s:[220,70],p:[230,116],e1:[200,92],w1:[182,108],e2:[206,98],w2:[188,118],k1:[218,144],f1:[214,172],k2:[244,144],f2:[256,172]},
    top:'you'
  },
  knee_slice: {
    partner:{h:[60,154],s:[80,158],p:[146,154],e1:[96,136],w1:[112,124],e2:[100,140],w2:[118,130],k1:[184,130],f1:[214,150],k2:[178,138],f2:[206,160]},
    you:{h:[150,64],s:[164,80],p:[210,118],e1:[138,104],w1:[110,124],e2:[150,108],w2:[124,132],k1:[168,152],f1:[226,164],k2:[234,148],f2:[262,172]},
    top:'you'
  },
  cento_chili: { // tu sopra in controllo laterale
    partner:{h:[62,152],s:[82,156],p:[160,158],e1:[96,132],w1:[118,124],e2:[100,140],w2:[124,134],k1:[196,138],f1:[222,170],k2:[202,142],f2:[232,172]},
    you:{h:[104,128],s:[124,126],p:[178,122],e1:[94,146],w1:[74,160],e2:[128,150],w2:[148,160],k1:[156,168],f1:[198,172],k2:[184,168],f2:[220,172]},
    top:'you'
  },
  cento_chili_sotto: { // tu sotto il controllo laterale (fughe)
    you:{h:[62,152],s:[82,156],p:[160,158],e1:[96,132],w1:[118,124],e2:[100,140],w2:[124,134],k1:[196,138],f1:[222,170],k2:[202,142],f2:[232,172]},
    partner:{h:[104,128],s:[124,126],p:[178,122],e1:[94,146],w1:[74,160],e2:[128,150],w2:[148,160],k1:[156,168],f1:[198,172],k2:[184,168],f2:[220,172]},
    top:'partner'
  },
  americana: { // tu in cento chili, braccio del partner piegato a L a terra, presa a 4
    partner:{h:[62,152],s:[82,156],p:[160,158],e1:[100,128],w1:[96,104],e2:[100,140],w2:[124,134],k1:[196,138],f1:[222,170],k2:[202,142],f2:[232,172]},
    you:{h:[118,118],s:[134,122],p:[184,122],e1:[108,110],w1:[96,102],e2:[118,140],w2:[104,128],k1:[162,168],f1:[204,172],k2:[190,168],f2:[226,172]},
    top:'you'
  },
  ginocchio_pancia: {
    partner:{h:[62,152],s:[82,156],p:[160,158],e1:[96,132],w1:[118,124],e2:[100,140],w2:[124,134],k1:[196,138],f1:[222,170],k2:[202,142],f2:[232,172]},
    you:{h:[136,48],s:[140,66],p:[156,112],e1:[118,94],w1:[100,138],e2:[160,94],w2:[180,128],k1:[124,146],f1:[170,150],k2:[190,138],f2:[206,172]},
    top:'you'
  },
  nord_sud: {
    partner:{h:[214,152],s:[194,156],p:[116,158],e1:[184,134],w1:[166,126],e2:[180,140],w2:[160,134],k1:[82,138],f1:[56,170],k2:[76,142],f2:[48,172]},
    you:{h:[164,134],s:[182,132],p:[250,140],e1:[164,150],w1:[146,160],e2:[170,152],w2:[150,162],k1:[268,168],f1:[296,172],k2:[262,168],f2:[290,172]},
    top:'you'
  },
  schiena: { // tu dietro con ganci
    partner:{h:[210,74],s:[206,92],p:[192,148],e1:[222,116],w1:[234,136],e2:[218,120],w2:[230,140],k1:[232,140],f1:[262,170],k2:[228,146],f2:[256,172]},
    you:{h:[162,70],s:[154,90],p:[132,154],e1:[204,100],w1:[214,84],e2:[200,110],w2:[220,96],k1:[192,128],f1:[226,150],k2:[188,134],f2:[220,156]},
    top:'partner'
  },
  mezza_guardia: { // tu sotto, gamba del partner intrappolata
    partner:{h:[118,96],s:[134,106],p:[196,124],e1:[118,128],w1:[100,146],e2:[124,132],w2:[108,152],k1:[178,166],f1:[226,170],k2:[214,160],f2:[252,172]},
    you:{h:[56,152],s:[76,156],p:[146,154],e1:[100,134],w1:[126,120],e2:[106,140],w2:[132,128],k1:[190,140],f1:[214,158],k2:[184,148],f2:[230,166]},
    top:'you'
  },
  // ---- drill da solo ----
  gamberetto: { // sul fianco, braccia a telaio, piede spinge e anche scappano
    you:{h:[78,144],s:[96,150],p:[164,154],e1:[84,126],w1:[66,112],e2:[90,130],w2:[72,118],k1:[190,124],f1:[210,170],k2:[200,140],f2:[236,166]},
    top:'you'
  },
  alzata_tecnica: {
    you:{h:[154,82],s:[148,100],p:[150,140],e1:[126,140],w1:[118,170],e2:[170,96],w2:[186,84],k1:[186,118],f1:[196,170],k2:[126,166],f2:[98,170]},
    top:'you'
  },
  caduta: { // ukemi all'indietro: mento al petto, braccia battono il tatami
    you:{h:[84,136],s:[100,148],p:[164,156],e1:[94,164],w1:[118,170],e2:[100,166],w2:[126,172],k1:[192,124],f1:[218,112],k2:[196,130],f2:[224,120]},
    top:'you'
  },
  saluto: { // etichetta: due atleti in piedi, eretti
    you:{h:[120,40],s:[120,58],p:[120,110],e1:[124,84],w1:[126,108],e2:[116,84],w2:[114,108],k1:[124,140],f1:[126,172],k2:[116,140],f2:[114,172]},
    partner:{h:[200,40],s:[200,58],p:[200,110],e1:[204,84],w1:[206,108],e2:[196,84],w2:[194,108],k1:[204,140],f1:[206,172],k2:[196,140],f2:[194,172]},
    top:'you'
  },
  forbice: { // scissor sweep: tu sotto, tibia sulla pancia, gamba bassa a forbice
    partner:{h:[176,62],s:[178,80],p:[200,132],e1:[164,108],w1:[146,132],e2:[168,112],w2:[150,138],k1:[178,168],f1:[226,172],k2:[172,166],f2:[220,170]},
    you:{h:[60,146],s:[80,150],p:[138,152],e1:[110,120],w1:[162,82],e2:[110,134],w2:[150,128],k1:[186,112],f1:[196,140],k2:[176,158],f2:[214,168]},
    top:'you'
  }
};

const ILL = {bg:'#1C2028',ground:'#3A404C',you:'#FF8A3D',youFar:'#C9692E',partner:'#66758C',partnerFar:'#4E5A6C',move:'#3DD68C',grip:'#FFD166',press:'#FF6B6B'};

function figureSVG(j, col, far, halo){
  const L=(a,b,w,c)=>`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${c}" stroke-width="${w}"/>`;
  const P=(a,b,c,w,col)=>`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${c[0]} ${c[1]}" stroke="${col}" stroke-width="${w}" fill="none"/>`;
  const parts = (h)=>{
    const W=h?8:0; const c1=h?ILL.bg:far, c2=h?ILL.bg:col;
    return P(j.p,j.k1,j.f1,13+W,c1)+P(j.s,j.e1,j.w1,13+W,c1)+L(j.s,j.p,24+W,c2)+P(j.p,j.k2,j.f2,13+W,c2)+P(j.s,j.e2,j.w2,13+W,c2)+`<circle cx="${j.h[0]}" cy="${j.h[1]}" r="${13+W/2}" fill="${c2}"/>`;
  };
  return `<g stroke-linecap="round" stroke-linejoin="round">${halo?parts(true):''}${parts(false)}</g>`;
}

function arrowSVG(a){ // a = {d:[x1,y1,cx,cy,x2,y2]}
  const [x1,y1,cx,cy,x2,y2]=a;
  const ang=Math.atan2(y2-cy,x2-cx), s=11;
  const p1=[x2-s*Math.cos(ang-0.5),y2-s*Math.sin(ang-0.5)], p2=[x2-s*Math.cos(ang+0.5),y2-s*Math.sin(ang+0.5)];
  return `<path d="M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}" stroke="${ILL.move}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${x2} ${y2}L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}Z" fill="${ILL.move}"/>`;
}

function poseSVG(key, opts={}){
  let P=POSES[key]; if(!P) return '';
  if(opts.swap) P={you:P.partner,partner:P.you,top:P.top==='you'?'partner':'you'};
  const order = P.top==='you' ? ['partner','you'] : ['you','partner'];
  let g='';
  for(const who of order){ if(!P[who]) continue;
    const isTop = who===P.top && P.partner && P.you;
    g+=figureSVG(P[who], who==='you'?ILL.you:ILL.partner, who==='you'?ILL.youFar:ILL.partnerFar, isTop);
  }
  const arrows=(opts.arrows||[]).map(arrowSVG).join('');
  const grips=(opts.grips||[]).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="${ILL.grip}" stroke="${ILL.bg}" stroke-width="2"/>`).join('');
  const press=(opts.press||[]).map(([x,y])=>`<g stroke="${ILL.press}" stroke-width="3" stroke-linecap="round">${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<path d="M${(x+9*Math.cos(a)).toFixed(1)} ${(y+9*Math.sin(a)).toFixed(1)}L${(x+15*Math.cos(a)).toFixed(1)} ${(y+15*Math.sin(a)).toFixed(1)}"/>`}).join('')}</g>`).join('');
  const lab = opts.thumb?'':`<text x="${P.you.h[0]}" y="${P.you.h[1]-20}" fill="${ILL.you}" font-size="11" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif">TU</text>`;
  return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img"${opts.label?` aria-label="${String(opts.label).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}"`:''}><rect width="320" height="200" fill="${ILL.bg}"/><path d="M16 172H304" stroke="${ILL.ground}" stroke-width="2"/>${g}${arrows}${grips}${press}${lab}</svg>`;
}

if(typeof module!=='undefined') module.exports={POSES,poseSVG};
