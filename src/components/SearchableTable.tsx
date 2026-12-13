import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, RotateCcw, Search, Terminal, X } from 'lucide-react';

export type AppRequirement = 'wajib' | 'opsional' | 'legacy';

export interface SearchableTableItem {
  name: string;
  category: string;
  requirement?: AppRequirement;
  version?: string;
  note?: string;
  url?: string;
  winget?: string;
}

interface SearchableTableProps {
  items: SearchableTableItem[];
  placeholder?: string;
  storageKey?: string;
}

const REQUIREMENT_META: Record<
  AppRequirement,
  { label: string; badgeClass: string }
> = {
  wajib: {
    label: 'Wajib',
    badgeClass:
      'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  },
  opsional: {
    label: 'Opsional',
    badgeClass:
      'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
  },
  legacy: {
    label: 'Tidak Dipakai',
    badgeClass:
      'bg-neutral-500/15 text-neutral-600 dark:text-neutral-400 border-neutral-500/30 line-through',
  },
};

function getItemKey(item: SearchableTableItem): string {
  return `${item.category}::${item.name}`;
}

export default function SearchableTable({
  items,
  placeholder = 'Cari aplikasi, kategori, winget ID, atau catatan...',
  storageKey = 'windows-apps-checklist',
}: SearchableTableProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedRequirement, setSelectedRequirement] = useState<
    'semua' | AppRequirement
  >('semua');
  const [selectedCheckFilter, setSelectedCheckFilter] = useState<
    'semua' | 'checked' | 'unchecked'
  >('semua');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, boolean>;
        if (parsed && typeof parsed === 'object') {
          setCheckedMap(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, [storageKey]);

  const persistChecked = (next: Record<string, boolean>) => {
    setCheckedMap(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const toggleChecked = (key: string) => {
    const next = { ...checkedMap };
    if (next[key]) {
      delete next[key];
    } else {
      next[key] = true;
    }
    persistChecked(next);
  };

  const resetChecked = () => {
    persistChecked({});
  };

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ['Semua', ...unique];
  }, [items]);

  const wajibItems = useMemo(
    () => items.filter((item) => item.requirement === 'wajib'),
    [items],
  );

  const wajibCheckedCount = useMemo(
    () => wajibItems.filter((item) => checkedMap[getItemKey(item)]).length,
    [wajibItems, checkedMap],
  );

  const totalCheckedCount = useMemo(
    () => items.filter((item) => checkedMap[getItemKey(item)]).length,
    [items, checkedMap],
  );

  const wajibWingetItems = useMemo(
    () => wajibItems.filter((item) => Boolean(item.winget)),
    [wajibItems],
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();

    return items.filter((item) => {
      const req = item.requirement ?? 'opsional';

      if (selectedCategory !== 'Semua' && item.category !== selectedCategory) {
        return false;
      }

      if (selectedRequirement !== 'semua' && req !== selectedRequirement) {
        return false;
      }

      const isChecked = Boolean(checkedMap[getItemKey(item)]);
      if (selectedCheckFilter === 'checked' && !isChecked) {
        return false;
      }
      if (selectedCheckFilter === 'unchecked' && isChecked) {
        return false;
      }

      if (!q) return true;

      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.version?.toLowerCase().includes(q) ?? false) ||
        (item.note?.toLowerCase().includes(q) ?? false) ||
        (item.winget?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [
    items,
    query,
    selectedCategory,
    selectedRequirement,
    selectedCheckFilter,
    checkedMap,
  ]);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyAllWajib = () => {
    const script = wajibWingetItems
      .map((item) => `winget install --id ${item.winget} -e`)
      .join('\n');
    void copyText('all-wajib', script);
  };

  return (
    <div className="my-4 rounded-lg border border-[var(--ifm-color-emphasis-300)] bg-[var(--ifm-background-surface-color)] p-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ifm-color-emphasis-600)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
            className="w-full rounded-md border border-[var(--ifm-color-emphasis-300)] bg-[var(--ifm-background-color)] py-1.5 pr-8 pl-8 text-xs text-[var(--ifm-font-color-base)] outline-none focus:border-[var(--ifm-color-primary)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Hapus pencarian"
              className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-[var(--ifm-color-emphasis-600)] hover:text-[var(--ifm-font-color-base)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          aria-label="Filter kategori"
          className="rounded-md border border-[var(--ifm-color-emphasis-300)] bg-[var(--ifm-background-color)] px-2.5 py-1.5 text-xs text-[var(--ifm-font-color-base)] outline-none focus:border-[var(--ifm-color-primary)]"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === 'Semua' ? 'Semua Kategori' : category}
            </option>
          ))}
        </select>

        <select
          value={selectedCheckFilter}
          onChange={(e) =>
            setSelectedCheckFilter(
              e.target.value as 'semua' | 'checked' | 'unchecked',
            )
          }
          aria-label="Filter status checklist"
          className="rounded-md border border-[var(--ifm-color-emphasis-300)] bg-[var(--ifm-background-color)] px-2.5 py-1.5 text-xs text-[var(--ifm-font-color-base)] outline-none focus:border-[var(--ifm-color-primary)]"
        >
          <option value="semua">Semua Checklist</option>
          <option value="unchecked">Belum Dicek</option>
          <option value="checked">Sudah Dicek</option>
        </select>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {(
            [
              { key: 'semua', label: 'Semua' },
              { key: 'wajib', label: 'Wajib' },
              { key: 'opsional', label: 'Opsional' },
              { key: 'legacy', label: 'Tidak Dipakai' },
            ] as const
          ).map((tab) => {
            const active = selectedRequirement === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSelectedRequirement(tab.key)}
                className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition ${
                  active
                    ? 'border-[var(--ifm-color-primary)] bg-[var(--ifm-color-primary)] text-white'
                    : 'border-[var(--ifm-color-emphasis-300)] bg-transparent text-[var(--ifm-font-color-base)] hover:bg-[var(--ifm-color-emphasis-100)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] text-[var(--ifm-color-emphasis-700)]">
            Wajib: {wajibCheckedCount}/{wajibItems.length} selesai
          </span>
          {totalCheckedCount > 0 && (
            <button
              type="button"
              onClick={resetChecked}
              title="Reset semua checklist"
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--ifm-color-emphasis-300)] bg-transparent px-1.5 py-0.5 text-[11px] text-[var(--ifm-color-emphasis-700)] transition hover:border-red-400 hover:text-red-500"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset ({totalCheckedCount})</span>
            </button>
          )}
          {wajibWingetItems.length > 0 && (
            <button
              type="button"
              onClick={handleCopyAllWajib}
              title={`Salin ${wajibWingetItems.length} command winget untuk aplikasi Wajib`}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--ifm-color-emphasis-300)] bg-[var(--ifm-background-color)] px-2 py-0.5 text-[11px] font-medium text-[var(--ifm-font-color-base)] transition hover:border-[var(--ifm-color-primary)] hover:text-[var(--ifm-color-primary)]"
            >
              {copiedKey === 'all-wajib' ? (
                <>
                  <Check className="h-3 w-3 text-emerald-500" />
                  <span>Disalin ({wajibWingetItems.length})</span>
                </>
              ) : (
                <>
                  <Terminal className="h-3 w-3" />
                  <span>Copy All Wajib ({wajibWingetItems.length})</span>
                </>
              )}
            </button>
          )}
          <span className="text-[11px] text-[var(--ifm-color-emphasis-600)]">
            {filteredItems.length} / {items.length} aplikasi
          </span>
        </div>
      </div>

      <div className="mt-2.5 max-h-[520px] overflow-auto rounded-md border border-[var(--ifm-color-emphasis-200)]">
        <table className="mb-0 w-full border-collapse text-left text-xs leading-tight">
          <thead className="sticky top-0 z-10 bg-[var(--ifm-background-surface-color)] shadow-[0_1px_0_0_var(--ifm-color-emphasis-300)]">
            <tr>
              <th className="w-8 px-2 py-1.5 text-center font-semibold">
                <span className="sr-only">Selesai</span>
              </th>
              <th className="px-2.5 py-1.5 font-semibold">Aplikasi</th>
              <th className="px-2.5 py-1.5 font-semibold">Kategori</th>
              <th className="px-2.5 py-1.5 font-semibold">Status</th>
              <th className="px-2.5 py-1.5 font-semibold">Keterangan</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-2.5 py-4 text-center text-[var(--ifm-color-emphasis-600)]"
                >
                  Tidak ada aplikasi yang cocok dengan filter saat ini.
                </td>
              </tr>
            ) : (
              filteredItems.map((item, idx) => {
                const req = item.requirement ?? 'opsional';
                const meta = REQUIREMENT_META[req];
                const itemKey = getItemKey(item);
                const rowKey = `${itemKey}-${idx}`;
                const isCopied = copiedKey === rowKey;
                const isChecked = Boolean(checkedMap[itemKey]);

                return (
                  <tr
                    key={rowKey}
                    className={`border-b border-[var(--ifm-color-emphasis-200)] transition-colors last:border-b-0 hover:bg-[var(--ifm-color-emphasis-100)] ${
                      isChecked ? 'opacity-65' : ''
                    }`}
                  >
                    <td className="px-2 py-1.5 text-center">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleChecked(itemKey)}
                        aria-label={`Tandai ${item.name} sudah terpasang`}
                        className="h-3.5 w-3.5 cursor-pointer accent-[var(--ifm-color-primary)]"
                      />
                    </td>
                    <td
                      className={`px-2.5 py-1.5 font-medium whitespace-nowrap ${
                        req === 'legacy' ? 'line-through opacity-70' : ''
                      }`}
                    >
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--ifm-color-primary)] hover:underline"
                        >
                          {item.name}
                        </a>
                      ) : (
                        item.name
                      )}
                      {item.version && (
                        <span className="ml-1.5 text-[11px] font-normal text-[var(--ifm-color-emphasis-600)]">
                          {item.version}
                        </span>
                      )}
                    </td>
                    <td className="px-2.5 py-1.5 whitespace-nowrap text-[var(--ifm-color-emphasis-700)]">
                      {item.category}
                    </td>
                    <td className="px-2.5 py-1.5 whitespace-nowrap">
                      <span
                        className={`inline-block rounded-full border px-2 py-0.5 text-[11px] font-medium ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>
                    </td>
                    <td className="px-2.5 py-1.5 text-[var(--ifm-color-emphasis-700)]">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.note && <span>{item.note}</span>}
                        {item.winget && (
                          <button
                            type="button"
                            onClick={() =>
                              void copyText(
                                rowKey,
                                `winget install --id ${item.winget} -e`,
                              )
                            }
                            title={`Salin: winget install --id ${item.winget} -e`}
                            className="inline-flex cursor-pointer items-center gap-1 rounded border border-[var(--ifm-color-emphasis-300)] bg-[var(--ifm-background-color)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ifm-color-emphasis-800)] transition hover:border-[var(--ifm-color-primary)] hover:text-[var(--ifm-color-primary)]"
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-2.5 w-2.5 text-emerald-500" />
                                <span>Disalin</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-2.5 w-2.5" />
                                <span>{item.winget}</span>
                              </>
                            )}
                          </button>
                        )}
                        {!item.note && !item.winget && <span>-</span>}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
