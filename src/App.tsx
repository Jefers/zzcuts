import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Scissors, Clock, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ZZCutsLanding = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const navbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Navbar morph on scroll
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        onEnter: () => gsap.to(navbarRef.current, { backgroundColor: "rgba(13,13,18,0.6)", backdropFilter: "blur(12px)", borderColor: "rgba(201,168,76,0.2)", duration: 0.6, ease: "power3.out" }),
        onLeaveBack: () => gsap.to(navbarRef.current, { backgroundColor: "transparent", backdropFilter: "blur(0px)", borderColor: "transparent", duration: 0.6 }),
      });

      // Hero text stagger
      gsap.from(".hero-text", { y: 60, opacity: 0, stagger: 0.1, duration: 1.4, ease: "power3.out" });

      // Feature cards entrance
      gsap.from(".feature-card", {
        scrollTrigger: { trigger: ".features", start: "top 80%" },
        y: 80, opacity: 0, stagger: 0.15, duration: 1.2, ease: "power3.out"
      });

      // Philosophy reveal (word by word simulation via split)
      const philosophyLines = gsap.utils.toArray(".philosophy-line");
      philosophyLines.forEach((line: any) => {
        gsap.from(line, {
          scrollTrigger: { trigger: line, start: "top 85%" },
          opacity: 0, y: 40, duration: 1.3, ease: "power3.out"
        });
      });

      // Protocol stacking
      const protocolCards = gsap.utils.toArray(".protocol-card");
      protocolCards.forEach((card: any, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          pin: true,
          pinSpacing: false,
          scrub: true,
          onUpdate: (self) => {
            const progress = self.progress;
            gsap.to(card, { scale: 1 - progress * 0.1, opacity: 1 - progress * 0.5, filter: `blur(${progress * 20}px)`, zIndex: protocolCards.length - i });
          }
        });
      });

      // Simple SVG animations in protocol (example pulsing)
      gsap.to(".pulse-wave", { strokeDashoffset: 0, duration: 4, repeat: -1, ease: "power1.inOut" });
    });

    return () => ctx.revert();
  }, []);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <>
      <div className="noise pointer-events-none fixed inset-0 z-50" />

      {/* NAVBAR – Floating Island */}
      <nav
        ref={navbarRef}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between gap-8 px-10 py-4 rounded-full bg-transparent border border-transparent backdrop-blur-none transition-all duration-700 shadow-xl"
      >
        <div className="text-2xl font-bold tracking-tight text-[#C9A84C]">ZZCuts</div>
        <div className="hidden md:flex gap-10 text-sm font-medium">
          <a href="#services" className="hover:text-[#C9A84C] transition-colors">Services</a>
          <a href="#about" className="hover:text-[#C9A84C] transition-colors">About</a>
          <a href="#gallery" className="hover:text-[#C9A84C] transition-colors">Gallery</a>
        </div>
        <button className="group relative overflow-hidden px-8 py-4 rounded-full bg-[#C9A84C] text-[#0D0D12] font-semibold text-sm uppercase tracking-wider hover:scale-[1.03] transition-transform duration-500">
          <span className="absolute inset-0 bg-[#FAF8F5] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
          <span className="relative z-10 flex items-center gap-2">
            Reserve a chair <ArrowRight size={16} />
          </span>
        </button>
      </nav>

      {/* HERO – Opening Shot */}
      <section ref={heroRef} className="relative h-dvh flex items-end pb-32 px-8 md:px-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600948836101-f9ffda4f4e4e?auto=format&fit=crop&q=80&w=2000"
            alt="Dark luxury barbershop interior with marble and gold accents"
            className="object-cover w-full h-full brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D12] via-[#0D0D12]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl">
          <h1 className="hero-text text-5xl md:text-8xl font-bold leading-none tracking-tight">
            ZZCuts
          </h1>
          <p className="hero-text drama text-6xl md:text-[12rem] leading-none text-[#C9A84C] mt-2 opacity-90">
            is the ritual.
          </p>
          <p className="hero-text mt-8 text-xl md:text-3xl max-w-3xl font-light">
            Classic and modern grooming for the discerning gentleman.
          </p>

          <button className="hero-text mt-12 group relative overflow-hidden px-12 py-6 rounded-3xl bg-[#C9A84C] text-[#0D0D12] font-semibold text-lg uppercase tracking-wider hover:scale-[1.04] transition-transform duration-700 shadow-2xl">
            <span className="absolute inset-0 bg-[#FAF8F5] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700" />
            <span className="relative z-10 flex items-center gap-3">
              Reserve a chair <ArrowRight size={20} />
            </span>
          </button>
        </div>
      </section>

      {/* FEATURES – Interactive Artifacts */}
      <section className="features py-32 px-8 md:px-16 bg-[#0D0D12]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          {/* Card 1 – Diagnostic Shuffler (simplified to static + hover for elegance) */}
          <div className="feature-card group relative bg-[#2A2A35]/40 backdrop-blur-xl border border-[#C9A84C]/10 rounded-[2.5rem] p-10 hover:shadow-2xl transition-all duration-700 hover:-translate-y-4">
            <h3 className="text-3xl font-bold mb-6 text-[#C9A84C]">Precision haircuts</h3>
            <p className="text-lg opacity-90">Every line measured, every fade flawless. Tailored to your face and lifestyle.</p>
            <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity">
              <Scissors className="text-[#C9A84C]" size={48} />
            </div>
          </div>

          {/* Card 2 – TeleTypewriter (simplified animated text) */}
          <div className="feature-card group relative bg-[#2A2A35]/40 backdrop-blur-xl border border-[#C9A84C]/10 rounded-[2.5rem] p-10 hover:shadow-2xl transition-all duration-700 hover:-translate-y-4">
            <h3 className="text-3xl font-bold mb-6 text-[#C9A84C]">Hot towel shaves</h3>
            <p className="text-lg opacity-90 mono">Live ritual: Steam • Razor • Serenity</p>
            <div className="mt-8 h-24 flex items-center justify-center">
              <div className="text-[#C9A84C] text-xl animate-pulse">• • •</div>
            </div>
          </div>

          {/* Card 3 – Scheduler (simplified grid highlight) */}
          <div className="feature-card group relative bg-[#2A2A35]/40 backdrop-blur-xl border border-[#C9A84C]/10 rounded-[2.5rem] p-10 hover:shadow-2xl transition-all duration-700 hover:-translate-y-4">
            <h3 className="text-3xl font-bold mb-6 text-[#C9A84C]">Beard styling expertise</h3>
            <p className="text-lg opacity-90">Sculpted, shaped, perfected — your signature look maintained.</p>
            <div className="mt-8 grid grid-cols-7 gap-2">
              {['S','M','T','W','T','F','S'].map(d => (
                <div key={d} className="aspect-square rounded-lg bg-[#C9A84C]/20 flex items-center justify-center text-xs font-bold">{d}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY – Manifesto */}
      <section className="py-40 px-8 md:px-16 bg-[#0D0D12] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd2dabb60b29?auto=format&fit=crop&q=80&w=2000"
            alt="Dark marble luxury interior texture"
            className="object-cover w-full h-full"
          />
        </div>
        <div className="relative max-w-5xl mx-auto text-center">
          <p className="text-2xl md:text-4xl opacity-70 mb-12">
            Most barbershops focus on: quick trims and trends.
          </p>
          <p className="drama text-5xl md:text-8xl leading-tight text-[#C9A84C]">
            We focus on: <span className="text-[#FAF8F5]">timeless ritual</span>.
          </p>
        </div>
      </section>

      {/* PROTOCOL – Sticky Stacking */}
      <section className="relative">
        {[
          { num: "01", title: "Consultation", desc: "Understand your style, face shape and vision." },
          { num: "02", title: "Precision Execution", desc: "Masterful cuts with surgical attention to detail." },
          { num: "03", title: "Finishing Ritual", desc: "Hot towel, balm, and final sculpt — ready for the world." }
        ].map((step, i) => (
          <div
            key={i}
            className="protocol-card h-dvh sticky top-0 flex items-center justify-center px-8 bg-[#0D0D12] border-t border-[#C9A84C]/10"
            style={{ zIndex: 10 - i }}
          >
            <div className="max-w-4xl text-center">
              <div className="mono text-[#C9A84C] text-6xl mb-8 opacity-50">{step.num}</div>
              <h2 className="text-6xl md:text-9xl font-bold mb-12">{step.title}</h2>
              <p className="text-2xl md:text-4xl opacity-80 max-w-3xl mx-auto">{step.desc}</p>
              {/* Simple SVG example – pulsing line */}
              <svg className="mt-16 w-64 h-16 mx-auto" viewBox="0 0 256 64">
                <path className="pulse-wave" d="M0 32 Q64 0 128 32 T256 32" fill="none" stroke="#C9A84C" strokeWidth="3" strokeDasharray="20 10" strokeDashoffset="30" />
              </svg>
            </div>
          </div>
        ))}
      </section>

      {/* CTA / Get Started */}
      <section className="py-40 px-8 md:px-16 bg-[#0D0D12] text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-6xl md:text-9xl font-bold mb-12">Elevate Your Routine</h2>
          <button className="group relative overflow-hidden px-16 py-8 rounded-3xl bg-[#C9A84C] text-[#0D0D12] font-bold text-2xl uppercase tracking-widest hover:scale-[1.04] transition-all duration-700 shadow-2xl">
            <span className="absolute inset-0 bg-[#FAF8F5] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700" />
            <span className="relative z-10 flex items-center gap-4">
              Reserve a chair <ArrowRight size={32} />
            </span>
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-24 px-8 md:px-16 bg-[#0D0D12] rounded-t-[4rem] border-t border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-3xl font-bold text-[#C9A84C] mb-4">ZZCuts</h3>
            <p className="opacity-70">Classic and modern grooming for the discerning gentleman.</p>
          </div>
          <div className="mono text-sm opacity-60">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
              System Operational
            </div>
          </div>
          <div className="text-right">
            <p className="opacity-50 text-sm">© {new Date().getFullYear()} ZZCuts Barbers</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default ZZCutsLanding;