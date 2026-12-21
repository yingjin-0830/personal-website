const workAnchors = new Set(['experience', 'real-estate', 'sales-marketing', 'projects', 'data-analytics', 'skills', 'education', 'sunlight', 'kuaishou', 'deloitte', 'accenture']);
const lifeAnchors = new Set(['wellness', 'cooking', 'travel', 'coffee', 'music', 'photography']);
const workSections = new Set(['skills','experience','projects','education']);
const owningSection = anchor => workSections.has(anchor) ? anchor : anchor === 'data-analytics' ? 'skills' : 'experience';
export function parseRoute(hash = '') {
  const parts = String(hash).replace(/^#\/?/, '').split('/').filter(Boolean);
  const page = parts[0] === 'professional' ? 'work' : parts[0] === 'personal' ? 'life' : parts[0];
  if (page === 'work') {
    if(parts.length===3 && parts[1]==='projects' && parts[2]==='sales-tracking') return {page,anchor:'',collection:false,project:'sales-tracking'};
    if(parts.length===3 && parts[1]==='projects' && parts[2]==='hillstrom') return {page,anchor:'hillstrom',collection:false,section:'projects'};
    const anchor = parts[1] === 'work' ? 'experience' : parts.length <= 2 && workAnchors.has(parts[1]) ? parts[1] : '';
    return { page, anchor, collection: false, ...(anchor ? {section:owningSection(anchor)} : {}) };
  }
  if (page === 'life') return { page, anchor: lifeAnchors.has(parts[1]) ? parts[1] : '', collection: parts[1] === 'travel' && parts[2] === 'collection' };
  return { page: 'home', anchor: '', collection: false };
}
export function routeKey(route) { return `${route.page}${route.collection ? '/collection' : route.project ? '/projects/'+route.project : route.section ? '/'+route.section : ''}`; }
