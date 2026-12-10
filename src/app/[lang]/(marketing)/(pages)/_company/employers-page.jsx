import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { getCategories, getListingStats } from '@/app/modules/candidates/_1-domain/category_service';
import JsonLd from '@/components/json-ld';
import { localName } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { paths } from '@/lib/i18n/routes';
import { breadcrumbLd, faqLd } from '@/lib/seo/json-ld';
import { pageMetadata } from '@/lib/seo/metadata';
import EmployersView from '../../client/company/employers-view';
import { loadLatestCandidates } from '../_shared/latest-candidates';

// Hire here (/de/hier-einstellen, /en/hire-here; menu-pages-plan.md, Task 8).
// `only` is the language the route folder belongs to: /en/hier-einstellen is a 404.

export async function employersMetadata({ params }, only) {
    const { lang } = await params;
    if (lang !== only) return {};
    const e = getDictionary(lang).company.employers;
    return pageMetadata({
        lang,
        title: e.metaTitle,
        description: e.metaDescription,
        pathsByLang: { de: paths('de').employers, en: paths('en').employers },
    });
}

// Live categories with their live count, most first (step 01's job links).
async function loadLiveJobs(lang) {
    const [categories, stats] = await Promise.all([getCategories(), getListingStats()]);
    return categories
        .map((c) => ({ id: c.id, name: localName(c, lang), href: paths(lang).category(c[`slug_${lang}`]), count: stats.categoryCount(c.id) }))
        .filter((c) => c.count > 0)
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, lang));
}

export default async function EmployersPage({ params, only }) {
    const { lang } = await params;
    if (lang !== only) notFound();
    // Per request: the cards carry signed photo URLs that expire after an hour
    // (PLAN.md 9.7.7), and the live counts in step 01 stay current.
    await connection();
    const t = getDictionary(lang);
    const p = paths(lang);
    // The counts are optional: the page renders without them.
    const [{ latest, total }, jobs] = await Promise.all([
        loadLatestCandidates(),
        loadLiveJobs(lang).catch(() => []),
    ]);
    return (
        <>
            <JsonLd data={[breadcrumbLd([{ name: t.nav.home, path: p.home }, { name: t.landing.nav.employers, path: p.employers }]), faqLd(t.company.employers.faq)]} />
            <EmployersView latest={latest} total={total} jobs={jobs} />
        </>
    );
}
