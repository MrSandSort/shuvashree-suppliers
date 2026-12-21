import React, { useState, useEffect } from "react";

const slides = [
  {
    image: "distribution",
    title: "Water supply\npipes & fittings",
    copy: "Supplying hardware dealers, contractors and municipal water projects across Nepal from our base in Nepalgunj.",
    href: "#products",
    cta: "Explore products",
  },
  {
    image: "valves",
    title: "Valves, flanges\n& couplings",
    copy: "Compare brands and sizes for water mains, irrigation systems and plumbing installations.",
    href: "#brands",
    cta: "Browse brands",
  },
  {
    image: "project-delivery",
    title: "Project supply\nacross Nepal",
    copy: "Send your pipe sizes, quantities and delivery location to our team for a project quote.",
    href: "#contact",
    cta: "Request a quote",
  },
];
export default function Hero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (
        !document.hidden &&
        !motion.matches &&
        !document.activeElement?.matches(".hero a:focus-visible")
      )
        setIndex((i) => (i + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);
  return (
    <section
      className="hero"
      aria-label="Shuvashree Suppliers highlights"
      aria-roledescription="carousel"
    >
      {slides.map(({ image }, i) => (
        <img
          key={image}
          className={"hero-photo" + (i === index ? " visible" : "")}
          src={import.meta.env.BASE_URL + image + ".jpg"}
          alt=""
          fetchPriority={i === 0 ? "high" : "low"}
        />
      ))}
      <div className="wrap" aria-live="off">
        <h1>{slide.title}</h1>
        <p>{slide.copy}</p>
        <a className="btn" href={slide.href}>
          {slide.cta}
        </a>
      </div>
      <div className="slide-indicators" aria-hidden="true">
        {slides.map(({ image }, i) => (
          <span key={image} className={i === index ? "active" : ""} />
        ))}
      </div>
    </section>
  );
}
