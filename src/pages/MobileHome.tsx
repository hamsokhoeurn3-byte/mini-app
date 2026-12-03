import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Listing, Category } from '@/types';
import MobileListingCard from '@/components/MobileListingCard';
import {
  Search, Compass, BedDouble, Car, Sparkles, MapPin, ArrowRight,
  ShieldCheck, Users, Headphones, BadgeDollarSign, MessageCircle,
  ArrowUpRight, Star, MoveUpRight,
} from 'lucide-react';
import { BRAND, whatsappLink } from '@/lib/brand';
import { LOCAL_CATEGORIES, LOCAL_LISTINGS } from '@/lib/localCatalog';

interface MobileHomeProps {
  onListingClick: (slug: string) => void;
  onExplore: (categorySlug?: string, search?: string) => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Compass,
  BedDouble,
  Car,
  Sparkles,
};

const categoryVisuals = [
  { className: 'category-visual category-visual--amber', note: 'Curated places to stay' },
  { className: 'category-visual category-visual--blue', note: 'See the city differently' },
  { className: 'category-visual category-visual--green', note: 'Made for the curious' },
  { className: 'category-visual category-visual--rose', note: 'Move at your own pace' },
];

export default function MobileHome({ onListingClick, onExplore }: MobileHomeProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [featured, setFeatured] = useState<Listing[]>([]);
  const [topRated, setTopRated] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      const [catRes, featRes, topRes] = await Promise.all([
        supabase.from('categories').select('*').order('name'),
        supabase.from('listings').select('*, category:categories(*)').eq('active', true).eq('featured', true).order('rating', { ascending: false }).limit(8),
        supabase.from('listings').select('*, category:categories(*)').eq('active', true).order('rating', { ascending: false }).limit(10),
      ]);
      if (!active) return;
      const hasRemoteListings = Boolean(topRes.data?.length || featRes.data?.length);
      setCategories(hasRemoteListings && catRes.data?.length ? catRes.data : LOCAL_CATEGORIES);
      setFeatured(featRes.data?.length ? featRes.data as Listing[] : LOCAL_LISTINGS.filter((item) => item.featured));
      setTopRated(topRes.data?.length ? topRes.data as Listing[] : LOCAL_LISTINGS.slice(0, 10));
      setLoading(false);
    })();
    return () => { active = false; };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onExplore(undefined, searchValue.trim() || undefined);
  };

  return (
    <div className="premium-home pb-tabbar animate-fade-in">
      <section className="premium-hero">
        <div className="premium-hero__image" aria-hidden="true" />
        <div className="premium-hero__grain" aria-hidden="true" />
        <div className="premium-hero__inner">
          <div className="premium-kicker"><span className="premium-kicker__dot" /> TOS TRAVEL <span className="premium-kicker__divider">/</span> SIEM REAP, CAMBODIA</div>
          <div className="premium-hero__grid">
            <div className="premium-hero__copy">
              <p className="premium-eyebrow"><span>01</span> A more meaningful way to explore</p>
              <h1>Find your own<br /><em>Angkor moment.</em></h1>
              <p className="premium-hero__lead">Slow mornings. Hidden paths. The kind of Cambodia you’ll remember long after you’ve left.</p>
              <div className="premium-hero__actions">
                <button onClick={() => onExplore()} className="premium-button premium-button--light">
                  Explore the collection <MoveUpRight className="h-4 w-4" />
                </button>
                <span className="premium-hero__local"><MapPin className="h-4 w-4" /> Crafted by locals, in Siem Reap</span>
              </div>
            </div>

            <div className="premium-stage" aria-label="A featured Siem Reap stay">
              <div className="premium-stage__halo premium-stage__halo--one" />
              <div className="premium-stage__halo premium-stage__halo--two" />
              <div className="premium-stage__spark premium-stage__spark--one">✳</div>
              <div className="premium-stage__spark premium-stage__spark--two">✦</div>
              <article className="premium-feature-object">
                <img src="/hotels/golden-temple-retreat/main.webp" alt="Golden Temple Retreat in Siem Reap" />
                <div className="premium-feature-object__top"><span>THE SLOW STAY EDIT</span><span>№ 01</span></div>
                <div className="premium-feature-object__caption">
                  <div><span className="premium-feature-object__eyebrow">A little oasis</span><h2>Stay a little<br />longer.</h2></div>
                  <span className="premium-feature-object__arrow"><ArrowUpRight className="h-5 w-5" /></span>
                </div>
              </article>
              <div className="premium-float-note"><span className="premium-float-note__icon"><Star className="h-3.5 w-3.5 fill-current" /></span><span><b>Thoughtfully chosen</b><small>Every detail, considered</small></span></div>
              <div className="premium-coordinate">13°21′ N&nbsp;&nbsp;103°51′ E</div>
            </div>
          </div>

          <form onSubmit={handleSearch} className="premium-search">
            <div className="premium-search__intro"><span className="premium-search__label">BEGIN YOUR JOURNEY</span><span>What are you dreaming of?</span></div>
            <label className="premium-search__field">
              <Search className="h-5 w-5" />
              <input value={searchValue} onChange={(e) => setSearchValue(e.target.value)} placeholder="Sunrise at Angkor, a riverside stay…" aria-label="Search tours, stays and transport" />
            </label>
            <button type="submit" className="premium-search__submit" aria-label="Search"><ArrowUpRight className="h-5 w-5" /><span>Search</span></button>
            <span className="premium-search__hint">Try “sunrise”, “Kulen” or “Vespa”</span>
          </form>
        </div>
        <div className="premium-hero__bottomline"><span>MADE FOR THE MOMENTS BETWEEN THE MILESTONES</span><span>SCROLL TO DISCOVER&nbsp; ↓</span></div>
      </section>

      <main className="premium-content">
        <section className="premium-intro-section">
          <div className="premium-section-heading">
            <div><p className="premium-overline">A PLACE FOR EVERY KIND OF CURIOUS</p><h2>What brings you<br className="md:hidden" /> this way?</h2></div>
            <p className="premium-section-note">A thoughtful collection of stays, experiences and little ways to get around Siem Reap.</p>
          </div>
          <div className="premium-category-grid">
            {categories.map((cat, i) => {
              const Icon = iconMap[cat.icon] || Compass;
              const visual = categoryVisuals[i % categoryVisuals.length];
              return (
                <button key={cat.id} onClick={() => onExplore(cat.slug)} className={`premium-category ${visual.className}`} style={{ animationDelay: `${i * 90}ms` }}>
                  <span className="premium-category__number">0{i + 1}</span>
                  <span className="premium-category__icon"><Icon className="h-5 w-5" /></span>
                  <span className="premium-category__body"><b>{cat.name}</b><small>{visual.note}</small></span>
                  <span className="premium-category__arrow"><ArrowUpRight className="h-4 w-4" /></span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="premium-listing-section">
          <div className="premium-section-heading premium-section-heading--listings">
            <div><p className="premium-overline">A FEW GOOD PLACES TO START</p><h2>The considered edit.</h2></div>
            <button onClick={() => onExplore()} className="premium-text-link">View all experiences <ArrowRight className="h-4 w-4" /></button>
          </div>
          <div className="premium-listing-row">
            {loading
              ? [1, 2, 3].map((i) => <div key={i} className="premium-skeleton" />)
              : featured.slice(0, 3).map((listing) => (
                  <div key={listing.id} className="premium-listing-card"><MobileListingCard listing={listing} onClick={() => onListingClick(listing.slug)} /></div>
                ))}
          </div>
        </section>

        <section className="premium-top-rated-section">
          <div className="premium-section-heading premium-section-heading--listings">
            <div><p className="premium-overline">THE ONES PEOPLE COME BACK FOR</p><h2>Local favorites.</h2></div>
            <button onClick={() => onExplore()} className="premium-text-link">See the full collection <ArrowRight className="h-4 w-4" /></button>
          </div>
          <div className="premium-top-grid">
            {loading
              ? [1, 2, 3, 4].map((i) => <div key={i} className="premium-skeleton" />)
              : topRated.slice(0, 4).map((listing) => (
                  <div key={listing.id} className="premium-rated-card"><MobileListingCard listing={listing} onClick={() => onListingClick(listing.slug)} /></div>
                ))}
          </div>
        </section>

        <section className="premium-quote-band">
          <div className="premium-quote-band__mark">“</div>
          <div><p className="premium-overline">THE TOS DIFFERENCE</p><h2>Not just a trip.<br /><em>A feeling you take home.</em></h2></div>
          <p className="premium-quote-band__copy">Small groups, trusted local guides and considered details — so your time here feels like your own.</p>
        </section>

        <section className="premium-values-section">
          <div className="premium-section-heading"><div><p className="premium-overline">GOOD PEOPLE. GOOD PLANS.</p><h2>Travel, with a little more heart.</h2></div></div>
          <div className="premium-values-grid">
            {[
              { icon: Users, title: 'Small by nature', desc: 'More room to wander, ask questions and make the day your own.' },
              { icon: ShieldCheck, title: 'Local, always', desc: 'Our Siem Reap team knows the paths beyond the guidebook.' },
              { icon: BadgeDollarSign, title: 'Clear from the start', desc: 'No payment today. We confirm availability and final price first.' },
              { icon: Headphones, title: 'Here when you need us', desc: `A real local team, ready to help at ${BRAND.phoneDisplay}.` },
            ].map((item, i) => {
              const Icon = item.icon;
              return <article className="premium-value" key={item.title}><span className="premium-value__index">0{i + 1}</span><span className="premium-value__icon"><Icon className="h-5 w-5" /></span><h3>{item.title}</h3><p>{item.desc}</p></article>;
            })}
          </div>
        </section>

        <section className="premium-final-cta">
          <div className="premium-final-cta__ornament" aria-hidden="true">✳</div>
          <div><p className="premium-overline">YOUR CAMBODIA STORY STARTS HERE</p><h2>Tell us what you’re<br /><em>looking for.</em></h2><p>We’ll help you find the right pace, place and path.</p></div>
          <div className="premium-final-cta__actions">
            <a href={whatsappLink('Hello TOS Travel, I would like to plan a trip.')} target="_blank" rel="noreferrer" className="premium-button premium-button--dark"><MessageCircle className="h-4 w-4" /> Talk to our local team</a>
            <button onClick={() => onExplore()} className="premium-button premium-button--outline">Browse all experiences <ArrowRight className="h-4 w-4" /></button>
          </div>
        </section>
        <footer className="premium-footer"><span>TOS TRAVEL <i>·</i> SIEM REAP, CAMBODIA</span><span>MADE WITH CARE, CLOSE TO HOME</span></footer>
      </main>
    </div>
  );
}
