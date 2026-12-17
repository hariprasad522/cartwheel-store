import { useListingFilters } from "../../lib/useListingFilters";
import { SORTS } from "../../lib/filters";

const SortSelect = ({ className = "" }) => {
  const { filters, update } = useListingFilters();

  return (
    <select
      aria-label="Sort by"
      value={filters.sort}
      onChange={(e) => update({ sort: e.target.value })}
      className={`min-h-11 rounded-lg border border-line bg-panel px-3 text-sm font-medium ${className}`}
    >
      {SORTS.map((s) => (
        <option key={s.value} value={s.value}>{s.label}</option>
      ))}
    </select>
  );
};

export default SortSelect;