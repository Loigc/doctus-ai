import './style.css';

const state = { page:'create', mode:'text', file:null, characterImage:null, characterImageName:'', history:[] };
const icons = {create:'✦',explore:'◈',history:'◷',assets:'▧',settings:'⚙'};
const app = document.querySelector('#app');

function shell(content){
  app.innerHTML = `<div class="shell">
    <aside class="sidebar">
      <div class="brand"><div class="brandmark">✦</div><div><strong>TalesBeyond</strong><small>AI STUDIO</small></div></div>
      <div><div class="navlabel">WORKSPACE</div><nav class="nav">
        <button data-page="create" class="${state.page==='create'?'active':''}"><span class="ico">✦</span> Create video</button>
        <button data-page="explore" class="${state.page==='explore'?'active':''}"><span class="ico">◈</span> Explore styles</button>
        <button data-page="history" class="${state.page==='history'?'active':''}"><span class="ico">◷</span> My generations</button>
        <button data-page="assets" class="${state.page==='assets'?'active':''}"><span class="ico">▧</span> My assets</button>
      </nav></div>
      <div><div class="navlabel">PREFERENCES</div><nav class="nav"><button data-page="settings" class="${state.page==='settings'?'active':''}"><span class="ico">⚙</span> Settings</button></nav></div>
      <div class="sidebottom"><b>✧ Unlock your creativity</b><p>Upgrade your workspace when you're ready for more generations.</p><button class="upgrade" data-toast="Paket berlangganan akan tersedia setelah backend dan pembayaran diaktifkan.">Explore plans ↗</button></div>
    </aside>
    <main class="main">
      <header class="topbar"><div style="display:flex;align-items:center;gap:10px"><button class="mobilemenu" id="mobileMenu">☰</button><div class="crumb">Workspace&nbsp; / &nbsp;<b>${pageTitle()}</b></div></div><div class="topright"><span class="credit">✧ Free workspace</span><div class="avatar">TB</div></div></header>
      <div class="content">${content}</div>
    </main>
  </div>`;
  bindNav();
}
function pageTitle(){return ({create:'Create video',explore:'Explore styles',history:'My generations',assets:'My assets',settings:'Settings'})[state.page]}
function createPage(){return `<div class="hero"><div><div class="eyebrow">YOUR CREATIVE UNIVERSE</div><h1>Turn imagination into <span style="background:linear-gradient(90deg,#b69cff,#e8a6d6);background-clip:text;color:transparent">motion.</span></h1><p>Describe your vision. Let AI bring your story to life.</p></div><div class="status">● Workspace ready</div></div>
<div class="workspace">
<section class="panel"><div class="panelhead"><h2>New creation</h2><span class="sub">Step 01 — Describe</span></div>
<div class="modegrid">
<button class="mode ${state.mode==='text'?'active':''}" data-mode="text"><span class="micon">✎</span><b>Text to video</b><small>Prompt → video</small></button>
<button class="mode ${state.mode==='image'?'active':''}" data-mode="image"><span class="micon">▧</span><b>Image to video</b><small>Photo → motion</small></button>
<button class="mode ${state.mode==='story'?'active':''}" data-mode="story"><span class="micon">▤</span><b>Auto storytelling</b><small>Title → complete video</small></button>
</div>
${state.mode==='image'?`<label class="upload"><span class="plus">＋</span><span><b>Upload your image</b><br><small>${state.file?escapeHtml(state.file):'PNG, JPG or WEBP · Max 10 MB'}</small></span><input id="imageFile" type="file" accept="image/png,image/jpeg,image/webp"></label>`:''}
<div class="field"><label for="prompt"><span>${state.mode==='story'?'Enter your video title or story idea':'Describe your video'}</span><span id="count">0 / 1,000</span></label><textarea id="prompt" maxlength="1000" placeholder="${state.mode==='story'?'The Lost Kingdom: a mysterious adventure about an explorer who discovers an ancient secret...':'A cinematic drone shot over a magical ancient city at golden hour, glowing lanterns, atmospheric fog, epic scale, ultra detailed...'}"></textarea><div class="prompttools"><button class="chip" data-prompt="Cinematic lighting, smooth camera movement, highly detailed, atmospheric depth">✧ Cinematic</button><button class="chip" data-prompt="Dreamlike fantasy world, magical atmosphere, rich colors, ethereal light">Fantasy</button><button class="chip" data-prompt="Photorealistic, natural lighting, professional film look, 4K details">Photorealistic</button></div></div>
<div class="field"><label>Content niche</label><select class="select" id="niche"><option>General storytelling</option><option>Horror & Mystery</option><option>History & Documentary</option><option>Fantasy & Adventure</option><option>Education & Science</option><option>Motivation & Inspiration</option><option>Kids & Family</option><option>Animals & Nature</option><option>Business & Finance</option><option>Technology & AI</option><option>Health & Wellness</option><option>Sports</option><option>Religion & Spirituality</option><option>Travel & Culture</option><option>News & Current Affairs</option><option>Facts & Top Lists</option><option>Food & Cooking</option><option>Gaming</option><option>Comedy</option><option>Custom niche</option></select></div>
<div class="controls"><div class="field"><label>Aspect ratio</label><select class="select" id="ratio"><option value="9:16">9:16 · Vertical</option><option value="16:9">16:9 · Landscape</option><option value="1:1">1:1 · Square</option></select></div><div class="field"><label>Duration</label><select class="select" id="duration"><option value="1">1 minute</option><option value="3">3 minutes</option><option value="5">5 minutes</option><option value="8">8 minutes</option><option value="10">10 minutes</option><option value="15">15 minutes</option></select></div><div class="field"><label>Visual style</label><select class="select" id="style"><option>Cinematic</option><option>3D Animation</option><option>2D Animation</option><option>2.5D / Parallax</option><option>Stickman</option><option>Anime</option><option>Photorealistic</option><option>Pixar-inspired 3D cartoon</option><option>Claymation</option><option>Paper Cutout</option><option>Watercolor</option><option>Comic / Manga</option><option>Pixel Art</option><option>Motion Graphics</option><option>Whiteboard Animation</option><option>Low Poly 3D</option><option>Stop Motion</option><option>Documentary</option><option>Fantasy</option></select></div><div class="field"><label>Quality</label><select class="select" id="quality"><option>Standard</option><option>High</option><option>Ultra</option></select></div><div class="field"><label>Narration language</label><select class="select" id="language"><option>Bahasa Indonesia</option><option>English</option><option>Malay</option><option>Spanish</option><option>Japanese</option></select></div><div class="field"><label>AI voice</label><select class="select" id="voice"><option>Warm storyteller</option><option>Deep documentary</option><option>Energetic</option><option>Calm and soothing</option><option>No narration</option></select></div><div class="field"><label>Subtitles</label><select class="select" id="subtitles"><option>On — match narration</option><option>Off</option><option>Burned-in subtitles</option></select></div></div>
<div class="character-panel">
  <div class="character-head"><div><div class="eyebrow">CONSISTENT CHARACTER ENGINE</div><h3>Keep the same character in every scene</h3><p>Build a character profile so the AI can reuse the same appearance, outfit and visual traits throughout your story.</p></div><label class="switchline"><input id="characterLock" type="checkbox" checked><span>On</span></label></div>
  <div class="controls character-fields">
    <div class="field"><label for="characterName">Character name</label><input class="textinput" id="characterName" maxlength="80" placeholder="e.g. Arka, the young explorer"></div>
    <div class="field"><label for="characterRole">Role / personality</label><input class="textinput" id="characterRole" maxlength="160" placeholder="Brave, curious, kind-hearted adventurer"></div>
  </div>
  <div class="field"><label for="characterDescription">Character appearance (character bible)</label><textarea id="characterDescription" class="smalltextarea" maxlength="1200" placeholder="Describe face, hair, age, body shape, clothing, colors, accessories and distinctive features. Example: short wavy black hair, round glasses, mustard jacket, teal backpack…"></textarea><div class="hint">Tip: describe fixed traits clearly. Avoid changing clothes or physical features between scenes unless the story requires it.</div></div>
  <label class="upload character-upload"><span class="plus">＋</span><span><b>Add character reference image</b><br><small id="characterImageLabel">Optional · PNG, JPG or WEBP · Max 10 MB</small></span><input id="characterImage" type="file" accept="image/png,image/jpeg,image/webp"></label>
  <div class="character-foot">✧ The profile and reference image will be included in the generation request. Actual consistency depends on the connected AI provider supporting reference images or character IDs.</div>
</div>
<button class="generate" id="generate">✦ &nbsp; Generate AI video</button><div class="notice">Generation uses an external AI video provider. API connection is required for real rendering.</div>
</section>
<aside class="panel preview"><div class="panelhead"><h2>Preview canvas</h2><span class="sub">16:9</span></div><div class="previewbox"><div class="previewart"></div><div class="previewcenter"><div class="play">▶</div><b>Your next story starts here</b><small>Your generated video will appear in this canvas.</small></div></div><div class="previewmeta"><span>✧ AI VIDEO CANVAS</span><span>Waiting for prompt</span></div><div class="tips"><h3>✧ Auto production pipeline</h3><div class="tip"><span>01</span><div><b>Script & storyboard</b><br>AI develops the title into a complete script and scene plan.</div></div><div class="tip"><span>02</span><div><b>Visuals & voiceover</b><br>Generate consistent scenes, narration and background music.</div></div><div class="tip"><span>03</span><div><b>Subtitles & final edit</b><br>Sync captions, transitions and export one MP4 file.</div></div></div><div class="tips"><h3>✧ Tips for better results</h3><div class="tip"><span>01</span><div><b>Set the scene</b><br>Describe the subject, location and time of day.</div></div><div class="tip"><span>02</span><div><b>Direct the camera</b><br>Try “slow dolly-in”, “wide aerial shot” or “tracking shot”.</div></div><div class="tip"><span>03</span><div><b>Define the mood</b><br>Add lighting, atmosphere and visual style.</div></div></div></aside>
</div>
<div class="section"><div class="sectionhead"><h2>Recent creations</h2><button class="textbtn" data-page="history">View all →</button></div><div class="history">${state.history.length?state.history.slice(0,3).map(h=>`<div class="historycard"><div class="thumb">✧</div><div class="histbody"><b>${escapeHtml(h.prompt.slice(0,38))}${h.prompt.length>38?'…':''}</b><p>${h.niche} · ${h.style} · ${h.durationMinutes} min</p></div></div>`).join(''):`<div class="empty">Your creations will appear here once you start generating.</div>`}</div></div>`}
function historyPage(){return `<div class="hero"><div><div class="eyebrow">YOUR WORKSPACE</div><h1>My generations</h1><p>All your video ideas, in one place.</p></div></div><div class="panel"><div class="panelhead"><h2>Generation history</h2><span class="sub">${state.history.length} items</span></div><div class="historylist">${state.history.length?state.history.map(h=>`<div class="historyrow"><div class="mini">✧</div><div><b>${escapeHtml(h.prompt.slice(0,80))}</b><p>${h.niche} · ${h.style} · ${h.durationMinutes} min · ${new Date(h.created).toLocaleString()}</p></div></div>`).join(''):'<div class="empty">No generations yet. Your first creation is one prompt away.</div>'}</div></div>`}
function explorePage(){let styles=[['🎬','Cinematic','Dramatic lighting, film-like camera movement'],['🧊','3D Animation','Volumetric characters and dimensional worlds'],['✏️','2D Animation','Flat illustrated characters and frame animation'],['🪄','2.5D / Parallax','Layered depth, camera pans and parallax'],['🕴️','Stickman','Minimal stick figures and expressive motion'],['🌸','Anime','Expressive animation and vibrant scenes'],['📷','Photorealistic','Real-world textures and natural light'],['🧸','Claymation','Handmade clay stop-motion look'],['📄','Paper Cutout','Layered paper craft animation'],['🎨','Watercolor','Soft painted textures and washes'],['💥','Comic / Manga','Graphic panels, ink and halftone'],['👾','Pixel Art','Retro pixel animation'],['📊','Motion Graphics','Typography, shapes and infographic motion'],['🖍️','Whiteboard','Draw-on whiteboard explainer'],['🔷','Low Poly 3D','Stylized geometric 3D worlds'],['🎞️','Stop Motion','Tactile frame-by-frame animation']];return `<div class="hero"><div><div class="eyebrow">FIND YOUR LOOK</div><h1>Explore styles</h1><p>Choose a visual direction to inspire your next creation.</p></div></div><div class="history">${styles.map(s=>`<div class="panel"><div style="font-size:30px;margin-bottom:15px">${s[0]}</div><h3 style="font:600 15px 'Space Grotesk'">${s[1]}</h3><p class="sub">${s[2]}</p><button class="chip" data-use-style="${s[1]}">Use this style →</button></div>`).join('')}</div>`}
function assetsPage(){return `<div class="hero"><div><div class="eyebrow">YOUR LIBRARY</div><h1>My assets</h1><p>Keep your source images and creative materials together.</p></div></div><div class="panel"><div class="panelhead"><h2>Upload an asset</h2><span class="sub">PNG · JPG · WEBP</span></div><label class="upload"><span class="plus">＋</span><span><b>Choose image from device</b><br><small>Asset storage is local in this starter version.</small></span><input id="assetFile" type="file" accept="image/*"></label><p class="sub" style="margin-top:16px">Uploaded files are not sent to a server in this demo.</p></div>`}
function settingsPage(){return `<div class="hero"><div><div class="eyebrow">WORKSPACE PREFERENCES</div><h1>Settings</h1><p>Configure your studio experience.</p></div></div><div class="settingsgrid"><div class="panel"><h3>Account</h3><p>Doctus AI<br>Local demo workspace</p><span class="credit">Free workspace</span></div><div class="panel"><h3>AI provider connection</h3><p>Connect a video-generation provider on your secure backend. Never place secret API keys in browser code.</p><label class="field"><label>Backend URL</label><input id="apiUrl" placeholder="https://your-domain.com/api/generate"></label><button class="primarysmall" id="saveApi">Save endpoint</button></div><div class="panel"><h3>Platform</h3><p>Responsive web app · Android-ready via Capacitor.</p></div><div class="panel"><h3>Privacy</h3><p>This starter stores only demo history in memory. Production accounts, cloud storage and deletion controls require backend implementation.</p></div></div>`}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function toast(msg){let el=document.createElement('div');el.className='toast';el.textContent=msg;document.body.append(el);setTimeout(()=>el.remove(),3200)}
function bindNav(){document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>{state.page=b.dataset.page;render()}));document.querySelector('#mobileMenu')?.addEventListener('click',()=>toast('Menu navigasi tersedia di tampilan desktop.'))}
function render(){let c=state.page==='create'?createPage():state.page==='history'?historyPage():state.page==='explore'?explorePage():state.page==='assets'?assetsPage():settingsPage();shell(c);bindPage()}
function bindPage(){
 document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{state.mode=b.dataset.mode;render()});
 document.querySelectorAll('[data-prompt]').forEach(b=>b.onclick=()=>{let t=document.querySelector('#prompt');if(t){t.value=(t.value? t.value+', ':'')+b.dataset.prompt;count()}});
 document.querySelector('#prompt')?.addEventListener('input',count);
 document.querySelector('#imageFile')?.addEventListener('change',e=>{let f=e.target.files[0];if(f){if(f.size>10*1024*1024){toast('Ukuran file maksimal 10 MB.');e.target.value='';return}state.file=f.name;toast('Gambar dipilih: '+f.name)}});
 document.querySelector('#generate')?.addEventListener('click',generate);
 document.querySelector('#characterImage')?.addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;if(f.size>10*1024*1024){toast('Gambar karakter maksimal 10 MB.');e.target.value='';return}if(!['image/png','image/jpeg','image/webp'].includes(f.type)){toast('Format gambar harus PNG, JPG, atau WEBP.');e.target.value='';return}const reader=new FileReader();reader.onload=()=>{state.characterImage=reader.result;state.characterImageName=f.name;const label=document.querySelector('#characterImageLabel');if(label)label.textContent=f.name+' · siap digunakan'};reader.onerror=()=>toast('Gagal membaca gambar karakter.');reader.readAsDataURL(f)});
 document.querySelectorAll('[data-use-style]').forEach(b=>b.onclick=()=>{state.page='create';render();document.querySelector('#style').value=b.dataset.useStyle;toast('Style '+b.dataset.useStyle+' dipilih.')});
 document.querySelectorAll('[data-toast]').forEach(b=>b.onclick=()=>toast(b.dataset.toast));
 document.querySelector('#saveApi')?.addEventListener('click',()=>{let v=document.querySelector('#apiUrl').value.trim();if(!v){toast('Masukkan URL backend terlebih dahulu.');return}localStorage.setItem('tb_api_url',v);toast('Endpoint disimpan di perangkat ini.')});
 document.querySelector('#assetFile')?.addEventListener('change',e=>{if(e.target.files[0])toast('File dipilih: '+e.target.files[0].name)});
}
function count(){let t=document.querySelector('#prompt');if(t)document.querySelector('#count').textContent=t.value.length+' / 1,000'}

async function generate() {
  const prompt = document.querySelector('#prompt').value.trim();

  if (!prompt) {
    toast('Tulis deskripsi video terlebih dahulu.');
    document.querySelector('#prompt').focus();
    return;
  }

  if (state.mode === 'image' && !state.file) {
    toast('Upload gambar terlebih dahulu.');
    return;
  }

  const job = {
    prompt,
    mode: state.mode,
    ratio: document.querySelector('#ratio').value,
    durationMinutes: Number(document.querySelector('#duration').value),
    sceneCount: Math.ceil(Number(document.querySelector('#duration').value) * 60 / 8),
    niche: document.querySelector('#niche').value,
    style: document.querySelector('#style').value,
    quality: document.querySelector('#quality').value,
    language: document.querySelector('#language').value,
    voice: document.querySelector('#voice').value,
    subtitles: document.querySelector('#subtitles').value,
    characterConsistency: {
      enabled: document.querySelector('#characterLock').checked,
      name: document.querySelector('#characterName').value.trim(),
      role: document.querySelector('#characterRole').value.trim(),
      appearance: document.querySelector('#characterDescription').value.trim(),
      referenceImageDataUrl: state.characterImage,
      referenceImageName: state.characterImageName
    },
    created: Date.now()
  };

  const btn = document.querySelector('#generate');
  btn.disabled = true;

  try {
    btn.textContent = '◌ Mengirim permintaan video...';

    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(job)
    });

    const data = await response.json();

    if (!response.ok || !data.jobId) {
      throw new Error(data.message || 'Gagal mengirim permintaan video.');
    }

    const videoId = data.jobId;

    toast('Permintaan diterima. Memproses video...');

    for (let attempt = 1; attempt <= 60; attempt++) {
      btn.textContent = '◌ Memproses video... ' + attempt + '/60';

      await new Promise(resolve => setTimeout(resolve, 10000));

      const statusResponse = await fetch(
        '/api/status?video_id=' + encodeURIComponent(videoId)
      );

      const statusData = await statusResponse.json();

      if (!statusResponse.ok || statusData.status === 'error') {
        throw new Error(statusData.message || 'Gagal memeriksa status video.');
      }

      if (statusData.status === 'completed' && statusData.videoUrl) {
        job.videoUrl = statusData.videoUrl;
        job.jobId = videoId;

        state.history.unshift(job);
        render();

        toast('Video berhasil dibuat!');

        window.open(statusData.videoUrl, '_blank');
        return;
      }

      if (statusData.status === 'failed') {
        throw new Error(statusData.error || 'Pembuatan video gagal.');
      }
    }

    toast('Video masih diproses. Silakan coba periksa kembali nanti.');

  } catch (error) {
    toast('Gagal: ' + error.message);
  } finally {
    const button = document.querySelector('#generate');

    if (button) {
      button.disabled = false;
      button.textContent = '✦ Generate AI video';
    }
  }
}
(){
 const prompt=document.querySelector('#prompt').value.trim();if(!prompt){toast('Tulis deskripsi video terlebih dahulu.');document.querySelector('#prompt').focus();return}
 if(state.mode==='image'&&!state.file){toast('Upload gambar terlebih dahulu.');return}
 const job={prompt,mode:state.mode,ratio:document.querySelector('#ratio').value,durationMinutes:Number(document.querySelector('#duration').value),sceneCount:Math.ceil(Number(document.querySelector('#duration').value)*60/8),niche:document.querySelector('#niche').value,style:document.querySelector('#style').value,quality:document.querySelector('#quality').value,language:document.querySelector('#language').value,voice:document.querySelector('#voice').value,subtitles:document.querySelector('#subtitles').value,characterConsistency:{enabled:document.querySelector('#characterLock').checked,name:document.querySelector('#characterName').value.trim(),role:document.querySelector('#characterRole').value.trim(),appearance:document.querySelector('#characterDescription').value.trim(),referenceImageDataUrl:state.characterImage,referenceImageName:state.characterImageName,instructions:'Keep the same identity, face, hairstyle, body proportions, outfit, color palette and distinctive accessories across every scene. Use the reference image as the identity anchor. Do not redesign the character between shots.'},pipeline:['script','storyboard','visual_generation','voiceover','music','subtitles','editing','mp4_export'],created:Date.now()};
 const endpoint=localStorage.getItem('tb_api_url')||'/api/generate';
 const btn=document.querySelector('#generate');btn.disabled=true;btn.textContent='◌  Connecting to AI provider…';
 try{
   {
     const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(job)});
     
if(!res.ok){
  const errorText = await res.text();
  throw new Error('Backend '+res.status+': '+errorText);
}
     
     const data=await res.json();
     if(data.status==='ok'||data.status==='queued'||data.status==='processing'){toast('Job diterima. Job ID: '+(data.jobId||'pending'));state.history.unshift(job);render();return}
     if(data.videoUrl){toast('Video selesai! URL: '+data.videoUrl);state.history.unshift(job);render();return}
     throw new Error(data.message||'Respons provider belum dikenali.');
   }
   await new Promise(r=>setTimeout(r,900));
   state.history.unshift(job);
   toast('Konfigurasi produksi disiapkan. Hubungkan backend AI dan render untuk membuat MP4 sungguhan.');
   render();
 }catch(err){toast('Belum berhasil terhubung: '+err.message)}
 finally{let b=document.querySelector('#generate');if(b){b.disabled=false;b.textContent='✦  Generate AI video'}}
}
render();
