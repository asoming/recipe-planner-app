import React from 'react';
import { Droplets, Heart, Minus, Plus, Smartphone, Trash2 } from 'lucide-react';
import { Recipe, WeeklyPlanTemplate } from '../types';
import { NUTRITION_GUIDE } from '../data/categories';
import { getRecipeById } from '../data/recipes';
import { DishImage } from './DishImage';

interface NutritionTabProps {
  waterCups: number;
  favorites: Set<string>;
  savedCustomPlans: WeeklyPlanTemplate[];
  onChangeWater: (cups: number) => void;
  onSelectRecipe: (recipe: Recipe) => void;
  onApplyTemplate: (tpl: WeeklyPlanTemplate) => void;
  onDeleteCustomPlan: (id: string) => void;
}

export const NutritionTab: React.FC<NutritionTabProps> = ({
  waterCups,
  favorites,
  savedCustomPlans,
  onChangeWater,
  onSelectRecipe,
  onApplyTemplate,
  onDeleteCustomPlan,
}) => {
  const totalMl = waterCups * NUTRITION_GUIDE.cupMl;
  const pct = Math.min(100, Math.round((totalMl / NUTRITION_GUIDE.waterTargetMl) * 100));
  const favRecipes = Array.from(favorites)
    .map((id) => getRecipeById(id))
    .filter((r): r is Recipe => Boolean(r));

  return (
    <div className="pb-24 px-4 pt-5 space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-stone-900">🌿 营养贴士与我的</h1>
        <p className="text-[11px] text-stone-500 mt-0.5">
          完整收录《OES健康营养食谱》饮水打卡、自由替换表与收藏管理
        </p>
      </div>

      {/* 每日 1800ml 饮水打卡 */}
      <div className="bg-gradient-to-br from-sky-500 to-blue-600 text-white rounded-3xl p-4 shadow-md">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-sky-100 font-semibold flex items-center gap-1">
              <Droplets className="w-4 h-4" /> 今日健康饮水打卡
            </div>
            <div className="text-2xl font-extrabold mt-1">
              {totalMl}{' '}
              <span className="text-xs font-medium text-sky-100">
                / {NUTRITION_GUIDE.waterTargetMl} ml ({waterCups}/8杯)
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onChangeWater(Math.max(0, waterCups - 1))}
              className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center active:scale-90 transition"
              aria-label="减少一杯水"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              onClick={() => onChangeWater(Math.min(12, waterCups + 1))}
              className="h-9 px-3.5 rounded-full bg-white text-blue-600 text-xs font-extrabold flex items-center gap-1 shadow active:scale-95 transition"
            >
              <Plus className="w-3.5 h-3.5" /> 喝一杯
            </button>
          </div>
        </div>
        <div className="mt-3 w-full h-2.5 rounded-full bg-black/20 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-200 to-white transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-2 text-[11px] text-sky-100">
          {pct >= 100
            ? '🎉 太棒了！今日 1800ml 饮水目标已达标！'
            : '提示：每天 8-10 杯水（约1800ml以上），晨起空腹先喝 200ml 温水效果最佳。'}
        </div>
      </div>

      {/* OES 食材自由替换速查表 */}
      <div className="bg-white rounded-3xl p-4 border border-stone-200/70 shadow-xs space-y-3">
        <div className="text-sm font-extrabold text-stone-900">🔄 食材自由替换速查表（图1原谱）</div>
        <p className="text-xs text-stone-500">
          家里缺某样菜或吃腻了？同类别食材可等量自由互换，不影响营养与减脂节奏：
        </p>
        <div className="space-y-2.5">
          {NUTRITION_GUIDE.replacements.map((rep) => (
            <div key={rep.title} className={`rounded-2xl p-3 border ${rep.color}`}>
              <div className="text-xs font-extrabold flex items-center gap-1.5 mb-2">
                <span>{rep.icon}</span> {rep.title}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {rep.items.map((it) => (
                  <span
                    key={it}
                    className="px-2 py-0.5 rounded-lg bg-white/80 text-stone-800 text-[11px] font-medium shadow-2xs"
                  >
                    {it}
                  </span>
                ))}
              </div>
              <div className="text-[11px] opacity-80 mt-2">{rep.note}</div>
            </div>
          ))}
        </div>
      </div>

      {/* OES 温馨提示 6 大要点 */}
      <div className="bg-white rounded-3xl p-4 border border-stone-200/70 shadow-xs space-y-2.5">
        <div className="text-sm font-extrabold text-stone-900">💡 健康饮食温馨提示</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {NUTRITION_GUIDE.tips.map((tip) => (
            <div key={tip.title} className="p-3 rounded-2xl bg-stone-50 border border-stone-100">
              <div className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                <span>{tip.icon}</span> {tip.title}
              </div>
              <p className="text-[11px] text-stone-600 mt-1 leading-relaxed">{tip.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 我的收藏菜谱 */}
      <div className="bg-white rounded-3xl p-4 border border-stone-200/70 shadow-xs space-y-3">
        <div className="text-sm font-extrabold text-stone-900 flex items-center gap-1.5">
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> 我的收藏菜谱（{favRecipes.length}）
        </div>
        {favRecipes.length === 0 ? (
          <p className="text-xs text-stone-400 py-3 text-center">
            还没有收藏菜谱，在首页点菜品右上角爱心即可收藏常吃菜
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            {favRecipes.map((r) => (
              <button
                key={r.id}
                onClick={() => onSelectRecipe(r)}
                className="flex items-center gap-2 p-2 rounded-xl bg-stone-50 border border-stone-100 text-left hover:bg-orange-50 transition"
              >
                <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0">
                  <DishImage src={r.image} alt={r.name} category={r.category} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-stone-800 truncate">{r.name}</div>
                  <div className="text-[10px] text-stone-500">{r.calories}千卡</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 我保存的自定义一周方案 */}
      {savedCustomPlans.length > 0 && (
        <div className="bg-white rounded-3xl p-4 border border-stone-200/70 shadow-xs space-y-2.5">
          <div className="text-sm font-extrabold text-stone-900">
            ⭐ 我保存的周菜谱（{savedCustomPlans.length}）
          </div>
          {savedCustomPlans.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between p-3 rounded-2xl bg-stone-50 border border-stone-100"
            >
              <button
                onClick={() => onApplyTemplate(p)}
                className="text-left flex-1 min-w-0"
              >
                <div className="text-sm font-bold text-stone-800 truncate">{p.name}</div>
                <div className="text-[11px] text-orange-600">点击一键切回此方案</div>
              </button>
              <button
                onClick={() => onDeleteCustomPlan(p.id)}
                className="p-2 text-stone-400 hover:text-rose-500"
                aria-label="删除方案"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 手机安装说明 */}
      <div className="bg-stone-900 text-stone-100 rounded-3xl p-4 space-y-1.5">
        <div className="text-xs font-bold flex items-center gap-1.5 text-orange-300">
          <Smartphone className="w-4 h-4" /> 网页版 & 安卓手机 App 使用方式
        </div>
        <p className="text-[11px] text-stone-300 leading-relaxed">
          1. 手机浏览器访问本页 → 点击浏览器菜单「添加到主屏幕」，即可像原生 App 一样全屏打开、离线保存周菜单。
          <br />
          2. 本项目已内置 Capacitor 安卓工程配置，在电脑终端执行{' '}
          <code className="px-1 py-0.5 rounded bg-white/10 text-amber-300">
            npm run android:sync
          </code>{' '}
          并用 Android Studio 打开即可一键打包安装 `.apk`。
        </p>
      </div>
    </div>
  );
};
