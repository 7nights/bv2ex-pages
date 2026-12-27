// Every keyframe is sampled from the chapter's scroll fraction. No playback clock.
const storyMotion = (() => {
  const canvas = document.querySelector('#field');
  const ctx = canvas.getContext('2d');
  const device = document.querySelector('.phone');
  const panel = document.querySelector('#preview');
  const palette = ['#ff5675','#567aff','#ffbd0a','#11bd95','#9364f8','#ff792e'];
  const tau = Math.PI * 2;
  const clamp = value => Math.min(1, Math.max(0, value));
  const range = (p, start, end) => clamp((p-start)/(end-start));
  const tracks = [];
  let scene, burst, box, origin;

  function track(el, frames, start, end, easing = 'linear') {
    const effect = new KeyframeEffect(el, frames, {duration: 1000, fill:'both', easing});
    tracks.push({animation: new Animation(effect, null), start, end});
  }

  function enter(name) {
    for (const {animation} of tracks) animation.cancel();
    tracks.length = 0;
    burst?.remove();
    panel.classList.remove('opened');
    scene = name;
    const stage = canvas.parentElement;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      panel.classList.toggle('opened',scene === 'gift');
      return;
    }
    // Reading and check-in share the shell. Slide the reward sheet over the same feed.
    if (scene === 'read' || scene === 'gift') {
      const reading = scene === 'read';
      track(panel.querySelector('.gift-view'), [
        {transform:reading ? 'translateY(156cqw)' : 'translateY(78cqw)'},
        {transform:reading ? 'translateY(78cqw)' : 'translateY(0)'}
      ], reading ? .86 : 0, reading ? 1 : .14);
      track(panel.querySelector('.feed'), [
        {transform: reading ? 'translateY(0)' : 'translateY(-56cqw)'},
        {transform:'translateY(-56cqw)'}
      ], 0, .86);
      if (!reading) {
        track(stage, [{opacity:1}, {opacity:0}], .67, .96, 'ease-in-out');
        track(device, [{translate:'0 0'}, {translate:'0 -8%'}], .67, .96, 'ease-in-out');
      }
    } else {
      track(stage, [
        {opacity:0}, {opacity:1,offset:.2}, {opacity:1,offset:.8},
        {opacity:scene === 'alerts' ? 1 : 0}
      ], 0, 1);
    }
    if (scene === 'gift') setupGift();
    else setupCards();
  }

  // One grid cell equals the knight’s width. Land before moving to the next coin.
  function setupStreak() {
    const knight = document.querySelector('.week img');
    const coins = document.querySelectorAll('.week i span');
    const start = .253, step = .07;
    const jumps = [];
    coins.forEach((coin, i) => {
      const pose = (time, y, tilt, scale) => jumps.push({
        offset: (i + time) / coins.length,
        transform: 'translate('+i*100+'%,'+y+'%) rotate('+tilt+'deg) scaleY('+scale+')'
      });
      pose(0, 0, 0, 1);
      pose(.1, 0, -5, .87);
      pose(.26, -33, 1, 1.06);
      pose(.39, -45, 3, 1);
      pose(.53, -33, 4, 1);
      pose(.69, 0, 0, .88);
      pose(.76, 0, 0, 1);
      track(coin, [
        {opacity:.38,transform:'none'},
        {opacity:1,transform:'translateY(-38%) rotate(-13deg)',offset:.26},
        {opacity:1,transform:'translateY(-48%) rotate(9deg)',offset:.46},
        {opacity:1,transform:'translateY(3%) rotate(-2deg)',offset:.9},
        {opacity:1,transform:'none'}
      ], start+(i+.39)*step, start+(i+.98)*step);
    });
    jumps.push({offset:1,transform:'translateX(600%)'});
    track(knight, jumps, start, start+step*coins.length);
  }

  function setupGift() {
    setupStreak();
    const gift = panel.querySelector('.prize .gift');
    box = gift.querySelector('.box');
    track(gift, [
      'none','rotate(-8deg)','rotate(9deg)','rotate(-11deg)','rotate(11deg)',
      'rotate(-7deg)','rotate(6deg)','scale(1.12,.82)','scale(1.12,.82)',
      'scale(.91,1.12)','none'
    ].map(transform => ({transform})), .09, .44);
    track(gift.querySelector('.lid'), [
      {transform:'translateY(8%)'},
      {transform:'translate(-15%, -24%) rotate(-40deg)', offset:.42},
      {transform:'translate(-5%, -10%) rotate(-22deg)', offset:.8},
      {transform:'translate(-6%, -12%) rotate(-26deg)'}
    ], .37, .68,'ease-out');
    track(panel.querySelector('.claim'), [
      {transform:'none',opacity:1},
      {transform:'translateY(-6px)',opacity:0,offset:.5},
      {transform:'none',opacity:1}
    ], .4, .52);
    burst = document.createElement('div');
    burst.className = 'burst';
    device.append(burst);
    // Stable trajectories keep the same particle in place on reverse scroll.
    for (let i=0; i<84; i++) {
      const token = i<13;
      const part = document.createElement('i');
      const size = token ? 6 + i%4 : 1.5 + (i*13)%17/10;
      if (token) part.className = 'token';
      else part.style.background = palette[i%palette.length];
      part.style.width = size + 'cqw';
      part.style.height = size * (token ? 1 : 2.4) + 'cqw';
      part.style.left = '50%';
      burst.append(part);
      const vx = (i%2 ? 1 : -1) * (32 + (i*73)%155);
      const vy = 126 + (i*53)%168;
      const spin = 360 + (i*137)%720;
      const frames = [];
      for (let n=0; n<=24; n++) {
        const t = n/24;
        const x = vx * (token ? t : 1 - (1-t)**2) * (.22 + .78*range(t,0,.18));
        const y = 340*t*t - vy*t;
        frames.push({
          transform: 'translate(-50%,-50%) translate('+x+'cqw,'+y+'cqw) rotate('+vx*t+'deg) rotateY('+spin*t+'deg) rotateX('+(token ? 15 : spin*t*.6)+'deg)',
          opacity: clamp(t*18)*clamp((1-t)*4)
        });
      }
      const launch = token ? .38+(i%6)*.009 : .38+(i%17)*.007;
      track(part, frames, launch, token ? .81 : .89);
    }
  }

  function setupCards() {
    if (scene === 'nodes') {
      document.querySelectorAll('.nodes-demo button').forEach((el,i) => {
        const dx = i%2 ? 42 : -42;
        track(el, [
          {transform:'translate('+dx+'%,70%) scale(.65)',opacity:0},
          {transform:'none',opacity:1,offset:.38},
          {transform:'translateY('+(i%2 ? 26 : -26)+'%)',opacity:1}
        ], .025*i, .89, 'ease-out');
      });
    } else if (scene === 'alerts') {
      track(document.querySelector('.alerts-demo > img'),
        [0,-16,16,-12,12,-6,6,0].map(v=>({transform:'rotate('+v+'deg)'})),.07,.45);
      document.querySelectorAll('.notice').forEach((el,i) => {
        track(el, [
          {opacity:0,transform:'translateY(90%)'},
          {opacity:1,transform:'translateY(-6%)',offset:.78},
          {opacity:1,transform:'none'}
        ], .09+i*.12, .33+i*.12);
      });
    }
  }

  function draw(p, compact) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const dpr = Math.min(2, window.devicePixelRatio);
    if (canvas.width !== Math.round(w*dpr) || canvas.height !== Math.round(h*dpr)) {
      canvas.width = Math.round(w*dpr);
      canvas.height = Math.round(h*dpr);
    }
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,w,h);
    ctx.translate(w/2,h/2);
    const radius = Math.min(w,h)*.5;
    ctx.globalAlpha = clamp(p*6) * clamp((1-p)*6) * (compact ? .8 : 1);
    const phase = tau*p;
    if (scene === 'read') {
      ctx.strokeStyle = '#c581004d';
      ctx.lineWidth = 1.1;
      for (let i=0; i<32; i++) {
        ctx.beginPath();
        for (let j=0; j<=90; j++) {
          const u = j/90;
          const wave = Math.sin(u*tau + phase + i*.047);
          const y = (i-16)*.023 + wave*.22;
          ctx.lineTo((u-.5)*w, y*h);
        }
        ctx.stroke();
      }
    } else if (scene === 'gift') {
      // Finish the halo inside the canvas on every side, including narrow phones.
      ctx.translate(0, origin - h/2);
      const pulse = Math.sin(Math.PI * range(p,.37,.85));
      const extent = w * (.42 + .075*pulse);
      ctx.scale(1, Math.min(1, origin/extent, (h-origin)/extent));
      const glow = ctx.createRadialGradient(0,0,0,0,0,extent);
      glow.addColorStop(0,'#ffcd3b');
      glow.addColorStop(.47,'#fff3a9cc');
      glow.addColorStop(.78,'#fff0ac55');
      glow.addColorStop(1,'#fff0ac00');
      ctx.fillStyle = glow;
      ctx.fillRect(-extent,-extent,extent*2,extent*2);
      ctx.rotate(phase*.18);
      const rays = ctx.createRadialGradient(0,0,0,0,0,extent);
      rays.addColorStop(0,'#fff');
      rays.addColorStop(.55,'#ffffffe0');
      rays.addColorStop(1,'#ffffff00');
      ctx.fillStyle = rays;
      for (let i=0; i<30; i++) {
        ctx.rotate(tau/30);
        ctx.beginPath();
        ctx.moveTo(0,0);
        ctx.lineTo(extent,-extent*.045);
        ctx.lineTo(extent,extent*.045);
        ctx.fill();
      }
    } else {
      const nodes = scene === 'nodes';
      for (let i=0; i<(nodes ? 4 : 7); i++) {
        const k = nodes ? .94+i*.07 : (i/7+p*1.2)%1;
        ctx.save();
        ctx.rotate(nodes ? (i-2)*.9 + phase*.32 : 0);
        ctx.strokeStyle = nodes ? '#2770b58c' : '#7851cf99';
        if (!nodes) ctx.globalAlpha *= 1-k;
        const rx = radius*k*(nodes ? 1 : 1.6);
        const ry = nodes ? rx*.44 : rx;
        ctx.beginPath();
        ctx.ellipse(0,0,rx,ry,0,0,tau);
        ctx.stroke();
        const a = phase + i*2.3;
        ctx.beginPath();
        ctx.arc(rx*Math.cos(a),ry*Math.sin(a),nodes ? 9 : 4,0,tau);
        ctx.fillStyle = palette[i%6];
        ctx.fill();
        ctx.restore();
      }
    }
  }

  function seek(p, compact, reduced, visible) {
    if (reduced || !visible) return;
    for (const {animation,start,end} of tracks) {
      animation.currentTime = range(p,start,end)*1000;
    }
    if (scene === 'gift') {
      // The box sprite is clipped at its midpoint. Measure after the sheet and
      // squash transforms, in the coordinate space of each effect.
      const rect = box.getBoundingClientRect();
      const rim = rect.top + rect.height * .51;
      const localY = rim - burst.getBoundingClientRect().top;
      origin = clamp((rim - canvas.getBoundingClientRect().top) / canvas.clientHeight) * canvas.clientHeight;
      burst.style.setProperty('--origin', localY + 'px');
      panel.classList.toggle('opened', p >= .46);
    }
    draw(p,compact);
  }
  return {enter,seek};
})();
