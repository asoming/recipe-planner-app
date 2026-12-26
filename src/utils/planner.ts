import { DayPlan, MealType, Recipe, ShoppingItem } from '../types';
import { DAY_NAMES } from '../data/categories';
import { ALL_RECIPES, getRecipeById } from '../data/recipes';

export interface RandomPreferences {
  mode: 'all' | 'diet' | 'no_spicy' | 'quick' | 'hearty';
  includeHotpotWeekend: boolean;
  includeNoodleBun: boolean;
}

function pickRandom<T>(arr: T[], excludeIds: Set<string> = new Set()): T {
  const candidates = arr.filter((item: any) => !excludeIds.has(item.id));
  const pool = candidates.length > 0 ? candidates : arr;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function filterPoolByPreferences(
  recipes: Recipe[],
  mealType: MealType,
  prefs: RandomPreferences
): Recipe[] {
  let pool = recipes.filter((r) => r.mealTypes.includes(mealType));

  if (prefs.mode === 'diet') {
    const dietPool = pool.filter(
      (r) => r.category === 'diet' || r.tags.includes('减脂餐') || r.calories <= 330
    );
    if (dietPool.length >= 3) pool = dietPool;
  } else if (prefs.mode === 'no_spicy') {
    pool = pool.filter((r) => r.spicy === 0);
  } else if (prefs.mode === 'quick') {
    const fast = pool.filter((r) => r.timeMinutes <= 20);
    if (fast.length >= 3) pool = fast;
  } else if (prefs.mode === 'hearty') {
    const hearty = pool.filter((r) => r.category !== 'diet' || r.calories >= 320);
    if (hearty.length >= 3) pool = hearty;
  }

  if (!prefs.includeNoodleBun && mealType !== 'breakfast') {
    const noBun = pool.filter((r) => r.category !== 'noodle_bun');
    if (noBun.length >= 3) pool = noBun;
  }

  return pool.length > 0 ? pool : recipes.filter((r) => r.mealTypes.includes(mealType));
}

export function generateRandomDay(
  dayIndex: number,
  prefs: RandomPreferences,
  usedIds: Set<string> = new Set()
): DayPlan {
  const bPool = filterPoolByPreferences(ALL_RECIPES, 'breakfast', prefs);
  const lPool = filterPoolByPreferences(ALL_RECIPES, 'lunch', prefs);
  const dPool = filterPoolByPreferences(ALL_RECIPES, 'dinner', prefs);

  const b = pickRandom(bPool, usedIds);
  usedIds.add(b.id);

  // 午餐：若选主菜非一锅出/面点/火锅，可以配一道素菜或汤
  const lMain = pickRandom(lPool, usedIds);
  usedIds.add(lMain.id);
  const lunchIds = [lMain.id];

  const isSingleMeal = (r: Recipe) =>
    r.category === 'noodle_bun' || r.category === 'hotpot' || r.category === 'quick_fusion';

  if (!isSingleMeal(lMain)) {
    const sidePool = ALL_RECIPES.filter(
      (r) =>
        (r.category === 'soup_porridge' || r.tags.includes('素菜') || r.category === 'cold_braised') &&
        r.id !== lMain.id &&
        (prefs.mode === 'no_spicy' ? r.spicy === 0 : true)
    );
    if (sidePool.length > 0) {
      const side = pickRandom(sidePool, usedIds);
      lunchIds.push(side.id);
    }
  }

  // 晚餐：如果开启“周末安排火锅”且是周六(5)或周日(6)，优先抽一道火锅/干锅
  let dinnerIds: string[] = [];
  if (prefs.includeHotpotWeekend && (dayIndex === 5 || dayIndex === 6)) {
    const hpPool = ALL_RECIPES.filter(
      (r) =>
        r.category === 'hotpot' &&
        (prefs.mode === 'no_spicy' ? r.spicy === 0 : true)
    );
    if (hpPool.length > 0) {
      const hp = pickRandom(hpPool, usedIds);
      usedIds.add(hp.id);
      dinnerIds = [hp.id];
    }
  }

  if (dinnerIds.length === 0) {
    const dMain = pickRandom(dPool, usedIds);
    usedIds.add(dMain.id);
    dinnerIds = [dMain.id];
    if (!isSingleMeal(dMain)) {
      const sidePool = ALL_RECIPES.filter(
        (r) =>
          (r.category === 'soup_porridge' || r.tags.includes('素菜') || r.tags.includes('减脂餐')) &&
          r.mealTypes.includes('dinner') &&
          r.id !== dMain.id &&
          (prefs.mode === 'no_spicy' ? r.spicy === 0 : true)
      );
      if (sidePool.length > 0) {
        const side = pickRandom(sidePool, usedIds);
        dinnerIds.push(side.id);
      }
    }
  }

  return {
    dayIndex,
    dayLabel: DAY_NAMES[dayIndex],
    breakfast: [b.id],
    lunch: lunchIds,
    dinner: dinnerIds,
    note:
      prefs.includeHotpotWeekend && (dayIndex === 5 || dayIndex === 6)
        ? '周末随机加餐 · 安排锅物开心一下！'
        : '智能随机推荐 · 点击任意菜可单换或看做法',
  };
}

export function generateRandomWeek(prefs: RandomPreferences): DayPlan[] {
  const usedIds = new Set<string>();
  return DAY_NAMES.map((_, i) => generateRandomDay(i, prefs, usedIds));
}

export function rerollSingleMeal(
  mealType: MealType,
  currentIds: string[],
  prefs: RandomPreferences
): string[] {
  const pool = filterPoolByPreferences(ALL_RECIPES, mealType, prefs);
  const exclude = new Set(currentIds);
  const main = pickRandom(pool, exclude);
  if (mealType === 'breakfast') return [main.id];
  const isSingle =
    main.category === 'noodle_bun' || main.category === 'hotpot' || main.category === 'quick_fusion';
  if (isSingle) return [main.id];

  const sidePool = ALL_RECIPES.filter(
    (r) =>
      (r.category === 'soup_porridge' || r.tags.includes('素菜')) &&
      r.id !== main.id &&
      (prefs.mode === 'no_spicy' ? r.spicy === 0 : true)
  );
  if (sidePool.length === 0) return [main.id];
  return [main.id, pickRandom(sidePool, exclude).id];
}

export function buildShoppingListFromWeek(days: DayPlan[], prevCheckedMap: Record<string, boolean> = {}): ShoppingItem[] {
  const map = new Map<string, ShoppingItem>();

  for (const day of days) {
    const allIds = [...day.breakfast, ...day.lunch, ...day.dinner];
    for (const rid of allIds) {
      const recipe = getRecipeById(rid);
      if (!recipe) continue;
      for (const ing of recipe.ingredients) {
        if (ing.name === '清水' || ing.name === '温开水') continue;
        const key = `${ing.group}__${ing.name}`;
        const existing = map.get(key);
        if (existing) {
          existing.amounts.push(ing.amount);
        } else {
          map.set(key, {
            id: key,
            name: ing.name,
            amounts: [ing.amount],
            group: ing.group,
            checked: !!prevCheckedMap[key],
          });
        }
      }
    }
  }

  return Array.from(map.values());
}

export function calcDayCalories(day: DayPlan): number {
  const ids = [...day.breakfast, ...day.lunch, ...day.dinner];
  return ids.reduce((sum, id) => sum + (getRecipeById(id)?.calories ?? 0), 0);
}
