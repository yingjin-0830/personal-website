import {mountDashboard} from './work-dashboard.js?v=16.5-visual-balance';
import {mountWorkNavigation} from './work-navigation.js?v=16.5-visual-balance';
export function mountWork(root,language='en',snapshot=[],previousNavigation=null){
 const dashboard=mountDashboard(root,language,snapshot),navigation=mountWorkNavigation(root,previousNavigation);
 const dispose=()=>{dashboard();navigation();};dispose.snapshot=dashboard.snapshot;return dispose;
}
