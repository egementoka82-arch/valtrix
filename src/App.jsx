import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Cpu, Code2, ArrowRight, Mail, Lock, Shield, CheckCircle2, Factory, Scale, Landmark, HeartPulse, Building2, Zap, Truck, Target } from 'lucide-react';
import { Boxes } from '@/components/ui/background-boxes';
import { SectionWithMockup } from '@/components/ui/section-with-mockup';
import { SparklesCore } from '@/components/ui/sparkles';
import { FeaturesBento } from '@/components/blocks/features-8';
import { DottedSurface } from '@/components/ui/dotted-surface';
import { ValtrixFooter } from '@/components/ui/footer-column';
import { GradientTracing } from '@/components/ui/gradient-tracing';
import TubesCursor from '@/components/ui/tubes-cursor';
import { GridHeroBackground } from '@/components/ui/grid-hero-animated';
import { CoreSpinLoader } from '@/components/ui/core-spin-loader';
import { GlobeLive } from '@/components/ui/cobe-globe-live';
import { VectorPad } from '@/components/ui/vector-pad';

gsap.registerPlugin(ScrollTrigger);

/* =========================================
   COMPONENTS
========================================= */

const Navbar = () => {
  const navRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: { className: 'nav-scrolled', targets: navRef.current },
        onToggle: (self) => {
          if (self.isActive) {
            gsap.to(navRef.current, { backgroundColor: 'rgba(10, 10, 20, 0.65)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.08)', duration: 0.4 });
          } else {
            gsap.to(navRef.current, { backgroundColor: 'transparent', backdropFilter: 'blur(0px)', border: '1px solid transparent', duration: 0.4 });
          }
        }
      });
    }, navRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 w-full max-w-5xl z-50 px-4 pointer-events-none">
      <nav ref={navRef} className="pointer-events-auto rounded-[2rem] px-6 py-3 flex items-center justify-between border border-transparent transition-all">
        <div className="font-serif italic text-2xl tracking-wide text-textLight uppercase">VALTRIX</div>
        <div className="hidden md:flex gap-8 text-sm font-sans font-semibold text-textLight/80">
          <a href="#features" className="hover:text-white transition-colors hover:-translate-y-[1px]">Çözümler</a>
          <a href="#sectors" className="hover:text-white transition-colors hover:-translate-y-[1px]">Sektörler</a>
          <a href="#security" className="hover:text-white transition-colors hover:-translate-y-[1px]">Güvenlik</a>
          <a href="#about" className="hover:text-white transition-colors hover:-translate-y-[1px]">Hakkımızda</a>
        </div>
        <a href="#contact" className="btn-magnetic btn-primary !py-2 !px-5 text-sm">
          <span className="relative z-10 flex items-center gap-2">Sistem Görüşmesi Talep Et <ArrowRight size={14} /></span>
        </a>
      </nav>
    </div>
  );
};

const Hero = () => {
  return (
    <>
      <style>{`
        .hero-section-custom {
          position: relative;
          min-height: 100vh;
          width: 100%;
          background-color: #080810;
          display: flex;
          align-items: center;
          overflow: hidden;
        }
        .hero-grid-custom {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 120px 48px 80px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 64px;
        }
        .hero-title-main {
          display: block;
          font-size: clamp(48px, 6vw, 88px);
          font-weight: 800;
          color: #ffffff;
          font-family: Inter, sans-serif;
          letter-spacing: -0.03em;
        }
        .hero-title-gradient {
          display: block;
          font-size: clamp(52px, 6.5vw, 96px);
          font-weight: 800;
          background: linear-gradient(135deg, #8B5CF6 0%, #A78BFA 50%, #C4B5FD 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-family: Inter, sans-serif;
          letter-spacing: -0.03em;
        }
        .hero-right-col-custom {
          position: relative;
          height: 420px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        @media (max-width: 768px) {
          .hero-grid-custom {
            grid-template-columns: 1fr;
            padding: 100px 24px 60px;
          }
          .hero-right-col-custom {
            display: none !important;
          }
          .hero-title-main, .hero-title-gradient {
            font-size: clamp(36px, 10vw, 52px);
          }
        }
      `}</style>
      <section className="hero-section-custom">

        {/* SPARKLES ARKA PLAN */}
        <div style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 0
        }}>
          <SparklesCore
            id="hero-sparkles"
            background="transparent"
            minSize={0.4}
            maxSize={1.2}
            particleDensity={80}
            className="w-full h-full"
            particleColor="#8B5CF6"
            speed={0.6}
          />
        </div>

        {/* SOL ALT GLOW */}
        <div style={{
          position: 'absolute',
          bottom: '-100px',
          left: '-100px',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
          zIndex: 0
        }} />

        {/* İÇERİK — 2 KOLON */}
        <div className="hero-grid-custom">

          {/* SOL KOLON — YAZI */}
          <div>
            {/* Rozet */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              border: '1px solid rgba(139,92,246,0.4)',
              borderRadius: '999px',
              padding: '6px 16px',
              marginBottom: '32px',
              fontSize: '12px',
              color: 'rgba(255,255,255,0.6)',
              fontFamily: 'monospace',
              letterSpacing: '0.1em'
            }}>
              🔒 SAVUNMA SINIFI GÜVENLİK ALTYAPISI
            </div>

            {/* Ana Başlık */}
            <h1 style={{ margin: 0, padding: 0, lineHeight: 1.05 }}>
              <span className="hero-title-main">
                Yapay Zeka,
              </span>
              <span className="hero-title-main">
                Artık Bir Araç
              </span>
              <span className="hero-title-gradient">
                Değil. Altyapı.
              </span>
            </h1>

            {/* Alt Yazı */}
            <p style={{
              marginTop: '24px',
              fontSize: '17px',
              lineHeight: 1.7,
              color: 'rgba(255,255,255,0.55)',
              maxWidth: '480px',
              fontFamily: 'Inter, sans-serif'
            }}>
              VALTRIX, savunma sanayisinden kurumsal operasyonlara kadar 
              her kritik sistem için sıfırdan yapay zeka altyapısı inşa eder.
              Hazır yazılım yok. Şablon yok. Yalnızca size ait.
            </p>

            {/* BUTONLAR */}
            <div style={{
              display: 'flex',
              gap: '16px',
              marginTop: '40px',
              flexWrap: 'wrap'
            }}>
              <a href="#contact" style={{
                padding: '14px 32px',
                background: 'linear-gradient(135deg, #7C3AED, #8B5CF6)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '-0.01em',
                textDecoration: 'none'
              }}>
                Sisteminizi Tasarlamaya Başlayın →
              </a>

              <a href="#references" style={{
                padding: '14px 32px',
                background: 'transparent',
                color: 'rgba(255,255,255,0.7)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '8px',
                fontSize: '15px',
                fontWeight: 500,
                cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
                textDecoration: 'none'
              }}>
                Referans Projeler
              </a>
            </div>
          </div>

          {/* SAĞ KOLON — FLOATING STAT KARTLARI */}
          <div className="hero-right-col-custom">

            {/* Kart 1 — Sol Üst */}
            <div style={{
              position: 'absolute',
              top: '20px',
              left: '20px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(139,92,246,0.2)',
              borderRadius: '20px',
              padding: '28px 32px',
              backdropFilter: 'blur(20px)',
              transform: 'rotate(-2deg)'
            }}>
              <div style={{
                fontSize: '52px',
                fontWeight: 800,
                color: '#ffffff',
                fontFamily: 'Inter, sans-serif',
                lineHeight: 1
              }}>50+</div>
              <div style={{
                fontSize: '11px',
                color: 'rgba(255,255,255,0.4)',
                fontFamily: 'monospace',
                letterSpacing: '0.12em',
                marginTop: '8px',
                textTransform: 'uppercase'
              }}>Tamamlanan Sistem</div>
            </div>

            {/* Kart 2 — Sağ Orta */}
            <div style={{
              position: 'absolute',
              top: '130px',
              right: '0px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(139,92,246,0.2)',
              borderRadius: '20px',
              padding: '28px 32px',
              backdropFilter: 'blur(20px)',
              transform: 'rotate(2deg)'
            }}>
              <div style={{
                fontSize: '52px',
                fontWeight: 800,
                color: '#8B5CF6',
                fontFamily: 'Inter, sans-serif',
                lineHeight: 1
              }}>99.9%</div>
              <div style={{
                fontSize: '11px',
                color: 'rgba(255,255,255,0.4)',
                fontFamily: 'monospace',
                letterSpacing: '0.12em',
                marginTop: '8px',
                textTransform: 'uppercase'
              }}>Uptime Garantisi</div>
            </div>

            {/* Kart 3 — Sol Alt */}
            <div style={{
              position: 'absolute',
              bottom: '20px',
              left: '60px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(139,92,246,0.2)',
              borderRadius: '20px',
              padding: '28px 32px',
              backdropFilter: 'blur(20px)',
              transform: 'rotate(-1deg)'
            }}>
              <div style={{
                fontSize: '52px',
                fontWeight: 800,
                color: '#34D399',
                fontFamily: 'Inter, sans-serif',
                lineHeight: 1
              }}>0</div>
              <div style={{
                fontSize: '11px',
                color: 'rgba(255,255,255,0.4)',
                fontFamily: 'monospace',
                letterSpacing: '0.12em',
                marginTop: '8px',
                textTransform: 'uppercase'
              }}>Güvenlik İhlali</div>
            </div>

            {/* Kart 4 — Orta */}
            <div style={{
              position: 'absolute',
              top: '280px',
              right: '80px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(139,92,246,0.2)',
              borderRadius: '20px',
              padding: '28px 32px',
              backdropFilter: 'blur(20px)',
              transform: 'rotate(1deg)'
            }}>
              <div style={{
                fontSize: '52px',
                fontWeight: 800,
                color: '#60A5FA',
                fontFamily: 'Inter, sans-serif',
                lineHeight: 1
              }}>12</div>
              <div style={{
                fontSize: '11px',
                color: 'rgba(255,255,255,0.4)',
                fontFamily: 'monospace',
                letterSpacing: '0.12em',
                marginTop: '8px',
                textTransform: 'uppercase'
              }}>Sektör</div>
            </div>

          </div>
        </div>

        {/* ALT GRADIENT GEÇİŞ */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '120px',
          background: 'linear-gradient(to bottom, transparent, #080810)',
          zIndex: 5
        }} />

      </section>
    </>
  );
};

const Marquee = () => {
  return (
    <section style={{
      position: 'relative',
      width: '100%',
      backgroundColor: '#080810',
      overflow: 'hidden',
      paddingTop: '0',
      paddingBottom: '0',
    }}>
      {/* ÜST GradientTracing çizgisi */}
      <div style={{ width: '100%' }}>
        <GradientTracing
          width={1920}
          height={2}
          baseColor="#ffffff"
          gradientColors={["#8B5CF6", "#A78BFA", "#6D28D9"]}
          animationDuration={3}
          strokeWidth={1}
          path="M0,1 L1920,1"
        />
      </div>

      {/* KAYAN YAZI ŞERİDİ */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '14px 0',
        overflow: 'hidden',
        position: 'relative',
      }}>
        {/* Sol fade */}
        <div style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: '120px',
          background: 'linear-gradient(to right, #080810, transparent)',
          zIndex: 10,
          pointerEvents: 'none'
        }} />

        {/* Kayan içerik — CSS animation */}
        <div style={{
          display: 'flex',
          animation: 'marquee 30s linear infinite',
          whiteSpace: 'nowrap',
          gap: '0',
        }}>
          {/* İki kopya — kesintisiz döngü için */}
          {[0, 1].map((copy) => (
            <div key={copy} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0',
            }}>
              {[
                'SAVUNMA_SANAYİ',
                'FİNANS',
                'SAĞLIK',
                'LOJİSTİK',
                'HUKUK',
                'KAMU',
                'ENERJİ',
                'E_TİCARET',
                'ÜRETİM',
                'İSTİHBARAT',
              ].map((item, i) => (
                <React.Fragment key={i}>
                  {/* Sektör yazısı */}
                  <span
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'rgba(255,255,255,0.8)';
                      e.currentTarget.children[0].style.color = '#A78BFA';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'rgba(255,255,255,0.35)';
                      e.currentTarget.children[0].style.color = 'rgba(139,92,246,0.6)';
                    }}
                    style={{
                      fontFamily: '"Fira Code", "JetBrains Mono", "Courier New", monospace',
                      fontSize: '11px',
                      fontWeight: 500,
                      letterSpacing: '0.15em',
                      color: 'rgba(255,255,255,0.35)',
                      textTransform: 'uppercase',
                      padding: '0 8px',
                      transition: 'color 0.2s',
                      cursor: 'default'
                    }}
                  >
                    <span style={{ color: 'rgba(139,92,246,0.6)', transition: 'color 0.2s' }}>./</span>
                    {item}
                  </span>
                  {/* Ayraç */}
                  <span style={{
                    fontFamily: 'monospace',
                    fontSize: '10px',
                    color: 'rgba(139,92,246,0.3)',
                    padding: '0 4px',
                  }}>
                    ▸
                  </span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>

        {/* Sağ fade */}
        <div style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: '120px',
          background: 'linear-gradient(to left, #080810, transparent)',
          zIndex: 10,
          pointerEvents: 'none'
        }} />
      </div>

      {/* ALT GradientTracing çizgisi */}
      <div style={{ width: '100%' }}>
        <GradientTracing
          width={1920}
          height={2}
          baseColor="#ffffff"
          gradientColors={["#6D28D9", "#A78BFA", "#8B5CF6"]}
          animationDuration={3}
          strokeWidth={1}
          path="M0,1 L1920,1"
        />
      </div>
    </section>
  );
};

const Sectors = () => {
  const containerRef = useRef(null);
  
  const sectors = [
    { icon: <Target />, title: "Savunma Sanayi", desc: "Hedef analizi, görev planlama ve saha zekası sistemleri" },
    { icon: <Landmark />, title: "Finans", desc: "Risk motoru, dolandırıcılık tespiti, algoritmik karar sistemleri" },
    { icon: <HeartPulse />, title: "Sağlık", desc: "Klinik karar destek, görüntü analizi, hasta yönetim AI'ı" },
    { icon: <Scale />, title: "Hukuk", desc: "Belge analizi, içtihat tarama, sözleşme risk puanlama" },
    { icon: <Truck />, title: "Lojistik", desc: "Rota optimizasyonu, talep tahmini, tedarik zinciri AI'ı" },
    { icon: <Factory />, title: "Üretim", desc: "Arıza tahmini, kalite kontrol, üretim hattı optimizasyonu" },
    { icon: <Building2 />, title: "Kamu", desc: "Veri füzyonu, operasyonel zeka, karar destek platformları" },
    { icon: <Zap />, title: "Enerji", desc: "Şebeke optimizasyonu, arıza analizi, tüketim tahmini" },
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.sector-col', {
        scrollTrigger: { trigger: containerRef.current, start: 'top 75%' },
        y: 30, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="sectors" className="py-24 px-6 relative border-t border-white/5 bg-[#08080C] overflow-hidden rounded-t-[3rem] lg:rounded-t-[4rem]" ref={containerRef}>
      <GridHeroBackground />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-16">
          <h2 className="font-serif italic text-4xl lg:text-5xl text-white mb-4">Her Sektörün Kendine Özgü Bir Sistemi Var.</h2>
          <p className="font-mono text-accent text-sm tracking-widest">VALTRIX, 12 FARKLI SEKTÖRDE OPERASYONEL YAPAY ZEKA SİSTEMLERİ GELİŞTİRDİ.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {sectors.map((s, i) => (
            <div key={i} className="sector-col p-6 rounded-2xl bg-surface/40 border border-white/5 hover:border-accent/30 transition-colors group cursor-default">
              <div className="text-accent mb-4 opacity-70 group-hover:opacity-100 transition-opacity">{s.icon}</div>
              <h4 className="font-sans font-bold text-white mb-2">{s.title}</h4>
              <p className="font-sans text-sm text-textMuted leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Philosophy = () => {
  const sectionRef = useRef(null);
  const [hasTriggered, setHasTriggered] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 60%',
        onEnter: () => setHasTriggered(true),
        once: true
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (hasTriggered && !showContent) {
      const timer = setTimeout(() => {
        setShowContent(true);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [hasTriggered, showContent]);

  useEffect(() => {
    if (showContent) {
      let ctx = gsap.context(() => {
        const tl = gsap.timeline();
        tl.from('.phil-large', { y: 40, opacity: 0, duration: 1.2, ease: 'power3.out', stagger: 0.2 })
          .from('.phil-desc', { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
          .from('.phil-globe', { scale: 0.9, opacity: 0, duration: 1.5, ease: 'power3.out' }, "-=0.6");
      }, sectionRef);
      return () => ctx.revert();
    }
  }, [showContent]);

  return (
    <section id="about" ref={sectionRef} className="relative py-40 border-b border-white/5 overflow-hidden bg-transparent" style={{ minHeight: '800px' }}>
      <DottedSurface 
        className="absolute inset-0 w-full h-full"
        style={{ position: 'absolute', zIndex: 0 }}
      />
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        background: 'linear-gradient(135deg, rgba(8,8,16,0.85) 0%, rgba(45,20,80,0.7) 50%, rgba(8,8,16,0.85) 100%)'
      }} />
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center justify-center min-h-[400px]">
        {hasTriggered && !showContent && (
          <CoreSpinLoader />
        )}

        {showContent && (
          <div className="w-full flex flex-col items-center justify-center">
            <h2 className="flex flex-col gap-2 mb-8">
              <span className="phil-large font-sans font-bold text-4xl md:text-5xl lg:text-6xl text-white">Global Ölçekte</span>
              <span className="phil-large font-serif italic text-5xl md:text-6xl lg:text-8xl text-accent drop-shadow-2xl">
                Operasyonel Zeka.
              </span>
            </h2>
            <p className="phil-desc max-w-2xl mx-auto text-lg text-textLight/70 font-sans leading-relaxed mb-12">
              Dünyanın neresinde olursanız olun, güvenli ve kesintisiz sistemleriniz her zaman devrede.<br/>
              Merkezimiz Ankara. Kapsama alanımız: Küresel.
            </p>
            <div className="phil-globe w-full max-w-[500px] md:max-w-[600px] mx-auto aspect-square relative z-20">
              <GlobeLive />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};


const References = () => {
  return (
    <section id="references" className="py-24 relative bg-black border-t border-white/5 overflow-hidden">
      <GridHeroBackground />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-8">
           <h2 className="font-serif italic text-4xl lg:text-5xl text-white mb-4">Sahadan Sonuçlar.</h2>
           <p className="font-mono text-textMuted text-sm tracking-widest uppercase">Her sistem, gerçek bir operasyonun ürünüdür.</p>
        </div>
        
        <div className="flex flex-col">
          <SectionWithMockup 
            reverseLayout={false}
            title={"Savunma Sanayi —\nGörev Zekası Sistemi."}
            description={"Gerçek zamanlı veri füzyonu, çoklu sensör entegrasyonu ve hedef önceliklendirme platformu. Karar döngüleri otomatikleştirildi. Operatör yükü %78 azaldı. Sistem 7/24 kesintisiz çalışıyor."}
            primaryImageSrc="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800"
            secondaryImageSrc="https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
          />
          <div className="w-full h-px bg-white/10" />
          <SectionWithMockup 
            reverseLayout={true}
            title={"Finans —\nKurumsal Risk Motoru."}
            description={"500.000+ günlük işlemi gerçek zamanlı analiz eden özel fraud detection ve risk puanlama sistemi. Makine öğrenmesi tabanlı anomali tespiti. Yanlış alarm oranı %94 düştü. Yıllık kayıp önleme: 12M USD."}
            primaryImageSrc="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800"
            secondaryImageSrc="https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=800"
          />
          <div className="w-full h-px bg-white/10" />
          <SectionWithMockup 
            reverseLayout={false}
            title={"Lojistik —\nTedarik Zinciri AI."}
            description={"23 depo, 4 ülke, tek entegre optimizasyon sistemi. Talep tahmini, dinamik rota planlaması ve stok dengeleme tamamen otomatik. Operasyonel maliyet %34 azaldı. Teslimat süresi %41 iyileşti."}
            primaryImageSrc="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800"
            secondaryImageSrc="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800"
          />
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="h-[600px] mt-24 relative w-full overflow-hidden bg-background flex flex-col items-center justify-center rounded-t-[4rem] border-t border-white/5">
      <div className="absolute inset-0 w-full h-full bg-background z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />

      <Boxes />
      
      <div className="relative z-20 flex flex-col items-center max-w-2xl text-center px-6">
        <h2 className="font-serif italic text-4xl md:text-6xl text-white mb-4 leading-tight">
          Sisteminizi Birlikte İnşa Edelim.
        </h2>
        <p className="text-center mt-2 text-textMuted font-sans text-lg mb-10">
          İlk görüşme ücretsiz ve bağlayıcı değildir. Ekibimiz kurumunuzun ihtiyaçlarını dinler ve teknik bir yol haritası sunar.
        </p>
        
        <form className="w-full flex flex-col md:flex-row gap-4 justify-center items-center" onSubmit={(e) => e.preventDefault()}>
          <div className="relative w-full max-w-sm">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-textMuted w-5 h-5" />
            <input 
              type="email" 
              placeholder="Kurumsal E-posta Adresiniz" 
              className="w-full bg-surfaceHover/50 border border-white/10 rounded-full py-4 pl-12 pr-6 text-white placeholder:text-textMuted focus:outline-none focus:border-accent/50 transition-colors"
            />
          </div>
          <button className="btn-magnetic btn-primary !bg-white !text-dark hover:!text-white group shrink-0 w-full md:w-auto h-[54px] rounded-full">
            <span className="relative z-10 font-bold flex items-center justify-center gap-2">
              Sistem Görüşmesi Talep Et
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </form>
        <p className="mt-6 text-sm text-textMuted/60 font-mono">veya doğrudan yazın: iletisim@valtrixtr.com</p>
      </div>
    </section>
  );
};
// Footer is imported directly from @/components/ui/footer-column

const TubesCTA = () => (
  <section style={{
    position: 'relative',
    width: '100%',
    minHeight: '600px',
    overflow: 'hidden',
  }}>
    <TubesCursor>
      {/* Karartma overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.6) 100%)',
        zIndex: 1,
        pointerEvents: 'none'
      }} />

      {/* İçerik */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '80px 48px',
        gap: '24px',
      }}>
        {/* Üst etiket */}
        <div style={{
          fontFamily: 'monospace',
          fontSize: '11px',
          letterSpacing: '0.2em',
          color: 'rgba(139,92,246,0.8)',
          textTransform: 'uppercase',
          border: '1px solid rgba(139,92,246,0.3)',
          borderRadius: '999px',
          padding: '6px 20px',
        }}>
          // sistem.başlat()
        </div>

        {/* Ana başlık */}
        <h2 style={{
          fontFamily: 'serif',
          fontSize: 'clamp(36px, 6vw, 80px)',
          fontWeight: 700,
          color: '#ffffff',
          margin: 0,
          lineHeight: 1.1,
          textShadow: '0 0 60px rgba(139,92,246,0.5)',
        }}>
          Geleceğe İlk Adımı
          <br />
          <span style={{
            background: 'linear-gradient(135deg, #8B5CF6, #C4B5FD)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Bizimle Atın.
          </span>
        </h2>

        {/* Alt yazı */}
        <p style={{
          fontSize: '16px',
          color: 'rgba(255,255,255,0.55)',
          maxWidth: '520px',
          lineHeight: 1.7,
          margin: 0,
          fontFamily: 'Inter, sans-serif',
        }}>
          VALTRIX ekibi, kurumunuzun ihtiyaçlarını dinler ve size özel bir teknik yol haritası sunar. İlk görüşme tamamen ücretsizdir.
        </p>

        {/* Butonlar */}
        <div style={{
          display: 'flex',
          gap: '16px',
          marginTop: '8px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              padding: '16px 40px',
              background: 'linear-gradient(135deg, #7C3AED, #8B5CF6)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              fontSize: '15px',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '-0.01em',
              boxShadow: '0 0 40px rgba(139,92,246,0.4)',
            }}>
            Sistem Görüşmesi Talep Et →
          </button>
          <button style={{
            padding: '16px 40px',
            background: 'transparent',
            color: 'rgba(255,255,255,0.6)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '8px',
            fontSize: '15px',
            fontWeight: 500,
            cursor: 'pointer',
            fontFamily: 'Inter, sans-serif',
          }}>
            iletisim@valtrixtr.com
          </button>
        </div>

      </div>
    </TubesCursor>
  </section>
);

/* =========================================
   MAIN APP
========================================= */

function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-accent/30 overflow-x-hidden w-full max-w-[100vw]">
      <Navbar />
      <Hero />
      <Marquee />
      <FeaturesBento />
      <VectorPad />
      <Sectors />
      <Philosophy />
      <References />
      <ContactSection />
      <TubesCTA />
      <ValtrixFooter />
      
      {/* Global Style Additions */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes TranslateX {
          from { transform: translateX(-100%); }
          to { transform: translateX(200%); }
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}} />
    </div>
  );
}

export default App;
