import React, { useMemo, useState } from 'react';
import { Check, Copy, Plus, RotateCcw, ShoppingBasket, Trash2 } from 'lucide-react';
import { ShoppingItem } from '../types';

interface ShoppingListTabProps {
  planName: string;
  items: ShoppingItem[];
  onToggleItem: (id: string) => void;
  onAddCustomItem: (name: string, amount: string, group: ShoppingItem['group']) => void;
  onRemoveCustomItem: (id: string) => void;
  onResetChecks: () => void;
  onCopySuccess: (msg: string) => void;
}

const GROUPS: Array<{ key: ShoppingItem['group']; emoji: string }> = [
  { key: '肉禽海鲜', emoji: '🥩' },
  { key: '蔬菜水果', emoji: '🥬' },
  { key: '主食面点', emoji: '🥟' },
  { key: '蛋奶豆品', emoji: '🥛' },
  { key: '调料干货', emoji: '🧂' },
];

export const ShoppingListTab: React.FC<ShoppingListTabProps> = ({
  planName,
  items,
  onToggleItem,
  onAddCustomItem,
  onRemoveCustomItem,
  onResetChecks,
  onCopySuccess,
}) => {
  const [newName, setNewName] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newGroup, setNewGroup] = useState<ShoppingItem['group']>('蔬菜水果');

  const checkedCount = items.filter((i) => i.checked).length;
  const pct = items.length ? Math.round((checkedCount / items.length) * 100) : 0;

  const grouped = useMemo(() => {
    return GROUPS.map((g) => ({
      ...g,
      list: items.filter((i) => i.group === g.key),
    })).filter((g) => g.list.length > 0);
  }, [items]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddCustomItem(newName.trim(), newAmount.trim() || '适量', newGroup);
    setNewName('');
    setNewAmount('');
  };

  const handleCopyAll = async () => {
    const lines = [`【本周买菜清单 - ${planName}】`];
    for (const g of grouped) {
      lines.push(`\n${g.emoji} ${g.key}：`);
      for (const item of g.list) {
        const mark = item.checked ? '✅' : '⬜';
        lines.push(
          `${mark} ${item.name}（${item.amounts.slice(0, 3).join(' + ')}${
            item.amounts.length > 3 ? ` 等${item.amounts.length}次` : ''
          }）`
        );
      }
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      onCopySuccess('买菜清单已复制，可直接粘贴发微信！');
    } catch {
      onCopySuccess('复制完成（部分浏览器请手动长按复制）');
    }
  };

  return (
    <div className="pb-24">
      <div className="bg-white border-b border-stone-100 px-4 pt-5 pb-4 sticky top-0 z-20">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-extrabold text-stone-900 flex items-center gap-1.5">
              <ShoppingBasket className="w-5 h-5 text-orange-500" /> 本周买菜清单
            </h1>
            <p className="text-[11px] text-stone-500 mt-0.5">
              已根据「{planName}」自动合并全部 21 餐食材
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={handleCopyAll}
              className="px-2.5 py-1.5 rounded-xl bg-orange-50 text-orange-600 border border-orange-200 text-xs font-bold flex items-center gap-1 active:scale-95 transition"
            >
              <Copy className="w-3.5 h-3.5" /> 复制
            </button>
            <button
              onClick={onResetChecks}
              className="p-1.5 rounded-xl bg-stone-100 text-stone-500 active:scale-95 transition"
              title="取消全部勾选"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex justify-between text-[11px] font-semibold text-stone-600 mb-1">
            <span>
              已采购 {checkedCount} / {items.length} 项
            </span>
            <span className="text-orange-600">{pct}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-orange-400 to-emerald-500 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      <form
        onSubmit={handleAdd}
        className="mx-4 mt-3.5 p-3 bg-white rounded-2xl border border-stone-200/70 shadow-xs space-y-2"
      >
        <div className="text-xs font-bold text-stone-700">➕ 临时加一项想买的食材</div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="食材名（如：车厘子）"
            className="flex-1 px-3 py-2 rounded-xl bg-stone-100 text-xs focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <input
            type="text"
            value={newAmount}
            onChange={(e) => setNewAmount(e.target.value)}
            placeholder="分量（如：1斤）"
            className="w-24 px-3 py-2 rounded-xl bg-stone-100 text-xs focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>
        <div className="flex items-center justify-between gap-2">
          <select
            value={newGroup}
            onChange={(e) => setNewGroup(e.target.value as ShoppingItem['group'])}
            className="px-2.5 py-1.5 rounded-xl bg-stone-100 text-xs text-stone-700 font-medium"
          >
            {GROUPS.map((g) => (
              <option key={g.key} value={g.key}>
                {g.emoji} {g.key}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="px-4 py-1.5 rounded-xl bg-orange-500 text-white text-xs font-bold flex items-center gap-1 active:scale-95 transition"
          >
            <Plus className="w-3.5 h-3.5" /> 加入清单
          </button>
        </div>
      </form>

      <div className="px-4 mt-3.5 space-y-3">
        {grouped.map((g) => (
          <div
            key={g.key}
            className="bg-white rounded-2xl border border-stone-200/70 overflow-hidden shadow-xs"
          >
            <div className="px-3.5 py-2.5 bg-stone-50 border-b border-stone-100 flex items-center justify-between">
              <span className="text-xs font-extrabold text-stone-800">
                {g.emoji} {g.key}
              </span>
              <span className="text-[11px] text-stone-400">{g.list.length} 项</span>
            </div>
            <div className="divide-y divide-stone-100">
              {g.list.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onToggleItem(item.id)}
                  className="flex items-center gap-3 px-3.5 py-2.5 cursor-pointer hover:bg-stone-50 transition"
                >
                  <div
                    className={`w-5 h-5 rounded-md flex items-center justify-center border transition shrink-0 ${
                      item.checked
                        ? 'bg-emerald-500 border-emerald-500 text-white'
                        : 'border-stone-300 bg-white'
                    }`}
                  >
                    {item.checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className={`text-sm font-medium ${
                        item.checked ? 'line-through text-stone-400' : 'text-stone-800'
                      }`}
                    >
                      {item.name}
                    </div>
                    <div className="text-[11px] text-stone-400 truncate">
                      {item.amounts.length > 1
                        ? `本周用到 ${item.amounts.length} 次：${item.amounts.slice(0, 3).join(' / ')}`
                        : item.amounts[0]}
                    </div>
                  </div>
                  {item.custom && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveCustomItem(item.id);
                      }}
                      className="p-1 text-stone-400 hover:text-rose-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
