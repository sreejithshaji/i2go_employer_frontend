import { getCandidates } from '@/app/modules/candidates/_1-domain/candidate_service';

// The "New on I2Go" strip (homepage and Hire here): up to 12 of the newest
// candidates, the fullest profiles first (category, languages, role,
// experience, bio, photo), newest first within a tie, so the first impression
// is a real profile rather than a half-filled one. `total` is the number of
// live profiles. Never throws: { latest: [], total: 0 } when the DB is down.

function completeness(c) {
    return (c.categories?.length > 0 ? 3 : 0)
        + (c.languages?.length > 0 ? 2 : 0)
        + (c.work_experience?.length > 0 ? 1 : 0)
        + (c.experience != null ? 1 : 0)
        + (c.bio ? 1 : 0)
        + (c.photo_blurhash || c.photo_url ? 1 : 0);
}

function showcase(candidates) {
    return candidates
        .map((c, i) => ({ c, i, score: completeness(c) }))
        .sort((x, y) => y.score - x.score || x.i - y.i)
        .map(({ c }) => c);
}

export async function loadLatestCandidates() {
    try {
        const { candidates, total } = await getCandidates({ page: 1 });
        return { latest: showcase(candidates).slice(0, 12), total };
    } catch {
        return { latest: [], total: 0 };
    }
}
