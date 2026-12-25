import { useState } from "react";

const Gallery = ({ images, title }) => {
  const photos = images.slice(0, 4);
  const [selected, setSelected] = useState(0);

  return (
    <div>
      <div className="rounded-xl border border-line bg-panel p-5 shadow-card">
        <img
          src={photos[selected]}
          alt={title}
          className="aspect-square w-full rounded-lg bg-tile object-contain"
        />
      </div>

      {photos.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {photos.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setSelected(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-pressed={i === selected}
              className={`rounded-xl border-2 bg-panel p-1.5 ${i === selected ? "border-marigold" : "border-line"}`}
            >
              <img src={src} alt="" className="aspect-square w-full rounded-lg bg-tile object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;