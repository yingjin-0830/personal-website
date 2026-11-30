const test=require('node:test');const assert=require('node:assert/strict');const path=require('node:path');const {pathToFileURL}=require('node:url');
const moduleAt=()=>import(pathToFileURL(path.join(__dirname,'../components/spotify-api.mjs')).href);
function harness(){const scripts=[],timers=new Map();let tick=0;const host={document:{createElement:()=>({remove(){this.removed=true}}),head:{append(script){scripts.push(script)}}}};return {host,scripts,schedule(fn){timers.set(++tick,fn);return tick},cancel(id){timers.delete(id)},timeout(){for(const fn of [...timers.values()])fn()}}}
test('concurrent Spotify API requests share one script, failed loading can retry, and success is cached',async()=>{
 const {createSpotifyApiLoader}=await moduleAt();const h=harness(),loader=createSpotifyApiLoader(h.host,h.schedule,h.cancel);
 const a=loader.load(),b=loader.load();assert.equal(h.scripts.length,1);assert.equal(a,b);
 h.scripts[0].onerror();assert.equal(await a,null);assert.equal(h.scripts[0].removed,true);
 const retry=loader.load();assert.equal(h.scripts.length,2);const api={createController(){}};h.host.onSpotifyIframeApiReady(api);
 assert.equal(await retry,api);assert.equal(await loader.load(),api);assert.equal(h.scripts.length,2);
});
test('a timed-out API request settles once and a later request can initialize independently',async()=>{
 const {createSpotifyApiLoader}=await moduleAt();const h=harness(),loader=createSpotifyApiLoader(h.host,h.schedule,h.cancel);
 const first=loader.load(),late=h.host.onSpotifyIframeApiReady;h.timeout();assert.equal(await first,null);
 const second=loader.load();late({stale:true});let settled=false;second.then(()=>settled=true);await Promise.resolve();assert.equal(settled,false);
 const api={fresh:true};h.host.onSpotifyIframeApiReady(api);assert.equal(await second,api);
});

test('a throwing controller switch never commits a new loaded ID or plays the previous entity on retry',async()=>{
 const {requestSpotifyPlayback}=await moduleAt();const calls=[];let fail=true;
 const controller={pause(){calls.push('pause')},loadEntity(uri){calls.push(uri);if(fail){fail=false;throw Error('Load failed')}},play(){calls.push('play')}};
 let loadedId='old';const first=requestSpotifyPlayback(controller,{loadedId,id:'new'});
 assert.equal(first.ok,false);assert.equal(first.loadedId,'old');assert.ok(!calls.includes('play'));
 const retry=requestSpotifyPlayback(controller,{loadedId:first.loadedId,id:'new'});assert.equal(retry.ok,true);loadedId=retry.loadedId;
 assert.equal(loadedId,'new');assert.equal(calls.filter(x=>String(x).includes('/track/new')).length,2);assert.equal(calls.at(-1),'play');
 const brokenPause={pause(){throw Error('Pause failed')},loadEntity(){assert.fail('Do not load after a failed pause')},play(){assert.fail('Do not play after failure')}};
 assert.equal(requestSpotifyPlayback(brokenPause,{loadedId:'old',id:'new'}).ok,false);
});
