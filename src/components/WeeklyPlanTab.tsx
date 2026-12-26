import React, { useMemo, useState } from 'react';
import {
  Shuffle,
  Dices,
  Layers,
  Plus,
  Trash2,
  Flame,
  Sparkles,
  BookmarkPlus,
  Check,
  Search,
  X,
} from 'lucide-react';
import { DayPlan, MealType, Recipe, WeeklyPlanTemplate } from '../types';
import { CATEGORIES, MEAL_LABELS } from '../data/categories';
import { ALL_RECIPES, getRecipeById } from '../data/recipes';
import { WEEKLY_PLAN_TEMPLATES } from '../data/weeklyPlans';
import { calcDayCalories, RandomPreferences } from '../utils/planner';
import { DishImage } from './DishImage';

interface WeeklyPlanTabProps {
  activePlanName: string;
  activeDays: DayPlan[];
  savedCustomPlans: WeeklyPlanTemplate[];
  randomPrefs: RandomPreferences;
  onChangeRandomPrefs: (p: RandomPreferences) => void;
  onApplyTemplate: (template: WeeklyPlanTemplate) => void;
  onRandomizeWholeWeek: () => void;
  onRandomizeDay: (dayIndex: number) => void;
  onRerollMeal: (dayIndex: number, mealType: MealType) => void;
  onAddRecipeToMeal: (dayIndex: number, mealType: MealType, recipeId: string) => void;
  onRemoveRecipeFromMeal: (dayIndex: number, mealType: MealType, recipeId: string) => void;
  onSaveCustomPlan: (name: string) => void;
  onSelectRecipe: (recipe: Recipe) => void;
}

export const WeeklyPlanTab: React.FC<WeeklyPlanTabProps> = ({
  activePlanName,
  activeDays,
  savedCustomPlans,
  randomPrefs,
  onChangeRandomPrefs,
  onApplyTemplate,
  onRandomizeWholeWeek,
  onRandomizeDay,
  onRerollMeal,
  onAddRecipeToMeal,
  onRemoveRecipeFromMeal,
  onSaveCustomPlan,
  onSelectRecipe,
}) => {
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [showTemplateDrawer, setShowTemplateDrawer] = useState(false);
  const [showRandomPanel, setShowRandomPanel] = useState(false);
  const [pickingMeal, setPickingMeal] = useState<{ dayIndex: number; mealType: MealType } | null>(null);
  const [pickerQuery, setPickerQuery] = useState('');
  const [pickerCat, setPickerCat] = useState<string>('all');
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [customPlanName, setCustomPlanName] = useState('');

  const currentDay = activeDays[selectedDayIdx] || activeDays[0];
  const dayCalories = calcDayCalories(currentDay);

  const pickerRecipes = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    return ALL_RECIPES.filter((r) => {
      if (pickerCat !== 'all' && r.category !== pickerCat) return false;
      if (q && !r.name.toLowerCase().includes(q) && !r.tags.some((t) => t.includes(q))) {
        return false;
      }
      return true;
    });
  }, [pickerQuery, pickerCat]);

  const handleSaveSubmit = () => {
    const trimmed = customPlanName.trim();
    if (!trimmed) return;
    onSaveCustomPlan(trimmed);
    setCustomPlanName('');
    setSaveDialogOpen(false);
  };

  return (
    <div className="pb-24">
      {/* 顶部方案卡 */}
      <div className="bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 text-white px-4 pt-5 pb-4 rounded-b-3xl shadow-md">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-[11px] text-orange-100 font-medium flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> 当前一周菜单方案
            </div>
            <h1 className="text-lg font-extrabold mt-0.5 leading-snug">{activePlanName}</h1>
          </div>
          <button
            onClick={() => setSaveDialogOpen(true)}
            className="shrink-0 px-2.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-xs text-xs font-semibold flex items-center gap-1 active:scale-95 transition"
          >
            <BookmarkPlus className="w-3.5 h-3.5" /> 保存方案
          </button>
        </div>

        {/* 核心双按钮：12套方案切换 + 一键随机 */}
        <div className="grid grid-cols-2 gap-2.5 mt-3.5">
          <button
            onClick={() => setShowTemplateDrawer(true)}
            className="py-2.5 px-3 rounded-2xl bg-white text-orange-600 text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition"
          >
            <Layers className="w-4 h-4" />
            选方案（{WEEKLY_PLAN_TEMPLATES.length + savedCustomPlans.length}套）
          </button>
          <button
            onClick={() => setShowRandomPanel((v) => !v)}
            className="py-2.5 px-3 rounded-2xl bg-stone-900/85 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition"
          >
            <Shuffle className="w-4 h-4 text-amber-300" />
            没想好？随机一周
          </button>
        </div>

        {/* 可展开的随机偏好设置面板 */}
        {showRandomPanel && (
          <div className="mt-3 p-3 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 space-y-2.5">
            <div className="text-xs font-bold text-white">🎲 设置随机偏好，一键生成不重样一周：</div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: '全菜系大乱炖' },
                { id: 'diet', label: '🥗 只要减脂轻食' },
                { id: 'no_spicy', label: '🌿 完全不辣' },
                { id: 'quick', label: '⚡ 15分钟快手' },
                { id: 'hearty', label: '🍖 丰盛下饭大餐' },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() =>
                    onChangeRandomPrefs({
                      ...randomPrefs,
                      mode: m.id as RandomPreferences['mode'],
                    })
                  }
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
                    randomPrefs.mode === m.id
                      ? 'bg-white text-orange-600'
                      : 'bg-black/20 text-white/90'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-white/95 pt-0.5">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={randomPrefs.includeHotpotWeekend}
                  onChange={(e) =>
                    onChangeRandomPrefs({
                      ...randomPrefs,
                      includeHotpotWeekend: e.target.checked,
                    })
                  }
                  className="rounded accent-amber-400"
                />
                周末固定安排火锅/干锅
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={randomPrefs.includeNoodleBun}
                  onChange={(e) =>
                    onChangeRandomPrefs({
                      ...randomPrefs,
                      includeNoodleBun: e.target.checked,
                    })
                  }
                  className="rounded accent-amber-400"
                />
                穿插包子/饺子/面条
              </label>
            </div>
            <button
              onClick={() => {
                onRandomizeWholeWeek();
                setShowRandomPanel(false);
              }}
              className="w-full py-2.5 rounded-xl bg-amber-300 text-stone-900 text-xs font-extrabold flex items-center justify-center gap-1.5 shadow active:scale-[0.98] transition"
            >
              <Dices className="w-4 h-4" /> 立即随机生成本周 21 餐！
            </button>
          </div>
        )}
      </div>

      {/* 周一 ~ 周日日期药丸 */}
      <div className="px-4 pt-3.5">
        <div className="grid grid-cols-7 gap-1.5">
          {activeDays.map((day, idx) => {
            const active = idx === selectedDayIdx;
            const cals = calcDayCalories(day);
            return (
              <button
                key={day.dayLabel}
                onClick={() => setSelectedDayIdx(idx)}
                className={`py-2 rounded-2xl flex flex-col items-center transition active:scale-95 ${
                  active
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                    : 'bg-white text-stone-600 border border-stone-200/80'
                }`}
              >
                <span className="text-xs font-bold">{day.dayLabel}</span>
                <span
                  className={`text-[9px] mt-0.5 ${
                    active ? 'text-orange-100' : 'text-stone-400'
                  }`}
                >
                  {cals}卡
                </span>
              </button>
            );
          })}
        </div>

        {/* 当日摘要条 */}
        <div className="mt-3 bg-white rounded-2xl px-3.5 py-2.5 border border-stone-200/70 flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-stone-800 flex items-center gap-2">
              <span>{currentDay.dayLabel}安排</span>
              <span className="text-orange-600 flex items-center gap-0.5 font-semibold">
                <Flame className="w-3.5 h-3.5" /> 约 {dayCalories} 千卡
              </span>
            </div>
            {currentDay.note && (
              <p className="text-[11px] text-stone-500 mt-0.5">{currentDay.note}</p>
            )}
          </div>
          <button
            onClick={() => onRandomizeDay(selectedDayIdx)}
            className="shrink-0 px-2.5 py-1.5 rounded-xl bg-orange-50 text-orange-600 border border-orange-200 text-xs font-bold flex items-center gap-1 active:scale-95 transition"
          >
            <Dices className="w-3.5 h-3.5" /> 换一天
          </button>
        </div>

        {/* 早 / 中 / 晚三餐卡片 */}
        <div className="mt-3 space-y-3">
          {(['breakfast', 'lunch', 'dinner'] as MealType[]).map((mealType) => {
            const meta = MEAL_LABELS[mealType];
            const recipeIds = currentDay[mealType];
            const mealCals = recipeIds.reduce(
              (s, id) => s + (getRecipeById(id)?.calories ?? 0),
              0
            );

            return (
              <div
                key={mealType}
                className="bg-white rounded-2xl p-3.5 border border-stone-200/70 shadow-xs"
              >
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{meta.emoji}</span>
                    <div>
                      <div className="text-sm font-bold text-stone-900">
                        {meta.label}{' '}
                        <span className="text-[11px] font-normal text-stone-400 ml-1">
                          {meta.time}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-orange-600 mr-1">
                      {mealCals}千卡
                    </span>
                    <button
                      onClick={() => onRerollMeal(selectedDayIdx, mealType)}
                      className="px-2 py-1 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-bold flex items-center gap-1 active:scale-95 transition"
                      title="随机换这一餐"
                    >
                      <Dices className="w-3.5 h-3.5" /> 摇一摇
                    </button>
                    <button
                      onClick={() => {
                        setPickingMeal({ dayIndex: selectedDayIdx, mealType });
                        setPickerQuery('');
                        setPickerCat('all');
                      }}
                      className="px-2 py-1 rounded-lg bg-stone-100 text-stone-700 text-[11px] font-bold flex items-center gap-0.5 active:scale-95 transition"
                    >
                      <Plus className="w-3.5 h-3.5" /> 加菜
                    </button>
                  </div>
                </div>

                {recipeIds.length === 0 ? (
                  <button
                    onClick={() => setPickingMeal({ dayIndex: selectedDayIdx, mealType })}
                    className="w-full py-5 rounded-xl border border-dashed border-stone-300 text-xs text-stone-400 hover:border-orange-400 hover:text-orange-500 transition"
                  >
                    + 这一餐还是空的，点此从 {ALL_RECIPES.length} 道食谱里挑菜
                  </button>
                ) : (
                  <div className="space-y-2">
                    {recipeIds.map((rid) => {
                      const r = getRecipeById(rid);
                      if (!r) return null;
                      return (
                        <div
                          key={rid}
                          onClick={() => onSelectRecipe(r)}
                          className="flex items-center gap-3 p-2 rounded-xl bg-stone-50 hover:bg-orange-50/50 border border-stone-100 transition cursor-pointer"
                        >
                          <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0 bg-stone-200">
                            <DishImage
                              src={r.image}
                              alt={r.name}
                              category={r.category}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-bold text-stone-900 truncate">
                              {r.name}
                            </div>
                            <div className="text-[11px] text-stone-500 flex items-center gap-2 mt-0.5">
                              <span>{r.timeMinutes}分钟</span>
                              <span>·</span>
                              <span className="text-orange-600 font-medium">{r.calories}千卡</span>
                              {r.fromImagePlan && (
                                <span className="px-1 py-0.2 rounded bg-emerald-100 text-emerald-700 text-[10px]">
                                  原图
                                </span>
                              )}
                            </div>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onRemoveRecipeFromMeal(selectedDayIdx, mealType, rid);
                            }}
                            className="p-1.5 text-stone-400 hover:text-rose-500 transition"
                            aria-label="移除该菜"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 弹窗 1：12 套精选一周菜谱方案库 */}
      {showTemplateDrawer && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center"
          onClick={() => setShowTemplateDrawer(false)}
        >
          <div
            className="w-full sm:max-w-lg max-h-[88vh] bg-white rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3.5 border-b border-stone-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-extrabold text-stone-900">
                  📋 精选一周菜谱方案库（{WEEKLY_PLAN_TEMPLATES.length + savedCustomPlans.length}套）
                </h2>
                <p className="text-[11px] text-stone-500">
                  前 3 套 100% 还原《OES健康营养食谱》低/中/高速方案，点击一键套用
                </p>
              </div>
              <button
                onClick={() => setShowTemplateDrawer(false)}
                className="p-1.5 rounded-full bg-stone-100 text-stone-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
              {savedCustomPlans.length > 0 && (
                <div className="mb-3">
                  <div className="text-xs font-bold text-stone-500 mb-2">⭐ 我保存的自定义方案</div>
                  <div className="space-y-2">
                    {savedCustomPlans.map((tpl) => (
                      <button
                        key={tpl.id}
                        onClick={() => {
                          onApplyTemplate(tpl);
                          setShowTemplateDrawer(false);
                        }}
                        className="w-full text-left p-3.5 rounded-2xl bg-gradient-to-r from-stone-800 to-stone-700 text-white shadow-sm active:scale-[0.99] transition"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm">{tpl.name}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/20">
                            我的方案
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-200 mt-1">{tpl.subtitle}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="text-xs font-bold text-stone-500 mb-1">🔥 内置 {WEEKLY_PLAN_TEMPLATES.length} 套精选一周菜谱</div>
              {WEEKLY_PLAN_TEMPLATES.map((tpl, i) => (
                <button
                  key={tpl.id}
                  onClick={() => {
                    onApplyTemplate(tpl);
                    setShowTemplateDrawer(false);
                  }}
                  className={`w-full text-left p-3.5 rounded-2xl bg-gradient-to-r ${tpl.color} text-white shadow-sm active:scale-[0.99] transition`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-sm">
                      {i + 1}. {tpl.name}
                    </span>
                    <span className="shrink-0 text-[10px] px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-xs font-semibold">
                      {tpl.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/90 mt-1 leading-relaxed">{tpl.subtitle}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 弹窗 2：自由点选加菜器 */}
      {pickingMeal && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center"
          onClick={() => setPickingMeal(null)}
        >
          <div
            className="w-full sm:max-w-lg max-h-[85vh] bg-white rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-stone-100 flex items-center justify-between">
              <div className="text-sm font-bold text-stone-900">
                为 {activeDays[pickingMeal.dayIndex]?.dayLabel}
                {MEAL_LABELS[pickingMeal.mealType].label} 添加菜品
              </div>
              <button
                onClick={() => setPickingMeal(null)}
                className="p-1.5 rounded-full bg-stone-100 text-stone-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="px-4 pt-3 pb-2 space-y-2 border-b border-stone-100">
              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={pickerQuery}
                  onChange={(e) => setPickerQuery(e.target.value)}
                  placeholder="搜菜名，如：火锅、饺子、牛肉..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-stone-100 text-xs focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setPickerCat(c.id)}
                    className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                      pickerCat === c.id
                        ? 'bg-orange-500 text-white'
                        : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    {c.emoji} {c.shortName}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {pickerRecipes.map((r) => (
                <button
                  key={r.id}
                  onClick={() => {
                    onAddRecipeToMeal(pickingMeal.dayIndex, pickingMeal.mealType, r.id);
                    setPickingMeal(null);
                  }}
                  className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-orange-50 border border-stone-100 text-left transition"
                >
                  <div className="w-14 h-11 rounded-lg overflow-hidden shrink-0 bg-stone-100">
                    <DishImage
                      src={r.image}
                      alt={r.name}
                      category={r.category}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-stone-800 truncate">{r.name}</div>
                    <div className="text-[11px] text-stone-500">
                      {r.timeMinutes}分 · {r.calories}千卡
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-orange-500 text-white text-xs font-bold">
                    加入
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 弹窗 3：保存自定义周方案 */}
      {saveDialogOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSaveDialogOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-3xl p-5 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-stone-900">保存当前一周菜谱</h3>
            <p className="text-xs text-stone-500">起个好记的名字，随时在「选方案」里一键切回来：</p>
            <input
              type="text"
              value={customPlanName}
              onChange={(e) => setCustomPlanName(e.target.value)}
              placeholder="例如：我的下周减脂+周末火锅方案"
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <div className="flex gap-2 pt-1">
              <button
                onClick={() => setSaveDialogOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-stone-100 text-stone-600 text-sm font-semibold"
              >
                取消
              </button>
              <button
                onClick={handleSaveSubmit}
                className="flex-1 py-2.5 rounded-xl bg-orange-500 text-white text-sm font-bold flex items-center justify-center gap-1"
              >
                <Check className="w-4 h-4" /> 确认保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
