import { PageLayout } from '../PageLayout';
import { ExampleGrid, LibraryCard } from './Gallery';
import { combineWizards, examples, pageTypes, thumbUrl } from '../data/examples';

export function PageTypes() {
  return (
    <PageLayout
      title="Page types"
      subtitle="The kinds of page that products are built from, such as dashboards, data collections and record details. Open one to see every example of it."
    >
      <ExampleGrid>
        {pageTypes.map(type => {
          const ofType = examples.filter(example => example.pageType === type.slug);
          const count = combineWizards(ofType).length;
          return (
            <LibraryCard
              key={type.slug}
              href={`#/type/${type.slug}`}
              image={thumbUrl(ofType[0].id)}
              title={type.label}
              subtitle={`${count} ${count === 1 ? 'example' : 'examples'}`}
            />
          );
        })}
      </ExampleGrid>
    </PageLayout>
  );
}
