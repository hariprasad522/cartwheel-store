import { useSearchParams } from "react-router";
import { PAGE_SIZE, parseFilters, toSearchParams } from "../lib/filters";

export const useListingFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = parseFilters(searchParams);

  // Change some filters. Any change resets "show more", unless it sets `show` itself.
  const update = (changes) =>
    setSearchParams(toSearchParams({ ...filters, show: PAGE_SIZE, ...changes }), {
      replace: true,
    });

  const clear = () => setSearchParams({}, { replace: true });

  return { filters, update, clear };
};