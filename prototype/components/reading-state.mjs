export function createReadingMemory(){
 const entries=new Map(),routes=new Map();
 return {
  save(entry,route,top){entries.set(entry,{route,top});routes.set(route,top);},
  restore({entry,route,anchor='',section='',work=false,collection=false}){
   const previous=entries.get(entry);
   if(previous?.route===route)return {top:previous.top};
   if(collection)return {top:0};
   if(work&&anchor&&anchor!==section)return {anchor};
   if(work)return {top:routes.get(route)||0};
   return anchor?{anchor}:{top:0};
  }
 };
}
