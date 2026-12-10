import { Box, Typography } from '@mui/material';
import { brand as b } from '@/app/theme';
import Reveal, { STAGGER } from '../components/reveal';

/**
 * Short title + text cards in a row (menu-pages-plan.md), e.g. our values or
 * why hire with us. `items`: [{ title, text }]. Four per row from 900px, two
 * on tablets, one on phones.
 */
export default function CardGrid({ items }) {
    return (
        <Box
            component="ul"
            sx={{
                listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2,
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' },
            }}
        >
            {items.map((item, i) => (
                <Reveal
                    component="li"
                    key={item.title}
                    delay={i * STAGGER}
                    sx={{ p: 3, borderRadius: `${b.radiusPanel}px`, bgcolor: b.surface, border: `1px solid ${b.line}`, boxShadow: b.shadow1 }}
                >
                    <Typography component="h3" sx={{ m: 0, fontSize: 17, lineHeight: 1.3, fontWeight: 800, letterSpacing: '-0.2px', color: b.ink }}>
                        {item.title}
                    </Typography>
                    <Typography component="p" sx={{ m: 0, mt: 1, fontSize: 14, lineHeight: 1.6, fontWeight: 500, color: b.muted }}>
                        {item.text}
                    </Typography>
                </Reveal>
            ))}
        </Box>
    );
}
