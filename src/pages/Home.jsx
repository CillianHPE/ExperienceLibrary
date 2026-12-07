import { useContext } from 'react';
import { Box, Grid, Heading, ResponsiveContext } from 'grommet';
import { PageLayout } from '../PageLayout';
import { Card } from '../vendor/Card';
import { Glyph } from './Glyphs';

// The two ways in. Each card is one action.
const paths = [
  {
    title: 'Browse the library',
    href: '#/types',
    glyph: 'navigation-hub',
    description: 'Real screens from HPE products and examples from the design system, to browse by page type, UI composition and product.',
  },
  {
    title: 'Read the analysis',
    href: '#/insights',
    glyph: 'insights',
    description: 'What the screens tell us: which patterns to settle first, and what each could look like.',
  },
];

export function Home() {
  const narrow = ['xsmall', 'small'].includes(useContext(ResponsiveContext));
  return (
    <PageLayout
      gap="medium"
      title="HPE Experience Library"
      subtitle="Real screens from HPE products, collected in one place. See how products solve the same problem today, and where a shared pattern would help most."
    >
      <Grid as="ul" pad="none" margin="none" columns={{ count: narrow ? 1 : 2, size: 'auto' }} gap="small" style={{ listStyle: 'none' }}>
        {paths.map(path => (
          <Box as="li" key={path.title}>
            <Card
              media={<Glyph name={path.glyph} size="small" />}
              title={<Heading level={2} margin="none">{path.title}</Heading>}
              description={path.description}
              onClick={() => { window.location.hash = path.href; }}
            />
          </Box>
        ))}
      </Grid>
    </PageLayout>
  );
}
