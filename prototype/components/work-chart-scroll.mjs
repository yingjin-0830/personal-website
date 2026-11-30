// Keep navigation inside the chart; never scroll the document to expose a month.
export function chartScrollPosition(saved,{width,total},target=null){
 let left=Number.isFinite(saved)?saved:0;
 if(target){if(target.left<0)left+=target.left;else if(target.left+target.width>width)left+=target.left+target.width-width;}
 return Math.max(0,Math.min(Math.max(0,total-width),left));
}
