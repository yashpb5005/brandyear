// render.js — the creative engine.
// Pure rendering: given an occasion + a brand (logo, name, accent), draw a 1080x1080 creative.
// No server, no per-user design work. Same functions serve every user.

export function hexA(c, a) {
  if (c.startsWith('rgb')) { const n = c.match(/\d+/g); return `rgba(${n[0]},${n[1]},${n[2]},${a})`; }
  const h = c.replace('#', '');
  return `rgba(${parseInt(h.substr(0,2),16)},${parseInt(h.substr(2,2),16)},${parseInt(h.substr(4,2),16)},${a})`;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x+r, y);
  ctx.arcTo(x+w, y, x+w, y+h, r); ctx.arcTo(x+w, y+h, x, y+h, r);
  ctx.arcTo(x, y+h, x, y, r); ctx.arcTo(x, y, x+w, y, r); ctx.closePath();
}

// Extract a small brand palette from an uploaded logo (dominant, saturated colours).
export function extractPalette(img) {
  const s = 60, t = document.createElement('canvas');
  t.width = s; t.height = s;
  const tc = t.getContext('2d'); tc.drawImage(img, 0, 0, s, s);
  const d = tc.getImageData(0, 0, s, s).data, b = {};
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i], g = d[i+1], bl = d[i+2], a = d[i+3]; if (a < 128) continue;
    const mx = Math.max(r,g,bl), mn = Math.min(r,g,bl);
    if (mx > 238 && mn > 238) continue; if (mx < 24) continue;
    const k = (r>>5)+','+(g>>5)+','+(bl>>5);
    if (!b[k]) b[k] = { r:0, g:0, b:0, n:0, s:0 };
    b[k].r += r; b[k].g += g; b[k].b += bl; b[k].n++; b[k].s += mx - mn;
  }
  const arr = Object.values(b).map(o => ({
    r: Math.round(o.r/o.n), g: Math.round(o.g/o.n), b: Math.round(o.b/o.n),
    sc: o.n * (1 + o.s/o.n/255)
  }));
  arr.sort((a, b) => b.sc - a.sc);
  const out = arr.slice(0, 4).map(o => `rgb(${o.r},${o.g},${o.b})`);
  return out.length ? out : ['#e8a13a'];
}

function diya(ctx, x, y, sc, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  const g = ctx.createRadialGradient(0,-26,2,0,-26,40);
  g.addColorStop(0,'rgba(255,210,120,.9)'); g.addColorStop(1,'rgba(255,210,120,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0,-26,40,0,7); ctx.fill();
  ctx.fillStyle = '#ffd36b'; ctx.beginPath();
  ctx.moveTo(0,-44); ctx.quadraticCurveTo(9,-26,0,-14); ctx.quadraticCurveTo(-9,-26,0,-44); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(-22,-6); ctx.quadraticCurveTo(0,28,22,-6); ctx.quadraticCurveTo(0,4,-22,-6); ctx.fill();
  ctx.restore();
}

function motifDraw(ctx, W, H, occ, acc) {
  const seed = occ.id.length * 7;
  const rnd = n => { const x = Math.sin(seed*99 + n*131.7) * 43758.5; return x - Math.floor(x); };
  switch (occ.motif) {
    case 'fireworks':
      [[260,260,acc],[820,300,occ.base],[540,180,acc],[860,760,occ.base],[230,780,acc]].forEach((f,k)=>{
        const [x,y,col]=f; ctx.strokeStyle=hexA(col,.7); ctx.lineWidth=3;
        for(let i=0;i<16;i++){const a=i/16*Math.PI*2,r=46+18*rnd(k*5+i);
          ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);ctx.stroke();
          ctx.fillStyle=hexA(col,.9);ctx.beginPath();ctx.arc(x+Math.cos(a)*r,y+Math.sin(a)*r,3,0,7);ctx.fill();}
      }); break;
    case 'hearts':
      for(let i=0;i<14;i++){const x=rnd(i)*W,y=rnd(i+50)*H,s=14+rnd(i+9)*26,col=i%2?acc:occ.base;
        ctx.fillStyle=hexA(col,.3+rnd(i)*.4);ctx.beginPath();ctx.moveTo(x,y+s*.3);
        ctx.bezierCurveTo(x,y,x-s,y,x-s,y+s*.35);ctx.bezierCurveTo(x-s,y+s*.7,x,y+s,x,y+s*1.2);
        ctx.bezierCurveTo(x,y+s,x+s,y+s*.7,x+s,y+s*.35);ctx.bezierCurveTo(x+s,y,x,y,x,y+s*.3);ctx.fill();}
      break;
    case 'holi':{
      const cols=[acc,occ.base,'#ffd166','#06d6a0','#118ab2','#ef476f'];
      for(let i=0;i<22;i++){const x=rnd(i)*W,y=rnd(i+30)*H,col=cols[i%cols.length];
        for(let j=0;j<10;j++){const a=rnd(i*3+j)*7,r=rnd(i+j)*38;
          ctx.fillStyle=hexA(col,.5);ctx.beginPath();ctx.arc(x+Math.cos(a)*r,y+Math.sin(a)*r,3+rnd(j)*5,0,7);ctx.fill();}}
      break;}
    case 'leaves':
      for(let i=0;i<16;i++){const x=rnd(i)*W,y=rnd(i+12)*H,s=18+rnd(i)*22,ang=rnd(i+5)*7;
        ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.fillStyle=hexA(i%2?acc:occ.base,.35);
        ctx.beginPath();ctx.moveTo(0,-s);ctx.quadraticCurveTo(s*.6,0,0,s);ctx.quadraticCurveTo(-s*.6,0,0,-s);ctx.fill();ctx.restore();}
      break;
    case 'sun':
      ctx.save();ctx.translate(W/2,210);ctx.strokeStyle=hexA(acc,.5);ctx.lineWidth=5;
      for(let i=0;i<24;i++){const a=i/24*Math.PI*2;ctx.beginPath();
        ctx.moveTo(Math.cos(a)*120,Math.sin(a)*120);ctx.lineTo(Math.cos(a)*(150+(i%2?24:0)),Math.sin(a)*(150+(i%2?24:0)));ctx.stroke();}ctx.restore();
      break;
    case 'rain':
      ctx.strokeStyle=hexA(acc,.4);ctx.lineWidth=3;
      for(let i=0;i<60;i++){const x=rnd(i)*W,y=rnd(i+20)*H;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-8,y+26);ctx.stroke();}
      break;
    case 'rings':
      ctx.lineWidth=4;for(let i=0;i<5;i++){ctx.strokeStyle=hexA(i%2?acc:occ.base,.4);
        ctx.beginPath();ctx.arc(W/2,H/2,360+i*22,0,7);ctx.stroke();}
      break;
    case 'tricolor':
      ctx.fillStyle=hexA('#ff9933',.85);ctx.fillRect(0,0,W,34);
      ctx.fillStyle=hexA('#138808',.85);ctx.fillRect(0,H-34,W,34);
      ctx.save();ctx.translate(W/2,H/2);ctx.strokeStyle=hexA('#1e3a8a',.5);ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(0,0,300,0,7);ctx.stroke();
      for(let i=0;i<24;i++){const a=i/24*Math.PI*2;ctx.beginPath();ctx.moveTo(0,0);
        ctx.lineTo(Math.cos(a)*300,Math.sin(a)*300);ctx.globalAlpha=.18;ctx.stroke();ctx.globalAlpha=1;}ctx.restore();
      break;
    case 'floral':
      ctx.save();ctx.translate(W/2,H/2);
      for(let ring=0;ring<3;ring++){const pet=12+ring*4,rr=300+ring*42;
        for(let i=0;i<pet;i++){const a=i/pet*Math.PI*2;ctx.fillStyle=hexA(ring%2?acc:occ.base,.4);
          ctx.beginPath();ctx.ellipse(Math.cos(a)*rr,Math.sin(a)*rr,16,8,a,0,7);ctx.fill();}}ctx.restore();
      break;
    case 'mandala':
      ctx.save();ctx.translate(W/2,H/2);
      for(let r=300;r<=460;r+=40){ctx.strokeStyle=hexA(acc,.18);ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.stroke();}
      ctx.strokeStyle=hexA(occ.base,.4);ctx.lineWidth=3;
      for(let i=0;i<32;i++){const a=i/32*Math.PI*2;ctx.beginPath();
        ctx.moveTo(Math.cos(a)*300,Math.sin(a)*300);ctx.lineTo(Math.cos(a)*460,Math.sin(a)*460);ctx.stroke();}ctx.restore();
      break;
    case 'snow':
      for(let i=0;i<70;i++){const x=rnd(i)*W,y=rnd(i+33)*H,s=2+rnd(i)*4;
        ctx.fillStyle=hexA('#ffffff',.5+rnd(i)*.4);ctx.beginPath();ctx.arc(x,y,s,0,7);ctx.fill();}
      ctx.fillStyle=hexA(occ.base,.5);
      ctx.beginPath();ctx.moveTo(140,860);ctx.lineTo(200,720);ctx.lineTo(260,860);ctx.fill();
      ctx.beginPath();ctx.moveTo(150,800);ctx.lineTo(200,690);ctx.lineTo(250,800);ctx.fill();
      break;
    case 'diya': default:
      ctx.save();ctx.translate(W/2,H/2);ctx.strokeStyle=hexA(acc,.16);ctx.lineWidth=2;
      for(let r=300;r<=460;r+=42){ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.stroke();}ctx.restore();
      [[-180,975,1.1],[0,990,1.35],[180,975,1.1]].forEach(d=>diya(ctx,W/2+d[0],d[1],d[2],acc));
  }
}

// The single render function. brand = { logo: Image|null, name: string, accent: hex }
export function render(ctx, W, H, occ, brand) {
  const acc = brand.accent;
  const bg = ctx.createLinearGradient(0,0,W,H);
  bg.addColorStop(0,occ.bg[0]); bg.addColorStop(1,occ.bg[1]);
  ctx.fillStyle = bg; ctx.fillRect(0,0,W,H);
  const wash = ctx.createRadialGradient(W/2,-100,40,W/2,-100,820);
  wash.addColorStop(0,hexA(acc,.30)); wash.addColorStop(1,hexA(acc,0));
  ctx.fillStyle = wash; ctx.fillRect(0,0,W,H);

  motifDraw(ctx, W, H, occ, acc);

  ctx.strokeStyle = hexA(acc,.5); ctx.lineWidth = 3; roundRect(ctx,54,54,W-108,H-108,28); ctx.stroke();
  ctx.strokeStyle = hexA(acc,.18); ctx.lineWidth = 1; roundRect(ctx,70,70,W-140,H-140,22); ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = hexA('#ffffff',.66); ctx.font = '500 24px Outfit, sans-serif';
  ctx.fillText('· ' + occ.m.toUpperCase() + ' ·', W/2, 206);

  ctx.fillStyle = '#fff6e6';
  ctx.font = '600 ' + (occ.head.length > 16 ? 86 : 104) + 'px Fraunces, serif';
  ctx.fillText(occ.head, W/2, 322);

  const cx = W/2, cy = 566, R = 148;
  ctx.save(); ctx.shadowColor = hexA(acc,.6); ctx.shadowBlur = 40; ctx.fillStyle = '#fffdf8';
  ctx.beginPath(); ctx.arc(cx,cy,R,0,7); ctx.fill(); ctx.restore();
  ctx.lineWidth = 5; ctx.strokeStyle = acc; ctx.beginPath(); ctx.arc(cx,cy,R,0,7); ctx.stroke();
  if (brand.logo) {
    ctx.save(); ctx.beginPath(); ctx.arc(cx,cy,R-14,0,7); ctx.clip();
    const pad = R-14, ar = brand.logo.width/brand.logo.height;
    let dw = pad*2, dh = pad*2; if (ar > 1) dh = dw/ar; else dw = dh*ar;
    ctx.drawImage(brand.logo, cx-dw/2, cy-dh/2, dw, dh); ctx.restore();
  } else {
    ctx.fillStyle = '#c2b2a0'; ctx.font = '500 22px Outfit, sans-serif'; ctx.fillText('YOUR LOGO', cx, cy+7);
  }

  ctx.fillStyle = '#fff6e6'; ctx.font = '600 60px Fraunces, serif';
  ctx.fillText(brand.name || 'Your Brand', W/2, 816);
  ctx.fillStyle = hexA('#ffffff',.72); ctx.font = '300 32px Outfit, sans-serif';
  ctx.fillText(occ.greet, W/2, 868);
}
