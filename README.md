<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>SUONOLIBERO - Come Spotify</title>
<style>
*{margin:0;padding:0;box-sizing:border-box;font-family:Arial,sans-serif}
body{background:#121212;color:white;padding-bottom:110px}
header{background:#000;padding:20px;display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;z-index:10}
.logo{font-size:24px;font-weight:900;color:#1DB954}
.logo span{color:white}
.search{flex:1;max-width:400px;margin:0 15px}
.search input{width:100%;padding:12px 15px;border-radius:25px;border:none;outline:none;font-size:15px}
.btn{padding:10px 18px;background:#1DB954;border:none;border-radius:25px;font-weight:700;cursor:pointer}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:15px;padding:20px}
.card{background:#181818;padding:15px;border-radius:12px;cursor:pointer}
.card:hover{background:#282828}
.card img{width:100%;border-radius:8px;aspect-ratio:1;object-fit:cover}
.card h3{margin:10px 0 5px;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.card p{color:#b3b3b3;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.player{position:fixed;bottom:0;left:0;right:0;background:#181818;border-top:1px solid #333;padding:12px 15px;display:flex;align-items:center;gap:12px;z-index:20}
.player img{width:55px;height:55px;border-radius:8px;object-fit:cover;background:#333}
.info{flex:1;min-width:0}
.info b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.info small{color:#b3b3b3}
.controls{display:flex;gap:10px;align-items:center}
.controls button{width:42px;height:42px;border-radius:50%;border:none;font-size:18px;cursor:pointer;background:#333;color:white}
.controls .play{width:52px;height:52px;background:#1DB954;color:black;font-size:22px}
.progress{flex:1;display:none}
@media(min-width:700px){.progress{display:block}}
.progress input{width:100%;accent-color:#1DB954}
.empty{text-align:center;padding:40px;color:#b3b3b3}
</style>
</head>
<body>

<header>
<div class="logo">SUONO<span>LIBERO</span></div>
<div class="search"><input id="searchInput" placeholder="🔍 Cerca artista o canzone... (es. Sfera, Vasco, Imagine Dragons)" onkeydown="if(event.key==='Enter')cerca()"></div>
<button class="btn" onclick="cerca()">Cerca</button>
</header>

<div id="list" class="grid"></div>
<div id="empty" class="empty">Cerca una canzone sopra 👆<br><br>Ti faccio sentire 30 secondi veri, come le anteprime di Spotify.</div>

<div class="player">
<img id="pImg" src="">
<div class="info"><b id="pTitle">Scegli una canzone</b><small id="pArtist">SuonoLibero</small></div>
<div class="controls">
<button onclick="prev()">⏮️</button>
<button class="play" id="playBtn" onclick="toggle()">▶️</button>
<button onclick="next()">⏭️</button>
</div>
<div class="progress"><input type="range" id="seek" value="0" max="100" oninput="seekTo()"><div style="display:flex;justify-content:space-between;font-size:11px;color:#b3b3b3"><span id="cur">0:00</span><span id="dur">0:30</span></div></div>
</div>

<audio id="audio" ontimeupdate="update()" onended="next()"></audio>

<script>
let songs=[], current=-1;
let audio=document.getElementById('audio');

async function cerca(){
  let q=document.getElementById('searchInput').value || 'italian pop';
  document.getElementById('empty').style.display='none';
  document.getElementById('list').innerHTML='<div class="empty">Caricamento...</div>';
  let r=await fetch('https://itunes.apple.com/search?term='+encodeURIComponent(q)+'&media=music&limit=24&country=IT');
  let d=await r.json();
  songs=d.results.map(x=>({title:x.trackName, artist:x.artistName, img:x.artworkUrl100.replace('100x100','600x600'), url:x.previewUrl}));
  render();
}
function render(){
  document.getElementById('list').innerHTML=songs.map((s,i)=>`
  <div class="card" onclick="playSong(${i})">
    <img src="${s.img}"><h3>${s.title}</h3><p>${s.artist}</p>
    <div style="margin-top:8px;color:#1DB954;font-size:13px;font-weight:700">▶️ Riproduci</div>
  </div>`).join('');
}
function playSong(i){
  current=i; let s=songs[i];
  document.getElementById('pImg').src=s.img;
  document.getElementById('pTitle').textContent=s.title;
  document.getElementById('pArtist').textContent=s.artist;
  audio.src=s.url; audio.play();
  document.getElementById('playBtn').textContent='⏸️';
}
function toggle(){
  if(current<0) return;
  if(audio.paused){audio.play();document.getElementById('playBtn').textContent='⏸️'}
  else{audio.pause();document.getElementById('playBtn').textContent='▶️'}
}
function next(){ if(songs.length) playSong((current+1)%songs.length) }
function prev(){ if(songs.length) playSong((current-1+songs.length)%songs.length) }
function update(){
  let p=audio.currentTime/ audio.duration*100 || 0;
  document.getElementById('seek').value=p;
  document.getElementById('cur').textContent=format(audio.currentTime);
  document.getElementById('dur').textContent=format(audio.duration||30);
}
function format(s){ s=Math.floor(s||0); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0') }
function seekTo(){ audio.currentTime = document.getElementById('seek').value/100*audio.duration; }
// Carica subito qualcosa
cerca();
</script>
</body>
</html>
