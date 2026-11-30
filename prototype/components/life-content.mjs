import {PERSONAL_PHOTOS} from '../assets/personal-photos/foods-drinks/catalog.mjs?v=18.2-strawberry-bar';
// Personal statements come from Ying; image studies and recipe cards are labelled samples.
export const words = (en, zh) => ({ en, zh });
export const local = (value, language = 'en') => value && typeof value === 'object' && 'en' in value ? value[language === 'zh' ? 'zh' : 'en'] : value;
export const SPOTIFY_PLAYLIST = 'https://open.spotify.com/playlist/2CTFMXgaDFbYEtfuEjBd1k';
const asset = name => `assets/life-objects/${name}.webp`;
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
export const PHOTO_ITEMS = [
 {id:'city-light',title:words('Afternoon light','午后的光'),image:asset('city-light'),caption:words('Light across a quiet street.','光落在安静的街道上。'),sample:true},
 {id:'coffee-light',title:words('A small ritual','一个小仪式'),image:asset('coffee-latte'),caption:words('Texture, light and the everyday.','质地、光线与日常。'),sample:true},
 {id:'slow-pour',title:words('A moment, held','留住一个瞬间'),image:asset('coffee-pourover'),caption:words('A study of glass and warm light.','玻璃与暖光的影像习作。'),sample:true},
 {id:'table',title:words('At the table','餐桌旁'),image:asset('beef-noodles'),caption:words('The details that make a meal.','一餐饭里的细节。'),sample:true},
 {id:'over-ice',title:words('Through the glass','透过玻璃'),image:asset('coffee-iced'),caption:words('Small shapes, a different perspective.','小小的形状，换一种视角。'),sample:true},
 {id:'collection',title:words('Places, collected','收集走过的地方'),image:'assets/magnet-board.jpeg',caption:words('My original magnet-board photograph.','我的原始冰箱贴收藏照片。'),sample:false}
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
 {id:'travel',title:words('Travel','旅行'),label:words('Places, kept','留下走过的地方'),lead:words('Every place leaves a little something.','每个地方，都留下一点什么。'),text:words('Read ten thousand books, travel ten thousand miles. A small map of memories, one magnet at a time.','读万卷书，行万里路。用一枚枚冰箱贴，慢慢收集一张记忆地图。')},
 {id:'cooking',title:words('Cooking','料理'),label:words('Everyday creativity','日常创造力'),lead:words('A little creativity, served at home.','把一点创造力，端上餐桌。'),text:words('Working with ingredients and making something by hand is one way I unwind.','接触食材、亲手做一道料理，也是我放松的一种方式。')},
 {id:'music',title:words('Music','音乐'),label:words('A different rhythm','换一种节奏'),lead:words('A soundtrack for ordinary days.','给日常一点旋律。'),text:words('Some songs change the feeling of a moment. Here is a little of my listening world.','有些歌，能改变一个瞬间的感觉。这是我的一小片音乐世界。')},
 {id:'wellness',title:words('Wellness','身心健康'),label:words('Body, mind & curiosity','身心与好奇'),lead:words('Curious about nutrition. Guided by data.','关注营养，用数据探索健康。'),text:words('I analyse health data and am exploring the possibility of becoming a nutritionist.','我会做健康数据分析，也在探索未来成为营养师的可能。')}
];
export function getLifeItem(kind,id,language='en') {
 const groups={coffee:COFFEE_ITEMS,photography:PHOTO_ITEMS,cooking:DISHES,wellness:NOTEBOOK};
 const item=Object.hasOwn(groups,kind)?groups[kind].find(entry=>entry.id===id):null;
 if(!item) return null;
 return Object.fromEntries(Object.entries(item).map(([key,value])=>[key,key==='sections'?value.map(section=>({title:local(section.title,language),text:local(section.text,language)})):local(value,language)]));
}
