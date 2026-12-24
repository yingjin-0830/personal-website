import {deckHTML,mountDeck} from './turntable.mjs?v=21.2-field-notes';
import {createSpotifyApiLoader,requestSpotifyPlayback} from './spotify-api.mjs?v=21.2-field-notes';
import {SPOTIFY_PLAYLIST} from './life-content.mjs?v=21.2-field-notes';
import {createMusicPlaybackState} from './life-model.mjs?v=23.7';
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
   ${deckHTML(lang)}
   ${figure}
  </div>
  <div class="playlist-drawer" id="ying-playlist" aria-hidden="true" inert>
   <header class="playlist-header"><p class="object-imprint">Ying’s Playlist</p><span class="playlist-count">07 ${choose(lang,'TRACKS','首歌曲')}</span></header>
   <div class="track-scroll" tabindex="0" role="region" aria-label="${choose(lang,'Ying’s songs, scroll up and down','Ying 的歌单，可上下滚动')}"><ol class="track-list">${TRACKS.map((track,i)=>`<li><button type="button" class="track-row" data-track="${track.id}" data-selected="${i===0}" aria-pressed="false" aria-label="${escape(choose(lang,`Play ${track.title}`,`播放 ${track.title}`))}"><span class="track-number">${String(i+1).padStart(2,'0')}</span><span class="track-copy"><span class="track-title">${escape(track.title)}</span><span class="track-artist">${escape(track.artist)}</span></span><span class="track-action">${icon('play')}</span></button></li>`).join('')}</ol></div>
   <div class="playlist-controls"><button type="button" class="music-control" data-music-action="previous" aria-label="${choose(lang,'Previous song','上一首')}" disabled>${icon('previous')}</button><button type="button" class="music-control music-control-main" data-music-action="toggle" aria-label="${choose(lang,'Play selected song','播放选中歌曲')}">${icon('play')}</button><button type="button" class="music-control" data-music-action="next" aria-label="${choose(lang,'Next song','下一首')}">${icon('next')}</button><a class="text-link" data-spotify-track href="https://open.spotify.com/track/${TRACKS[0].id}" target="_blank" rel="noopener noreferrer">${choose(lang,'Open in Spotify','在 Spotify 打开')}</a></div>
   <p class="object-caption music-status" data-playback-status aria-live="polite">${choose(lang,'Scroll to explore. Choose a song to preview.','上下滚动浏览，选择歌曲试听。')}</p>
   <div class="spotify-playback"><div data-spotify-player class="spotify-player" aria-busy="true"><p>${choose(lang,'Loading Spotify controls…','正在加载 Spotify 控件…')}</p></div></div>
   <p class="object-caption music-access-note"><a class="text-link" href="${SPOTIFY_PLAYLIST}" target="_blank" rel="noopener noreferrer">${choose(lang,'Full playlist on Spotify','在 Spotify 查看完整歌单')}</a></p>
  </div>
 </div>`;
}
let apiLoader=null;
const loadAPI=()=>{apiLoader??=createSpotifyApiLoader(window);return apiLoader.load();};
export function mountMusic(root,lang='en',getAPI=loadAPI){
 const music=root.querySelector('.music-object');if(!music)return()=>{};
 const drawer=music.querySelector('.playlist-drawer'),record=music.querySelector('.record-object'),trigger=music.querySelector('[data-playlist-toggle]'),status=music.querySelector('[data-playback-status]'),player=music.querySelector('[data-spotify-player]'),trackLink=music.querySelector('[data-spotify-track]');
 const state=createMusicPlaybackState(TRACKS),cleanup=[];
 let disposed=false,pinned=false,controller=null,controllerPromise=null,loadedId=TRACKS[0].id,request=0,closeTimer=0,feedbackTimer=0,initialization=0,cancelInitialization=null;
 const on=(el,type,handler,options)=>{el.addEventListener(type,handler,options);cleanup.push(()=>el.removeEventListener(type,handler,options));};
 const disc=music.querySelector('[data-disc-toggle]');
 const openDrawer=open=>{
  music.dataset.expanded=String(open);drawer.inert=!open;
  drawer.setAttribute('aria-hidden',String(!open));trigger.setAttribute('aria-expanded',String(open));
  trigger.setAttribute('aria-label',open&&pinned?choose(lang,'Close playlist','收起歌单'):choose(lang,'Explore playlist','展开歌单'));
  disc.disabled=!open&&!state.snapshot().playing;
  if(open)ensureController();
 };
 const updateDeck=mountDeck(record,TRACKS,lang,on,index=>{
  play(TRACKS[index].id,!state.snapshot().playing);
 },()=>{
  const view=state.snapshot();
  if(view.playing||view.pending)pause();else play(view.selectedId);
 });
 let lastView=null;
 const sync=()=>{
  const view=state.snapshot(),index=TRACKS.findIndex(t=>t.id===view.selectedId);
  record.style.setProperty('--groove-progress',view.progress);
  if(lastView&&lastView.selectedId===view.selectedId&&lastView.playing===view.playing&&lastView.ended===view.ended)return;
  if(lastView&&view.selectedId!==lastView.selectedId){
   const list=music.querySelector('.track-scroll'),row=list.querySelectorAll('[data-track]')[index];
   const outer=list.getBoundingClientRect(),inner=row.getBoundingClientRect();
   if(inner.top<outer.top||inner.bottom>outer.bottom)list.scrollTo({top:list.scrollTop+inner.top-outer.top-(outer.height-inner.height)/2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  trackLink.href='https://open.spotify.com/track/'+view.selectedId;
  trackLink.setAttribute('aria-label',choose(lang,'Open in Spotify','在 Spotify 打开')+' · '+TRACKS[index].title);
  updateDeck(view,index);
  lastView=view;
  disc.disabled=music.dataset.expanded!=='true'&&!view.playing;
  music.dataset.playing=String(view.playing);record.dataset.playing=String(view.playing);
  music.querySelectorAll('[data-track]').forEach(button=>{const current=button.dataset.track===view.selectedId,playing=current&&view.playing;button.dataset.selected=String(current);button.setAttribute('aria-pressed',String(playing));button.querySelector('.track-action').innerHTML=icon(playing?'pause':'play');button.setAttribute('aria-label',choose(lang,`${playing?'Pause':'Play'} ${TRACKS.find(t=>t.id===button.dataset.track).title}`,`${playing?'暂停':'播放'} ${TRACKS.find(t=>t.id===button.dataset.track).title}`));});
  const toggle=music.querySelector('[data-music-action="toggle"]');toggle.innerHTML=icon(view.playing?'pause':'play');toggle.setAttribute('aria-label',choose(lang,view.playing?'Pause song':'Play selected song',view.playing?'暂停歌曲':'播放选中歌曲'));
  music.querySelector('[data-music-action="previous"]').disabled=index<=0;music.querySelector('[data-music-action="next"]').disabled=index>=TRACKS.length-1;
  if(view.playing){clearTimeout(feedbackTimer);status.textContent=choose(lang,`Now playing · ${TRACKS[index].title}`,`正在播放 · ${TRACKS[index].title}`);}
  else if(view.ended){clearTimeout(feedbackTimer);status.textContent=choose(lang,'Playback finished · replay or listen in Spotify.','播放已结束 · 可重新播放或前往 Spotify 收听。');}
 };
 function showUnavailable(message=''){
  if(disposed||!music.isConnected)return;
  clearTimeout(feedbackTimer);state.fail();sync();player.setAttribute('aria-busy','false');
  player.innerHTML=`<button type="button" class="text-link" data-music-action="retry">${choose(lang,'Retry Spotify','重试 Spotify')}</button>`;
  status.textContent=message||choose(lang,'Spotify could not load. Retry or open the song in Spotify.','Spotify 加载失败，请重试或在 Spotify 打开这首歌。');
 }
 function ensureController(){
  if(controllerPromise)return controllerPromise;
  if(controller)return Promise.resolve(controller);
  const attempt=++initialization,valid=()=>!disposed&&attempt===initialization&&music.isConnected;
  const unavailable=()=>{if(valid())showUnavailable();};
  player.setAttribute('aria-busy','true');
  player.textContent=choose(lang,'Loading Spotify controls…','正在加载 Spotify 控件…');
  const pending=getAPI().then(api=>{
   if(!valid())return null;
   if(!api){unavailable();return null;}
   return new Promise(resolve=>{
    let settled=false,ready=false,candidate=null;
    const finish=result=>{
     if(settled)return;settled=true;clearTimeout(timer);cancelInitialization=null;
     if(!result){try{candidate?.destroy();}catch{}unavailable();}
     resolve(result);
    };
    const timer=setTimeout(()=>finish(null),10000);cancelInitialization=()=>finish(null);
    const initialId=state.snapshot().selectedId,target=document.createElement('div');player.replaceChildren(target);
    try{
     api.createController(target,{url:`https://open.spotify.com/track/${initialId}?theme=0`,width:'100%',height:152},created=>{
      if(!valid()||settled){try{created.destroy();}catch{}return;}
      candidate=created;
      const frame=player.querySelector('iframe');
      if(frame){
       // The SDK defaults to lazy loading. This drawer only mounts the player on demand.
       frame.loading='eager';frame.title=choose(lang,'Spotify song playback','Spotify 歌曲播放');
      }
      created.addListener('ready',()=>{if(!valid()||settled)return;ready=true;controller=created;loadedId=initialId;player.setAttribute('aria-busy','false');finish(created);});
      created.addListener('error',()=>{
       if(!valid())return;
       if(!ready){finish(null);return;}
       if(controller===created)resetPlayer(created);
      });
      created.addListener('playback_started',event=>{if(valid()&&ready&&controller===created&&state.started(event))sync();});
      created.addListener('playback_update',event=>{
       if(!valid()||!ready||controller!==created)return;
       const wasPlaying=state.snapshot().playing;
       state.update(event);sync();
       const view=state.snapshot();
       if(wasPlaying&&!view.playing&&!view.pending&&!view.ended)status.textContent=choose(lang,'Paused · choose a song to continue.','已暂停 · 选择歌曲继续收听。');
      });
     });
    }catch{finish(null);}
   });
  }).catch(()=>{unavailable();return null;}).then(result=>{if(attempt===initialization&&!result)controllerPromise=null;return result;});
  controllerPromise=pending;return pending;
 }
 function resetPlayer(current){
  ++request;++initialization;cancelInitialization?.();
  controller=null;controllerPromise=null;
  try{current.destroy();}catch{}
  showUnavailable(choose(lang,'Playback failed. Retry or open the song in Spotify.','播放失败，请重试或在 Spotify 打开这首歌。'));
 }
 function pause(){
  ++request;clearTimeout(feedbackTimer);state.pause();sync();
  status.textContent=choose(lang,'Paused · choose a song to continue.','已暂停 · 选择歌曲继续收听。');
  try{controller?.pause();}catch{}
 }
 async function play(id,cueOnly=false){
  const track=TRACKS.find(t=>t.id===id);if(!track)return;
  const replay=state.snapshot().ended&&state.snapshot().selectedId===id;
  const ticket=++request;clearTimeout(feedbackTimer);state.select(id);
  if(cueOnly)state.pause();
  pinned=true;openDrawer(true);sync();
  status.textContent=cueOnly?choose(lang,`Selected · ${track.title}`,`已选中 · ${track.title}`):choose(lang,`Loading · ${track.title}`,`正在加载 · ${track.title}`);
  // Keep a ready controller's command in the original tap handler on Safari.
  const current=controller || await ensureController();
  if(!current||disposed||ticket!==request)return;
  const result=requestSpotifyPlayback(current,{loadedId,id,replay,cueOnly});
  if(ticket!==request)return;
  if(!result.ok){resetPlayer(current);return;}
  loadedId=result.loadedId;
  if(cueOnly)return;
  feedbackTimer=setTimeout(()=>{
   if(disposed||ticket!==request||!state.snapshot().pending)return;
   state.waitForUser();
   status.textContent=choose(lang,'Tap Play in the Spotify player below, or open the song in Spotify.','请点下方 Spotify 播放器的播放键，或在 Spotify 打开这首歌。');
  },3000);
 }
 on(trigger,'click',()=>{pinned=!pinned;openDrawer(pinned);});
 on(record,'pointerenter',event=>{if(event.pointerType==='mouse'){clearTimeout(closeTimer);openDrawer(true);}});
 on(music,'pointerenter',()=>clearTimeout(closeTimer));
 on(music,'pointerleave',()=>{if(!pinned&&!state.snapshot().playing&&!music.contains(document.activeElement))closeTimer=setTimeout(()=>openDrawer(false),350);});
 on(trigger,'focus',()=>{if(trigger.matches(':focus-visible'))openDrawer(true);});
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
 const openMusicRoute=()=>{if(/^#(?:life|personal)\/music$/.test(location.hash)){pinned=true;openDrawer(true);}};
 on(window,'hashchange',openMusicRoute);
 openMusicRoute();
 sync();
 return()=>{disposed=true;++request;++initialization;cancelInitialization?.();clearTimeout(closeTimer);clearTimeout(feedbackTimer);cleanup.forEach(remove=>remove());music.dataset.playing='false';record.dataset.playing='false';try{controller?.destroy();}catch{}};
}
