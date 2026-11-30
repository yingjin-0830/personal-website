import {createSpotifyApiLoader,requestSpotifyPlayback} from './spotify-api.mjs?v=16.5-visual-balance';
import {SPOTIFY_PLAYLIST} from './life-content.mjs';
import {createMusicPlaybackState} from './life-model.mjs?v=16.5-visual-balance';
const choose=(lang,en,zh)=>lang==='zh'?zh:en;
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Public collection metadata read from Ying's supplied Spotify playlist on 2026-11-26.
export const TRACKS=[
 {id:'4PTG3Z6ehGkBFwjybzWkR8',title:'Never Gonna Give You Up',artist:'Rick Astley'},
 {id:'7iixxRXIdDINykF35fFEYU',title:'Something Just Like This',artist:'Romy Wave'},
 {id:'1ZnV3ytAzit18vdxItxaip',title:'When Tomorrow Comes (Acoustic ver.)',artist:'YUQI'},
 {id:'51TLCr9IOnWVPHPe0cW2tZ',title:'The Reason to Smile',artist:'Auliao'},
 {id:'3pnVh7sYDBQ9D2tkKAWnhs',title:'Baby Now That I Found You',artist:'Ella Bright'},
 {id:'0DlMSBJh9uo52DieTYVXLw',title:'Back In My Body',artist:'Maggie Rogers'},
 {id:'3mrlusD7kNsM7WCu8GWLiZ',title:'Make Me Feel',artist:'Pomplamoose'}
];
const icon=name=>`<span class="life-icon music-icon-${name}" aria-hidden="true"></span>`;
export function renderMusic(lang,figure) {
 return `<div class="life-object music-object" data-expanded="false" data-playing="false">
  <div class="record-object" role="group" aria-label="${choose(lang,'On repeat record sleeve','常听的唱片封套')}">
   <div class="vinyl-pocket"><img class="vinyl-disc" src="assets/life-objects/vinyl-record.webp" width="1024" height="1024" alt="" loading="lazy" decoding="async"></div>
   <button type="button" class="record-sleeve" data-playlist-toggle aria-expanded="false" aria-controls="ying-playlist" aria-label="${choose(lang,'Explore playlist','展开歌单')}"><img src="assets/life-objects/record-sleeve.webp" width="1254" height="1254" alt="" loading="lazy" decoding="async"></button>
   ${figure}
  </div>
  <div class="playlist-drawer" id="ying-playlist" aria-hidden="true" inert>
   <header class="playlist-header"><p class="object-imprint">Ying’s Playlist</p><span class="playlist-count">07 ${choose(lang,'TRACKS','首歌曲')}</span></header>
   <div class="track-scroll" tabindex="0" role="region" aria-label="${choose(lang,'Ying’s songs, scroll up and down','Ying 的歌单，可上下滚动')}"><ol class="track-list">${TRACKS.map((track,i)=>`<li><button type="button" class="track-row" data-track="${track.id}" data-selected="${i===0}" aria-pressed="false" aria-label="${escape(choose(lang,`Play ${track.title}`,`播放 ${track.title}`))}"><span class="track-number">${String(i+1).padStart(2,'0')}</span><span class="track-copy"><span class="track-title">${escape(track.title)}</span><span class="track-artist">${escape(track.artist)}</span></span><span class="track-action">${icon('play')}</span></button></li>`).join('')}</ol></div>
   <div class="playlist-controls"><button type="button" class="music-control" data-music-action="previous" aria-label="${choose(lang,'Previous song','上一首')}" disabled>${icon('previous')}</button><button type="button" class="music-control music-control-main" data-music-action="toggle" aria-label="${choose(lang,'Play selected song','播放选中歌曲')}">${icon('play')}</button><button type="button" class="music-control" data-music-action="next" aria-label="${choose(lang,'Next song','下一首')}">${icon('next')}</button><a class="text-link" href="${SPOTIFY_PLAYLIST}" target="_blank" rel="noopener noreferrer">${choose(lang,'Open in Spotify','在 Spotify 打开')}</a></div>
   <p class="object-caption music-status" data-playback-status aria-live="polite">${choose(lang,'Scroll to explore. Choose a song to preview.','上下滚动浏览，选择歌曲试听。')}</p>
   <p class="object-caption music-access-note">${choose(lang,'Previews may play here. Full listening in Spotify.','站内可试听，完整收听请前往 Spotify。')}</p>
   <details class="spotify-playback"><summary>${choose(lang,'Spotify playback','Spotify 播放控件')}</summary><div data-spotify-player class="spotify-player" aria-busy="true"><p>${choose(lang,'Loading Spotify controls…','正在加载 Spotify 控件…')}</p></div></details>
  </div>
 </div>`;
}
let apiLoader=null;
const loadAPI=()=>{apiLoader??=createSpotifyApiLoader(window);return apiLoader.load();};
export function mountMusic(root,lang='en'){
 const music=root.querySelector('.music-object');if(!music)return()=>{};
 const drawer=music.querySelector('.playlist-drawer'),record=music.querySelector('.record-object'),trigger=music.querySelector('[data-playlist-toggle]'),status=music.querySelector('[data-playback-status]'),player=music.querySelector('[data-spotify-player]'),details=music.querySelector('.spotify-playback');
 const state=createMusicPlaybackState(TRACKS),cleanup=[];
 let disposed=false,pinned=false,controller=null,controllerPromise=null,loadedId=TRACKS[0].id,request=0,closeTimer=0,feedbackTimer=0,initialization=0,cancelInitialization=null;
 const on=(el,type,handler,options)=>{el.addEventListener(type,handler,options);cleanup.push(()=>el.removeEventListener(type,handler,options));};
 const openDrawer=open=>{music.dataset.expanded=String(open);drawer.inert=!open;drawer.setAttribute('aria-hidden',String(!open));trigger.setAttribute('aria-expanded',String(open));if(open)ensureController();};
 const sync=()=>{
  const view=state.snapshot(),index=TRACKS.findIndex(t=>t.id===view.selectedId);
  music.dataset.playing=String(view.playing);record.dataset.playing=String(view.playing);
  music.querySelectorAll('[data-track]').forEach(button=>{const current=button.dataset.track===view.selectedId,playing=current&&view.playing;button.dataset.selected=String(current);button.setAttribute('aria-pressed',String(playing));button.querySelector('.track-action').innerHTML=icon(playing?'pause':'play');button.setAttribute('aria-label',choose(lang,`${playing?'Pause':'Play'} ${TRACKS.find(t=>t.id===button.dataset.track).title}`,`${playing?'暂停':'播放'} ${TRACKS.find(t=>t.id===button.dataset.track).title}`));});
  const toggle=music.querySelector('[data-music-action="toggle"]');toggle.innerHTML=icon(view.playing?'pause':'play');toggle.setAttribute('aria-label',choose(lang,view.playing?'Pause song':'Play selected song',view.playing?'暂停歌曲':'播放选中歌曲'));
  music.querySelector('[data-music-action="previous"]').disabled=index<=0;music.querySelector('[data-music-action="next"]').disabled=index>=TRACKS.length-1;
  if(view.playing){clearTimeout(feedbackTimer);status.textContent=choose(lang,`Now playing · ${TRACKS[index].title}`,`正在播放 · ${TRACKS[index].title}`);}
  else if(view.ended){clearTimeout(feedbackTimer);status.textContent=choose(lang,'Playback finished · replay or listen in Spotify.','播放已结束 · 可重新播放或前往 Spotify 收听。');}
 };
 function showUnavailable(message=''){
  if(disposed||!music.isConnected)return;
  state.fail();sync();player.setAttribute('aria-busy','false');
  player.innerHTML=`<p>${choose(lang,'Spotify could not load. Try again or open the playlist in Spotify.','Spotify 暂时无法加载，可重试或前往 Spotify 收听。')}</p><button type="button" class="text-link" data-music-action="retry">${choose(lang,'Retry Spotify','重试 Spotify')}</button>`;
  if(message)status.textContent=message;
 }
 function ensureController(){
  if(controllerPromise)return controllerPromise;
  if(controller)return Promise.resolve(controller);
  const attempt=++initialization,valid=()=>!disposed&&attempt===initialization&&music.isConnected;
  const unavailable=()=>{if(valid())showUnavailable();};
  player.setAttribute('aria-busy','true');
  const pending=loadAPI().then(api=>{
   if(!valid())return null;
   if(!api){unavailable();return null;}
   return new Promise(resolve=>{
    let settled=false,ready=false,candidate=null;
    const finish=result=>{
     if(settled)return;settled=true;clearTimeout(timer);cancelInitialization=null;
     if(!result){try{candidate?.destroy();}catch{}if(controller===candidate)controller=null;unavailable();}
     resolve(result);
    };
    const timer=setTimeout(()=>finish(null),10000);cancelInitialization=()=>finish(null);
    const initialId=state.snapshot().selectedId,target=document.createElement('div');player.replaceChildren(target);
    try{
     api.createController(target,{url:`https://open.spotify.com/track/${initialId}?theme=0`,width:'100%',height:152},created=>{
      if(!valid()||settled){try{created.destroy();}catch{}return;}
      candidate=controller=created;
      const frame=player.querySelector('iframe');if(frame)frame.title=choose(lang,'Spotify song playback','Spotify 歌曲播放');
      created.addListener('ready',()=>{if(!valid()||settled)return;ready=true;loadedId=initialId;player.setAttribute('aria-busy','false');finish(created);});
      created.addListener('playback_started',event=>{if(valid()&&ready&&controller===created&&state.started(event))sync();});
      created.addListener('playback_update',event=>{
       if(!valid()||!ready||controller!==created)return;
       state.update(event);sync();
       const view=state.snapshot();
       if(!view.playing&&!view.pending&&!view.ended)status.textContent=choose(lang,'Paused · choose a song to continue.','已暂停 · 选择歌曲继续收听。');
      });
     });
    }catch{finish(null);}
   });
  }).then(result=>{if(attempt===initialization&&!result)controllerPromise=null;return result;});
  controllerPromise=pending;return pending;
 }
 function pause(){
  ++request;clearTimeout(feedbackTimer);state.pause();sync();
  status.textContent=choose(lang,'Paused · choose a song to continue.','已暂停 · 选择歌曲继续收听。');
  try{controller?.pause();}catch{}
 }
 async function play(id){
  const track=TRACKS.find(t=>t.id===id);if(!track)return;
  const replay=state.snapshot().ended&&state.snapshot().selectedId===id;
  const ticket=++request;clearTimeout(feedbackTimer);state.select(id);sync();pinned=true;openDrawer(true);details.open=true;
  status.textContent=choose(lang,`Loading · ${track.title}`,`正在加载 · ${track.title}`);
  const current=await ensureController();if(disposed||ticket!==request)return;
  if(!current){
   status.textContent=choose(lang,'Open the playlist in Spotify to listen.','可前往 Spotify 收听。');return;
  }
  const result=requestSpotifyPlayback(current,{loadedId,id,replay});
  if(!result.ok){
   ++request;++initialization;cancelInitialization?.();
   try{current.destroy();}catch{}controller=null;controllerPromise=null;
   showUnavailable(choose(lang,'Playback could not start. Retry Spotify or open the playlist.','播放暂时无法开始，可重试 Spotify 或打开歌单。'));return;
  }
  loadedId=result.loadedId;
  clearTimeout(feedbackTimer);feedbackTimer=setTimeout(()=>{if(!disposed&&!state.snapshot().playing)status.textContent=choose(lang,'Press Play in the Spotify controls below to start listening.','点击下方 Spotify 控件的播放按钮开始收听。');},5000);
 }
 on(trigger,'click',()=>{pinned=!pinned;openDrawer(pinned);});
 on(record,'pointerenter',event=>{if(event.pointerType==='mouse'){clearTimeout(closeTimer);openDrawer(true);}});
 on(music,'pointerenter',()=>clearTimeout(closeTimer));
 on(music,'pointerleave',()=>{if(!pinned&&!state.snapshot().playing)closeTimer=setTimeout(()=>openDrawer(false),350);});
 on(trigger,'focus',()=>openDrawer(true));
 on(music,'focusout',event=>{if(!pinned&&!music.contains(event.relatedTarget)&&!state.snapshot().playing)openDrawer(false);});
 on(music,'keydown',event=>{if(event.key==='Escape'){event.preventDefault();trigger.focus({preventScroll:true});pinned=false;openDrawer(false);}});
 on(music,'click',event=>{
  const row=event.target.closest('[data-track]');
  if(row){if(state.snapshot().selectedId===row.dataset.track&&state.snapshot().playing)pause();else play(row.dataset.track);return;}
  const action=event.target.closest('[data-music-action]')?.dataset.musicAction;if(!action)return;
  const view=state.snapshot(),index=TRACKS.findIndex(t=>t.id===view.selectedId);
  if(action==='retry')play(view.selectedId);
  else if(action==='toggle'){if(view.playing)pause();else play(view.selectedId);}
  else {const track=TRACKS[index+(action==='next'?1:-1)];if(track)play(track.id);}
 });
 on(window,'hashchange',()=>{if(location.hash==='#life/music'){pinned=true;openDrawer(true);}});
 if(location.hash==='#life/music'){pinned=true;openDrawer(true);}
 sync();
 return()=>{disposed=true;++request;++initialization;cancelInitialization?.();clearTimeout(closeTimer);clearTimeout(feedbackTimer);cleanup.forEach(remove=>remove());music.dataset.playing='false';record.dataset.playing='false';try{controller?.destroy();}catch{}};
}
