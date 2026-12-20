// The ink follows the subject of each illustration. The page owns the colour
// and typography, and only real cover portraits are carried into a section.
export const strokes={
 work:'swell', skills:'weave', experience:'timeline', projects:'ridge',
 education:'folio', sales:'steps', life:'silk', coffee:'steam', photography:'iris',
 travel:'flight', cooking:'swirl', music:'grooves', wellness:'breath', home:'bowl'
};
function chapter(route){
 if(route.page==='work')return route.project?'sales':route.section||'work';
 if(route.page==='life')return route.anchor||'life';
 return 'home';
}
export function passageFor(from,to){
 if(!from||!to||from.collection||to.collection)return null;
 const id=chapter(to),prior=chapter(from);
 if(!Object.hasOwn(strokes,id)||id===prior)return null;
 const reverse=id==='home',compact=!reverse&&prior!=='home';
 return {id,compact,reverse};
}
