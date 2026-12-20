// Share one official API request; a failed/timed-out request must remain retryable.
export function createSpotifyApiLoader(host,schedule=setTimeout,cancel=clearTimeout){
 let api=null,inFlight=null;
 return {load(){
  if(api)return Promise.resolve(api);
  if(inFlight)return inFlight;
  let resolve;const request=new Promise(done=>resolve=done);inFlight=request;
  const script=host.document.createElement('script'),previous=host.onSpotifyIframeApiReady;
  let settled=false,timer=0;
  const finish=value=>{
   if(settled)return;settled=true;cancel(timer);script.onerror=null;script.remove();
   if(host.onSpotifyIframeApiReady===ready)host.onSpotifyIframeApiReady=previous;
   if(value)api=value;inFlight=null;resolve(value);
  };
  const ready=value=>{if(settled)return;finish(value);if(typeof previous==='function')previous(value);};
  host.onSpotifyIframeApiReady=ready;
  script.src='https://open.spotify.com/embed/iframe-api/v1';script.async=true;
  script.onerror=()=>finish(null);timer=schedule(()=>finish(null),10000);
  host.document.head.append(script);return request;
 }};
}
// Commit the entity only after the whole command succeeds; never play an old
// entity after a failed load. The caller owns the recovery UI and controller.
export function requestSpotifyPlayback(controller,{loadedId,id,replay=false,cueOnly=false}){
 try{
  if(loadedId!==id){controller.pause();controller.loadEntity(`https://open.spotify.com/track/${id}?theme=0`);}
  if(!cueOnly){
    if(replay&&typeof controller.restart==='function')controller.restart();else controller.play();
  }
  return {ok:true,loadedId:id};
 }catch{return {ok:false,loadedId};}
}
