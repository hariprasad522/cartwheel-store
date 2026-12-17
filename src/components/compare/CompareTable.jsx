import { Link } from "react-router";
import { CATEGORIES } from "../../lib/categories";
import { pickBestValue } from "../../lib/compare";
import { formatINR } from "../../lib/format";

const categoryLabel = (slug) => CATEGORIES.find((c) => c.slug === slug)?.label ?? "";
const stockText = (p) => (!p.inStock ? "Out of stock" : p.lowStock ? "Low stock" : "In stock");

const CompareTable = ({ products, onRemove }) => {
  const multi = products.length > 1;
  const lowestPrice = Math.min(...products.map((p) => p.price));
  const topRating = Math.max(...products.map((p) => p.rating));
  const best = pickBestValue(products);

  const isBest = (p) => best?.id === p.id;
  const tint = (p) => (isBest(p) ? "bg-marigold-soft" : "");

  const rows = [
    {
      label: "Price",
      value: (p) => (
        <>
          {formatINR(p.price)}
          {multi && p.price === lowestPrice && <b> (lowest price)</b>}
        </>
      ),
    },
    {
      label: "Rating",
      value: (p) =>
        multi && p.rating === topRating ? (
          <b>{p.rating.toFixed(1)} / 5 (best rating)</b>
        ) : (
          `${p.rating.toFixed(1)} / 5`
        ),
    },
    { label: "Stock", value: stockText },
    { label: "Category", value: (p) => categoryLabel(p.category) },
  ];

 

  return (
    <table className="w-full min-w-[640px] border-collapse text-left">
      <caption className="sr-only">Comparison of {products.length} products</caption>

      <thead>
        <tr>
          <td className="w-36 sm:w-44">
            <span className="sr-only">Feature</span>
          </td>
          {products.map((p) => (
            <th key={p.id} scope="col" className={`p-4 text-left align-top font-normal ${tint(p)}`}>
              <img src={p.thumbnail} alt="" className="mb-2 size-24 rounded-lg bg-tile object-cover" />
              <Link to={`/product/${p.id}`} className="font-bold hover:underline">
                {p.title}
              </Link>
              {isBest(p) && <p className="mt-1 font-bold text-marigold-ink">✓ Best value</p>}
              <button
                type="button"
                onClick={() => onRemove(p.id)}
                aria-label={`Remove ${p.title} from comparison`}
                className="mt-2 block py-1.5 text-sm text-over underline"
              >
                Remove
              </button>
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <th
              scope="row"
              className="sticky left-0 border-t border-line bg-panel px-4 py-3.5 text-left font-normal text-muted"
            >
              {row.label}
            </th>
            {products.map((p) => (
              <td key={p.id} className={`border-t border-line px-4 py-3.5 ${tint(p)}`}>
                {row.value(p)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CompareTable;