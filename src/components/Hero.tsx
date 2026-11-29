import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile } from "../data/content";
import { Car, Gantry, Grandstand, Mountains } from "./Scene";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const LAP_MS = 84970; // the "lap time" shown when the car crosses the line

const formatLap = (ms: number) => {
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const hundredths = Math.floor((ms % 1000) / 10);
  return `${m}:${String(s).padStart(2, "0")}:${String(hundredths).padStart(2, "0")}`;
};

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const $ = <T extends Element>(sel: string) => el.querySelector<T>(sel)!;
      const carWrap = $<HTMLDivElement>(".car-wrap");
      const gantry = $<HTMLDivElement>(".gantry");
      const dash = $<HTMLDivElement>(".road-dash");
      const hint = $<HTMLParagraphElement>(".hint");
      const timer = $<HTMLSpanElement>(".timer-value");
      const speed = $<SVGGElement>(".speed");
      const wheels = Array.from(el.querySelectorAll<SVGGElement>(".wheel"));
      const wheelHubs = ["68 62", "248 65"];
      const wheelRotation = { value: 0 };
      const updateWheels = () => {
        wheels.forEach((wheel, index) => {
          wheel.setAttribute("transform", `rotate(${wheelRotation.value} ${wheelHubs[index]})`);
        });
      };

      const carW = () => carWrap.getBoundingClientRect().width;
      const heroLeft = () => el.getBoundingClientRect().left;
      const gantryX = () => {
        const r = gantry.getBoundingClientRect();
        return r.left + r.width / 2 - heroLeft();
      };
      const crossX = () => gantryX() - carW() / 2; // car centered under the banner
      const endX = () => Math.min(gantryX() + carW() * 0.06, el.clientWidth - carW() - 12);

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        timer.textContent = formatLap(0);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${window.innerHeight * 3}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = Math.min(self.progress / 0.8, 1);
              timer.textContent = formatLap(p * LAP_MS);
              timer.dataset.done = p >= 1 ? "true" : "false";
            },
          },
        });

        // The car accelerates to the line, then brakes after crossing.
        tl.fromTo(carWrap, { x: () => -carW() * 1.3 }, { x: crossX, ease: "power2.in", duration: 0.8 }, 0)
          .to(carWrap, { x: endX, ease: "power3.out", duration: 0.2 }, 0.8)
          .to(wheelRotation, { value: 2000, onUpdate: updateWheels, ease: "power2.in", duration: 0.8 }, 0)
          .to(wheelRotation, { value: 2300, onUpdate: updateWheels, ease: "power3.out", duration: 0.2 }, 0.8)
          .to(dash, { backgroundPositionX: "-2400px", ease: "power2.in", duration: 0.8 }, 0)
          .to(dash, { backgroundPositionX: "-2700px", ease: "power3.out", duration: 0.2 }, 0.8)
          .fromTo(speed, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0)
          .to(speed, { opacity: 0, duration: 0.25 }, 0.75)
          .to(el.querySelector(".layer-far"), { xPercent: -5, duration: 1 }, 0)
          .to(el.querySelector(".layer-mid"), { xPercent: -9, duration: 1 }, 0)
          .to(el.querySelector(".layer-near"), { xPercent: -14, duration: 1 }, 0)
          .to(hint, { opacity: 0, duration: 0.04 }, 0);
      });

      // Reduced motion: no pinning or scrubbing, just the finished frame.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        el.classList.add("is-static");
        timer.textContent = formatLap(LAP_MS);
        timer.dataset.done = "true";
        return () => el.classList.remove("is-static");
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="hero" ref={root} aria-label="Introduction">
      <div className="sun" aria-hidden="true" />
      <Mountains />
      <p className="backdrop-name" aria-hidden="true">{profile.name.toUpperCase()}</p>
      <div className="grandstand">
        <Grandstand />
      </div>

      <div className="hero-copy">
        <h1>{profile.name}</h1>
        <p className="hero-sub">{profile.tagline}</p>
      </div>

      <p className="timer" aria-hidden="true">
        <span className="timer-label">Lap time</span>
        <span className="timer-value" data-done="false">{formatLap(LAP_MS)}</span>
      </p>

      <p className="hint" aria-hidden="true">Scroll to drive</p>

      <div className="road" aria-hidden="true">
        <div className="kerb" />
        <div className="road-dash" />
      </div>

      <div className="gantry">
        <Gantry />
      </div>
      <div className="car-wrap">
        <Car />
      </div>
    </section>
  );
}
