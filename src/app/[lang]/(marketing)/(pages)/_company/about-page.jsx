import { notFound } from 'next/navigation';
import JsonLd from '@/components/json-ld';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { paths } from '@/lib/i18n/routes';
import { breadcrumbLd } from '@/lib/seo/json-ld';
import { pageMetadata } from '@/lib/seo/metadata';
import AboutView from '../../client/company/about-view';

// About us (/de/ueber-uns, /en/about-us; menu-pages-plan.md, Task 3). `only`
// is the language the route folder belongs to: /en/ueber-uns is a 404.

export async function aboutMetadata({ params }, only) {
    const { lang } = await params;
    if (lang !== only) return {};
    const a = getDictionary(lang).company.about;
    return pageMetadata({
        lang,
        title: a.metaTitle,
        description: a.metaDescription,
        pathsByLang: { de: paths('de').about, en: paths('en').about },
    });
}

export default async function AboutPage({ params, only }) {
    const { lang } = await params;
    if (lang !== only) notFound();
    const t = getDictionary(lang);
    const p = paths(lang);
    return (
        <>
            <JsonLd data={breadcrumbLd([{ name: t.nav.home, path: p.home }, { name: t.landing.nav.about, path: p.about }])} />
            <AboutView />
        </>
    );
}
