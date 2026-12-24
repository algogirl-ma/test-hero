import { useState } from 'react';
import {
  HERO_BACKGROUND_SRC,
  HERO_LEFT_ARCH_RUG_SRC,
  HERO_PRODUCTS,
  HERO_RUG_INFO,
  type HeroProductItem,
} from '../data/siteData';

type InteractiveId = HeroProductItem['id'] | 'rug';

function InteractiveStudioStage({
  activeId,
  setActiveId,
}: {
  activeId: InteractiveId | null;
  setActiveId: (id: InteractiveId | null) => void;
}) {
  const [bgFailed, setBgFailed] = useState(false);
  const isRugActive = activeId === 'rug';

  return (
    <>
      {/* Studio Backdrop (clean empty plaster wall & pedestals for ghost-free product hover) */}
      {!bgFailed ? (
        <img
          src={HERO_BACKGROUND_SRC}
          alt="Studio artisanal marocain en plâtre beige avec arche et socles en pierre"
          referrerPolicy="no-referrer"
          onError={() => setBgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center select-none pointer-events-none"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#cbb69c] via-[#e2d4c0] to-[#efe7da]"
        />
      )}

      {/* Left arch + red Moroccan rug seamlessly blended from the new reference scene */}
      {!bgFailed && (
        <img
          src={HERO_LEFT_ARCH_RUG_SRC}
          alt="Tapis marocain rouge tissé drapé dans l’arche en plâtre"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(90deg, #000 0%, #000 42.2%, transparent 45.2%)',
            maskImage:
              'linear-gradient(90deg, #000 0%, #000 42.2%, transparent 45.2%)',
          }}
        />
      )}

      {/* Interactive rug hover zone (subtle smooth lift sheen & fade-in up caption) */}
      <button
        type="button"
        onMouseEnter={() => setActiveId('rug')}
        onMouseLeave={() => setActiveId(null)}
        onFocus={() => setActiveId('rug')}
        onBlur={() => setActiveId(null)}
        aria-label={`${HERO_RUG_INFO.title} — ${HERO_RUG_INFO.subtitle}`}
        className={`group hero-product-enter absolute cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#165b43] focus-visible:ring-offset-4 focus-visible:ring-offset-transparent ${
          isRugActive ? 'z-40' : 'z-[15]'
        }`}
        style={{
          left: '2.4%',
          bottom: '6.8%',
          width: '38.2%',
          height: '31.5%',
          animationDelay: '40ms',
        }}
      >
        <span
          aria-hidden={!isRugActive}
          className="hero-product-label hidden sm:block pointer-events-none absolute left-1/2 -translate-x-1/2 -top-11 whitespace-nowrap rounded-sm border border-[#1f1b17]/15 bg-[#f6f1e8]/95 px-2.5 py-1 text-left shadow-sm backdrop-blur-sm"
        >
          <span className="block text-xs font-semibold leading-tight text-[#1f1b17]">
            {HERO_RUG_INFO.title}
          </span>
          <span className="hidden md:block text-[11px] leading-tight text-[#52483e]">
            {HERO_RUG_INFO.subtitle}
          </span>
        </span>
      </button>

      {/* Soft upper-left luminous scrim ONLY above the rug so text is crisp and rug stays rich */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 46% 52% at 22% 26%, rgba(246,241,232,0.82) 0%, rgba(246,241,232,0.52) 55%, rgba(246,241,232,0) 100%)',
        }}
      />

      {/* Independently layered shadows & smooth fade-in up Moroccan craft cutouts */}
      {HERO_PRODUCTS.map((item) => {
        const isActive = activeId === item.id;
        return (
          <div key={item.id}>
            {/* Separated ambient shadow anchored to the wall / pedestal / floor */}
            <div
              aria-hidden="true"
              className={`hero-product-shadow pointer-events-none absolute ${item.zIndexClass} ${
                item.shadowStyle.kind === 'wall'
                  ? 'rounded-[2px] bg-[#3f3122]/22 blur-[10px]'
                  : 'rounded-full bg-[#3b2d1f]/32 blur-[7px]'
              } ${
                isActive
                  ? item.shadowStyle.kind === 'wall'
                    ? 'opacity-55 -translate-x-2 translate-y-2'
                    : 'opacity-40 scale-90'
                  : 'opacity-80 scale-100'
              }`}
              style={{
                left: item.shadowStyle.left,
                top: item.shadowStyle.top,
                bottom: item.shadowStyle.bottom,
                width: item.shadowStyle.width,
                height: item.shadowStyle.height,
              }}
            />

            {/* Tight hoverable silhouette wrapper (remains fixed so hover never flickers) */}
            <button
              type="button"
              onMouseEnter={() => setActiveId(item.id)}
              onMouseLeave={() => setActiveId(null)}
              onFocus={() => setActiveId(item.id)}
              onBlur={() => setActiveId(null)}
              aria-label={`${item.title} — ${item.subtitle}`}
              className={`group hero-product-enter absolute cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#165b43] focus-visible:ring-offset-4 focus-visible:ring-offset-transparent rounded-sm ${
                isActive ? 'z-50' : item.zIndexClass
              }`}
              style={{
                left: item.stageStyle.left,
                top: item.stageStyle.top,
                bottom: item.stageStyle.bottom,
                width: item.stageStyle.width,
                aspectRatio: item.stageStyle.aspectRatio,
                animationDelay: item.enterDelay,
              }}
            >
              {/* Smooth fade-in up caption */}
              <span
                aria-hidden={!isActive}
                className={`hero-product-label hidden sm:block pointer-events-none absolute whitespace-nowrap rounded-sm border border-[#1f1b17]/15 bg-[#f6f1e8]/95 px-2.5 py-1 text-left shadow-sm backdrop-blur-sm ${item.labelPositionClass}`}
              >
                <span className="block text-xs font-semibold leading-tight text-[#1f1b17]">
                  {item.title}
                </span>
                <span className="hidden md:block text-[11px] leading-tight text-[#52483e]">
                  {item.subtitle}
                </span>
              </span>

              {/* Smooth fade-in up product cutout */}
              <div
                className="hero-product-item relative h-full w-full overflow-hidden"
                style={{
                  filter: isActive
                    ? 'drop-shadow(0 18px 20px rgba(42, 31, 20, 0.24))'
                    : 'drop-shadow(0 4px 6px rgba(42, 31, 20, 0.10))',
                }}
              >
                <img
                  src={item.imageSrc}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="pointer-events-none absolute max-w-none select-none"
                  style={{
                    width: item.imgStyle.width,
                    height: 'auto',
                    left: item.imgStyle.left,
                    top: item.imgStyle.top,
                  }}
                />
              </div>
            </button>
          </div>
        );
      })}
    </>
  );
}

function HeroCopy({ compact }: { compact?: boolean }) {
  return (
    <div className="flex flex-col items-start">
      <p
        className={`font-medium tracking-[0.02em] text-[#165b43] ${
          compact ? 'text-[11px] xl:text-[13px]' : 'text-xs sm:text-[13px]'
        }`}
      >
        Agence digitale marocaine
        <span aria-hidden="true" className="mx-2 text-[#9b7a2f]">
          ·
        </span>
        100 % féminine
      </p>

      <h1
        className={`font-display font-medium tracking-[-0.02em] text-[#1f1b17] leading-[1.06] ${
          compact ? 'mt-2.5 xl:mt-3.5' : 'mt-4'
        }`}
        style={{
          fontSize: compact
            ? 'clamp(1.6rem, 2.75vw, 2.75rem)'
            : 'clamp(2.05rem, 3.65vw, 3.1rem)',
          textWrap: 'balance',
        }}
      >
        Votre coopérative ou votre startup en ligne, simplement.
      </h1>

      <p
        className={`text-[#3e362e] ${
          compact
            ? 'mt-2.5 xl:mt-4 max-w-[31rem] text-[12.5px] xl:text-[14.5px] leading-[1.52]'
            : 'mt-5 max-w-[34rem] text-[15px] sm:text-base leading-[1.65]'
        }`}
      >
        NisaaTech crée votre site web, vos réseaux sociaux et vos commandes par
        WhatsApp — et vous explique tout avec des mots simples. Vous vous
        occupez de vos produits, on s’occupe du digital.
      </p>

      <div
        className={`flex flex-wrap items-center gap-2.5 xl:gap-3.5 ${
          compact ? 'mt-3.5 xl:mt-5' : 'mt-7'
        }`}
      >
        <a
          href="#configurer"
          className={`inline-flex items-center justify-center rounded-md bg-[#165b43] font-semibold text-[#f9f6f0] hover:bg-[#0f4432] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#165b43] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f1e8] ${
            compact
              ? 'min-h-[38px] xl:min-h-[42px] px-4 xl:px-5 py-2 text-xs xl:text-sm'
              : 'min-h-[44px] px-6 py-2.5 text-sm'
          }`}
        >
          Configurer mon projet
        </a>

        <a
          href="#tarifs"
          className={`inline-flex items-center justify-center rounded-md border border-[#1f1b17]/25 bg-[#f6f1e8]/80 font-medium text-[#1f1b17] hover:border-[#1f1b17]/60 hover:bg-[#f6f1e8] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#165b43] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f1e8] ${
            compact
              ? 'min-h-[38px] xl:min-h-[42px] px-3.5 xl:px-4.5 py-2 text-xs xl:text-sm'
              : 'min-h-[44px] px-5 py-2.5 text-sm'
          }`}
        >
          Voir nos tarifs
        </a>
      </div>

      <div
        className={`flex flex-wrap items-center gap-x-2 gap-y-1 font-medium text-[#4a4137] tabular-nums ${
          compact
            ? 'mt-3 xl:mt-4 text-[11px] xl:text-[12.5px]'
            : 'mt-7 text-[13px]'
        }`}
      >
        <span>Zéro jargon</span>
        <span aria-hidden="true" className="text-[#9b7a2f]">
          ·
        </span>
        <span>Site pro dès 1 900 DH</span>
        <span aria-hidden="true" className="text-[#9b7a2f]">
          ·
        </span>
        <span>Maroc Digital 2030</span>
      </div>
    </div>
  );
}

export function HeroSection() {
  const [activeId, setActiveId] = useState<InteractiveId | null>(null);
  const activeLabel =
    activeId === 'rug'
      ? HERO_RUG_INFO
      : HERO_PRODUCTS.find((p) => p.id === activeId) ?? null;

  return (
    <section
      id="accueil"
      className="relative flex min-h-screen w-full flex-col justify-center bg-[#dfd1be] overflow-hidden"
    >
      {/* Desktop: Unified 16:9 locked coordinate stage matching reference image 1 */}
      <div className="hidden lg:block relative w-full max-w-[1600px] mx-auto aspect-[16/9]">
        <InteractiveStudioStage
          activeId={activeId}
          setActiveId={setActiveId}
        />

        {/* Upper-left hero copy framed cleanly inside the plaster arch above the red rug */}
        <div className="pointer-events-none absolute top-[6.5%] left-0 z-30 w-full">
          <div className="pointer-events-auto w-[41.5%] max-w-[590px] pl-10 xl:pl-16 pr-4">
            <HeroCopy compact />
          </div>
        </div>
      </div>

      {/* Tablet & Mobile: Clean readable copy stacked above the full interactive 16:9 scene */}
      <div className="lg:hidden flex min-h-screen flex-col justify-between bg-[#f6f1e8]">
        <div className="mx-auto w-full max-w-2xl px-6 pt-12 pb-8 sm:pt-16 sm:pb-10">
          <HeroCopy />
        </div>

        <div>
          <div className="relative w-full aspect-[16/9] bg-[#dfd1be] border-t border-[#d8cbb8]/60 overflow-hidden">
            <InteractiveStudioStage
              activeId={activeId}
              setActiveId={setActiveId}
            />
          </div>

          <p className="min-h-[40px] px-6 py-2.5 text-center text-xs text-[#52483e] bg-[#efe8dc] border-t border-[#dfd3c1]">
            {activeLabel
              ? `${activeLabel.title} : ${activeLabel.subtitle}`
              : 'Touchez une pièce pour voir le détail'}
          </p>
        </div>
      </div>
    </section>
  );
}
