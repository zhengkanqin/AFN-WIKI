(() => {
  'use strict';
  // One small z-buffer per visible model. Redraw only after a change of view.
  const source = window.AFN_MODELS;
  if (!source) return;
  const en = document.documentElement.lang.startsWith('en');
  const textures = [];
  const radians = Math.PI / 180;
  const width = 384, height = 288;
  const materials = {
    glass: [176, 218, 216], beacon: [102, 223, 195], obsidian: [56, 47, 68],
    red: [193, 83, 63], blue: [75, 139, 174], wood: [121, 79, 49],
    brass: [218, 165, 78], andesite: [135, 147, 142]
  };
  async function decode(data) {
    const image = new Image();
    image.src = 'data:image/png;base64,' + data;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(image, 0, 0);
    return ctx.getImageData(0, 0, image.width, image.height);
  }

  // Local corners of a face, in Minecraft UV order (upper left, upper right, lower left).
  const faces = [[3,7,1],[6,2,4],[7,6,5],[2,3,0],[2,6,3],[1,5,0]];
  // The mod renders these displays separately from the item and block meshes.
  // Keep a small example on the same plane, so the case occludes it from behind.
  const screens = {
    north: [-14,14,-.365,12,12],
    map: [1.75,11.65,2.003,12.5,10.3],
    pager: [5.05,13.05,10.272,5.1,4.9]
  };
  function sampleScreen(view) {
    const image = document.createElement('canvas');
    image.width = 64;
    image.height = 64;
    const g = image.getContext('2d');
    function rect(color, x, y, w, h) {
      g.fillStyle = color;
      g.fillRect(x, y, w, h);
    }
    rect('#142622', 0, 0, 64, 64);
    if (view === 'map') {
      for (let y = 2; y < 62; y += 2) {
        for (let x = 2; x < 62; x += 2) {
          const bank = 31 + 9*Math.sin(y*.112) - 5*Math.cos(y*.25);
          const woods = Math.cos(.12*x + .11*y) + Math.sin(.14*y)*.5;
          const color = Math.abs(x-bank) < 4.5 ? '#70babc' : woods > .65 ? '#578467' : woods < -.6 ? '#bcb776' : '#9bb271';
          rect(color, x, y, 2, 2);
        }
      }
      for (let i=0; i<37; i++) rect('#fff2cf', 14+i, 45-Math.round(i*.76), 2, 2);
      for (const [x,y] of [[14,45], [50,18]]) {
        rect('#423027', x-4,y-4,9,9);
        rect('#ffd675', x-3,y-3,7,7);
        rect('#d14d36', x-2,y-2,5,5);
      }
    } else if (view === 'north') {
      rect('#426358', 6, 8, 52, 2);
      rect('#90d9ba', 6, 8, 17, 2);
      [17,31,24,37,14].forEach((n,i) => {
        rect(i === 3 ? '#f3c370' : '#74c9a4', 8+i*10, 53-n, 7, n);
      });
      rect('#6b8e76', 6, 55, 52, 1);
    } else {
      rect('#77ceb0', 9,13,46,34);
      rect('#1d3430', 12,16,40,28);
      for (let i=0; i<20; i++) {
        const y = 16 + Math.floor(i*.66);
        rect('#77ceb0', 12+i,y,2,3);
        rect('#77ceb0', 50-i,y,2,3);
      }
      rect('#f6c574', 43,11,14,14);
    }
    textures.push(g.getImageData(0, 0, 64, 64));
    return textures.length - 1;
  }
  function geometry([view, , , boxes], key) {
    const polygons = [];
    const points = [];
    for (const [x0,y0,z0,x1,y1,z1, surfaces] of boxes) {
      const corners = Array.from({length:8}, (_, i) => {
        const x = i & 4 ? x1 : x0, y = i & 2 ? y1 : y0, z = i & 1 ? z1 : z0;
        if (view === 'north') return [-x,y,-z];
        if (view === 'up') return [x,-z,y];
        if (view === 'map') return [z,x,y];
        return [x,y,z];
      });
      surfaces.forEach((uv, face) => {
        if (uv) polygons.push([faces[face].map(i => points.length + i), uv]);
      });
      points.push(...corners);
    }
    const screen = key === 'pager' ? key : view;
    if (screens[screen]) {
      const [x, y, z, w, h] = screens[screen];
      const start = points.length;
      points.push([x,y,z],[x+w,y,z],[x,y-h,z]);
      polygons.push([[start,start+1,start+2], [sampleScreen(screen),0,0,16,16,0]]);
    }
    const center = [0,1,2].map(i => {
      const coords = points.map(point => point[i]);
      return (Math.max(...coords) + Math.min(...coords)) * .5;
    });
    const vertices = points.map(p => p.map((n,i) => n - center[i]));
    const size = Math.max(...vertices.map(v => Math.hypot(...v)));
    return {polygons, vertices, size};
  }

  // A point in the screen-space parallelogram maps affinely to the original texture rectangle.
  function paint([a,b,c], [material,u0,v0,u1,v1,rotation], pixels, depth) {
    const ux = b[0]-a[0], uy = b[1]-a[1], uz = b[2]-a[2];
    const vx = c[0]-a[0], vy = c[1]-a[1], vz = c[2]-a[2];
    const det = ux*vy - uy*vx;
    if (det <= .001) return;
    const tex = textures[material], base = materials[material];
    const normalX = uy*vz - uz*vy, normalY = uz*vx - ux*vz;
    const light = .7 + (.32*det - .18*normalX + .31*normalY) / Math.hypot(normalX, normalY, det);
    const minX = Math.max(0, Math.floor(a[0] + Math.min(0,ux) + Math.min(0,vx)));
    const maxX = Math.min(width, Math.ceil(a[0] + Math.max(0,ux) + Math.max(0,vx)));
    const minY = Math.max(0, Math.floor(a[1] + Math.min(0,uy) + Math.min(0,vy)));
    const maxY = Math.min(height, Math.ceil(a[1] + Math.max(0,uy) + Math.max(0,vy)));
    for (let y = minY; y < maxY; y++) {
      const dy = y + .5 - a[1];
      for (let x = minX; x < maxX; x++) {
        const dx = x + .5 - a[0];
        const u = (dx*vy - dy*vx) / det, v = (dy*ux - dx*uy) / det;
        if (u < 0 || u >= 1 || v < 0 || v >= 1) continue;
        const index = y*width+x, z = a[2] + uz*u + vz*v;
        if (depth[index] > z + .00001) continue;
        let lightness = light, color = base, offset = 0;
        if (tex) {
          const s = rotation === 90 ? v : rotation === 180 ? 1-u : rotation === 270 ? 1-v : u;
          const t = rotation === 90 ? 1-u : rotation === 180 ? 1-v : rotation === 270 ? u : v;
          const tx = Math.min(tex.width-1, Math.floor((u0+(u1-u0)*s)*tex.width/16));
          const ty = Math.min(tex.height-1, Math.floor((v0+(v1-v0)*t)*tex.height/16));
          offset = (ty*tex.width+tx)*4;
          color = tex.data;
          if (color[offset+3] < 32) continue;
        } else {
          const edge = Math.min(u,v,1-u,1-v);
          const col = Math.floor(u*16), row = Math.floor(v*16);
          if (material === 'glass' && edge > .08 && !(col < 5 && row+col === 6)) continue;
          if (material === 'wood') {
            lightness *= (row % 5 === 0 ? .73 : 1) + .12*Math.sin(row*5+Math.floor(col/5));
          } else if (material === 'blue' || material === 'red') {
            if (edge < .105) color = materials.andesite;
            else if (edge < .18) lightness *= .66;
          } else {
            lightness *= 1 + .075*Math.sin(col*41+row*19);
          }
        }
        const k = index*4;
        depth[index] = z;
        pixels[k] = color[offset]*lightness;
        pixels[k+1] = color[offset+1]*lightness;
        pixels[k+2] = color[offset+2]*lightness;
        pixels[k+3] = 255;
      }
    }
  }


  function mount(card, key, definition) {
    const {vertices, polygons, size} = geometry(definition, key);
    const [ , initialYaw, initialPitch] = definition;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.className = 'model-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (definition[0] === 'map') canvas.style.transform = 'scaleX(-1)';
    const frame = ctx.createImageData(width, height);
    const depth = new Float32Array(width * height);
    let yaw = initialYaw, pitch = initialPitch, drag, queued;
    function draw() {
      queued = null;
      const sinY = Math.sin(yaw*radians), cosY = Math.cos(yaw*radians);
      const sinP = Math.sin(pitch*radians), cosP = Math.cos(pitch*radians);
      const projected = vertices.map(([x,y,z]) => {
        const depth = z*cosY - x*sinY;
        return [x*cosY + z*sinY, depth*sinP - y*cosP, y*sinP + depth*cosP];
      });
      const xs = projected.map(p => p[0]), ys = projected.map(p => p[1]);
      const left = Math.min(...xs), top = Math.min(...ys);
      const w = Math.max(...xs)-left, h = Math.max(...ys)-top;
      const scale = Math.min(width*.87/w, height*.89/h, height*.65/size);
      projected.forEach(p => {
        p[0] = width*.5 + (p[0]-left-w*.5)*scale;
        p[1] = height*.5 + (p[1]-top-h*.5)*scale;
      });
      depth.fill(-Infinity);
      frame.data.fill(0);
      for (const [indices, uv] of polygons) paint(indices.map(i => projected[i]), uv, frame.data, depth);
      ctx.putImageData(frame, 0, 0);
    }
    function setPose(y, p) {
      yaw = y % 360;
      pitch = Math.min(84, Math.max(-84, p));
      if (!queued) queued = requestAnimationFrame(draw);
    }
    function reset() { setPose(initialYaw, initialPitch); }
    draw();
    const image = card.querySelector('img');
    const stage = card.querySelector('.model-stage');
    const controls = document.createElement('div');
    controls.className = 'model-controls';
    const title = card.querySelector('h3').textContent;
    const label = en ? 'Drag to rotate' : '拖动旋转';
    stage.title = label;
    controls.role = 'group';
    controls.setAttribute('aria-label', title + (en ? ' model' : '模型'));
    function add(label, character, change) {
      const button = document.createElement('button');
      button.type = 'button';
      button.title = label;
      button.setAttribute('aria-label', label);
      button.textContent = character;
      button.addEventListener('click', change);
      controls.append(button);
    }
    const direction = definition[0] === 'map' ? -1 : 1;
    add(en ? 'Rotate left' : '向左转', '‹', () => setPose(yaw-direction*45, pitch));
    add(en ? 'Reset view' : '复位', '↺', reset);
    add(en ? 'Rotate right' : '向右转', '›', () => setPose(yaw+direction*45, pitch));
    canvas.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      canvas.setPointerCapture(event.pointerId);
      drag = {x:event.clientX, y:event.clientY, yaw, pitch};
    });
    canvas.addEventListener('pointermove', event => {
      if (drag && canvas.hasPointerCapture(event.pointerId)) {
        setPose(drag.yaw + direction*(event.clientX-drag.x)*1.4, drag.pitch + (event.clientY-drag.y)*.8);
      }
    });
    canvas.addEventListener('lostpointercapture', () => { drag = null; });
    canvas.addEventListener('dblclick', reset);
    image.replaceWith(canvas, controls);
  }

  async function start() {
    textures.push(...await Promise.all(source.textures.map(decode)));
    for (const card of document.querySelectorAll('.toolbox-grid > .tool-card')) {
      const key = card.querySelector('a').hash.slice(1);
      if (source.devices[key]) mount(card, key, source.devices[key]);
    }
    document.querySelector('.model-guide').textContent = en
      ? 'Drag a model to turn it. Select its name for instructions.'
      : '拖动模型查看各面，点击设备名称查看用法。';
  }
  start().catch(error => console.warn('Using static device illustrations.', error));
})();
