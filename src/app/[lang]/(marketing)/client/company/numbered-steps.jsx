import { Box, Typography } from '@mui/material';
import { brand as b } from '@/app/theme';
import Reveal, { STAGGER } from '../components/reveal';

/**
 * A short process as numbered columns (menu-pages-plan.md, Task 2): "01" in
 * the reference's tracked label style, a hairline, the step title and text.
 * `items`: [{ title, text }]. Up to `columns` per row from 900px, two on
 * tablets, one on phones.
 */
export default function NumberedSteps({ items, columns = 4, sx }) {
    return (
        <Box
            component="ol"
            sx={{
                listStyle: 'none', m: 0, p: 0, display: 'grid', columnGap: 4, rowGap: { xs: 3, md: 4 },
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: `repeat(${columns}, minmax(0, 1fr))` },
                ...sx,
            }}
        >
            {items.map((item, i) => (
                <Reveal component="li" key={item.title} delay={(i % columns) * STAGGER} sx={{ pt: 2, borderTop: `1px solid ${b.line2}` }}>
                    <Typography component="span" aria-hidden sx={{ display: 'block', fontSize: 11, fontWeight: 800, letterSpacing: '0.17em', color: b.accentText }}>
                        {String(i + 1).padStart(2, '0')}
                    </Typography>
                    <Typography component="h3" sx={{ m: 0, mt: 1, fontSize: 16, lineHeight: 1.35, fontWeight: 800, letterSpacing: '-0.2px', color: b.ink }}>
                        {item.title}
                    </Typography>
                    <Typography component="p" sx={{ m: 0, mt: 0.75, fontSize: 14, lineHeight: 1.6, fontWeight: 500, color: b.muted }}>
                        {item.text}
                    </Typography>
                </Reveal>
            ))}
        </Box>
    );
}
