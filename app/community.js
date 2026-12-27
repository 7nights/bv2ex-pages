// Use the same scroll coordinate for the light-to-dark edge and the code streams.
const updateCommunity = (() => {
  const canvas = document.querySelector('#code-rain');
  const section = canvas.parentElement;
  const copy = section.querySelector('.community-copy');
  const ctx = canvas.getContext('2d');
  const glyphs = '01<>/{}[]#*+-=V2EXABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const tau = Math.PI * 2;
  const clamp = value => Math.min(1, Math.max(0, value));
  const fract = value => value - Math.floor(value);
  const noise = n => fract(Math.sin(n * 37.79 + 5) * 43758.54);
  let previous;

  // Draw both edges from light to dark. Flip the exit back into the reading section.
  function edge(w, height, progress, warm) {
    const wave = x => .51 + .09*Math.sin(x*7+progress*9) + .04*Math.cos(x*12-progress*15);
    const gradient = ctx.createLinearGradient(0,0,0,height);
    gradient.addColorStop(.14, warm ? '#ffe184' : '#fffcf4');
    gradient.addColorStop(.31, warm ? '#fff1ac' : '#e5f6d7');
    gradient.addColorStop(.43, warm ? '#c0f1ab' : '#a1e9b7');
    gradient.addColorStop(.55,'#25765a');
    gradient.addColorStop(.7,'#073329');
    gradient.addColorStop(.87,'#030707');
    ctx.save();
    ctx.fillStyle = gradient;
    for (let x=0; x<w; x+=3) {
      const dy = (wave(x/w)-.51)*height;
      ctx.translate(0,dy);
      ctx.fillRect(x,-dy,4,height+1);
      ctx.translate(0,-dy);
    }
    ctx.font = '12px monospace';
    const unit = w < 760 ? 14 : 18;
    for (let col=-1; col<=Math.ceil(w/unit); col++) {
      const x = col*unit;
      const boundary = wave(x/w)*height;
      for (let row=-5; row<=5; row++) {
        const seed = col*53+row;
        if (noise(seed) < Math.abs(row)*.14) continue;
        const phase = noise(seed+53.7)*tau + progress*11;
        const y = boundary + row*unit*.83 + Math.sin(phase)*unit*.72;
        ctx.fillStyle = y<boundary ? '#146142' : '#abffbd';
        ctx.globalAlpha = (.18+.56*noise(seed+.1))*clamp(y/(height*.35));
        const dx = x + Math.cos(phase)*unit*.2;
        if (noise(seed+.5) < .5) ctx.fillRect(dx,y,3,3);
        else {
          const glyph = glyphs[Math.floor(fract(noise(seed+.2)+progress)*glyphs.length)];
          if (warm) {
            ctx.save();
            ctx.translate(dx,y);
            ctx.scale(1,-1);
            ctx.fillText(glyph,0,0);
            ctx.restore();
          } else ctx.fillText(glyph,dx,y);
        }
      }
    }
    ctx.restore();
  }

  function paint(w, h, bridge, dawn, progress, bounds) {
    const dpr = Math.min(devicePixelRatio, 2, Math.sqrt(4600000 / (w*h)));
    if (canvas.width !== Math.round(w*dpr) || canvas.height !== Math.round(h*dpr)) {
      canvas.width = Math.round(w*dpr);
      canvas.height = Math.round(h*dpr);
    }
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,w,h);
    edge(w,bridge,progress,false);
    ctx.save();
    ctx.translate(0,h);
    ctx.scale(1,-1);
    edge(w,dawn,1-progress,true);
    ctx.restore();

    const count = Math.ceil(w/(w < 760 ? 14 : 18));
    const bottom = h-dawn*.48;
    for (let i=0; i<count*2; i++) {
      const depth = noise(i+.8);
      const size = Math.round(9+10*depth);
      const speed = (.45+depth*.9) * (i%4 ? 1 : -1);
      const head = fract(noise(i+.2)+progress*speed);
      // Drift each column as a unit so its tail stays aligned with the head.
      const drift = (progress-.5) * (.07 + depth*.08) * (i%2 ? 1 : -1);
      const x = Math.round(w*fract(noise(i+.4) + drift));
      const length = 4+Math.floor(noise(i+.6)*12);
      ctx.font = size+'px monospace';
      for (let j=0; j<length; j++) {
        const y = bridge*.53 + head*(bottom-bridge*.53) - Math.sign(speed)*j*size;
        if (y < bridge*.54 || y > bottom) continue;
        const distance = Math.max(bounds.left-x,x-bounds.right,bounds.top-y,y-bounds.bottom);
        const clear = .1+.9*clamp((distance+10)/65);
        ctx.globalAlpha = clear * clamp((bottom-y)/65) * clamp((y/bridge-.54)*4) *
          (.2+depth*.65) * (1-j/length)**2;
        ctx.fillStyle = j===0 ? '#b5ffce' : '#39f785';
        const symbol = Math.floor(noise(101*i+j+Math.floor(progress*24))*glyphs.length);
        ctx.fillText(glyphs[symbol],x,y);
      }
    }
    ctx.globalAlpha = 1;
  }

  return reduced => {
    const rect = canvas.getBoundingClientRect();
    if (!ctx || rect.bottom <= 0 || rect.top >= innerHeight) return;
    const progress = reduced ? .5 : (innerHeight-rect.top)/(innerHeight+rect.height);
    const bounds = copy.getBoundingClientRect();
    const key = [rect.width,rect.height,progress,bounds.width,bounds.height,devicePixelRatio].join('/');
    if (key === previous) return;
    previous = key;
    section.style.setProperty('--drift', (progress-.57)*(reduced ? 0 : 125)+'px');
    const panel = section.getBoundingClientRect();
    paint(rect.width,rect.height,panel.top-rect.top,rect.bottom-panel.bottom,progress,{
      top:bounds.top-rect.top,bottom:bounds.bottom-rect.top,left:bounds.left,right:bounds.right
    });
  };
})();
