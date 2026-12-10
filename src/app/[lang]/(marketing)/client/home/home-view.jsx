import ContextSection from './context-section';
import HeroSection from './hero-section';
import LatestCandidates from './latest-candidates';
import SeoLinksSection from './seo-links-section';
import WhatWeDoSection from './what-we-do-section';

/**
 * The homepage, from the server: `latest` (up to 12 newest candidates),
 * `total` (live profiles), `jobs` (live categories: { id, name, href, count }),
 * `categories` (every active category, same shape, for the category slider),
 * `guides` ({ slug, title, description }), and for the hero search
 * `heroFilters` ({ professions, germanLevels, germanCertificate }) and
 * `germanB1` (live candidates with German B1+).
 *
 * Order: hero (with search, stats and the category slider), latest
 * candidates (hidden for now, see SHOW_LATEST), why it matters,
 * what we do, then the guides links. The employer and candidate stories live on the Hire here and
 * Report your profile pages. Nav and footer come from the marketing layout.
 */
export default function HomeView({ latest = [], total = 0, jobs = [], categories = [], guides = [], heroFilters, germanB1 = 0 }) {
    return (
        <>
            <HeroSection total={total} jobs={jobs} categories={categories} filters={heroFilters} germanB1={germanB1} />
            {SHOW_LATEST && <LatestCandidates latest={latest} total={total} />}
            <ContextSection />
            <WhatWeDoSection />
            <SeoLinksSection guides={guides} />
        </>
    );
}

// "New on i2go" (latest candidates) section is hidden for now; set to true to show it again.
const SHOW_LATEST = false;
