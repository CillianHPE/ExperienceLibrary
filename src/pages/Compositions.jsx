import { Box, Heading } from 'grommet';
import { PageLayout } from '../PageLayout';
import { ExampleGrid, LibraryCard } from './Gallery';
import { combineWizards, compositionGroups, examplesWith, thumbUrl } from '../data/examples';

export function Compositions() {
  return (
    <PageLayout
      title="UI compositions"
      subtitle="The building blocks that appear inside pages, such as tables, card grids and filters. Open one to see every screen that uses it."
    >
      {compositionGroups.map(group => (
        <Box key={group.label} gap="small">
          <Heading level={2} size="small" margin="none">{group.label}</Heading>
          <ExampleGrid>
            {group.items.map(item => {
              const count = combineWizards(examplesWith(item.slug)).length;
              return (
                <LibraryCard
                  key={item.slug}
                  href={`#/compositions/${item.slug}`}
                  image={thumbUrl(item.cover)}
                  title={item.label}
                  subtitle={`${count} ${count === 1 ? 'example' : 'examples'}`}
                  level={3}
                />
              );
            })}
          </ExampleGrid>
        </Box>
      ))}
    </PageLayout>
  );
}
