const test=require('node:test');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const model=import(pathToFileURL(path.join(__dirname,'../components/life-model.mjs')).href);
const tracks=[{id:'4PTG3Z6ehGkBFwjybzWkR8'},{id:'7iixxRXIdDINykF35fFEYU'}];
const event=(id,isPaused,position=1200,isBuffering=false)=>({data:{playingURI:`spotify:track:${id}`,isPaused,isBuffering,position}});
test('music waits for real playback before starting and follows pause/resume',async()=>{
 const {createMusicPlaybackState}=await model;const state=createMusicPlaybackState(tracks);
 assert.equal(state.snapshot().playing,false);
 state.select(tracks[0].id);assert.equal(state.snapshot().playing,false);
 state.update(event(tracks[0].id,true,0));assert.equal(state.snapshot().playing,false);
 state.update(event(tracks[0].id,false));assert.equal(state.snapshot().playing,true);
 state.update(event(tracks[0].id,true));assert.equal(state.snapshot().playing,false);
 state.update(event(tracks[0].id,false,2000));assert.equal(state.snapshot().playing,true);
});
test('a stale previous-song event cannot rotate the disc during a new selection',async()=>{
 const {createMusicPlaybackState}=await model;const state=createMusicPlaybackState(tracks);
 state.update(event(tracks[0].id,false));state.select(tracks[1].id);
 state.update(event(tracks[0].id,false));assert.equal(state.snapshot().playing,false);
 assert.equal(state.snapshot().selectedId,tracks[1].id);
 state.update(event(tracks[1].id,false,0,true));assert.equal(state.snapshot().playing,false);
 state.update(event(tracks[1].id,true,0,true));
 state.update(event(tracks[0].id,false));
 assert.equal(state.snapshot().selectedId,tracks[1].id);
 assert.equal(state.snapshot().playing,false);
 state.update(event(tracks[1].id,false,1000));assert.equal(state.snapshot().playing,true);
 state.update(event(tracks[0].id,false));
 assert.equal(state.snapshot().selectedId,tracks[1].id);
});
test('invalid selection and malformed playback never manufacture a playing state',async()=>{
 const {createMusicPlaybackState}=await model;const state=createMusicPlaybackState(tracks);
 assert.equal(state.select('not-a-song'),false);
 for(const input of [null,{}, {data:{isPaused:false,position:NaN}},{data:{isPaused:false}},{data:{isPaused:false,position:100,playingURI:'spotify:track:outside'}}])state.update(input);
 assert.equal(state.snapshot().playing,false);
});

test('the captured Spotify preview endpoint ends playback even when isPaused remains false',async()=>{
 const {createMusicPlaybackState,isSpotifyPlaying}=await model;const state=createMusicPlaybackState(tracks);
 state.select(tracks[0].id);state.update(event(tracks[0].id,false,28569));
 const ending={data:{playingURI:`spotify:track:${tracks[0].id}`,isPaused:false,isBuffering:false,position:29713,duration:29713}};
 assert.equal(isSpotifyPlaying(ending),false);
 state.update(ending);
 assert.equal(state.snapshot().playing,false);assert.equal(state.snapshot().pending,false);assert.equal(state.snapshot().ended,true);
 state.select(tracks[0].id);assert.equal(state.snapshot().ended,false);
 state.update({...event(tracks[0].id,false,0),data:{...event(tracks[0].id,false,0).data,duration:29713}});
 assert.equal(state.snapshot().playing,true);
});
test('zero duration is loading metadata, and a foreign ending cannot stop the selected song',async()=>{
 const {createMusicPlaybackState}=await model;const state=createMusicPlaybackState(tracks);
 state.update({...event(tracks[0].id,false,0),data:{...event(tracks[0].id,false,0).data,duration:0}});
 assert.equal(state.snapshot().ended,false);
 state.update({...event(tracks[1].id,false,100),data:{...event(tracks[1].id,false,100).data,duration:100}});
 assert.equal(state.snapshot().playing,true);assert.equal(state.snapshot().ended,false);
});
test('explicit pause and failure settle state without waiting for another provider callback',async()=>{
 const {createMusicPlaybackState}=await model;const state=createMusicPlaybackState(tracks);
 state.update(event(tracks[0].id,false));state.pause();
 assert.equal(state.snapshot().playing,false);assert.equal(state.snapshot().pending,false);
 state.select(tracks[1].id);state.fail();
 assert.equal(state.snapshot().playing,false);assert.equal(state.snapshot().pending,false);
 assert.equal(state.snapshot().selectedId,tracks[1].id);
});

test('delayed progress cannot undo explicit pause or a completed preview; confirmed provider replay can restart',async()=>{
 const {createMusicPlaybackState}=await model;const state=createMusicPlaybackState(tracks),id=tracks[0].id;
 state.update(event(id,false,28400));state.pause();state.update(event(id,false,28401));assert.equal(state.snapshot().playing,false);
 state.update(event(id,true,28420));state.update(event(id,false,28430));assert.equal(state.snapshot().playing,true,'In-embed resume after a pause acknowledgement remains supported');
 state.update({data:{...event(id,false,29713).data,duration:29713}});state.update(event(id,false,28700));
 assert.equal(state.snapshot().playing,false);assert.equal(state.snapshot().ended,true);
 state.started({data:{playingURI:`spotify:track:${id}`}});assert.equal(state.snapshot().playing,false);
 state.update({data:{...event(id,false,0).data,duration:29713}});assert.equal(state.snapshot().playing,true);
});
test('negative positions and malformed buffering/duration data cannot manufacture playback',async()=>{
 const {createMusicPlaybackState,isSpotifyPlaying}=await model;
 for(const change of [{position:-4},{isBuffering:'false'},{duration:NaN},{duration:-10}]){
  const state=createMusicPlaybackState(tracks),bad={data:{...event(tracks[0].id,false).data,...change}};
  state.update(bad);assert.equal(state.snapshot().playing,false);
 }
 assert.equal(isSpotifyPlaying({data:{isPaused:false,isBuffering:false,position:-1}}),false);
});
