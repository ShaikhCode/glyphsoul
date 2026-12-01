/* GlyphSoul — interface, local file handling and accessible face calibration. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const defaults = {detail:65,contrast:60,motion:matchMedia('(prefers-reduced-motion: reduce)').matches?0:65,color:'original',theme:'dark',removeBackground:true};
  const engine = window.ASCII;
  // An inline demo is origin-clean even when index.html is opened from disk.
  const DEMO = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNzIwIiB2aWV3Qm94PSIwIDAgNjAwIDcyMCI+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InNraW4iIHgxPSIwIiB4Mj0iMSIgeTE9IjAiIHkyPSIuMjUiPjxzdG9wIHN0b3AtY29sb3I9IiM4NDUzNDciLz48c3RvcCBvZmZzZXQ9Ii4zOCIgc3RvcC1jb2xvcj0iI2Q4YTQ4NiIvPjxzdG9wIG9mZnNldD0iLjY0IiBzdG9wLWNvbG9yPSIjZWZjM2EyIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjYTM2ZDVkIi8+PC9saW5lYXJHcmFkaWVudD4KPGxpbmVhckdyYWRpZW50IGlkPSJuZWNrIj48c3RvcCBzdG9wLWNvbG9yPSIjNjQ0MTNhIi8+PHN0b3Agb2Zmc2V0PSIuNTUiIHN0b3AtY29sb3I9IiNkNGExODQiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM5NjYzNTQiLz48L2xpbmVhckdyYWRpZW50Pgo8bGluZWFyR3JhZGllbnQgaWQ9ImhhaXIiIHgyPSIuOCIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiMxMTFhMjAiLz48c3RvcCBvZmZzZXQ9Ii41IiBzdG9wLWNvbG9yPSIjM2E0MTQ1Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMTIxOTFmIi8+PC9saW5lYXJHcmFkaWVudD4KPGxpbmVhckdyYWRpZW50IGlkPSJjb2F0IiB4Mj0iMSIgeTI9Ii43Ij48c3RvcCBzdG9wLWNvbG9yPSIjMzc0NzRlIi8+PHN0b3Agb2Zmc2V0PSIuNDgiIHN0b3AtY29sb3I9IiM3NTg4OGQiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMyODMzMzgiLz48L2xpbmVhckdyYWRpZW50Pgo8cmFkaWFsR3JhZGllbnQgaWQ9ImNoZWVrIj48c3RvcCBzdG9wLWNvbG9yPSIjZjBjNGEwIiBzdG9wLW9wYWNpdHk9Ii44Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZWZjM2EyIiBzdG9wLW9wYWNpdHk9IjAiLz48L3JhZGlhbEdyYWRpZW50Pgo8L2RlZnM+CjwhLS0gT3JpZ2luYWwgc3R5bGl6ZWQgZWRpdG9yaWFsIHBvcnRyYWl0LCBjcmVhdGVkIGZvciBHbHlwaFNvdWwuIC0tPgo8cGF0aCBkPSJNMjcgNzIwUTM1IDYwNCA5MyA1NjFMMjE0IDUxMyAzODYgNTEzIDUwOCA1NjFRNTczIDYwOCA1ODkgNzIwWiIgZmlsbD0idXJsKCNjb2F0KSIvPgo8cGF0aCBkPSJNMjM4IDQ1NUwyMjggNTI4IDMwMCA1ODAgMzc4IDUyNiAzNjUgNDU1WiIgZmlsbD0idXJsKCNuZWNrKSIvPgo8cGF0aCBkPSJNMjI5IDUxM0wzMDAgNTU1IDM3OCA1MTMgNDExIDcyMCAxODQgNzIwWiIgZmlsbD0iI2Q5ZDljOCIvPgo8cGF0aCBkPSJNMjI5IDUxM0wzMDAgNTU1IDI2MiA1OTIgMjA1IDUzNVogTTM3OCA1MTNMMzAwIDU1NSAzNDEgNTkyIDM5NCA1MzVaIiBmaWxsPSIjZjRlOWQ2Ii8+CjxwYXRoIGQ9Ik0yODYgNTY4TDMxNCA1NjggMzI0IDU5MCAzMTAgNjExIDMzOCA3MjBIMjY0TDI5MSA2MTEgMjc3IDU5MVoiIGZpbGw9IiMyODNhM2IiLz4KPHBhdGggZD0iTTIxNSA1MTBMMjY0IDcyMEg4OUwxNTEgNTk0IDEyMyA1NzVaIE0zODYgNTEwTDMzNyA3MjBINTE3TDQ0OSA1OTQgNDc5IDU3NVoiIGZpbGw9InVybCgjY29hdCkiIHN0cm9rZT0iI2ExYTdhMSIgc3Ryb2tlLW9wYWNpdHk9Ii4zNSIgc3Ryb2tlLXdpZHRoPSIyIi8+CjxwYXRoIGQ9Ik0xMTcgNjQ5TDE3NyA2NDJNNDI5IDY0Mkw0OTAgNjQ5IiBmaWxsPSJub25lIiBzdHJva2U9IiNhMGIwYWUiIHN0cm9rZS1vcGFjaXR5PSIuNDUiIHN0cm9rZS13aWR0aD0iMyIvPgo8cGF0aCBkPSJNMTc0IDI5NFExNDUgMjc0IDE1MCAzMjJRMTU0IDM2MyAxODMgMzc0TDE5MiAzMjNaIE00MjYgMjk0UTQ1NSAyNzQgNDUwIDMyMlE0NDYgMzYzIDQxNyAzNzRMNDA4IDMyM1oiIGZpbGw9InVybCgjc2tpbikiLz4KPHBhdGggZD0iTTE3OCAyMDlRMTg4IDEzMiAzMDAgMTMyUTQxMiAxMzIgNDIyIDIwOUw0MTkgMzQ1UTQxMiA0MDkgMzY5IDQ1NFEzMzYgNDkwIDMwMCA0OTNRMjY0IDQ5MCAyMzEgNDU0UTE4OCA0MDkgMTgxIDM0NVoiIGZpbGw9InVybCgjc2tpbikiLz4KPHBhdGggZD0iTTE4MyAzMDNRMTgzIDM1NyAyMDcgNDA2TDI0OSA0NTYgMjIwIDM4OCAyMDcgMzM0WiIgZmlsbD0iIzg3NTQ0NyIgb3BhY2l0eT0iLjM1Ii8+CjxwYXRoIGQ9Ik00MTcgMzAzUTQxNyAzNTcgMzkzIDQwNkwzNTEgNDU2IDM4MCAzODggMzkzIDMzNFoiIGZpbGw9IiM4MDUwNDciIG9wYWNpdHk9Ii4zMiIvPgo8ZWxsaXBzZSBjeD0iMjI4IiBjeT0iMzU1IiByeD0iNDMiIHJ5PSIzOCIgZmlsbD0idXJsKCNjaGVlaykiLz48ZWxsaXBzZSBjeD0iMzcxIiBjeT0iMzU1IiByeD0iNDMiIHJ5PSIzOCIgZmlsbD0idXJsKCNjaGVlaykiLz4KPHBhdGggZD0iTTE2NyAzMDhRMTUzIDI0OCAxNjYgMTkwUTE1MCAxNDIgMjA1IDExM1EyMjAgNzggMjg0IDgyUTM0MiA1MyAzOTUgOTVRNDQxIDEwOSA0NDggMTY5UTQ1OCAyMzUgNDI2IDMxMEw0MDkgMjQwUTM5MCAyMDIgMzY3IDE4NVEzMjggMjE4IDI1OCAyMTBRMjIyIDIyMSAxOTQgMjUxTDE4MyAzMDlaIiBmaWxsPSJ1cmwoI2hhaXIpIi8+CjxnIGZpbGw9Im5vbmUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PHBhdGggZD0iTTE4MCAyMThRMTgyIDE1MCAyNTAgMTE2UTMwMyA4OSAzNTggMTExTTE4MyAxOTdRMjMzIDEzNCAzMjcgMTMwUTM4MyAxMzEgNDE0IDE2Nk0yMDggMTgxUTI4NiAxNjAgMzY2IDE0OFEzOTcgMTUwIDQyNyAxODVNMTk0IDI0MFEyMzQgMjA1IDMwMiAxOTRRMzQ3IDE4OCAzNzUgMTY3TTQwNSAxOTRRNDI4IDIyNCA0MjcgMjY5IiBzdHJva2U9IiM3NDgxN2MiIHN0cm9rZS1vcGFjaXR5PSIuNDUiIHN0cm9rZS13aWR0aD0iNSIvPjxwYXRoIGQ9Ik0xOTQgMTUxUTI0MCAxMDEgMzEzIDEwMk0yMjYgMTI5UTI4MyA4OCAzNTAgMTAyTTM1MCAxMTNRNDEwIDExMyA0MzEgMTYwTTE3NSAyNTFRMTgyIDIwMiAyMjkgMTc5IiBzdHJva2U9IiNiYmMxYWQiIHN0cm9rZS1vcGFjaXR5PSIuMjIiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz4KPHBhdGggZD0iTTIwNiAyNzlRMjM0IDI2MyAyNzIgMjgyTTMyOCAyODJRMzY2IDI2MyAzOTQgMjc5IiBmaWxsPSJub25lIiBzdHJva2U9IiM0YTMwMmQiIHN0cm9rZS13aWR0aD0iOSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CjxwYXRoIGQ9Ik0yMDQgMzAwUTIzNSAyODMgMjcwIDMwMVEyMzcgMzIxIDIwNCAzMDBaIE0zMzAgMzAxUTM2NSAyODMgMzk2IDMwMFEzNjMgMzIxIDMzMCAzMDFaIiBmaWxsPSIjZThkNWI5IiBzdHJva2U9IiM2NTRiNDAiIHN0cm9rZS13aWR0aD0iMiIvPgo8Y2lyY2xlIGN4PSIyMzgiIGN5PSIzMDEiIHI9IjEwIiBmaWxsPSIjNjg3ZTc4Ii8+PGNpcmNsZSBjeD0iMzYyIiBjeT0iMzAxIiByPSIxMCIgZmlsbD0iIzY4N2U3OCIvPjxjaXJjbGUgY3g9IjIzOCIgY3k9IjMwMSIgcj0iNS42IiBmaWxsPSIjMTgyMDIzIi8+PGNpcmNsZSBjeD0iMzYyIiBjeT0iMzAxIiByPSI1LjYiIGZpbGw9IiMxODIwMjMiLz48Y2lyY2xlIGN4PSIyMzUiIGN5PSIyOTciIHI9IjIuOCIgZmlsbD0iI2ZmZjZkZiIvPjxjaXJjbGUgY3g9IjM1OSIgY3k9IjI5NyIgcj0iMi44IiBmaWxsPSIjZmZmNmRmIi8+CjxwYXRoIGQ9Ik0yMDQgMzAwUTIzNSAyODMgMjcwIDMwMU0zMzAgMzAxUTM2NSAyODMgMzk2IDMwMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzQyODI1IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8cGF0aCBkPSJNMjkzIDMxMEwyNzkgMzU0UTI5NCAzNjYgMzE1IDM1NEwzMDkgMzI2IiBmaWxsPSIjYTg3MjVjIiBvcGFjaXR5PSIuNjUiLz48cGF0aCBkPSJNMzAwIDMxM0wyOTggMzQ3IDMxMCAzNTIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2YwYzZhMSIgc3Ryb2tlLXdpZHRoPSI1IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMjc4IDM1OFEyODcgMzU0IDI5NCAzNjBNMzA2IDM2MFEzMTMgMzU0IDMyMiAzNTgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZkNDYzYyIgc3Ryb2tlLXdpZHRoPSIzIi8+CjxwYXRoIGQ9Ik0yNjYgMzk2UTI4NiAzODIgMzAwIDM4N1EzMTQgMzgyIDMzNCAzOTZRMzAzIDQxNCAyNjYgMzk2IiBmaWxsPSIjOWU1ZDU2Ii8+PHBhdGggZD0iTTI2NiAzOTZRMzAwIDM5MyAzMzQgMzk2IiBmaWxsPSJub25lIiBzdHJva2U9IiM2MDNlM2IiIHN0cm9rZS13aWR0aD0iMi42Ii8+PHBhdGggZD0iTTI4NiA0MDRRMzAyIDQwOCAzMTYgNDAyIiBmaWxsPSJub25lIiBzdHJva2U9IiNlNGEzOTEiIHN0cm9rZS13aWR0aD0iMi41Ii8+CjxwYXRoIGQ9Ik0yNTUgNDMyUTMwMCA0NTYgMzQ1IDQzMlEzMzMgNDcwIDMwMCA0NzVRMjY3IDQ3MCAyNTUgNDMyIiBmaWxsPSIjNzc1MTRiIiBvcGFjaXR5PSIuMTgiLz4KPHBhdGggZD0iTTI4MiA0NjBRMzAwIDQ2OCAzMTggNDYwIiBzdHJva2U9IiNlM2I2OWEiIHN0cm9rZS13aWR0aD0iNCIgZmlsbD0ibm9uZSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+Cjwvc3ZnPgo=';
  let exporting = false, cancelExport = false;
  let options = {...defaults}, paused = false, source = '', objectURL = null, loading = false, faceReady = false, toastTimer;
  let points = [], keyboardPoint = [.5,.5], beforeDialogPause = false;
  const demoSettings = {eyes:[{x:238/600,y:301/720,w:.093,h:.035},{x:362/600,y:301/720,w:.093,h:.035}],face:{x:.5,y:.45,w:.212,h:.28},wind:{x:1,y:-.2}};
  const neutral = {eyes:[],face:{x:.5,y:.4,w:.2,h:.27},wind:{x:1,y:-.2}};
  const notify = message => { $('toast').textContent=message; $('toast').hidden=false; clearTimeout(toastTimer); toastTimer=setTimeout(()=>{$('toast').hidden=true;},4000); };
  function playbackUI() {const stopped=paused||options.motion===0; $('playText').textContent=stopped?'Play':'Pause'; $('playIcon').textContent=stopped?'▶':'Ⅱ'; $('playBtn').setAttribute('aria-pressed',String(stopped)); }
  function setPaused(value) { paused=value; engine.pause(value); playbackUI(); }
  function updateControls() {
    for(const key of ['detail','motion','contrast']) { $(key).value=options[key]; $(key+'Value').textContent=options[key]+'%'; }
    $('removeBg').checked=options.removeBackground;
    for(const key of ['color','theme']) document.querySelectorAll(`[data-${key}]`).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===options[key])));
  }
  function stats() { const n=engine.getStats().characters; $('stats').textContent=n.toLocaleString()+' GLYPHS'; }
  function update(next) { Object.assign(options,next); engine.configure(next); updateControls(); playbackUI(); stats(); }
  function setFace(ready) { faceReady=ready; $('faceStatus').textContent=ready?'Ready':'Not set'; $('faceDescription').textContent=ready?'Eyes blink and follow your pointer.':'Set three points to bring the eyes to life.'; }
  async function load(src, name, settings, url=null) {
    if(loading) { if(url) URL.revokeObjectURL(url); return; }
    loading=true; $('loading').hidden=false; document.body.classList.add('loading');
    try {
      await engine.load(src, JSON.parse(JSON.stringify(settings)));
      if(objectURL) URL.revokeObjectURL(objectURL);
      objectURL=url; source=src; $('sceneName').textContent=name; setFace(settings.eyes.length===2); setPaused(false); stats();
      if (!faceReady && typeof window.FaceDetector === "function") await detectFace(false);
      if(engine.getStats().cleanupFallback) notify('Photo loaded. Background cleanup was skipped to preserve the image.');
      else if(!faceReady) notify('Photo loaded. Set eye positions to enable blinking.');
    } catch(error) { if(url) URL.revokeObjectURL(url); notify(error.message || 'Unable to open the image.'); }
    finally {loading=false; $('loading').hidden=true; document.body.classList.remove('loading');}
  }
  // Use the optional native detector only when it supplies two real eye landmarks.
  // Browsers without the experimental API always use the three-point setup.
  async function detectFace(report = true) {
    if (typeof window.FaceDetector !== 'function' || !source) return false;
    const activeSource = source;
    try {
      const img = new Image(); img.src = activeSource; await img.decode();
      const scale = Math.min(1, 900 / Math.max(img.naturalWidth, img.naturalHeight));
      const sample = document.createElement('canvas');
      sample.width = Math.max(1, Math.round(img.naturalWidth * scale));
      sample.height = Math.max(1, Math.round(img.naturalHeight * scale));
      sample.getContext('2d').drawImage(img, 0, 0, sample.width, sample.height);
      const detector = new FaceDetector({maxDetectedFaces: 1, fastMode: false});
      let timer;
      const faces = await Promise.race([
        detector.detect(sample),
        new Promise((_, reject) => { timer = setTimeout(() => reject(Error('Detection timed out')), 2500); })
      ]).finally(() => clearTimeout(timer));
      const f = faces[0], box = f?.boundingBox;
      const landmarks = (f?.landmarks || []).filter(l => l.type === 'eye' && l.locations?.length);
      const centers = landmarks.map(l => l.locations.reduce((a, p) => [a[0] + p.x/l.locations.length, a[1] + p.y/l.locations.length], [0,0]))
        .map(([x,y]) => [x/sample.width, y/sample.height]).sort((a,b) => a[0]-b[0]);
      if (!box || centers.length !== 2 || activeSource !== source) throw Error('Eye landmarks unavailable');
      const chin = [(box.x + box.width/2)/sample.width, Math.min(1,(box.y+box.height)/sample.height)];
      const result = faceFromPoints([...centers, chin], img.naturalWidth/img.naturalHeight);
      if (!result) throw Error('Invalid landmarks');
      engine.setSettings(result); setFace(true); stats();
      if (report) notify('Eye positions detected. You can refine them manually.');
      return true;
    } catch {
      if (report) notify('Automatic eye detection unavailable. Set three points manually.');
      return false;
    }
  }
  $('detectBtn').hidden = typeof window.FaceDetector !== 'function';
  $('detectBtn').onclick = async () => {
    if (loading || exporting || !source) return;
    $('detectBtn').disabled = true;
    try { await detectFace(); } finally { $('detectBtn').disabled = false; }
  };
  function loadDemo(){return load(DEMO,'DEMO / THE OBSERVER',demoSettings);}
  function loadFile(file){
    if(!file || loading) return;
    if(!file.type.startsWith('image/') && !/\.(png|jpe?g|webp|gif|bmp|avif|svg)$/i.test(file.name)) return notify('Choose a supported image file.');
    if(file.size>25*1024*1024) return notify('Choose an image smaller than 25 MB.');
    const url=URL.createObjectURL(file); return load(url,file.name,neutral,url);
  }
  function download(blob,name){if(!blob)return notify('Export failed. Try again.'); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=name; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),30000);}
  $('uploadBtn').onclick=()=>$('picker').click(); $('demoBtn').onclick=loadDemo;
  $('picker').onchange=e=>{loadFile(e.target.files[0]); e.target.value='';};
  $('playBtn').onclick=()=>{if(!source||loading)return; if(options.motion===0){update({motion:65});setPaused(false);return;}setPaused(!paused);};
  $('replayBtn').onclick=()=>{if(source&&!loading){if(options.motion===0)update({motion:65});engine.replay();setPaused(false);}};
  $('exportBtn').onclick=async()=>{if(!source)return; try{download(await engine.snapshot(),'glyphsoul.png');notify('2048 px PNG exported.');}catch{notify('Export failed. Try again.');}};
  $('resetBtn').onclick=()=>{update(defaults);setPaused(false);notify('Visual settings reset.');};
  let detailTimer;
  $('detail').oninput=e=>{const value=+e.target.value; $('detailValue').textContent=value+'%';clearTimeout(detailTimer);detailTimer=setTimeout(()=>update({detail:value}),100);};
  $('detail').onchange=e=>{clearTimeout(detailTimer);update({detail:+e.target.value});};
  $('motion').oninput=e=>update({motion:+e.target.value});
  $('contrast').oninput=e=>update({contrast:+e.target.value});
  const presets = {natural:{detail:72,contrast:55,motion:45,color:'original',theme:'dark'},cinema:{detail:84,contrast:80,motion:72,color:'mono',theme:'dark'},terminal:{detail:55,contrast:72,motion:55,color:'matrix',theme:'dark'}};
  document.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>{const preset={...presets[b.dataset.preset]};if(matchMedia('(prefers-reduced-motion: reduce)').matches)preset.motion=0;update(preset);});
  $('removeBg').onchange=e=>update({removeBackground:e.target.checked});
  for(const key of ['color','theme']) document.querySelectorAll(`[data-${key}]`).forEach(b=>b.onclick=()=>update({[key]:b.dataset[key]}));
  $('focusBtn').onclick=()=>{const active=document.body.classList.toggle('immersive');$('focusBtn').setAttribute('aria-label',active?'Exit immersive mode':'Enter immersive mode');$('focusBtn').title=active?'Exit immersive mode':'Immersive mode';};
  const stageObserver=new ResizeObserver(()=>setTimeout(stats,150));stageObserver.observe($('stage'));
  let dragCount=0;
  window.addEventListener('dragenter',e=>{if(e.dataTransfer.types.includes('Files')){e.preventDefault();dragCount++;document.body.classList.add('dragging');}});
  window.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault();});
  window.addEventListener('dragleave',()=>{if(--dragCount<=0){dragCount=0;document.body.classList.remove('dragging');}});
  window.addEventListener('drop',e=>{if(!e.dataTransfer.files.length)return;e.preventDefault();dragCount=0;document.body.classList.remove('dragging');if(!$('calibration').open&&!$('about').open&&!$('gifDialog').open)loadFile(e.dataTransfer.files[0]);});
  const prompts=[['Select the left eye.','Tap the centre of the eye on the left side of the photo.'],['Select the right eye.','Tap the centre of the eye on the right side of the photo.'],['Select the chin.','Tap the bottom centre of the chin.'],['Ready to animate.','Review the three points, then choose Apply.']];
  function marker(x,y,label,cursor=false){const el=document.createElement('span');el.className='marker'+(cursor?' cursor':'');el.style.left=x*100+'%';el.style.top=y*100+'%';el.textContent=label;return el;}
  function drawMarkers(showKeyboard=false){$('markers').replaceChildren(...points.map((p,i)=>marker(...p,i+1)));if(showKeyboard&&points.length<3)$('markers').append(marker(...keyboardPoint,'',true));}
  function calUpdate(){const n=points.length;$('calStep').textContent=Math.min(n+1,3)+' / 3';$('calTitle').textContent=prompts[n][0];$('calHelp').textContent=prompts[n][1];$('finishCal').disabled=n!==3;$('undoCal').disabled=n===0;drawMarkers();}
  function addPoint(x,y){if(points.length>=3)return;const p=[Math.max(0,Math.min(1,x)),Math.max(0,Math.min(1,y))];points.push(p);$('calError').textContent='Three points enable eye animation. Arrow keys + Enter also work.';calUpdate();}
  $('calibrateBtn').onclick=()=>{if(!source||loading)return;points=[];keyboardPoint=[.5,.42];$('calPhoto').src=source;beforeDialogPause=paused;engine.pause(true);$('calError').textContent='Three points enable eye animation. Arrow keys + Enter also work.';calUpdate();$('calibration').showModal();};
  $('calImage').onclick=e=>{const r=$('calPhoto').getBoundingClientRect();if(!r.width||!r.height||!$('calPhoto').naturalWidth)return;addPoint((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);};
  $('calImage').onkeydown=e=>{const shifts={ArrowLeft:[-.01,0],ArrowRight:[.01,0],ArrowUp:[0,-.01],ArrowDown:[0,.01]};if(shifts[e.key]){e.preventDefault();keyboardPoint=keyboardPoint.map((v,i)=>Math.max(0,Math.min(1,v+shifts[e.key][i])));drawMarkers(true);}else if(e.key==='Enter'){e.preventDefault();addPoint(...keyboardPoint);}};
  $('undoCal').onclick=()=>{points.pop();calUpdate();};$('closeCal').onclick=()=>$('calibration').close();
  $('calibration').addEventListener('close',()=>engine.pause(beforeDialogPause));
  function faceFromPoints(points, aspect) {
    const [[lx,ly],[rx,ry],[cx,cy]]=points;
    const dx=rx-lx, ey=(ly+ry)/2, dy=cy-ey;
    if (!points.flat().every(n=>Number.isFinite(n)&&n>=0&&n<=1) || dx<.035 || dy<.045 || Math.abs(cx-(lx+rx)/2)>dx || Math.abs(ly-ry)>Math.max(.10,dy*.6)) return null;
    const eyeW=dx*.45, eyeH=Math.min(.22,eyeW*aspect*.42);
    return {...neutral,eyes:[{x:lx,y:ly,w:eyeW,h:eyeH},{x:rx,y:ry,w:eyeW,h:eyeH}],face:{x:(lx+rx)/2,y:ey+dy*.25,w:dx,h:dy*.83}};
  }
  $('finishCal').onclick=()=>{
    if(points.length!==3||!$('calPhoto').naturalWidth)return;
    const result=faceFromPoints(points,$('calPhoto').naturalWidth/$('calPhoto').naturalHeight);
    if(!result){$('calError').textContent='Check the eye order and chin position, or undo a point.';return;}
    engine.setSettings(result);setFace(true);stats();$('calibration').close();notify('Face tracking enabled.');
  };
  $('saveConfigBtn').onclick=()=>{if(!source)return;const data={version:2,options:{...options},landmarks:engine.getSettings()};download(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),'glyphsoul-settings.json');notify('Settings saved without your photo.');};
  $('loadConfigBtn').onclick=()=>$('configPicker').click();
  const fraction=(n,min=0,max=1)=>typeof n==='number'&&Number.isFinite(n)&&n>=min&&n<=max;
  const validShape=s=>s&&fraction(s.x)&&fraction(s.y)&&fraction(s.w,.005)&&fraction(s.h,.005);
  $('configPicker').onchange=async e=>{const file=e.target.files[0];e.target.value='';if(!file||!source||loading)return;try{if(file.size>100000)throw Error();const data=JSON.parse(await file.text()),o=data.options,l=data.landmarks;if(![1,2].includes(data.version)||!o||!l||!fraction(o.detail,10,100)||!fraction(o.motion,0,100)||(data.version===2&&!fraction(o.contrast,0,100))||!['original','mono','matrix'].includes(o.color)||!['dark','paper'].includes(o.theme)||typeof o.removeBackground!=='boolean'||!validShape(l.face)||!Array.isArray(l.eyes)||![0,2].includes(l.eyes.length)||!l.eyes.every(validShape))throw Error();update({detail:o.detail,motion:o.motion,contrast:data.version===2?o.contrast:60,color:o.color,theme:o.theme,removeBackground:o.removeBackground});engine.setSettings({...neutral,face:l.face,eyes:l.eyes});setFace(l.eyes.length===2);stats();notify('Settings loaded. Use the original photo for matching landmarks.');}catch{notify('Invalid GlyphSoul settings file.');}};
  const tabs = [...document.querySelectorAll('[data-tab]')];
  function selectTab(name, focus = false) {
    tabs.forEach(tab => {
      const active = tab.dataset.tab === name;
      tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1;
      $('about-'+tab.dataset.tab).hidden = !active;
      if (active && focus) tab.focus();
    });
  }
  tabs.forEach((tab,i)=>{
    tab.onclick=()=>selectTab(tab.dataset.tab);
    tab.onkeydown=e=>{
      let n = e.key==='ArrowRight' ? (i+1)%tabs.length : e.key==='ArrowLeft' ? (i+tabs.length-1)%tabs.length : e.key==='Home' ? 0 : e.key==='End' ? tabs.length-1 : -1;
      if(n>=0){e.preventDefault();selectTab(tabs[n].dataset.tab,true);}
    };
  });

  function closeGif() {
    if (exporting) { cancelExport = true; $('gifStatus').textContent = 'Cancelling…'; }
    else $('gifDialog').close();
  }
  $('gifBtn').onclick=()=>{
    if (!source || loading || exporting) return;
    $('gifProgress').value=0; $('gifStatus').textContent='Ready to render · 60 frames';
    $('gifDialog').showModal();
  };
  $('closeGif').onclick=$('cancelGif').onclick=closeGif;
  $('gifDialog').addEventListener('cancel',e=>{e.preventDefault();closeGif();});
  $('startGif').onclick=async()=>{
    if(exporting||!source)return;
    exporting=true;cancelExport=false;$('startGif').disabled=true;
    engine.pause(true);
    const target=engine.exportCanvas(600), context=target.getContext('2d',{willReadFrequently:true});
    const writer=new window.GlyphGIF(target.width,target.height,8);
    const start=Math.max(8,engine.getTime());
    try {
      for(let i=0;i<60;i++) {
        if(cancelExport)break;
        engine.renderTo(target,start+i*.08,true);
        writer.frame(context.getImageData(0,0,target.width,target.height).data);
        $('gifProgress').value=i+1;$('gifStatus').textContent=`Rendering ${i+1} / 60 frames`;
        await new Promise(resolve=>setTimeout(resolve,0));
      }
      if(!cancelExport){download(writer.finish(),'glyphsoul.gif');notify('GIF exported.');}
      else notify('GIF export cancelled.');
    }catch(error){notify('GIF export failed. Try a lower detail setting.');}
    finally{exporting=false;$('startGif').disabled=false;engine.pause(paused);$('gifDialog').close();}
  };
  $('aboutBtn').onclick=()=>$('about').showModal();$('closeAbout').onclick=()=>$('about').close();
  window.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||$('calibration').open||$('about').open||$('gifDialog').open||/INPUT|BUTTON|TEXTAREA|SELECT/.test(e.target.tagName))return;const k=e.key.toLowerCase();if(k===' '){e.preventDefault();$('playBtn').click();}else if(k==='r')$('replayBtn').click();else if(k==='c')$('calibrateBtn').click();else if(k==='s')$('exportBtn').click();else if(k==='escape'&&document.body.classList.contains('immersive'))$('focusBtn').click();});
  update(defaults);loadDemo();
})();
