import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ChevronLeft,
  ChevronRight,
  Landmark,
  Building2,
  ArrowUp,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  Menu,
  X,
} from "lucide-react";
import "@fontsource-variable/manrope/index.css";
import Hero from "./Hero";
import Catalogue, {
  FramedImage,
  OurBrands,
  ProductPage,
  pageSection,
} from "./Catalogue";
import "@fontsource-variable/dm-sans/index.css";
import "./style.css";

const maps = "https://maps.app.goo.gl/EiuUyyRK4Lk16x9r6",
  email = "shuvashree.supplier@gmail.com";
const products = [
  [
    "Pipes & piping systems",
    "PE-100 HDPE for irrigation and water mains, galvanized iron and ductile iron for distribution, and uPVC, cPVC and PPR for plumbing.",
  ],
  [
    "Fittings & couplings",
    "HDPE electrofusion, butt-fusion and compression fittings, plus brass, iron and plastic elbows, tees, reducers, unions and flanges.",
  ],
  [
    "Valves & flow control",
    "Gate, sluice, butterfly, ball, non-return and air release valves for municipal, industrial and residential water networks.",
  ],
  [
    "Gaskets & water accessories",
    "Rubber gaskets and sheets, multi-jet, Woltman and electromagnetic meters, manhole covers, surface boxes, storage tanks, pumps, solvent cements and sealants.",
  ],
  [
    "Flanges",
    "Slip-on, blind and forged flanges in mild steel, carbon steel and galvanized iron.",
  ],
  [
    "Tools & spares",
    "Pipe cutters, wrenches, vices, threading dies and spare heads for installation and repairs.",
  ],
];
const stats = [
  ["15+", "Dealer outlets"],
  ["6", "Warehouse & yard", "kattha"],
  ["15–300+", "Common stock sizes", "mm"],
  ["Nationwide", "Delivery coverage"],
];
function ImpactStats() {
  const list = React.useRef(null);
  React.useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.35) return;
      observer.disconnect();
      if (!motion.matches) list.current?.classList.add("rolling");
    }, { threshold: 0.35 });
    observer.observe(list.current);
    return () => observer.disconnect();
  }, []);

  return (
    <dl ref={list}>
      {stats.map(([value, label, unit]) => (
        <div key={label}>
          <dt>
            {unit && <span className="stat-unit">{unit} · </span>}
            {label}
          </dt>
          <dd>
            {Array.from(value, (char, i) => {
              if (!/\d/.test(char)) return char;
              // Keep the real digit available to screen readers throughout the roll.
              const digits = "0123456789".repeat(2).slice(0, 10 + Number(char));
              return (
                <span className="digit" key={i}>
                  <span className="reel" style={{ "--travel": digits.length * 100 + "%" }}>
                    <span aria-hidden="true" data-roll={digits.split("").join("\n")} />
                    {char}
                  </span>
                </span>
              );
            })}
          </dd>
        </div>
      ))}
    </dl>
  );
}

const clients = [
  [
    "HELVETAS Nepal",
    "INGO",
    "helvetas.png",
    "https://www.helvetas.org/en/nepal",
  ],
  ["SUSWA Project", "Project", "suswa.png", "https://suswa.org/"],
  ["LACC Project", "Project", "lacc.png", "https://www.laccp.org.np/"],
  [
    "DAI / USAID",
    "International development",
    "dai.svg",
    "https://www.dai.com/",
  ],
  ["SOSEC Nepal", "NGO", "sosec.jpeg", "https://sosec.org.np/"],
  [
    "Sundar Nepal Sanstha",
    "NGO",
    "sundar.svg",
    "https://www.sundarnepal.org.np/",
  ],
  ["SAC Surkhet", "NGO", "sac.png", "https://sacnepal.org.np/"],
  ["BASE Org", "NGO", "base.png", "https://nepalbase.org/"],
];
const offices = [
  ["Lumbini", "Province", Landmark],
  ["Karnali", "Province", Landmark],
  ["Sudurpashchim", "Province", Landmark],
  ["Dang", "District, Lumbini", MapPin],
  ["Municipal offices", "Local government", Building2],
];
function Clients() {
  const swipe = React.useRef(null);
  function startSwipe(event) {
    const row = event.currentTarget;
    const animations = row
      .getAnimations({ subtree: true })
      .filter((a) => a.animationName === "client-glide");
    if (!animations.length) return;
    const step = row.children[1].offsetLeft - row.children[0].offsetLeft;
    swipe.current = {
      x: event.touches[0].clientX,
      step,
      animations: animations.map((a) => [a, a.currentTime]),
    };
  }
  function moveSwipe(event) {
    if (!swipe.current) return;
    const { x, step, animations } = swipe.current;
    const distance = event.touches[0].clientX - x;
    for (const [animation, time] of animations) {
      const duration = animation.effect.getTiming().duration;
      animation.currentTime =
        ((time + ((distance / step) * duration) / clients.length) % duration) +
        duration;
    }
  }
  return (
    <section
      className="wrap catalogue"
      id="clients"
      aria-labelledby="clients-title"
    >
      <div className="catalogue-intro">
        <h2 id="clients-title">Prestigious Clients</h2>
        <p>
          We supply pipes, valves and fittings for drinking water and sanitation
          projects across Nepal. Our clients include local and international
          development organizations, as well as provincial and municipal offices.
        </p>
      </div>
      <ul
        className="client-list"
        style={{ "--count": clients.length }}
        onTouchStart={startSwipe}
        onTouchMove={moveSwipe}
        onTouchEnd={() => (swipe.current = null)}
        onTouchCancel={() => (swipe.current = null)}
      >
        {clients.map(([name, kind, logo, url], i) => (
          <li key={name} style={{ "--slot": i }}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              <FramedImage src={"/clients/" + logo} alt="" />
              <span>{name}</span>
              <small>{kind}</small>
            </a>
          </li>
        ))}
      </ul>
      <div className="offices">
        <h3>Government Offices</h3>
        <ul>
          {offices.map(([name, level, Icon]) => (
            <li key={name}>
              <div>
                <Icon aria-hidden="true" />
                <span>{name}</span>
                <small>{level}</small>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
const leaders = [
  {
    name: "Yagna Bahadur Shakya",
    role: "Managing Director",
    position: "left",
    summary: "Guides business strategy and leads day-to-day operations.",
  },
  {
    name: "Shree Krishna Shakya",
    role: "Proprietor · Procurement & Logistics",
    position: "center",
    summary: "Sources materials and plans stock deliveries.",
  },
  {
    name: "Srijan Shakya",
    role: "Head of Sales & Project Supplies",
    position: "right",
    summary: "Prepares quotes and helps clients plan project orders.",
  },
];

function Leadership() {
  const [active, setActive] = useState(1);
  const [expanded, setExpanded] = useState(false);

  function select(index) {
    setExpanded(false);
    setActive((index + leaders.length) % leaders.length);
  }

  return (
    <div className="leadership" role="group" aria-label="Leadership profiles">
      {[-1, 0, 1].map((offset) => {
        const index = (active + offset + leaders.length) % leaders.length;
        const { name, role, position, summary } = leaders[index];
        const featured = offset === 0;
        return (
          <button
            key={position}
            type="button"
            className={featured ? "leader featured" : "leader"}
            aria-expanded={featured ? expanded : undefined}
            aria-label={featured ? undefined : `Show ${name}, ${role}`}
            onClick={() => featured ? setExpanded(!expanded) : select(index)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setExpanded(false);
            }}
          >
            <img src={import.meta.env.BASE_URL + "leadership.jpg"} loading="lazy" alt="" style={{ objectPosition: position }} />
            <span className="leader-info">
              <span className="leader-role">{role}</span>
              <strong>{name}</strong>
              {featured && (
                <>
                  {expanded && <span className="leader-summary">{summary}</span>}
                  <span className="profile-action">{expanded ? "Hide details" : "View profile"}</span>
                </>
              )}
            </span>
          </button>
        );
      })}
      <button type="button" className="leader-nav previous" aria-label="Previous leader" onClick={() => select(active - 1)}>
        <ChevronLeft />
      </button>
      <button type="button" className="leader-nav next" aria-label="Next leader" onClick={() => select(active + 1)}>
        <ChevronRight />
      </button>
    </div>
  );
}

const sections = [
  ["home", "Home"],
  ["products", "Products"],
  ["brands", "Our Brands"],
  ["clients", "Clients"],
  ["distribution", "Distribution"],
  ["about", "About us"],
  ["contact", "Contact"],
];
function useActiveSection() {
  const [active, setActive] = useState(pageSection || "home");
  React.useEffect(() => {
    const header = document.querySelector("header");
    const targets = sections.map(([id]) => document.getElementById(id));
    // The store map and the sales footer share the Contact link.
    if (!pageSection)
      targets[targets.length - 1] = document.querySelector(".location");
    let frame = 0;
    function update() {
      frame = 0;
      const line = header.offsetHeight + Math.min(100, innerHeight * 0.15);
      const bottom =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      if (pageSection) {
        setActive(
          bottom ||
            document.getElementById("contact").getBoundingClientRect().top <=
              Math.max(line, innerHeight * 0.5)
            ? "contact"
            : pageSection,
        );
        return;
      }
      const index = targets.findLastIndex(
        (node) => node.getBoundingClientRect().top <= line,
      );
      setActive(bottom ? "contact" : sections[Math.max(index, 0)][0]);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return active;
}
const whatsappContacts = [
  ["Bijay Tharu", "9861210976"],
  ["Srijan Shakya", "9866600633"],
];
function WhatsAppChat() {
  return (
    <>
      <button
        className="chat-toggle"
        popoverTarget="sales-chat"
        aria-label="WhatsApp chat options"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M12 1a10.9 10.9 0 0 0-9.45 16.34L1 23l5.8-1.52A10.91 10.91 0 1 0 12 1Zm0 1.9a9.02 9.02 0 1 1-4.62 16.78l-.34-.2-3.35.88.9-3.27-.22-.35A9.02 9.02 0 0 1 12 2.9Z"
          />
          <path d="M8.3 6.7c-.3 0-.58.1-.82.36-.34.36-1.03 1.02-1.03 2.46 0 1.43 1.05 2.83 1.2 3.02.15.2 2.05 3.15 5.08 4.36 2.5 1 3.01.71 3.56.66.54-.05 1.78-.73 2.02-1.43.25-.69.25-1.29.18-1.42-.08-.12-.28-.2-.57-.34l-2.12-1c-.29-.1-.49-.15-.69.14l-.96 1.18c-.17.2-.35.22-.64.08-1.81-.91-2.97-1.95-3.84-3.37-.17-.29.05-.45.2-.6l.66-.86c.1-.2.05-.37-.02-.52l-.98-2.32c-.16-.39-.35-.4-.59-.4Z" />
        </svg>
      </button>
      <div popover="auto" id="sales-chat" aria-labelledby="chat-heading">
        <h2 id="chat-heading">Chat on WhatsApp</h2>
        <button
          className="chat-close"
          popoverTarget="sales-chat"
          popoverTargetAction="hide"
          aria-label="Close chat options"
        >
          <X />
        </button>
        {whatsappContacts.map(([name, number]) => (
          <a
            key={number}
            href={"https://wa.me/977" + number}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.currentTarget.parentElement.hidePopover()}
          >
            <MessageCircle aria-hidden="true" />
            {name}
          </a>
        ))}
      </div>
    </>
  );
}
function App() {
  React.useLayoutEffect(() => {
    const jump = () => {
      const hash = location.hash.slice(1);
      if (hash.startsWith("products/")) {
        location.replace(import.meta.env.BASE_URL + "#products");
        return;
      }
      if (hash.startsWith("brands/")) {
        location.replace(import.meta.env.BASE_URL + hash.toLowerCase().replaceAll("%20", "-") + "/");
        return;
      }
    };
    jump();
    // Cross-page fragments may be resolved before React mounts their targets.
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, []);

  const active = useActiveSection();
  const [menu, toggle] = useState(false);
  return (
    <div id="home">
      <div className="strip">
        <div className="wrap">
          <a href={maps}>
            <MapPin />
            Nepalgunj, Banke, Nepal
          </a>
          <a href="tel:+97781590578">
            <Phone />
            081-590578
          </a>
          <a href={"mailto:" + email}>
            <Mail />
            {email}
          </a>
        </div>
      </div>
      <header>
        <div className="wrap">
          <a className="logo" href={import.meta.env.BASE_URL + "#home"} onClick={() => toggle(false)}>
            <span className="symbol" />
            <span className="word">Shuvashree Suppliers</span>{" "}
          </a>
          <nav aria-label="Main navigation" className={menu ? "open" : ""}>
            {sections.map(([id, label]) => (
              <a
                key={id}
                href={id === "contact" ? "#contact" : import.meta.env.BASE_URL + "#" + id}
                aria-current={active === id ? "location" : undefined}
                onClick={() => toggle(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <a className="btn" href="#contact" onClick={() => toggle(false)}>
            Get a quote
          </a>
          <button
            className="burger"
            aria-label="Toggle navigation"
            aria-expanded={menu}
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        {pageSection ? (
          <ProductPage />
        ) : (
          <>
            <Hero />
            <section className="facts" aria-labelledby="impact-title">
              <div className="wrap">
                <h2 id="impact-title">Our Impact in Numbers</h2>
                <p>
                  From our warehouse in Nepalgunj, we supply pipes and fittings
                  to local dealers, contractors and municipal water projects
                  across Nepal.
                </p>
                <ImpactStats />
              </div>
            </section>
            <Catalogue products={products} />
            <OurBrands />
            <Clients />
            <section id="distribution">
              <div className="wrap block">
                <div>
                  <h2>Distribution</h2>
                  <h3>From Nepalgunj to your project site</h3>
                </div>
                <div>
                  <p>
                    Our fleet and transport partners deliver along the East–West
                    Highway and regional hill routes, with regular service
                    across Lumbini, Karnali and Sudurpashchim.
                  </p>
                  <p>
                    We supply Banke, Bardiya, Dang, Surkhet, Kailali, Jajarkot
                    and Salyan, and arrange deliveries throughout Nepal.
                  </p>
                </div>
              </div>
            </section>
            <section id="about" className="wrap catalogue">
              <div>
                <h2>About Us</h2>
                <h3>Shuvashree Suppliers</h3>
                <p>
                  Since 2066 B.S., Shuvashree Suppliers has supplied pipes,
                  valves and fittings from Nepalgunj. We work with hardware
                  dealers, contractors, municipalities and water user committees
                  on drinking water, irrigation and sanitation projects.
                </p>
                <p>
                  For a dealer, an order might mean restocking the pipe sizes
                  customers ask for most. For a contractor, it often starts with
                  a bill of quantities. We check each item against available
                  sizes and specifications, from the pipe itself to the
                  couplings, flanges and valves that connect it.
                </p>
                <p>
                  Our six-kattha warehouse and yard in Nepalgunj serve as the
                  starting point for deliveries. We make regular trips across
                  Lumbini, Karnali and Sudurpashchim and work with transport
                  partners to reach project sites throughout Nepal.
                </p>
              </div>
              <h3 className="team-heading">Our Leadership</h3>
              <Leadership />
            </section>
            <section className="location">
              <div className="wrap block">
                <div>
                  <h2>Visit Us</h2>
                  <h3>Our Nepalgunj store</h3>
                  <strong>4.6 / 5 on Google Maps</strong>
                  <p>Karkando, Bhujaigaun, Nepalgunj</p>
                  <a className="btn" href={maps}>
                    Photos & reviews on Google Maps
                  </a>
                </div>
                <iframe
                  loading="lazy"
                  title="Shuvashree Suppliers on Google Maps"
                  src="https://maps.google.com/maps?q=Shuvashree+Suppliers,+Karkando,+Nepalgunj,+Nepal&z=17&output=embed"
                />
              </div>
            </section>
          </>
        )}
      </main>
      <footer
        id="contact"
        aria-label="Shuvashree Suppliers contact information"
      >
        <div className="wrap">
          <div className="quote-row">
            <div>
              <h2>Request a quote</h2>
              <p>
                Send us your material list with sizes, quantities and delivery
                location.
              </p>
            </div>
            <div className="quote-actions">
              <a
                className="btn"
                href={"mailto:" + email + "?subject=Quote%20request"}
              >
                <Mail /> Email sales
              </a>
              <a className="call-office" href="tel:+97781590578">
                <Phone /> Call office
              </a>
            </div>
          </div>
          <div className="footer-grid">
            <div>
              <a
                className="logo footer-logo"
                href={import.meta.env.BASE_URL + "#home"}
                aria-label="Shuvashree Suppliers home"
              >
                <span className="symbol" />
                <span className="word" />
              </a>
              <address>
                Khaskarkando, Nepalgunj-18, Banke
                <br />
                Lumbini, Nepal
              </address>
              <a className="map-link" href={maps}>
                Get directions
              </a>
            </div>
            <div>
              <h3>Sales & enquiries</h3>
              <a href={"mailto:" + email}>
                <Mail />
                <span>
                  Email<small>{email}</small>
                </span>
              </a>
              <a href="tel:+97781590578">
                <Phone />
                <span>
                  Office phone<small>081-590578</small>
                </span>
              </a>
            </div>
            <div>
              <h3>Explore</h3>
              {sections.slice(1, -1).map(([id, label]) => (
                <a key={id} href={import.meta.env.BASE_URL + "#" + id}>
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div className="legal">
            <span>© {new Date().getFullYear()} Shuvashree Suppliers</span>
            <span>PAN 305629931 · Registration 18956/067/068</span>
            <a href="#home">
              Back to top <ArrowUp />
            </a>
          </div>
        </div>
      </footer>
      <WhatsAppChat />
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
