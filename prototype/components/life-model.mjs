export function playlistEmbedUrl(input) {
 try {
  const url=new URL(input);
  const match=url.pathname.match(/^\/playlist\/([a-zA-Z0-9]{22})\/?$/);
  if(url.protocol!=='https:' || url.hostname!=='open.spotify.com' || url.port || !match) return null;
  return `https://open.spotify.com/embed/playlist/${match[1]}?theme=0`;
 } catch { return null; }
}
export function carouselState({scrollLeft=0,itemWidth=1,gap=0,viewportWidth=0,itemCount=0,scrollWidth}={}) {
 const count=Math.max(0,Math.floor(Number.isFinite(itemCount)?itemCount:0));
 const step=Math.max(1,(Number.isFinite(itemWidth)?itemWidth:1)+(Number.isFinite(gap)?gap:0));
 const contentWidth=Number.isFinite(scrollWidth)?scrollWidth:count*step-gap;
 const max=Math.max(0,contentWidth-Math.max(0,viewportWidth));
 const left=Math.max(0,Math.min(max,Number.isFinite(scrollLeft)?scrollLeft:0));
 const index=count ? Math.min(count-1,Math.max(0,Math.round(left/step))) : 0;
 return {index,count,previous:left>1,next:max-left>1,maxScroll:max};
}
export function isSpotifyPlaying(event) {
 const data=event?.data;
 return Boolean(validSpotifyPlayback(data)&&data.isPaused===false&&data.isBuffering===false&&!spotifyPlaybackEnded(data));
}
function spotifyPlaybackEnded(data){return Number.isFinite(data?.duration)&&data.duration>0&&Number.isFinite(data.position)&&data.position>=data.duration;}
function validSpotifyPlayback(data){return data&&typeof data.isPaused==='boolean'&&typeof data.isBuffering==='boolean'&&Number.isFinite(data.position)&&data.position>=0&&(data.duration===undefined||(Number.isFinite(data.duration)&&data.duration>=0));}
const spotifyTrackId=value=>String(value||'').match(/(?:spotify:track:|open\.spotify\.com\/track\/)([A-Za-z0-9]{22})/)?.[1];

export function createReceiptDrag() {
 let press=null,moved=false;
 return {
  start(event,scrollLeft) {
   // Every fresh gesture, including touch/pen, ends mouse-click suppression.
   press=null;moved=false;
   if(event.pointerType!=='mouse'||event.button!==0)return false;
   press={id:event.pointerId,x:event.clientX,left:scrollLeft};return true;
  },
  move(event) {
   if(!press||event.pointerId!==press.id)return null;
   if(!(event.buttons&1)){press=null;return {dragging:false};}
   const delta=event.clientX-press.x;
   const started=!moved&&Math.abs(delta)>7;
   if(started)moved=true;
   return moved?{dragging:true,started,pointerId:event.pointerId,scrollLeft:press.left-delta}:null;
  },
  end(){press=null;},
  suppressClick(detail){return moved&&detail!==0;}
 };
}

export function createMusicPlaybackState(tracks) {
 const ids=new Set(tracks.map(track=>track.id));
 let selectedId=tracks[0]?.id??null,progress=0,playing=false,pending=false,ended=false,stopRequested=false,pauseAcknowledged=false;
 return {
  select(id){if(!ids.has(id))return false;if(selectedId!==id||ended)progress=0;selectedId=id;playing=false;pending=true;ended=false;stopRequested=false;pauseAcknowledged=false;return true;},
  pause(){playing=false;pending=false;stopRequested=true;pauseAcknowledged=false;},
  waitForUser(){pending=false;},
  fail(){playing=false;pending=false;ended=false;stopRequested=true;pauseAcknowledged=false;},
  started(event){
   if(spotifyTrackId(event?.data?.playingURI)!==selectedId)return false;
   if(ended)progress=0;
   playing=false;pending=true;ended=false;stopRequested=false;pauseAcknowledged=false;return true;
  },
  update(event){
   const data=event?.data;
   if(!validSpotifyPlayback(data))return;
   const id=spotifyTrackId(data.playingURI);
   if(data.playingURI&&!id)return;
   if(id&&!ids.has(id))return;
   if(!id&&!data.isPaused)return;
   // The single-track embed can only change tracks through select(). Late
   // events from a replaced entity must never overwrite the user's choice.
   if(id&&id!==selectedId)return;
   if(spotifyPlaybackEnded(data)){progress=1;ended=true;playing=false;pending=false;return;}
   // End is terminal until a user selection or a provider playback_started event.
   if(ended)return;
   if(stopRequested){
    if(data.isPaused){pauseAcknowledged=true;return;}
    if(!pauseAcknowledged)return;
    stopRequested=false;pauseAcknowledged=false;
   }
   playing=isSpotifyPlaying(event);if(playing){pending=false;if(data.duration>0)progress=data.position/data.duration;}
  },
  snapshot(){return {selectedId,playing,pending,ended,progress};}
 };
}
