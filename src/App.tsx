import { useEffect, useState } from 'react';
import { ChevronDown, Fish, Flame, Leaf, Sparkles, Star } from 'lucide-react';
import {
  AMBIENCE_GALLERY,
  CHEFS_SPECIALS,
  CULINARY_SERVICES,
  DishItem,
  FEATURED_MENU_DISHES,
  GUEST_TESTIMONIALS,
  HERO_DISH_IMAGE,
  POPULAR_DISHES,
  STUDIO_FAQS,
  STUDIO_INFO,
} from './data/studioData';
import {
  HeroContourWaves,
  StudioImage,
} from './components/CulinaryArtworks';
import { Navbar } from './components/Navbar';
import { DetailModal, ModalPayload } from './components/DetailModal';
import { ReservationSection } from './components/ReservationSection';

type MenuFilter = 'All' | 'Sea' | 'Tasting' | 'Hearth';

function DietaryBadgeIcon({ tag }: { tag: DishItem['dietaryTag'] }) {
  switch (tag) {
    case 'spicy':
      return <Flame className="w-3.5 h-3.5 text-[#D96B4F]" aria-label="Spiced preparation" />;
    case 'seafood':
      return <Fish className="w-3.5 h-3.5 text-[#7CA7C9]" aria-label="Seafood" />;
    case 'vegetarian':
      return <Leaf className="w-3.5 h-3.5 text-[#6FA56B]" aria-label="Vegetarian" />;
    default:
      return <Sparkles className="w-3.5 h-3.5 text-[#E6C58D]" aria-label="Signature house course" />;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('menu');
  const [menuFilter, setMenuFilter] = useState<MenuFilter>('All');
  const [modalPayload, setModalPayload] = useState<ModalPayload | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(STUDIO_FAQS[0].id);
  const [inquirySelection, setInquirySelection] = useState<string>('');

  useEffect(() => {
    const sections = ['menu', 'specials', 'services', 'gallery', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToReservations = (selectionLabel = '') => {
    if (selectionLabel) {
      setInquirySelection(selectionLabel);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredFeatured =
    menuFilter === 'All'
      ? FEATURED_MENU_DISHES
      : FEATURED_MENU_DISHES.filter((d) => d.category === menuFilter);

  return (
    <div id="top" className="min-h-screen bg-[#0B0C10] text-[#F4EFE6] flex flex-col">
      <Navbar activeSection={activeSection} onReserveClick={() => scrollToReservations()} />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-6 pb-20 sm:pb-24 px-4 sm:px-6 bg-[#0B0C10]">
          {/* Warm amber backlight & flowing champagne wave lines */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[560px]"
            style={{
              background:
                'radial-gradient(ellipse 68% 54% at 50% 30%, rgba(212, 165, 92, 0.22) 0%, rgba(120, 82, 34, 0.08) 45%, rgba(11, 12, 16, 0) 78%)',
            }}
          />
          <HeroContourWaves />

          <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
            {/* Hero Dish Centerpiece */}
            <div className="relative w-full max-w-4xl aspect-[16/9] sm:aspect-[21/10] overflow-hidden rounded-2xl">
              <StudioImage
                src={HERO_DISH_IMAGE}
                alt="Seared prime ribeye steak with fresh rosemary on a dark walnut board"
                fallbackTitle="Maison Élaré Open-Fire Ribeye"
                className="w-full h-full object-cover object-center"
              />
              {/* Soft vignette fading dish edges smoothly into obsidian canvas */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 76% 72% at 50% 48%, rgba(11,12,16,0) 46%, rgba(11,12,16,0.72) 82%, rgba(11,12,16,1) 100%), linear-gradient(180deg, rgba(11,12,16,0.35) 0%, rgba(11,12,16,0) 24%, rgba(11,12,16,0) 68%, rgba(11,12,16,1) 100%)',
                }}
              />
            </div>

            {/* Hero Headline & Actions */}
            <div className="-mt-6 sm:-mt-10 relative z-20 max-w-2xl mx-auto space-y-5">
              <h1
                className="font-display font-medium tracking-tight text-[#ECCD96] leading-[1.06] text-balance"
                style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.1rem)' }}
              >
                Artistry in Every Savored Course.
              </h1>
              <p className="text-sm sm:text-base text-[#D6D0C4] max-w-xl mx-auto leading-relaxed">
                A journey of open-fire flavor, quiet precision, and candlelit Brooklyn hospitality, crafted by {STUDIO_INFO.founder} at {STUDIO_INFO.brandName}.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToReservations('Seasonal Tasting Salon')}
                  className="px-7 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide gold-gradient-btn transition-transform duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
                >
                  Reserve a Table
                </button>
                <a
                  href="#menu"
                  className="px-7 py-3 rounded-full text-xs sm:text-sm font-medium tracking-wide border border-[#E6C58D]/55 bg-[#121319]/80 text-[#F4EFE6] hover:border-[#E6C58D] hover:text-[#E6C58D] transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Menu
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED MENU (3-Column Dish Cards) */}
        <section id="menu" className="py-16 sm:py-20 px-4 sm:px-6 bg-[#111218] border-t border-[#E6C58D]/12">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col items-center text-center mb-10 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#F4EFE6] tracking-wide">
                Featured Menu
              </h2>

              <div
                className="inline-flex items-center gap-1 p-1 rounded-full bg-[#0B0C10] border border-[#E6C58D]/20"
                role="tablist"
                aria-label="Filter featured courses"
              >
                {(['All', 'Sea', 'Tasting', 'Hearth'] as MenuFilter[]).map((tab) => {
                  const active = menuFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setMenuFilter(tab)}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#E6C58D] text-[#121318] font-semibold'
                          : 'text-[#A7A197] hover:text-[#F4EFE6]'
                      }`}
                    >
                      {tab === 'All' ? 'All Courses' : tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredFeatured.map((dish) => (
                <article
                  key={dish.id}
                  onClick={() => setModalPayload({ type: 'dish', item: dish })}
                  className="luxury-card rounded-2xl p-4 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer group"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#0B0C10] border border-[#E6C58D]/15 mb-4">
                      {dish.image && (
                        <StudioImage
                          src={dish.image}
                          alt={dish.title}
                          fallbackTitle={dish.title}
                          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
                            dish.imageCropClass || ''
                          }`}
                        />
                      )}
                      {/* Overlapping warm champagne price badge matching reference */}
                      <span className="absolute bottom-2.5 right-2.5 px-3 py-1 rounded-md bg-[#E6C58D] text-[#121318] text-xs font-bold tabular-nums shadow-md">
                        ${dish.price}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-medium text-[#F4EFE6] group-hover:text-[#E6C58D] transition-colors leading-snug mb-2">
                      {dish.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A7A197] leading-relaxed line-clamp-3">
                      {dish.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E6C58D]/12 flex items-center justify-between text-xs text-[#E6C58D]/85">
                    <span>{dish.category} Course</span>
                    <span className="group-hover:translate-x-0.5 transition-transform">Tasting Notes →</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CHEF'S SPECIALS (Alternating Large Split Showcase Cards) */}
        <section id="specials" className="py-18 sm:py-22 px-4 sm:px-6 bg-[#0B0C10] border-t border-[#E6C58D]/12">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-center text-[#F4EFE6] tracking-wide mb-12">
              Chef&apos;s Specials
            </h2>

            <div className="space-y-8">
              {CHEFS_SPECIALS.map((special) => {
                const isImageRight = special.alignment === 'image-right';
                return (
                  <article
                    key={special.id}
                    onClick={() => setModalPayload({ type: 'special', item: special })}
                    className="luxury-card rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch cursor-pointer group"
                  >
                    {/* Text Content */}
                    <div
                      className={`lg:col-span-5 p-7 sm:p-10 flex flex-col justify-center space-y-4 ${
                        isImageRight ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs tracking-[0.14em] uppercase text-[#E6C58D]">
                          {special.subtitle}
                        </span>
                        <span className="px-2.5 py-0.5 rounded bg-[#E6C58D]/15 border border-[#E6C58D]/35 text-[#E6C58D] text-xs font-semibold tabular-nums">
                          ${special.price}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#F4EFE6] group-hover:text-[#ECCD96] transition-colors leading-tight">
                        {special.title}
                      </h3>

                      <p className="text-sm text-[#A7A197] leading-relaxed">
                        {special.description}
                      </p>

                      <p className="text-xs text-[#D6D0C4]/80 pt-1">
                        {special.courseMeta}
                      </p>

                      <div className="pt-2">
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-[#E6C58D] border-b border-[#E6C58D]/40 pb-0.5 group-hover:border-[#E6C58D] transition-colors">
                          Inspect Course & Cellar Match →
                        </span>
                      </div>
                    </div>

                    {/* Visual Media */}
                    <div
                      className={`lg:col-span-7 relative min-h-[260px] sm:min-h-[320px] bg-[#0B0C10] overflow-hidden ${
                        isImageRight ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <StudioImage
                        src={special.image}
                        alt={special.title}
                        fallbackTitle={special.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background: isImageRight
                            ? 'linear-gradient(90deg, rgba(17,18,24,0.92) 0%, rgba(17,18,24,0.2) 32%, rgba(11,12,16,0.12) 100%)'
                            : 'linear-gradient(270deg, rgba(17,18,24,0.92) 0%, rgba(17,18,24,0.2) 32%, rgba(11,12,16,0.12) 100%)',
                        }}
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* POPULAR DISHES (2x2 Grid with Ratings & Dietary Icons) */}
        <section className="py-18 sm:py-22 px-4 sm:px-6 bg-[#111218] border-t border-[#E6C58D]/12">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-center text-[#F4EFE6] tracking-wide mb-12">
              Popular Dishes
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {POPULAR_DISHES.map((dish) => (
                <article
                  key={dish.id}
                  onClick={() => setModalPayload({ type: 'dish', item: dish })}
                  className="luxury-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between cursor-pointer group transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#E6C58D]/18 mb-4 bg-[#0D0E12]">
                    <StudioImage
                      src={dish.image}
                      alt={dish.title}
                      fallbackTitle={dish.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-xl sm:text-2xl font-medium text-[#F4EFE6] group-hover:text-[#E6C58D] transition-colors">
                        {dish.title}
                      </h3>
                      <span className="text-base font-semibold text-[#E6C58D] tabular-nums shrink-0">
                        ${dish.price}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#A7A197] leading-relaxed line-clamp-2">
                      {dish.description}
                    </p>

                    <div className="pt-2 flex items-center justify-between border-t border-[#E6C58D]/10">
                      <div className="flex items-center gap-1" aria-label={`${dish.rating ?? 5} out of 5 stars`}>
                        {Array.from({ length: dish.rating ?? 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-3.5 h-3.5 fill-[#E6C58D] text-[#E6C58D]"
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <DietaryBadgeIcon tag={dish.dietaryTag} />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT & CULINARY SERVICES (Maison Élaré Studio + Amelia Laurent) */}
        <section id="services" className="py-18 sm:py-22 px-4 sm:px-6 bg-[#0B0C10] border-t border-[#E6C58D]/12">
          <div className="max-w-6xl mx-auto">
            {/* About Studio Story */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-14 mb-14 border-b border-[#E6C58D]/15">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs tracking-[0.16em] uppercase text-[#E6C58D]">
                  About {STUDIO_INFO.brandName}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#F4EFE6] leading-tight text-balance">
                  Open-Fire Gastronomy & Bespoke Culinary Direction by {STUDIO_INFO.founder}
                </h2>
              </div>
              <div className="lg:col-span-6 space-y-4 text-sm sm:text-base text-[#A7A197] leading-relaxed">
                <p>
                  Established in Brooklyn Heights at 128 Willow Avenue, {STUDIO_INFO.brandName} bridges the intimacy of a private atelier with the discipline of wood-fired French gastronomy. Founded by culinary director {STUDIO_INFO.founder}, every menu honors Northeast coastal harvests, dry-aged pasture cuts, and cellar vintages chosen for quiet restraint.
                </p>
                <p className="text-xs sm:text-sm text-[#D6D0C4]">
                  Studio &amp; Private Event Consultations: {STUDIO_INFO.businessHours} · Evening Seatings: Wednesday–Sunday.
                </p>
              </div>
            </div>

            {/* Services Grid */}
            <div className="text-center max-w-xl mx-auto mb-10">
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#E6C58D] tracking-wide">
                Culinary Experiences &amp; Studio Services
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CULINARY_SERVICES.map((service) => (
                <article
                  key={service.index}
                  className="luxury-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#E6C58D]">
                        {service.index}. {service.subtitle}
                      </span>
                      <span className="text-xs text-[#A7A197] tabular-nums">{service.capacity}</span>
                    </div>
                    <h4 className="font-display text-2xl font-medium text-[#F4EFE6]">
                      {service.title}
                    </h4>
                    <p className="text-sm text-[#A7A197] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E6C58D]/15 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[#D6D0C4] tabular-nums">{service.rateNote}</span>
                    <button
                      type="button"
                      onClick={() => scrollToReservations(service.title)}
                      className="px-4 py-1.5 rounded-full border border-[#E6C58D]/45 text-xs font-medium text-[#E6C58D] hover:bg-[#E6C58D] hover:text-[#121318] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Inquire Now
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DINING AMBIENCE GALLERY (5-Card Editorial Grid) */}
        <section id="gallery" className="py-18 sm:py-22 px-4 sm:px-6 bg-[#111218] border-t border-[#E6C58D]/12">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-center text-[#F4EFE6] tracking-wide mb-12">
              Dining Ambience Gallery
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
              {AMBIENCE_GALLERY.map((space, idx) => {
                const spanClass =
                  idx === 0
                    ? 'md:col-span-2 lg:col-span-3'
                    : idx === 1
                    ? 'lg:col-span-3'
                    : 'lg:col-span-2';
                const aspectClass = idx < 2 ? 'aspect-[16/10]' : 'aspect-[4/3]';

                return (
                  <article
                    key={space.id}
                    onClick={() => setModalPayload({ type: 'ambience', item: space })}
                    className={`luxury-card rounded-2xl overflow-hidden cursor-pointer group ${spanClass}`}
                  >
                    <div className={`relative ${aspectClass} w-full overflow-hidden bg-[#0B0C10]`}>
                      <StudioImage
                        src={space.image}
                        alt={space.title}
                        fallbackTitle={space.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C10]/88 via-[#0B0C10]/22 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                        <div>
                          <p className="text-[11px] tracking-[0.12em] uppercase text-[#E6C58D] mb-1">
                            {space.seating}
                          </p>
                          <h3 className="font-display text-xl sm:text-2xl font-medium text-[#F4EFE6]">
                            {space.title}
                          </h3>
                        </div>
                        <span className="text-xs text-[#E6C58D] opacity-80 group-hover:opacity-100 shrink-0">
                          Inspect →
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* GUEST TESTIMONIALS (3-Column Cards) */}
        <section className="py-18 sm:py-22 px-4 sm:px-6 bg-[#0B0C10] border-t border-[#E6C58D]/12">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-center text-[#F4EFE6] tracking-wide mb-12">
              Guest Testimonials
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {GUEST_TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="luxury-card rounded-2xl p-6 flex flex-col items-center text-center justify-between space-y-5"
                >
                  <div className="space-y-4 flex flex-col items-center">
                    {/* Circular monogram avatar matching top-center portrait placement */}
                    <div className="w-14 h-14 rounded-full bg-gradient-to-b from-[#23242E] to-[#13141A] border border-[#E6C58D]/50 flex items-center justify-center font-display text-lg font-semibold text-[#E6C58D] tracking-wider shadow-inner">
                      {item.initials}
                    </div>

                    <div className="flex items-center gap-1" aria-label={`${item.rating} stars`}>
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-[#E6C58D] text-[#E6C58D]"
                        />
                      ))}
                    </div>

                    <p className="text-xs sm:text-sm text-[#D6D0C4] leading-relaxed italic">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E6C58D]/15 w-full">
                    <p className="font-display text-lg font-medium text-[#F4EFE6]">{item.name}</p>
                    <p className="text-xs text-[#A7A197]">{item.role}</p>
                    <p className="text-[11px] text-[#E6C58D]/85 mt-1">{item.occasion}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#111218] border-t border-[#E6C58D]/12">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-center text-[#F4EFE6] tracking-wide mb-10">
              Frequently Asked Questions
            </h2>

            <div className="space-y-3">
              {STUDIO_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="luxury-card rounded-xl overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-medium text-[#F4EFE6]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#E6C58D] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#A7A197] leading-relaxed border-t border-[#E6C58D]/10">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* RESERVATIONS & CONTACT INQUIRY FORM */}
        <ReservationSection preselectedSubject={inquirySelection} />
      </main>

      {/* FOOTER */}
      <footer className="bg-[#08090C] border-t border-[#E6C58D]/15 py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <p className="font-display text-xl font-semibold tracking-[0.16em] text-[#E6C58D]">
              {STUDIO_INFO.brandName.toUpperCase()}
            </p>
            <p className="text-xs text-[#A7A197]">
              {STUDIO_INFO.address} · {STUDIO_INFO.businessHours}
            </p>
            <p className="text-xs text-[#6D6860]">
              Fictional culinary studio showcase for demonstration purposes · Founder: {STUDIO_INFO.founder}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#D6D0C4]">
            <a href="#menu" className="hover:text-[#E6C58D] transition-colors">Menu</a>
            <a href="#specials" className="hover:text-[#E6C58D] transition-colors">Specials</a>
            <a href="#services" className="hover:text-[#E6C58D] transition-colors">Services</a>
            <a href="#gallery" className="hover:text-[#E6C58D] transition-colors">Gallery</a>
            <a href="#contact" className="hover:text-[#E6C58D] transition-colors">Reservations</a>
          </div>
        </div>
      </footer>

      {/* DETAIL MODAL */}
      <DetailModal
        payload={modalPayload}
        onClose={() => setModalPayload(null)}
        onBookWithSelection={(label) => scrollToReservations(label)}
      />
    </div>
  );
}
