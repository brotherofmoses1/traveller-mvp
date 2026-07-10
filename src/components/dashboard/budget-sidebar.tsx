"use client";

import { useEffect, useState } from "react";
import {
  listBudgetItems,
  updateBudgetItem,
} from "@/lib/budget/budget-service";
import type { BudgetItem } from "@/lib/budget/types";

function ProgressBar({ ratio }: { ratio: number }) {
  const clamped = Math.min(ratio, 1);
  const isOver = ratio > 1;
  const isNear = ratio >= 0.9 && ratio <= 1;

  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-background">
      <div
        className={`h-full rounded-full transition-[width] ${
          isOver ? "bg-danger" : isNear ? "bg-warning" : "bg-accent"
        }`}
        style={{ width: `${clamped * 100}%` }}
      />
    </div>
  );
}

function CategoryRow({
  item,
  onChange,
}: {
  item: BudgetItem;
  onChange: (patch: Partial<Pick<BudgetItem, "allocated" | "spent">>) => void;
}) {
  const ratio = item.allocated > 0 ? item.spent / item.allocated : 0;
  const isOver = item.allocated > 0 && item.spent > item.allocated;

  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-foreground">{item.category}</span>
        <span className="tabular text-xs text-muted">
          <span className={isOver ? "font-medium text-danger" : ""}>
            ${item.spent.toLocaleString()}
          </span>{" "}
          / ${item.allocated.toLocaleString()}
        </span>
      </div>

      <div className="mt-1.5">
        <ProgressBar ratio={ratio} />
      </div>

      {isOver && (
        <p className="mt-1 text-xs text-danger">
          ${(item.spent - item.allocated).toLocaleString()} over budget
        </p>
      )}

      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
        <label className="flex items-center gap-1.5 text-xs text-muted">
          Allocated
          <input
            type="number"
            min={0}
            value={item.allocated}
            onChange={(e) => onChange({ allocated: Number(e.target.value) })}
            className="tabular w-20 rounded-md border border-border bg-background px-2 py-1.5 text-xs text-foreground outline-none focus:border-accent"
          />
        </label>
        <label className="flex items-center gap-1.5 text-xs text-muted">
          Spent
          <input
            type="number"
            min={0}
            value={item.spent}
            onChange={(e) => onChange({ spent: Number(e.target.value) })}
            className="tabular w-20 rounded-md border border-border bg-background px-2 py-1.5 text-xs text-foreground outline-none focus:border-accent"
          />
        </label>
      </div>
    </div>
  );
}

export function BudgetSidebar({ tripId }: { tripId: string }) {
  const [items, setItems] = useState<BudgetItem[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    listBudgetItems(tripId).then((result) => {
      if (!cancelled) setItems(result);
    });
    return () => {
      cancelled = true;
    };
  }, [tripId]);

  async function handleChange(
    id: string,
    patch: Partial<Pick<BudgetItem, "allocated" | "spent">>,
  ) {
    setItems(
      (prev) =>
        prev?.map((i) => (i.id === id ? { ...i, ...patch } : i)) ?? prev,
    );
    await updateBudgetItem(id, patch);
  }

  const totalAllocated = items?.reduce((sum, i) => sum + i.allocated, 0) ?? 0;
  const totalSpent = items?.reduce((sum, i) => sum + i.spent, 0) ?? 0;
  const totalRatio = totalAllocated > 0 ? totalSpent / totalAllocated : 0;
  const isOverTotal = totalAllocated > 0 && totalSpent > totalAllocated;

  return (
    <div className="rounded-lg border border-border bg-surface p-5">
      <h2 className="font-display text-lg font-semibold text-foreground">
        Budget
      </h2>

      {items === null && (
        <div className="mt-4 space-y-3">
          <div className="h-8 animate-pulse rounded-md border border-border bg-background" />
          <div className="h-24 animate-pulse rounded-md border border-border bg-background" />
        </div>
      )}

      {items && (
        <>
          <div className="mt-4 rounded-md border border-border bg-background px-3 py-3">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-muted">Total</span>
              <span className="tabular text-sm font-semibold text-foreground">
                <span className={isOverTotal ? "text-danger" : ""}>
                  ${totalSpent.toLocaleString()}
                </span>{" "}
                <span className="font-normal text-muted">
                  / ${totalAllocated.toLocaleString()}
                </span>
              </span>
            </div>
            <div className="mt-2">
              <ProgressBar ratio={totalRatio} />
            </div>
            {isOverTotal && (
              <p className="mt-1.5 text-xs text-danger">
                Over budget by ${(totalSpent - totalAllocated).toLocaleString()}
              </p>
            )}
          </div>

          <div className="mt-5 space-y-5">
            {items.map((item) => (
              <CategoryRow
                key={item.id}
                item={item}
                onChange={(patch) => handleChange(item.id, patch)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
