import { brands, brandLink } from "./routes";
import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Package } from "lucide-react";
import frames from "./photoFrames.json";
import photos from "./photos.json";
import dimensions from "./sizes.json";

const covers = [
  "/pipe-range.jpg",
  "/products/image4.jpeg",
  "/products/image27.png",
  "/products/image38.jpeg",
  "/products/image20.jpeg",
  "/products/image50.png",
];
const entries = Object.entries(photos).map(([name, image]) => {
  const sizes = dimensions.filter((row) => row[1] === name);
  const sheet = sizes[0]?.[0] ?? 0;
  const category =
    sheet === 7
      ? name.includes("PN16")
        ? 0
        : /valve|nozzle/.test(name)
          ? 2
          : 1
      : [1, 2, 4, 2, 3, 5, 1][sheet];
  return { name, image, sizes, category };
});
// Schematic side views for products without embedded workbook photos.
const drawings = {
  pipe: "M20 40H160V70H20Z M14 27H25V83H14Z M155 27H166V83H155Z M84 13H96V97H84Z",
  bend: "M45 20V42Q45 86 89 86H135V56H89Q75 56 75 42V20Z M32 12H88V22H32Z M135 43H145V99H135Z",
  tee: "M30 48H74V23H106V48H150V80H30Z M60 13H120V23H60Z M20 34H30V94H20Z M150 34H160V94H150Z",
  branch:
    "M30 43H77V22H103V43H150V83H30Z M67 12H113V22H67Z M20 31H30V95H20Z M150 31H160V95H150Z",
  reducer:
    "M30 30H63L120 42H150V68H120L63 80H30Z M20 14H30V96H20Z M150 29H160V81H150Z",
  collar:
    "M42 30H138V80H42Z M35 20H48V90H35Z M132 20H145V90H132Z M28 27H152V34H28Z M28 76H152V83H28Z",
  socket:
    "M42 35H111V30H145V80H111V75H42Z M33 18H44V92H33Z M136 25H148V85H136Z",
  tail: "M30 36H150V74H30Z M25 18H37V92H25Z",
  cap: "M50 25H114Q130 25 130 41V69Q130 85 114 85H50Z M45 20H58V90H45Z",
  plug: "M52 30H108V80H52Z M108 20H130V90H108Z M62 30V80M71 30V80M80 30V80M89 30V80M98 30V80",
  nipple:
    "M22 35H158V75H22Z M78 25H102V85H78Z M32 35V75M41 35V75M50 35V75M129 35V75M138 35V75M147 35V75",
  tap: "M28 44H74V23H96V44H112Q145 44 145 80H122Q122 65 110 65H28Z M56 14H114V23H56Z M119 80H148V89H119Z",
  air: "M65 33Q90 0 115 33L123 64Q123 77 102 80V95H78V80Q57 77 57 64Z M55 42H125V51H55Z M81 12H99V22H81Z",
  saw: "M22 75V40Q22 20 42 20H135L160 60L146 81L128 50L123 34H43Q34 34 34 45V75Z M22 75H136V80H22Z",
  chain:
    "M12 70L100 53L120 70L15 84Z M100 53C72 0 160 0 159 43Q158 76 120 70L115 61Q151 68 149 40C146 10 92 17 110 52Z",
  heater: "M90 12A43 43 0 1 0 90 98A43 43 0 1 0 90 12Z M130 46H169V64H130Z",
};
// Source dimensions and the visible artwork bounds, excluding blank margins.
export function FramedImage({ src, alt }) {
  const [width, height, x, y, w, h] = frames[src];
  return (
    <svg
      className={/image(5[3-9]|6[01])\./.test(src) ? "gray-canvas" : undefined}
      viewBox={[x, y, w, h].join(" ")}
      preserveAspectRatio="xMidYMid meet"
      role={alt ? "img" : "presentation"}
      aria-label={alt || undefined}
    >
      <image href={import.meta.env.BASE_URL + src.slice(1)} width={width} height={height} />
    </svg>
  );
}
function ProductImage({ image, name }) {
  if (name === "Inder Die set")
    return (
      <div className="product-media die-set">
        <FramedImage src={image} alt="Inder die set 15–25 mm" />
        <FramedImage
          src="/products/image54.jpeg"
          alt="Inder die set 32–50 mm"
        />
      </div>
    );
  if (image.startsWith("/"))
    return (
      <div className="product-media">
        <FramedImage src={image} alt={name} />
      </div>
    );
  return (
    <figure className="product-media">
      <svg viewBox="0 0 180 110" role="img" aria-label={name + " illustration"}>
        <path d={drawings[image]} strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <figcaption>Illustration</figcaption>
    </figure>
  );
}

// Logo-only headings in the July 2026 price list. Explicit names take priority.
function brandOf({ name, category }) {
  const named = brands.find((b) => name.startsWith(b + " "));
  if (named) return named;
  if (category === 4) return "BN Paul";
  if (category === 3) return "Krishna Rubber";
  if (["CI butterfly valve", "Stainless steel ball valve"].includes(name))
    return "GEW";
  if (name === "DI resilient seated sluice valve") return "DI valves";
}
const logos = [
  ["VG", 2],
  ["VNC", 10],
  ["BN Paul", 19],
  ["Shaurya", 33],
  ["DI valves", 34],
  ["GEW", 35],
  ["Krishna Rubber", 39],
  ["Ludhra", 41],
  ["Inder", 52],
];
const portfolio = brands.map((name) => ({
  name,
  items: entries.filter((item) => brandOf(item) === name),
}));
// Keep the logo brands first, followed by brands listed by name only.
const brandCards = [...logos.map(([name]) => name), ...brands.filter(
  (name) => !logos.some(([key]) => key === name),
)].map((name) => ({
  ...portfolio.find((brand) => brand.name === name),
  logo: logos.find(([key]) => key === name)?.[1],
}));

export function OurBrands() {
  const grid = React.useRef(null);
  const [pageSize, setPageSize] = useState(6);
  const [offset, setOffset] = useState(0);
  React.useLayoutEffect(() => {
    const update = () => {
      const columns = getComputedStyle(grid.current).getPropertyValue("--card-columns");
      setPageSize(Number(columns) * 2);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(grid.current);
    return () => observer.disconnect();
  }, []);

  const page = Math.floor(offset / pageSize);
  const pages = Math.ceil(brandCards.length / pageSize);
  const swipe = React.useRef(null);
  const swiped = React.useRef(false);

  function changePage(direction) {
    const next = page + direction;
    if (next >= 0 && next < pages) setOffset(next * pageSize);
  }

  function startSwipe(event) {
    swiped.current = false;
    swipe.current = event.isPrimary && event.pointerType === "touch"
      ? { x: event.clientX, y: event.clientY, id: event.pointerId }
      : null;
  }

  function endSwipe(event) {
    const start = swipe.current;
    swipe.current = null;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
    swiped.current = true;
    changePage(dx < 0 ? 1 : -1);
  }

  return (
    <section id="brands">
      <div className="wrap catalogue">
        <div className="catalogue-intro">
          <div className="brand-heading">
            <h2>Our Brands</h2>
            <div className="brand-controls">
              <button type="button" aria-label="Previous brands" aria-controls="brand-grid"
                disabled={page === 0} onClick={() => changePage(-1)}>
                <ArrowLeft />
              </button>
              <span aria-live="polite" aria-atomic="true">{page + 1} / {pages}</span>
              <button type="button" aria-label="Next brands" aria-controls="brand-grid"
                disabled={page === pages - 1} onClick={() => changePage(1)}>
                <ArrowRight />
              </button>
            </div>
          </div>
          <p>Select a brand to see its products and available sizes.</p>
        </div>
        <div
          className="brand-window"
          id="brand-grid"
          ref={grid}
          role="group"
          aria-label="Brands"
          onPointerDown={startSwipe}
          onPointerUp={endSwipe}
          onPointerCancel={() => (swipe.current = null)}
          onClickCapture={(event) => {
            if (swiped.current && event.detail > 0) event.preventDefault();
          }}
        >
          <div className="brand-track" key={pageSize} style={{ "--page": page }}>
            {Array.from({ length: pages }, (_, index) => (
              <div className="logo-grid" key={index} inert={index !== page}>
                {brandCards.slice(index * pageSize, (index + 1) * pageSize).map(({ name, logo, items }) => (
                  <a key={name} href={import.meta.env.BASE_URL + brandLink(name).slice(1)}>
                    {logo && (
                      <FramedImage
                        src={"/brands/image" + logo + (logo === 10 ? ".jpeg" : ".png")}
                        alt=""
                      />
                    )}
                    <span>{name}</span>
                    <small className="brand-count">
                      <Package size={16} aria-hidden="true" />
                      {items.length} {items.length === 1 ? "product" : "products"}
                    </small>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Detail({ items }) {
  const [term, set] = useState("");
  const words = term.trim().toLowerCase().split(/\s+/);
  const filtered = items.filter(({ name, sizes }) =>
    words.every((w) =>
      (name + " " + sizes.map((r) => r[2]).join(" ")).toLowerCase().includes(w),
    ),
  );
  return (
    <>
      <div className="filters">
        <input
          type="search"
          aria-label="Search brand products"
          placeholder="Search by product or size"
          value={term}
          onChange={(e) => set(e.target.value)}
        />
        <span aria-live="polite">
          {filtered.length} of {items.length} products
        </span>
      </div>
      <div className="grid variants">
        {filtered.map(({ name, image, sizes }) => (
          <article key={name}>
            <ProductImage image={image} name={name} />
            <h3>{name}</h3>
            <p>
              {sizes.length
                ? sizes.map((r) => r[2]).join(" · ")
                : "Sizes available on request"}
            </p>
          </article>
        ))}
      </div>
      {!filtered.length && (
        <button onClick={() => set("")}>No matches. Clear search</button>
      )}
      <a className="back" href={import.meta.env.BASE_URL + "#brands"}>
        <ArrowLeft />
        All brands
      </a>
    </>
  );
}
const path =
  location.pathname.slice(import.meta.env.BASE_URL.length - 1).replace(/(?:index\.html|\/)?$/, "").replace(/\/$/, "") +
  "/";
const selected = portfolio.find((b) => brandLink(b.name) === path);
export const pageSection = selected ? "brands" : null;
export default function Catalogue({ products }) {
  return (
    <section className="wrap catalogue" id="products">
      <div className="catalogue-intro">
        <h2>Our Products</h2>
      </div>
      <div className="grid overview">
        {products.map(([name, desc], i) => (
          <article key={name}>
            <ProductImage image={covers[i]} name={name} />
            <h3>{name}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
export function ProductPage() {
  const title = selected.name + " products";
  React.useEffect(() => {
    document.title = title + " | Shuvashree Suppliers";
  }, [title]);
  return (
    <section className="wrap catalogue product-page">
      <a className="back" href={import.meta.env.BASE_URL + "#brands"}>
        <ArrowLeft /> All brands
      </a>
      <div className="catalogue-intro">
        <h1>{title}</h1>
      </div>
      <Detail items={selected.items} />
    </section>
  );
}
