import JsonLd from '@/components/json-ld';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { paths } from '@/lib/i18n/routes';
import { breadcrumbLd } from '@/lib/seo/json-ld';
import { pageMetadata } from '@/lib/seo/metadata';
import TrainingView from '../../client/company/training-view';

// Bench to Bedside (/de/bench-to-bedside, /en/bench-to-bedside;
// menu-pages-plan.md, Task 4). Same segment in both languages, so one folder.

export async function generateMetadata({ params }) {
    const { lang } = await params;
    const tr = getDictionary(lang).company.training;
    return pageMetadata({
        lang,
        title: tr.metaTitle,
        description: tr.metaDescription,
        pathsByLang: { de: paths('de').training, en: paths('en').training },
    });
}

export default async function Page({ params }) {
    const { lang } = await params;
    const t = getDictionary(lang);
    const p = paths(lang);
    return (
        <>
            <JsonLd data={breadcrumbLd([{ name: t.nav.home, path: p.home }, { name: t.landing.nav.training, path: p.training }])} />
            <TrainingView />
        </>
    );
}
