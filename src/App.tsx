import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, CalendarDays, HeartPulse, ShoppingBasket } from 'lucide-react';
import { DayPlan, MealType, Recipe, ShoppingItem, WeeklyPlanTemplate } from './types';
import { ALL_RECIPES } from './data/recipes';
import { WEEKLY_PLAN_TEMPLATES } from './data/weeklyPlans';
import { DAY_NAMES, MEAL_LABELS } from './data/categories';
import {
  buildShoppingListFromWeek,
  generateRandomDay,
  generateRandomWeek,
  RandomPreferences,
  rerollSingleMeal,
} from './utils/planner';
import { RecipesTab } from './components/RecipesTab';
import { WeeklyPlanTab } from './components/WeeklyPlanTab';
import { ShoppingListTab } from './components/ShoppingListTab';
import { NutritionTab } from './components/NutritionTab';
import { RecipeDetailModal } from './components/RecipeDetailModal';

type TabKey = 'recipes' | 'plan' | 'shopping' | 'nutrition';

const STORAGE_KEYS = {
  planName: 'sg_active_plan_name_v1',
  days: 'sg_active_days_v1',
  favorites: 'sg_favorites_v1',
  customPlans: 'sg_custom_plans_v1',
  checkedMap: 'sg_shopping_checked_v1',
  customItems: 'sg_shopping_custom_v1',
  water: 'sg_water_today_v1',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('recipes');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // 当前激活的一周菜谱（默认载入图1的 OES 低速健康减脂周，用户随时可切其他11套或随机）
  const [activePlanName, setActivePlanName] = useState<string>(() =>
    loadJson(STORAGE_KEYS.planName, WEEKLY_PLAN_TEMPLATES[0].name)
  );
  const [activeDays, setActiveDays] = useState<DayPlan[]>(() =>
    loadJson(STORAGE_KEYS.days, WEEKLY_PLAN_TEMPLATES[0].days)
  );

  // 收藏与自定义保存的周方案
  const [favoritesList, setFavoritesList] = useState<string[]>(() =>
    loadJson(STORAGE_KEYS.favorites, ['diet-celery-pork', 'hotpot-chongqing', 'dumpling-pork-cabbage'])
  );
  const favorites = useMemo(() => new Set(favoritesList), [favoritesList]);

  const [savedCustomPlans, setSavedCustomPlans] = useState<WeeklyPlanTemplate[]>(() =>
    loadJson(STORAGE_KEYS.customPlans, [])
  );

  // 随机菜单偏好
  const [randomPrefs, setRandomPrefs] = useState<RandomPreferences>({
    mode: 'all',
    includeHotpotWeekend: true,
    includeNoodleBun: true,
  });

  // 买菜清单状态
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() =>
    loadJson(STORAGE_KEYS.checkedMap, {})
  );
  const [customShoppingItems, setCustomShoppingItems] = useState<ShoppingItem[]>(() =>
    loadJson(STORAGE_KEYS.customItems, [])
  );

  // 今日饮水打卡（按日期重置）
  const todayStr = new Date().toISOString().slice(0, 10);
  const [waterState, setWaterState] = useState<{ date: string; cups: number }>(() => {
    const saved = loadJson<{ date: string; cups: number }>(STORAGE_KEYS.water, {
      date: todayStr,
      cups: 1,
    });
    return saved.date === todayStr ? saved : { date: todayStr, cups: 0 };
  });

  // 持久化同步
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.planName, JSON.stringify(activePlanName));
  }, [activePlanName]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.days, JSON.stringify(activeDays));
  }, [activeDays]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favoritesList));
  }, [favoritesList]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.customPlans, JSON.stringify(savedCustomPlans));
  }, [savedCustomPlans]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.checkedMap, JSON.stringify(checkedMap));
  }, [checkedMap]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.customItems, JSON.stringify(customShoppingItems));
  }, [customShoppingItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.water, JSON.stringify(waterState));
  }, [waterState]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.clearTimeout((window as any).__sgToastTimer);
    (window as any).__sgToastTimer = window.setTimeout(() => setToast(null), 2200);
  };

  const shoppingItems = useMemo(() => {
    const autoItems = buildShoppingListFromWeek(activeDays, checkedMap);
    const customMapped = customShoppingItems.map((it) => ({
      ...it,
      checked: !!checkedMap[it.id],
    }));
    return [...customMapped, ...autoItems];
  }, [activeDays, checkedMap, customShoppingItems]);

  const handleToggleFavorite = (id: string) => {
    setFavoritesList((prev) => {
      if (prev.includes(id)) {
        showToast('已取消收藏');
        return prev.filter((x) => x !== id);
      }
      showToast('已加入我的收藏 ❤️');
      return [...prev, id];
    });
  };

  const handleApplyTemplate = (template: WeeklyPlanTemplate) => {
    setActivePlanName(template.name);
    setActiveDays(template.days.map((d) => ({ ...d, breakfast: [...d.breakfast], lunch: [...d.lunch], dinner: [...d.dinner] })));
    setActiveTab('plan');
    showToast(`已切换到「${template.name}」`);
  };

  const handleRandomizeWholeWeek = () => {
    const nextDays = generateRandomWeek(randomPrefs);
    const modeLabelMap: Record<RandomPreferences['mode'], string> = {
      all: '全菜系',
      diet: '减脂轻食',
      no_spicy: '清淡不辣',
      quick: '15分钟快手',
      hearty: '丰盛下饭',
    };
    setActivePlanName(`🎲 随机一周（${modeLabelMap[randomPrefs.mode]}）`);
    setActiveDays(nextDays);
    showToast('已为您随机生成全新 7 天 21 餐！');
  };

  const handleRandomizeDay = (dayIndex: number) => {
    setActiveDays((prev) =>
      prev.map((d, i) => (i === dayIndex ? generateRandomDay(dayIndex, randomPrefs) : d))
    );
    showToast(`已重新随机 ${DAY_NAMES[dayIndex]} 三餐`);
  };

  const handleRerollMeal = (dayIndex: number, mealType: MealType) => {
    setActiveDays((prev) =>
      prev.map((d, i) =>
        i === dayIndex
          ? { ...d, [mealType]: rerollSingleMeal(mealType, d[mealType], randomPrefs) }
          : d
      )
    );
    showToast(`已摇一摇替换 ${DAY_NAMES[dayIndex]}${MEAL_LABELS[mealType].label}`);
  };

  const handleAddRecipeToMeal = (dayIndex: number, mealType: MealType, recipeId: string) => {
    setActiveDays((prev) =>
      prev.map((d, i) => {
        if (i !== dayIndex) return d;
        if (d[mealType].includes(recipeId)) return d;
        return { ...d, [mealType]: [...d[mealType], recipeId] };
      })
    );
    showToast(`已加入 ${DAY_NAMES[dayIndex]}${MEAL_LABELS[mealType].label}`);
  };

  const handleRemoveRecipeFromMeal = (dayIndex: number, mealType: MealType, recipeId: string) => {
    setActiveDays((prev) =>
      prev.map((d, i) =>
        i === dayIndex ? { ...d, [mealType]: d[mealType].filter((id) => id !== recipeId) } : d
      )
    );
  };

  const handleSaveCustomPlan = (name: string) => {
    const newTpl: WeeklyPlanTemplate = {
      id: `custom-${Date.now()}`,
      name,
      badge: '自定义',
      subtitle: `保存于 ${todayStr} 的专属一周菜谱`,
      color: 'from-stone-800 to-stone-700',
      days: activeDays.map((d) => ({ ...d, breakfast: [...d.breakfast], lunch: [...d.lunch], dinner: [...d.dinner] })),
    };
    setSavedCustomPlans((prev) => [newTpl, ...prev]);
    setActivePlanName(name);
    showToast(`已保存为「${name}」`);
  };

  const handleDeleteCustomPlan = (id: string) => {
    setSavedCustomPlans((prev) => prev.filter((p) => p.id !== id));
    showToast('已删除自定义方案');
  };

  const handleToggleShoppingItem = (id: string) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddCustomShoppingItem = (
    name: string,
    amount: string,
    group: ShoppingItem['group']
  ) => {
    const item: ShoppingItem = {
      id: `custom-${Date.now()}`,
      name,
      amounts: [amount],
      group,
      checked: false,
      custom: true,
    };
    setCustomShoppingItems((prev) => [item, ...prev]);
    showToast(`已添加「${name}」到买菜清单`);
  };

  const handleRemoveCustomShoppingItem = (id: string) => {
    setCustomShoppingItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleResetShoppingChecks = () => {
    setCheckedMap({});
    showToast('已重置全部勾选状态');
  };

  return (
    <div className="min-h-screen bg-stone-100 flex justify-center">
      {/* 移动端优先居中容器：手机满屏，电脑大屏呈精致 App 卡片流 */}
      <div className="w-full max-w-2xl min-h-screen bg-stone-50 shadow-xl relative flex flex-col">
        <main className="flex-1">
          {activeTab === 'recipes' && (
            <RecipesTab
              recipes={ALL_RECIPES}
              favorites={favorites}
              onSelectRecipe={setSelectedRecipe}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeTab === 'plan' && (
            <WeeklyPlanTab
              activePlanName={activePlanName}
              activeDays={activeDays}
              savedCustomPlans={savedCustomPlans}
              randomPrefs={randomPrefs}
              onChangeRandomPrefs={setRandomPrefs}
              onApplyTemplate={handleApplyTemplate}
              onRandomizeWholeWeek={handleRandomizeWholeWeek}
              onRandomizeDay={handleRandomizeDay}
              onRerollMeal={handleRerollMeal}
              onAddRecipeToMeal={handleAddRecipeToMeal}
              onRemoveRecipeFromMeal={handleRemoveRecipeFromMeal}
              onSaveCustomPlan={handleSaveCustomPlan}
              onSelectRecipe={setSelectedRecipe}
            />
          )}

          {activeTab === 'shopping' && (
            <ShoppingListTab
              planName={activePlanName}
              items={shoppingItems}
              onToggleItem={handleToggleShoppingItem}
              onAddCustomItem={handleAddCustomShoppingItem}
              onRemoveCustomItem={handleRemoveCustomShoppingItem}
              onResetChecks={handleResetShoppingChecks}
              onCopySuccess={showToast}
            />
          )}

          {activeTab === 'nutrition' && (
            <NutritionTab
              waterCups={waterState.cups}
              favorites={favorites}
              savedCustomPlans={savedCustomPlans}
              onChangeWater={(cups) => setWaterState({ date: todayStr, cups })}
              onSelectRecipe={setSelectedRecipe}
              onApplyTemplate={handleApplyTemplate}
              onDeleteCustomPlan={handleDeleteCustomPlan}
            />
          )}
        </main>

        {/* 底部原生 App 风格四栏导航 */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl bg-white/95 backdrop-blur-md border-t border-stone-200/80 z-30 safe-bottom">
          <div className="grid grid-cols-4 h-16">
            {[
              { id: 'recipes' as TabKey, label: '食谱库', icon: BookOpen },
              { id: 'plan' as TabKey, label: '一周菜谱', icon: CalendarDays },
              { id: 'shopping' as TabKey, label: '买菜清单', icon: ShoppingBasket },
              { id: 'nutrition' as TabKey, label: '营养/我的', icon: HeartPulse },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center gap-1 transition active:scale-95 ${
                    active ? 'text-orange-600' : 'text-stone-400 hover:text-stone-600'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${active ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} />
                  <span className={`text-[11px] ${active ? 'font-extrabold' : 'font-medium'}`}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* 菜品详情弹窗 */}
        <RecipeDetailModal
          recipe={selectedRecipe}
          isFavorite={selectedRecipe ? favorites.has(selectedRecipe.id) : false}
          onClose={() => setSelectedRecipe(null)}
          onToggleFavorite={handleToggleFavorite}
          onAddToPlan={handleAddRecipeToMeal}
        />

        {/* 全局 Toast 轻提示 */}
        {toast && (
          <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-stone-900/90 text-white text-xs font-semibold shadow-lg backdrop-blur-md animate-bounce">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
