import { CategoryId } from '../types';

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortName: string;
  emoji: string;
  desc: string;
  accent: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'all', name: '全部菜谱', shortName: '全部', emoji: '🍽️', desc: '全品类362道精选食谱', accent: 'bg-orange-500' },
  { id: 'hubei', name: '湖北菜（荆楚风味）', shortName: '湖北菜', emoji: '🏮', desc: '130道正宗楚菜：鱼鲜龙虾、沔阳三蒸、铫子煨汤、恩施土家菜与武汉过早', accent: 'bg-red-600' },
  { id: 'diet', name: '健康减脂餐', shortName: '减脂餐', emoji: '🥗', desc: '完整收录OES低/中/高速营养食谱', accent: 'bg-emerald-500' },
  { id: 'noodle_bun', name: '包子饺子面点', shortName: '包子饺子面', emoji: '🥟', desc: '包子、水饺、馄饨、面条、蛋炒饭', accent: 'bg-amber-500' },
  { id: 'hotpot', name: '火锅干锅砂锅', shortName: '火锅干锅', emoji: '🍲', desc: '川渝火锅、铜锅涮肉、椰子鸡、麻辣香锅', accent: 'bg-red-500' },
  { id: 'sichuan_hunan', name: '川湘下饭菜', shortName: '川湘菜', emoji: '🌶️', desc: '麻辣鲜香、米饭杀手', accent: 'bg-rose-600' },
  { id: 'cantonese', name: '粤式清鲜菜', shortName: '粤菜', emoji: '🦐', desc: '清蒸白灼、原汁原味', accent: 'bg-teal-500' },
  { id: 'home_north_east', name: '北方江浙家常', shortName: '家常菜', emoji: '🥘', desc: '红烧肉、糖醋排骨、地三鲜、西红柿炒蛋', accent: 'bg-orange-600' },
  { id: 'soup_porridge', name: '汤羹与暖胃粥', shortName: '汤粥', emoji: '🥣', desc: '紫菜蛋花汤、排骨汤、小米粥、皮蛋粥', accent: 'bg-yellow-500' },
  { id: 'cold_braised', name: '凉拌与卤味', shortName: '凉菜卤味', emoji: '🥢', desc: '口水鸡、拍黄瓜、五香卤牛肉', accent: 'bg-lime-600' },
  { id: 'quick_fusion', name: '快手焖饭异国', shortName: '焖饭快手', emoji: '🍛', desc: '照烧鸡腿、咖喱饭、家庭麻辣烫、肥牛饭', accent: 'bg-indigo-500' },
];

export const MEAL_LABELS = {
  breakfast: { label: '早餐', emoji: '🌅', time: '07:00 - 09:00' },
  lunch: { label: '午餐', emoji: '☀️', time: '11:30 - 13:30' },
  dinner: { label: '晚餐', emoji: '🌙', time: '18:00 - 20:00' },
} as const;

export const DAY_NAMES = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

export const NUTRITION_GUIDE = {
  waterTargetMl: 1800,
  waterCups: 8,
  cupMl: 225,
  replacements: [
    {
      title: '蛋白质类替换选择',
      icon: '🥩',
      color: 'bg-rose-50 border-rose-200 text-rose-800',
      items: ['瘦牛肉', '鸭胸肉', '鳕鱼', '基围虾/虾仁', '瘦猪肉', '瘦羊肉', '瘦鹅肉', '鸡胸肉', '去皮鸡腿肉', '鸡蛋/鸡蛋白'],
      note: '同重量优质蛋白可自由互换，尽量去皮去肥油。',
    },
    {
      title: '蔬菜类替换选择',
      icon: '🥦',
      color: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      items: ['青瓜(黄瓜)', '韭菜', '生菜', '西兰花', '胡萝卜', '丝瓜', '花椰菜(菜花)', '甘蓝(包菜)', '油麦菜', '白菜心', '冬瓜', '苦瓜'],
      note: '绿叶菜与低淀粉瓜类可灵活替换，优先白灼、清炒或水煮。',
    },
    {
      title: '水果类替换选择',
      icon: '🥝',
      color: 'bg-amber-50 border-amber-200 text-amber-800',
      items: ['猕猴桃', '苹果', '现榨纯苹果汁', '车厘子', '橙子', '柑橘', '蓝莓', '圣女果'],
      note: '优先低 GI 水果，控制单次摄入在 1 个拳头大小以内。',
    },
  ],
  tips: [
    { icon: '💧', title: '每日饮水量', text: '每天喝 8-10 杯水，约 1800ml 以上；早餐前先喝 200ml 温水唤醒代谢。' },
    { icon: '✊', title: '拳头分量法则', text: '减脂期每份主食饭和菜约一个拳头大小；粥或汤的分量以普通饭碗一碗为准。' },
    { icon: '🫒', title: '少油健康烹饪', text: '尽量少油少盐；若自家烹饪，优先选用橄榄油、菜籽油等健康植物油。' },
    { icon: '🍎', title: '大体力消耗加餐', text: '工作中有大量体力消耗或运动日，可在两餐之间适当加吃一个苹果。' },
    { icon: '🍯', title: '低血压 / 低血糖', text: '平时可饮用温水泡红枣枸杞，或者适量喝一杯淡蜂蜜水缓解不适。' },
    { icon: '🫖', title: '经期女性呵护', text: '经期切忌过度节食，可以适当饮用一杯红糖水或吃 3-5 颗红枣补气血。' },
  ],
};
