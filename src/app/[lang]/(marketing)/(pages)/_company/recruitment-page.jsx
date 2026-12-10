import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { getCategories } from '@/app/modules/candidates/_1-domain/category_service';
import JsonLd from '@/components/json-ld';
import { localName } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { paths } from '@/lib/i18n/routes';
import { breadcrumbLd } from '@/lib/seo/json-ld';
import { pageMetadata } from '@/lib/seo/metadata';
import RecruitmentView from '../../client/company/recruitment-view';

// Recruitment call (/de/personalanfrage, /en/recruitment-call;
// menu-pages-plan.md, Task 5). `only` is the language the route folder
// belongs to: /en/personalanfrage is a 404.

export async function recruitmentMetadata({ params }, only) {
    const { lang } = await params;
    if (lang !== only) return {};
    const r = getDictionary(lang).company.recruitment;
    return pageMetadata({
        lang,
        title: r.metaTitle,
        description: r.metaDescription,
        pathsByLang: { de: paths('de').recruitment, en: paths('en').recruitment },
    });
}

export default async function RecruitmentPage({ params, only }) {
    const { lang } = await params;
    if (lang !== only) notFound();
    // Per request, so the role list follows the categories in the admin.
    await connection();
    const t = getDictionary(lang);
    const p = paths(lang);
    // Every active category, A–Z; without them the roles section is hidden.
    const roles = await getCategories()
        .then((categories) => categories
            .map((c) => ({ id: c.id, name: localName(c, lang), href: p.category(c[`slug_${lang}`]) }))
            .sort((a, b) => a.name.localeCompare(b.name, lang)))
        .catch(() => []);
    return (
        <>
            <JsonLd data={breadcrumbLd([{ name: t.nav.home, path: p.home }, { name: t.landing.nav.recruitment, path: p.recruitment }])} />
            <RecruitmentView roles={roles} />
        </>
    );
}
