import React, { useState } from 'react';
import {
  X,
  Heart,
  Clock,
  Flame,
  ChefHat,
  CalendarPlus,
  Lightbulb,
  Check,
  Sparkles,
} from 'lucide-react';
import { MealType, Recipe } from '../types';
import { CATEGORIES, DAY_NAMES, MEAL_LABELS } from '../data/categories';
import { DishImage } from './DishImage';

interface RecipeDetailModalProps {
  recipe: Recipe | null;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onAddToPlan: (dayIndex: number, mealType: MealType, recipeId: string) => void;
}

export const RecipeDetailModal: React.FC<RecipeDetailModalProps> = ({
  recipe,
  isFavorite,
  onClose,
  onToggleFavorite,
  onAddToPlan,
}) => {
  const [showAddPicker, setShowAddPicker] = useState(false);
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedMeal, setSelectedMeal] = useState<MealType>('lunch');

  if (!recipe) return null;

  const catMeta = CATEGORIES.find((c) => c.id === recipe.category);
  const spicyText = ['不辣', '微辣', '中辣', '重辣'][recipe.spicy];

  const handleConfirmAdd = () => {
    onAddToPlan(selectedDay, selectedMeal, recipe.id);
    setShowAddPicker(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full sm:max-w-lg max-h-[92vh] bg-white rounded-t-3xl sm:rounded-3xl overflow-hidden flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 顶部实物大图封面 */}
        <div className="relative h-60 sm:h-64 w-full shrink-0 bg-stone-200">
          <DishImage
            src={recipe.image}
            alt={recipe.name}
            category={recipe.category}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30" />

          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center backdrop-blur-md active:scale-95 transition"
            aria-label="关闭"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            onClick={() => onToggleFavorite(recipe.id)}
            className="absolute top-3.5 left-3.5 h-9 px-3 rounded-full bg-black/45 text-white flex items-center gap-1.5 backdrop-blur-md active:scale-95 transition text-xs font-medium"
          >
            <Heart
              className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : 'text-white'}`}
            />
            {isFavorite ? '已收藏' : '收藏'}
          </button>

          <div className="absolute bottom-3.5 left-4 right-4 text-white">
            <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
              {catMeta && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-white/20 backdrop-blur-md">
                  {catMeta.emoji} {catMeta.shortName}
                </span>
              )}
              {recipe.fromImagePlan && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/90 text-white flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> OES原图食谱
                </span>
              )}
              <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-orange-500/90 text-white">
                {spicyText}
              </span>
            </div>
            <h2 className="text-xl font-bold leading-snug drop-shadow">{recipe.name}</h2>
          </div>
        </div>

        {/* 内容滚动区 */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
          {/* 关键指标条 */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-orange-50 rounded-2xl p-2.5 text-center border border-orange-100">
              <div className="flex items-center justify-center gap-1 text-orange-600 text-xs font-medium">
                <Flame className="w-3.5 h-3.5" /> 热量估算
              </div>
              <div className="mt-0.5 text-base font-bold text-stone-800">
                {recipe.calories} <span className="text-xs font-normal text-stone-500">kcal</span>
              </div>
            </div>
            <div className="bg-amber-50 rounded-2xl p-2.5 text-center border border-amber-100">
              <div className="flex items-center justify-center gap-1 text-amber-600 text-xs font-medium">
                <Clock className="w-3.5 h-3.5" /> 预计耗时
              </div>
              <div className="mt-0.5 text-base font-bold text-stone-800">
                {recipe.timeMinutes} <span className="text-xs font-normal text-stone-500">分钟</span>
              </div>
            </div>
            <div className="bg-emerald-50 rounded-2xl p-2.5 text-center border border-emerald-100">
              <div className="flex items-center justify-center gap-1 text-emerald-600 text-xs font-medium">
                <ChefHat className="w-3.5 h-3.5" /> 制作难度
              </div>
              <div className="mt-0.5 text-base font-bold text-stone-800">{recipe.difficulty}</div>
            </div>
          </div>

          <p className="text-sm text-stone-600 leading-relaxed bg-stone-50 rounded-2xl p-3 border border-stone-100">
            {recipe.description}
          </p>

          {/* 用料清单 */}
          <div>
            <h3 className="text-base font-bold text-stone-900 mb-2.5 flex items-center justify-between">
              <span>🧺 食材配料</span>
              <span className="text-xs font-normal text-stone-400">加入周计划自动同步买菜清单</span>
            </h3>
            <div className="bg-stone-50 rounded-2xl divide-y divide-stone-200/60 border border-stone-100 overflow-hidden">
              {recipe.ingredients.map((ing, i) => (
                <div key={i} className="flex items-center justify-between px-3.5 py-2.5 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-stone-800 font-medium">{ing.name}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-200/70 text-stone-500">
                      {ing.group}
                    </span>
                  </div>
                  <span className="text-orange-600 font-semibold text-xs">{ing.amount}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 详细步骤 */}
          <div>
            <h3 className="text-base font-bold text-stone-900 mb-2.5">👨‍🍳 详细做法步骤</h3>
            <ol className="space-y-3">
              {recipe.steps.map((step, idx) => (
                <li key={idx} className="flex gap-3 items-start">
                  <span className="w-6 h-6 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    {idx + 1}
                  </span>
                  <p className="text-sm text-stone-700 leading-relaxed flex-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* 避坑小贴士 */}
          <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-3.5 flex gap-2.5 items-start">
            <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-amber-800 mb-0.5">大厨避坑小贴士</div>
              <p className="text-xs text-amber-900/85 leading-relaxed">{recipe.tips}</p>
            </div>
          </div>

          {/* 加入一周菜谱选择面板 */}
          {showAddPicker && (
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-3.5 space-y-3">
              <div className="text-xs font-bold text-orange-800">选择加入到本周哪一天、哪一餐：</div>
              <div className="grid grid-cols-7 gap-1">
                {DAY_NAMES.map((d, idx) => (
                  <button
                    key={d}
                    onClick={() => setSelectedDay(idx)}
                    className={`py-1.5 rounded-lg text-xs font-semibold transition ${
                      selectedDay === idx
                        ? 'bg-orange-500 text-white shadow-xs'
                        : 'bg-white text-stone-600 border border-orange-100'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(['breakfast', 'lunch', 'dinner'] as MealType[]).map((mt) => (
                  <button
                    key={mt}
                    onClick={() => setSelectedMeal(mt)}
                    className={`py-2 rounded-xl text-xs font-semibold transition ${
                      selectedMeal === mt
                        ? 'bg-orange-600 text-white shadow-xs'
                        : 'bg-white text-stone-700 border border-orange-100'
                    }`}
                  >
                    {MEAL_LABELS[mt].emoji} {MEAL_LABELS[mt].label}
                  </button>
                ))}
              </div>
              <button
                onClick={handleConfirmAdd}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.99] transition"
              >
                <Check className="w-4 h-4" /> 确认加入 {DAY_NAMES[selectedDay]}
                {MEAL_LABELS[selectedMeal].label}
              </button>
            </div>
          )}
        </div>

        {/* 底部操作栏 */}
        <div className="px-4 py-3 border-t border-stone-100 bg-white flex gap-2.5 shrink-0 safe-bottom">
          <button
            onClick={() => onToggleFavorite(recipe.id)}
            className={`px-4 py-2.5 rounded-xl border text-sm font-semibold flex items-center gap-1.5 transition active:scale-95 ${
              isFavorite
                ? 'border-rose-200 bg-rose-50 text-rose-600'
                : 'border-stone-200 bg-stone-50 text-stone-700'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
            {isFavorite ? '已收藏' : '收藏'}
          </button>
          <button
            onClick={() => setShowAddPicker((v) => !v)}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-bold flex items-center justify-center gap-1.5 shadow-md shadow-orange-500/20 active:scale-[0.99] transition"
          >
            <CalendarPlus className="w-4 h-4" />
            {showAddPicker ? '收起选择面板' : '加入本周菜谱'}
          </button>
        </div>
      </div>
    </div>
  );
};
