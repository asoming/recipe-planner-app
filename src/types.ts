export type CategoryId =
  | 'all'
  | 'hubei'
  | 'diet'
  | 'noodle_bun'
  | 'hotpot'
  | 'sichuan_hunan'
  | 'cantonese'
  | 'home_north_east'
  | 'soup_porridge'
  | 'cold_braised'
  | 'quick_fusion';

export type MealType = 'breakfast' | 'lunch' | 'dinner';

export interface IngredientItem {
  name: string;
  amount: string;
  group: '肉禽海鲜' | '蔬菜水果' | '主食面点' | '蛋奶豆品' | '调料干货';
}

export interface Recipe {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  mealTypes: MealType[];
  image: string; // 本地实物图路径 ./images/dishes/xxx.jpg
  imageQuery: string; // 联网搜图关键词
  calories: number; // 千卡/份
  timeMinutes: number;
  difficulty: '新手' | '家常' | '进阶';
  spicy: 0 | 1 | 2 | 3; // 0不辣 1微辣 2中辣 3重辣
  tags: string[];
  description: string;
  ingredients: IngredientItem[];
  steps: string[];
  tips: string;
  fromImagePlan?: boolean; // 是否来自用户提供的《健康营养食谱》长图
}

export interface DayPlan {
  dayIndex: number; // 0=周一 ... 6=周日
  dayLabel: string;
  breakfast: string[]; // recipe ids
  lunch: string[];
  dinner: string[];
  note?: string;
}

export interface WeeklyPlanTemplate {
  id: string;
  name: string;
  badge: string;
  subtitle: string;
  color: string;
  isFromUserImage?: boolean;
  days: DayPlan[];
}

export interface ShoppingItem {
  id: string;
  name: string;
  amounts: string[];
  group: '肉禽海鲜' | '蔬菜水果' | '主食面点' | '蛋奶豆品' | '调料干货';
  checked: boolean;
  custom?: boolean;
}
