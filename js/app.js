/* GlyphSoul — interface, local file handling and accessible face calibration. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const defaults = {detail:65,motion:matchMedia('(prefers-reduced-motion: reduce)').matches?0:65,color:'original',theme:'dark',removeBackground:true};
  const engine = window.ASCII;
  let options = {...defaults}, paused = false, source = '', objectURL = null, loading = false, faceReady = false, toastTimer;
  let points = [], keyboardPoint = [.5,.5], beforeDialogPause = false;
  const demoSettings = {eyes:[{x:238/600,y:301/720,w:.093,h:.035},{x:362/600,y:301/720,w:.093,h:.035}],face:{x:.5,y:.45,w:.212,h:.28},wind:{x:1,y:-.2}};
  const neutral = {eyes:[],face:{x:.5,y:.4,w:.2,h:.27},wind:{x:1,y:-.2}};
  const notify = message => { $('toast').textContent=message; $('toast').hidden=false; clearTimeout(toastTimer); toastTimer=setTimeout(()=>{$('toast').hidden=true;},4000); };
  function playbackUI() {const stopped=paused||options.motion===0; $('playText').textContent=stopped?'Play':'Pause'; $('playIcon').textContent=stopped?'▶':'Ⅱ'; $('playBtn').setAttribute('aria-pressed',String(stopped)); }
  function setPaused(value) { paused=value; engine.pause(value); playbackUI(); }
  function updateControls() {
    for(const key of ['detail','motion']) { $(key).value=options[key]; $(key+'Value').textContent=options[key]+'%'; }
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
      await engine.load(src, structuredClone(settings));
      if(objectURL) URL.revokeObjectURL(objectURL);
      objectURL=url; source=src; $('sceneName').textContent=name; setFace(settings.eyes.length===2); setPaused(false); stats();
      if(!faceReady) notify('Photo loaded. Set eye positions to enable blinking.');
    } catch(error) { if(url) URL.revokeObjectURL(url); notify(error.message || 'Unable to open the image.'); }
    finally {loading=false; $('loading').hidden=true; document.body.classList.remove('loading');}
  }
  function loadDemo(){return load('assets/demo.svg','DEMO / THE OBSERVER',demoSettings);}
  function loadFile(file){
    if(!file || loading) return;
    if(!file.type.startsWith('image/') && !/\.(png|jpe?g|webp|gif|bmp|avif|svg)$/i.test(file.name)) return notify('Choose a supported image file.');
    if(file.size>25*1024*1024) return notify('Choose an image smaller than 25 MB.');
    const url=URL.createObjectURL(file); return load(url,file.name,neutral,url);
  }
  function download(blob,name){if(!blob)return notify('Export failed. Try again.'); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=name; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),30000);}
  $('uploadBtn').onclick=()=>$('picker').click(); $('demoBtn').onclick=loadDemo;
  $('picker').onchange=e=>{loadFile(e.target.files[0]); e.target.value='';};
  $('playBtn').onclick=()=>{if(!source)return; if(options.motion===0){update({motion:65});setPaused(false);return;}setPaused(!paused);};
  $('replayBtn').onclick=()=>{if(source){engine.replay();setPaused(false);}};
  $('exportBtn').onclick=async()=>{if(!source)return; try{download(await engine.snapshot(),'glyphsoul.png');notify('PNG exported.');}catch{notify('Export failed. Try again.');}};
  $('resetBtn').onclick=()=>{update(defaults);setPaused(false);notify('Visual settings reset.');};
  let detailTimer;
  $('detail').oninput=e=>{const value=+e.target.value; $('detailValue').textContent=value+'%';clearTimeout(detailTimer);detailTimer=setTimeout(()=>update({detail:value}),100);};
  $('detail').onchange=e=>{clearTimeout(detailTimer);update({detail:+e.target.value});};
  $('motion').oninput=e=>update({motion:+e.target.value});
  $('removeBg').onchange=e=>update({removeBackground:e.target.checked});
  for(const key of ['color','theme']) document.querySelectorAll(`[data-${key}]`).forEach(b=>b.onclick=()=>update({[key]:b.dataset[key]}));
  $('focusBtn').onclick=()=>{const active=document.body.classList.toggle('immersive');$('focusBtn').setAttribute('aria-label',active?'Exit immersive mode':'Enter immersive mode');$('focusBtn').title=active?'Exit immersive mode':'Immersive mode';};
  const stageObserver=new ResizeObserver(()=>setTimeout(stats,150));stageObserver.observe($('stage'));
  let dragCount=0;
  window.addEventListener('dragenter',e=>{if(e.dataTransfer.types.includes('Files')){e.preventDefault();dragCount++;document.body.classList.add('dragging');}});
  window.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault();});
  window.addEventListener('dragleave',()=>{if(--dragCount<=0){dragCount=0;document.body.classList.remove('dragging');}});
  window.addEventListener('drop',e=>{if(!e.dataTransfer.files.length)return;e.preventDefault();dragCount=0;document.body.classList.remove('dragging');if(!$('calibration').open&&!$('about').open)loadFile(e.dataTransfer.files[0]);});
  const prompts=[['Select the left eye.','Tap the centre of the eye on the left side of the photo.'],['Select the right eye.','Tap the centre of the eye on the right side of the photo.'],['Select the chin.','Tap the bottom centre of the chin.'],['Ready to animate.','Review the three points, then choose Apply.']];
  function marker(x,y,label,cursor=false){const el=document.createElement('span');el.className='marker'+(cursor?' cursor':'');el.style.left=x*100+'%';el.style.top=y*100+'%';el.textContent=label;return el;}
  function drawMarkers(showKeyboard=false){$('markers').replaceChildren(...points.map((p,i)=>marker(...p,i+1)));if(showKeyboard&&points.length<3)$('markers').append(marker(...keyboardPoint,'',true));}
  function calUpdate(){const n=points.length;$('calStep').textContent=Math.min(n+1,3)+' / 3';$('calTitle').textContent=prompts[n][0];$('calHelp').textContent=prompts[n][1];$('finishCal').disabled=n!==3;$('undoCal').disabled=n===0;drawMarkers();}
  function addPoint(x,y){if(points.length>=3)return;const p=[Math.max(0,Math.min(1,x)),Math.max(0,Math.min(1,y))];points.push(p);$('calError').textContent='Three points enable eye animation. Arrow keys + Enter also work.';calUpdate();}
  $('calibrateBtn').onclick=()=>{if(!source||loading)return;points=[];keyboardPoint=[.5,.42];$('calPhoto').src=source;beforeDialogPause=paused;engine.pause(true);$('calError').textContent='Three points enable eye animation. Arrow keys + Enter also work.';calUpdate();$('calibration').showModal();};
  $('calImage').onclick=e=>{const r=$('calPhoto').getBoundingClientRect();addPoint((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);};
  $('calImage').onkeydown=e=>{const shifts={ArrowLeft:[-.01,0],ArrowRight:[.01,0],ArrowUp:[0,-.01],ArrowDown:[0,.01]};if(shifts[e.key]){e.preventDefault();keyboardPoint=keyboardPoint.map((v,i)=>Math.max(0,Math.min(1,v+shifts[e.key][i])));drawMarkers(true);}else if(e.key==='Enter'){e.preventDefault();addPoint(...keyboardPoint);}};
  $('undoCal').onclick=()=>{points.pop();calUpdate();};$('closeCal').onclick=()=>$('calibration').close();
  $('calibration').addEventListener('close',()=>engine.pause(beforeDialogPause));
  $('finishCal').onclick=()=>{if(points.length!==3)return;const [[lx,ly],[rx,ry],[cx,cy]]=points;const dx=rx-lx,ey=(ly+ry)/2,dy=cy-ey,aspect=$('calPhoto').naturalWidth/$('calPhoto').naturalHeight;
    if(dx<.035||dy<.045||Math.abs(cx-(lx+rx)/2)>dx||Math.abs(ly-ry)>Math.max(.10,dy*.6)){ $('calError').textContent='Check the eye order and chin position, or undo a point.';return;}
    const eyeW=dx*.45,eyeH=eyeW*aspect*.42;
    engine.setSettings({...neutral,eyes:[{x:lx,y:ly,w:eyeW,h:eyeH},{x:rx,y:ry,w:eyeW,h:eyeH}],face:{x:(lx+rx)/2,y:ey+dy*.25,w:dx,h:dy*.83}});setFace(true);stats();$('calibration').close();notify('Face tracking enabled.');};
  $('saveConfigBtn').onclick=()=>{if(!source)return;const data={version:1,options:{...options},landmarks:engine.getSettings()};download(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),'glyphsoul-settings.json');notify('Settings saved without your photo.');};
  $('loadConfigBtn').onclick=()=>$('configPicker').click();
  const fraction=(n,min=0,max=1)=>typeof n==='number'&&Number.isFinite(n)&&n>=min&&n<=max;
  const validShape=s=>s&&fraction(s.x)&&fraction(s.y)&&fraction(s.w,.005)&&fraction(s.h,.005);
  $('configPicker').onchange=async e=>{const file=e.target.files[0];e.target.value='';if(!file||!source)return;try{if(file.size>100000)throw Error();const data=JSON.parse(await file.text()),o=data.options,l=data.landmarks;if(data.version!==1||!o||!l||!fraction(o.detail,10,100)||!fraction(o.motion,0,100)||!['original','mono','matrix'].includes(o.color)||!['dark','paper'].includes(o.theme)||typeof o.removeBackground!=='boolean'||!validShape(l.face)||!Array.isArray(l.eyes)||![0,2].includes(l.eyes.length)||!l.eyes.every(validShape))throw Error();update({detail:o.detail,motion:o.motion,color:o.color,theme:o.theme,removeBackground:o.removeBackground});engine.setSettings({...neutral,face:l.face,eyes:l.eyes});setFace(l.eyes.length===2);stats();notify('Settings loaded. Use the original photo for matching landmarks.');}catch{notify('Invalid GlyphSoul settings file.');}};
  $('aboutBtn').onclick=()=>$('about').showModal();$('closeAbout').onclick=()=>$('about').close();
  window.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||$('calibration').open||$('about').open||/INPUT|BUTTON|TEXTAREA|SELECT/.test(e.target.tagName))return;const k=e.key.toLowerCase();if(k===' '){e.preventDefault();$('playBtn').click();}else if(k==='r')$('replayBtn').click();else if(k==='c')$('calibrateBtn').click();else if(k==='s')$('exportBtn').click();else if(k==='escape'&&document.body.classList.contains('immersive'))$('focusBtn').click();});
  update(defaults);loadDemo();
})();
