import React, { useMemo, useState } from 'react';
import { Search, Heart, Clock, Flame, X, Sparkles } from 'lucide-react';
import { CategoryId, Recipe } from '../types';
import { CATEGORIES } from '../data/categories';
import { DishImage } from './DishImage';

interface RecipesTabProps {
  recipes: Recipe[];
  favorites: Set<string>;
  onSelectRecipe: (recipe: Recipe) => void;
  onToggleFavorite: (id: string) => void;
}

type QuickFilter = 'none' | 'no_spicy' | 'fast' | 'low_cal' | 'oes' | 'fav';

export const RecipesTab: React.FC<RecipesTabProps> = ({
  recipes,
  favorites,
  onSelectRecipe,
  onToggleFavorite,
}) => {
  const [selectedCat, setSelectedCat] = useState<CategoryId>('all');
  const [query, setQuery] = useState('');
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('none');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return recipes.filter((r) => {
      if (selectedCat !== 'all' && r.category !== selectedCat) return false;
      if (quickFilter === 'no_spicy' && r.spicy > 0) return false;
      if (quickFilter === 'fast' && r.timeMinutes > 15) return false;
      if (quickFilter === 'low_cal' && r.calories > 320) return false;
      if (quickFilter === 'oes' && !r.fromImagePlan) return false;
      if (quickFilter === 'fav' && !favorites.has(r.id)) return false;

      if (q) {
        const hitName = r.name.toLowerCase().includes(q);
        const hitTag = r.tags.some((t) => t.toLowerCase().includes(q));
        const hitIng = r.ingredients.some((i) => i.name.toLowerCase().includes(q));
        const hitDesc = r.description.toLowerCase().includes(q);
        if (!hitName && !hitTag && !hitIng && !hitDesc) return false;
      }
      return true;
    });
  }, [recipes, selectedCat, query, quickFilter, favorites]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: recipes.length };
    for (const r of recipes) {
      counts[r.category] = (counts[r.category] || 0) + 1;
    }
    return counts;
  }, [recipes]);

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === selectedCat);

  return (
    <div className="pb-24">
      {/* 顶部渐变头部 + 搜索 */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-stone-100">
        <div className="px-4 pt-4 pb-2.5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-xl font-extrabold text-stone-900 tracking-tight flex items-center gap-1.5">
                <span className="text-2xl">🍳</span> 食光周记
              </h1>
              <p className="text-[11px] text-stone-500">
                10大菜系 · {recipes.length} 道实物图精编食谱 · 湖北菜/包子饺子火锅减脂全覆盖
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold">
              共 {filtered.length} 道
            </span>
          </div>

          {/* 搜索栏 */}
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜菜名、食材（如：火锅、饺子、牛肉、减脂）..."
              className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-stone-100 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-400/60 focus:bg-white transition"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* 9大一级菜系分类横滑 */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 pb-2.5">
          {CATEGORIES.map((cat) => {
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 transition active:scale-95 ${
                  active
                    ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/30'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200/70'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.shortName}</span>
                <span className={`text-[10px] ${active ? 'text-orange-100' : 'text-stone-400'}`}>
                  {categoryCounts[cat.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* 快捷条件筛选 */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar px-4 pb-2.5">
          {[
            { id: 'none' as QuickFilter, label: '不限条件' },
            { id: 'oes' as QuickFilter, label: '✨ OES原图减脂' },
            { id: 'fast' as QuickFilter, label: '⚡ 15分钟快手' },
            { id: 'low_cal' as QuickFilter, label: '🥗 ≤320千卡低脂' },
            { id: 'no_spicy' as QuickFilter, label: '🌿 完全不辣' },
            { id: 'fav' as QuickFilter, label: `❤️ 我的收藏(${favorites.size})` },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setQuickFilter(item.id)}
              className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition ${
                quickFilter === item.id
                  ? 'border-orange-400 bg-orange-50 text-orange-700'
                  : 'border-stone-200/80 bg-white text-stone-500'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 分类简介条 */}
      {activeCategoryMeta && selectedCat !== 'all' && (
        <div className="mx-4 mt-3 px-3.5 py-2.5 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-100 flex items-center justify-between">
          <div className="text-xs text-stone-700">
            <span className="font-bold text-orange-700">
              {activeCategoryMeta.emoji} {activeCategoryMeta.name}：
            </span>
            {activeCategoryMeta.desc}
          </div>
        </div>
      )}

      {/* 双列实物图美食卡片网格 */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center px-6">
          <div className="text-4xl mb-2">🥣</div>
          <div className="text-sm font-semibold text-stone-700">没有找到匹配的菜谱</div>
          <p className="text-xs text-stone-400 mt-1">试试换个关键词，或重置上方的筛选条件</p>
          <button
            onClick={() => {
              setQuery('');
              setSelectedCat('all');
              setQuickFilter('none');
            }}
            className="mt-4 px-4 py-2 rounded-full bg-orange-500 text-white text-xs font-bold"
          >
            重置全部筛选
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 px-4 pt-3.5">
          {filtered.map((recipe) => {
            const fav = favorites.has(recipe.id);
            return (
              <div
                key={recipe.id}
                onClick={() => onSelectRecipe(recipe)}
                className="group bg-white rounded-2xl overflow-hidden border border-stone-200/70 shadow-xs hover:shadow-md active:scale-[0.98] transition cursor-pointer flex flex-col"
              >
                {/* 实物图封面 */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                  <DishImage
                    src={recipe.image}
                    alt={recipe.name}
                    category={recipe.category}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/60 to-transparent" />

                  {recipe.fromImagePlan && (
                    <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md bg-emerald-500/90 text-white text-[10px] font-bold flex items-center gap-0.5 shadow-xs">
                      <Sparkles className="w-2.5 h-2.5" /> 原图
                    </span>
                  )}

                  {recipe.spicy > 0 && (
                    <span className="absolute top-2 right-9 px-1.5 py-0.5 rounded-md bg-red-600/85 text-white text-[10px] font-bold">
                      {'🌶️'.repeat(recipe.spicy)}
                    </span>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(recipe.id);
                    }}
                    className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-black/40 backdrop-blur-xs flex items-center justify-center active:scale-90 transition"
                    aria-label="收藏菜谱"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        fav ? 'fill-rose-500 text-rose-500' : 'text-white'
                      }`}
                    />
                  </button>

                  <div className="absolute bottom-1.5 left-2 right-2 flex items-center justify-between text-[10px] text-white/95 font-medium">
                    <span className="flex items-center gap-0.5">
                      <Clock className="w-3 h-3" /> {recipe.timeMinutes}分
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Flame className="w-3 h-3 text-orange-300" /> {recipe.calories}千卡
                    </span>
                  </div>
                </div>

                {/* 卡片正文 */}
                <div className="p-2.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-stone-900 line-clamp-1">
                      {recipe.name}
                    </h3>
                    <p className="text-[11px] text-stone-500 line-clamp-2 mt-1 leading-snug">
                      {recipe.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {recipe.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-1.5 py-0.5 rounded-md bg-stone-100 text-stone-600 text-[10px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
