import BudgetRing from "../BudgetRing";
import { CATEGORIES } from "../../lib/categories";
import { SLIDER_MAX } from "../../lib/filters";
import { formatINR } from "../../lib/format";
import { useBudget } from "../../lib/useBudget";
import { useListingFilters } from "../../lib/useListingFilters";

const FilterPanel = ({ showCategories = true }) => {
  const { used, limit, left } = useBudget();
  const { filters, update } = useListingFilters();

  const toggleCategory = (slug) =>
    update({
      categories: filters.categories.includes(slug)
        ? filters.categories.filter((s) => s !== slug)
        : [...filters.categories, slug],
    });

  const maxLabel = filters.max ? formatINR(filters.max) : "Any price";

  return (
    <div className="space-y-6">
      {showCategories && (
        <fieldset>
          <legend className="mb-1 font-semibold">Category</legend>
          {CATEGORIES.map((c) => (
            <label key={c.slug} className="flex min-h-10 cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={filters.categories.includes(c.slug)}
                onChange={() => toggleCategory(c.slug)}
                className="size-5 accent-ink"
              />
              {c.label}
            </label>
          ))}
        </fieldset>
      )}

      <label className="block">
        <span className="font-semibold">Max price: {maxLabel}</span>
        <input
          type="range"
          min="500"
          max={SLIDER_MAX}
          step="100"
          value={Math.min(filters.max ?? SLIDER_MAX, SLIDER_MAX)}
          aria-valuetext={maxLabel}
          onChange={(e) => {
            const value = Number(e.target.value);
            update({ max: value >= SLIDER_MAX ? null : value });
          }}
          className="mt-3 w-full accent-marigold"
        />
      </label>

      <div className="flex items-center gap-3 rounded-lg bg-marigold-soft p-3">
        <BudgetRing used={used} limit={limit} size={56} />
        <label className="flex cursor-pointer items-start gap-2 text-[13px] text-muted">
          <input
            type="checkbox"
            checked={filters.fits}
            onChange={(e) => update({ fits: e.target.checked })}
            className="mt-0.5 size-4 shrink-0 accent-ink"
          />
          <span>
            Only show items that fit my budget
            <br />
            <b className="text-ink">
              {left > 0 ? `Up to ${formatINR(left)}` : "Your budget is used up"}
            </b>
          </span>
        </label>
      </div>
    </div>
  );
};

export default FilterPanel;