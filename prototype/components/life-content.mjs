import {PERSONAL_PHOTOS} from '../assets/personal-photos/foods-drinks/catalog.mjs?v=18.2-strawberry-bar';
// Photography and the Oura project are based on materials supplied by Ying.
export const words = (en, zh) => ({ en, zh });
export const local = (value, language = 'en') => value && typeof value === 'object' && 'en' in value ? value[language === 'zh' ? 'zh' : 'en'] : value;
export const SPOTIFY_PLAYLIST = 'https://open.spotify.com/playlist/2CTFMXgaDFbYEtfuEjBd1k';
function photoItem(id,photoId,overrides={}) {
 const photo=PERSONAL_PHOTOS[photoId];
 return {id,sourceId:photoId,title:photo.title,caption:photo.caption,image:photo.image,
  width:photo.width,height:photo.height,sample:false,photoNote:photo.aiEdited?words('My photo · AI-assisted edit','我的作品照 · AI 辅助轻修'):words('My photo','我的作品照'),
  ticketImage:photo.ticketImage,ticketWidth:photo.ticketWidth,ticketHeight:photo.ticketHeight,
  cutout:!!photo.ticketImage,sections:[],...overrides};
}
export const COFFEE_ITEMS = [
 photoItem('tiramisu-latte','P12',{caption:words('Liquid tiramisu!','液体版提拉米苏！')}),
 photoItem('coconut-latte','P03'),
 photoItem('matcha-coconut-water','P04',{title:words('Matcha Coconut Water','抹茶椰子水')}),
 photoItem('matcha-latte','P09',{title:words('Matcha Latte','抹茶拿铁'),caption:words('With avocado & fried egg toast.','搭配牛油果煎蛋吐司。')}),
 photoItem('strawberry-matcha-latte','P23'),
 photoItem('pomelo-garden','P13',{ticketBrand:"Ying's Bar"}),
 photoItem('pineapple-breeze','P14',{ticketBrand:"Ying's Bar"})
];
export const ROLLS=[words('Mountain & sea','山海'),words('City streets','街巷'),words('Light studies','光影')];
const frame=(id,width,height,title,caption,place='')=>{
 const src=`assets/personal-photos/field-notes/${id}`;
 return {id,title,caption,width,height,place,image:src+'.webp',thumb:src+'-thumb.webp',sample:false};
};
export const PHOTO_ITEMS = [
 frame('5296',1800,1200,words('Facing the sea','面朝大海'),words('Palm trees and two empty benches above the breaking waves.','棕榈树下，两排空长椅对着翻白的海浪。')),
 frame('7182',1800,1350,words('At the waterline','湖畔花开'),words('Wildflowers, a still lake and a hillside disappearing into mist.','野花贴着湖面，山坡慢慢隐入雾里。')),
 frame('8224',1350,1800,words('Across the blue','水天之间'),words('A white wall curves along the shore below a band of blue.','远岸把蓝色分成两半，白色矮墙绕过水边。')),
 frame('7180',1350,1800,words('A silver edge','一弯碎银'),words('Sunlight catches the curve of a small beach. Sailboats wait offshore.','光沿着沙滩拐了个弯，帆船停在不远处。')),
 frame('7094',1800,1350,words('Above the pines','松林之上'),words('Yellow flowers scatter across a meadow below the cloud line.','云压低了山脊，草甸上散落着黄色的花。')),
 frame('0187',1800,1200,words('The other shore','水的那一边'),words('A small boat passes the houses under a canopy of evergreens.','常青树枝垂下来，一艘小船驶过对岸的房子。')),
 frame('4908',1200,1800,words('One way','单行道'),words('New York · A row of traffic lights and one golden tree between the towers.','纽约 · 楼宇间，一排信号灯和一棵金黄的树。'),'newyork'),
 frame('6272',1350,1800,words('Under the eaves','飞檐之下'),words('Birds cross the sky above a tower as traffic circles its base.','车流绕过城楼，几只鸟掠过檐角。')),
 frame('0180',1200,1800,words('Seattle in daylight','日光里的西雅图'),words('Seattle · The Space Needle framed by soft green leaves.','西雅图 · 从虚焦的绿叶间望向太空针塔。'),'seattle'),
 frame('3525',1269,1800,words('A street opens up','街的尽头'),words('Hanging lights lead the eye to a strip of mountains between two buildings.','沿着一串悬灯望过去，两栋楼之间露出一段山。')),
 frame('8295',1350,1800,words('The last sun','余晖'),words('The path falls into shade while the building still holds the light.','路已经暗了，远处的楼还留着最后一点阳光。')),
 frame('0041',1800,1200,words('Seattle after dusk','西雅图入夜'),words('Seattle · One red light above the Space Needle in a blue sky.','西雅图 · 蓝调时刻，太空针塔顶端亮起一盏红灯。'),'seattle'),
 frame('4851',1350,1800,words('An extra bouquet','另一束花'),words('A bottle, a handful of flowers and their shadow on the wall.','一只玻璃瓶，一小束花，墙上又多了一束。')),
 frame('1049',1800,1350,words('Long shadows','长影'),words('Afternoon shadows stretch across a path lined with autumn trees.','秋树夹道，影子横过小路。')),
 frame('0839',1350,1800,words('Window seat','靠窗的位置'),words('The wing of a plane meets a thin line of light above the clouds.','舷窗外，机翼伸向云层上的一线微光。')),
 frame('3805',1800,1350,words('A sliver of sky','暮色一线'),words('The last ribbon of sunset is framed by a dark roof.','屋顶下，天边只剩一线晚霞。'))
];
export const DISHES = [
 photoItem('beef-noodles','P06'),
 photoItem('avocado-shrimp-toasts','P01'),
 photoItem('strawberry-sandwich','P02'),
 photoItem('avocado-egg-sandwich','P04',{title:words('Avocado & Fried Egg Sandwich','牛油果煎蛋三明治')}),
 photoItem('egg-tarts','P05'),
 photoItem('homemade-tiramisu','P07'),
 photoItem('avocado-egg-toast','P09',{shortTitle:words('Avocado & Fried Egg Toast','牛油果煎蛋吐司')}),
 photoItem('pickled-mustard-fish','P10'),
 photoItem('cumin-lamb-chops','P11')
];
export const NOTEBOOK = [
 {id:'nutrition',title:words('Nutrition notes','营养手记'),short:words('Nourish','关注营养'),lead:words('I’m interested in nutrition, health and everyday food choices.','我会关注营养健康，以及日常饮食的选择。'),sections:[{title:words('An everyday curiosity','日常里的好奇'),text:words('I like learning more about nutrition and how looking after myself fits into everyday life.','我喜欢学习营养相关的知识，了解如何在日常生活中更好地照顾自己。')},{title:words('A place for questions','把问题留下'),text:words('This notebook holds questions, observations and things I’m learning about food and health.','这本手记，用来留下关于食物与健康的问题、观察与学习心得。')}]},
 {id:'health-data',title:words('Health, through data','用数据观察健康'),short:words('Observe','数据观察'),lead:words('I analyse health data to look for patterns and ask better questions.','我会做健康数据分析，从数据里寻找规律，也提出新的问题。'),sections:[{title:words('A curious, analytical mind','好奇，也重视分析'),text:words('Health is another area where I bring my interest in data: organizing observations, exploring patterns and thinking about what they can tell me.','健康也是我运用数据兴趣的领域：整理观察、探索规律，再思考这些信息能说明什么。')},{title:words('What I keep here','在这里记录'),text:words('Questions, methods and reflections from my own exploration of health data. No example chart is presented as a real personal health result.','记录自己探索健康数据时的问题、方法与思考。示意图不会被当作真实的个人健康结果。')}]},
 {id:'future',title:words('A possible future in nutrition','探索营养领域的未来'),short:words('Explore','未来方向'),lead:words('I’m considering becoming a nutritionist in the future.','未来，我也在考虑成为一名营养师。'),sections:[{title:words('A direction I’m exploring','正在探索的方向'),text:words('My interest in nutrition and health data makes me curious about a future in nutrition. It is a possibility I’m considering as I keep learning.','对营养与健康数据的兴趣，让我开始思考在营养领域发展的可能。这是我一边学习、一边考虑的未来方向。')}]}
];
export const LIFE_CHAPTERS = [
 {id:'coffee',title:words('Coffee & Drinks','咖啡与饮品'),label:words('Small experiments','日常里的小实验'),lead:words('A little curiosity, in a glass.','把一点好奇，装进杯子里。'),text:words('Coffee, matcha, homemade cocktails, and a little café dream.','咖啡、抹茶、手作鸡尾酒，也保留着未来开一家小咖啡馆的愿望。')},
 {id:'photography',title:words('Photography','摄影'),label:words('A way of seeing','观看的方式'),lead:words('A little more attention to the ordinary.','多看一眼平凡的日常。'),text:words('Light, details, and the small things that catch my eye.','光、细节，以及那些让我停下目光的小事。')},
 {id:'travel',title:words('Travel','旅行'),label:words('Places, kept','留下走过的地方'),lead:words('Every place leaves a little something.','每一站，留一枚。'),text:words('Read ten thousand books, travel ten thousand miles. A small map of memories, one magnet at a time.','读万卷书，行万里路。用一枚枚冰箱贴，慢慢收集一张记忆地图。')},
 {id:'cooking',title:words('Cooking','料理'),label:words('Everyday creativity','日常创造力'),lead:words('A little creativity, served at home.','把一点创造力，端上餐桌。'),text:words('Working with ingredients and making something by hand is one way I unwind.','接触食材、亲手做一道料理，也是我放松的一种方式。')},
 {id:'music',title:words('Music','音乐'),label:words('A different rhythm','换一种节奏'),lead:words('A soundtrack for ordinary days.','给日常一点旋律。'),text:words('Some songs change the feeling of a moment. Here is a little of my listening world.','有些歌，能改变一个瞬间的感觉。这是我的一小片音乐世界。')},
 {id:'wellness',title:words('Wellness','身心健康'),label:words('Body, mind & curiosity','身心与好奇'),lead:words('I built a private dashboard with Oura Ring and Muse to make sense of my mornings.','我把 Oura Ring 连上 AI 助手 Muse，做了一个读懂自己每天状态的私人看板。'),text:words('I’m curious about nutrition, and I’m still learning how to read my own data. Some mornings I want to ask how I feel before I look at a number.','我对营养感兴趣，也在慢慢学着读懂自己的数据。有些早晨，我想先问问自己的感受，再看分数。毕竟，健康不是一场每天都要考高分的考试。')}
];
export function getLifeItem(kind,id,language='en') {
 const groups={coffee:COFFEE_ITEMS,photography:PHOTO_ITEMS,cooking:DISHES,wellness:NOTEBOOK};
 const item=Object.hasOwn(groups,kind)?groups[kind].find(entry=>entry.id===id):null;
 if(!item) return null;
 return Object.fromEntries(Object.entries(item).map(([key,value])=>[key,key==='sections'?value.map(section=>({title:local(section.title,language),text:local(section.text,language)})):local(value,language)]));
}
