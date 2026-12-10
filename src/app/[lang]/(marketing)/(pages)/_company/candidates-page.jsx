import { notFound } from 'next/navigation';
import JsonLd from '@/components/json-ld';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { paths } from '@/lib/i18n/routes';
import { breadcrumbLd, faqLd } from '@/lib/seo/json-ld';
import { pageMetadata } from '@/lib/seo/metadata';
import CandidatesView from '../../client/company/candidates-view';

// Report your profile (/de/profil-melden, /en/report-your-profile;
// menu-pages-plan.md, Task 9). `only` is the language the route folder
// belongs to: /en/profil-melden is a 404.

export async function candidatesMetadata({ params }, only) {
    const { lang } = await params;
    if (lang !== only) return {};
    const c = getDictionary(lang).company.candidates;
    return pageMetadata({
        lang,
        title: c.metaTitle,
        description: c.metaDescription,
        pathsByLang: { de: paths('de').candidates, en: paths('en').candidates },
    });
}

export default async function CandidatesPage({ params, only }) {
    const { lang } = await params;
    if (lang !== only) notFound();
    const t = getDictionary(lang);
    const p = paths(lang);
    return (
        <>
            <JsonLd data={[breadcrumbLd([{ name: t.nav.home, path: p.home }, { name: t.landing.nav.candidates, path: p.candidates }]), faqLd(t.company.candidates.faq)]} />
            <CandidatesView />
        </>
    );
}
