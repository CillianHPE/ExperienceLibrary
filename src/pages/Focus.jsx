import { useContext } from 'react';
import { Anchor, Box, DataTable, Grid, Heading, Image, ResponsiveContext, Tab, Tabs, Text } from 'grommet';
import { PageLayout } from '../PageLayout';
import { Status } from '../repaints/Shell';
import { ExampleGrid, LibraryCard } from './Gallery';
import { wireframes } from './Wireframes';
import { Variation } from './Charts';
import { observed as examples, galleryHref as href, getComposition, getExample, products } from '../data/examples';
import { figmaUrl, focusAreas, focusImage, modelImage, statusKind } from '../data/focus';

// Concepts are not counted, and links into the gallery hide them so the numbers match.
const galleryHref = filters => href({ ...filters, concepts: 'hide' });
const total = examples.length;
const stats = slug => {
  const screens = examples.filter(example => example.compositions.includes(slug));
  return { screens: screens.length, products: new Set(screens.map(example => example.product)).size };
};
const waysSeen = dimension => new Set(Object.values(dimension.screens).flat()).size;
const external = { target: '_blank', rel: 'noreferrer' };

function Panel({ children, ...rest }) {
  return <Box background="background-front" round="medium" pad="medium" gap="medium" {...rest}>{children}</Box>;
}

function Shot({ src, alt = '' }) {
  return (
    <Box border={{ color: 'border-weak' }} round="xsmall" overflow="hidden" background="background-back">
      <Image src={src} alt={alt} fill="horizontal" loading="lazy" />
    </Box>
  );
}

function Annotated({ notes }) {
  return (
    <Box as="ol" margin="none" pad="none" gap="3xsmall" style={{ listStylePosition: 'inside' }}>
      {notes.map(note => <li key={note}><Text size="small">{note}</Text></li>)}
    </Box>
  );
}

const method = `Based on ${total} screens and a sample of frames in the Examples Library Figma file, read by one reviewer. Treat each area as a starting point to check with the product and design system teams.`;

// A number with its label above and one line of context below.
function Figure({ label, children, detail }) {
  return (
    <Box>
      <Text size="small">{label}</Text>
      <Text size="xlarge" weight={500} color="text-strong">{children}</Text>
      {detail && <Text size="small">{detail}</Text>}
    </Box>
  );
}

// A tab's content: a statement of what it shows, then the content.
function Pane({ statement, support, children }) {
  return (
    <Box pad={{ top: 'medium' }} gap="medium">
      <Box gap="3xsmall">
        <Heading level={2} size="small" margin="none">{statement}</Heading>
        {support && <Text>{support}</Text>}
      </Box>
      {children}
    </Box>
  );
}

export function FocusDetail({ area }) {
  const narrow = ['xsmall', 'small'].includes(useContext(ResponsiveContext));
  const index = focusAreas.indexOf(area);
  const next = focusAreas[index + 1];
  const previous = focusAreas[index - 1];
  const { screens, products: inProducts } = stats(area.compositions[0]);
  const label = getComposition(area.compositions[0]).label;
  return (
    <PageLayout gap="medium" title={area.title} subtitle={area.why} parent={<Anchor href="#/focus" label="Focus areas" />} note={method}>
      <Panel>
        <Grid columns={{ count: narrow ? 1 : 3, size: 'auto' }} gap="medium">
          <Figure label="Priority">{index + 1} of {focusAreas.length}</Figure>
          <Figure label={`${label} in the library`} detail={<>in {inProducts} of {products.length} products. <Anchor href={galleryHref({ composition: area.compositions[0] })} label="See them all" /></>}>{screens} of {total} screens</Figure>
          <Box gap="3xsmall"><Text size="small">In the Examples Library</Text><Status status={statusKind[area.status]} label={area.status} /></Box>
        </Grid>
      </Panel>
      <Panel gap="none">
        <Tabs justify="start">
          <Tab title="Today">
            <Pane statement="What products do today" support={`${area.seen.length} screens, cropped to the relevant part.`}>
              <Grid as="ul" pad="none" margin="none" columns={{ count: narrow ? 1 : 2, size: 'auto' }} gap="medium" style={{ listStyle: 'none' }}>
                {area.seen.map(({ example: id, note }) => {
                  const example = getExample(id);
                  return (
                    <Box as="li" key={id} gap="xsmall">
                      <Shot src={focusImage(area.id, id)} alt={`${example.title} in ${example.product}, cropped to the relevant part`} />
                      <Box>
                        <Text weight={500} color="text-strong">{note}</Text>
                        <Text size="small"><Anchor href={`#/examples/${id}`} label={`${example.product}: ${example.title}`} /></Text>
                      </Box>
                    </Box>
                  );
                })}
              </Grid>
            </Pane>
          </Tab>
          {area.variation && (
            <Tab title="How products differ">
              <Pane statement="How much products differ" support="Every screen in the library that does this job, by the approach it takes.">
                {area.variation.map(dimension => <Variation key={dimension.title} dimension={dimension} examples={examples} products={products} />)}
              </Pane>
            </Tab>
          )}
          <Tab title="Proposal">
            <Pane statement="What to build" support={area.gap}>
              <Box as="ul" margin="none" pad={{ left: 'medium' }} gap="3xsmall">
                {area.build.map(item => <li key={item}><Text>{item}</Text></li>)}
              </Box>
              {area.mockups.map(({ wireframe, title, notes }) => {
                const Wireframe = wireframes[wireframe];
                return (
                  <Box key={wireframe} gap="xsmall">
                    <Heading level={3} size="xsmall" margin="none">{title}</Heading>
                    <Box background="background-back" border={{ color: 'border', style: 'dashed' }} round="small" pad="medium" role="img" aria-label={`Sketch: ${title}. ${notes.join(' ')}`}>
                      <Wireframe />
                    </Box>
                    <Annotated notes={notes} />
                  </Box>
                );
              })}
              <Text size="small">Sketches show structure and order, not final design.</Text>
              <Box gap="xsmall">
                <Heading level={3} size="xsmall" margin="none">What the Examples Library has today</Heading>
                {area.have.length ? (
                  <Grid columns={{ count: narrow ? 1 : 2, size: 'auto' }} gap="medium" align="start">
                    {area.have.map(({ label: name, node, image }) => (
                      <Box key={name} gap="3xsmall">
                        <Shot src={modelImage(image)} alt={name} />
                        <Text size="small"><Anchor href={figmaUrl(node)} {...external} label={`${name} in Figma`} /></Text>
                      </Box>
                    ))}
                  </Grid>
                ) : (
                  <Box border={{ color: 'border', style: 'dashed' }} round="xsmall" pad="medium"><Text>Nothing in the Examples Library yet.</Text></Box>
                )}
              </Box>
            </Pane>
          </Tab>
          <Tab title="Next steps">
            <Pane statement="Recommended steps">
              <Box gap="small">
                {area.steps.map((step, number) => (
                  <Grid key={step} columns={['auto', 'flex']} gap="small" align="start" responsive={false}>
                    <Text size="xlarge" weight={500} color="text-strong">{number + 1}</Text>
                    <Text margin={{ top: '3xsmall' }}>{step}</Text>
                  </Grid>
                ))}
              </Box>
              {area.repaint && <Text><Anchor href={`#/repaints/${area.repaint}`} label="See the repaint of a product screen" /></Text>}
            </Pane>
          </Tab>
        </Tabs>
      </Panel>
      <Box direction="row" justify="between" gap="medium" wrap>
        {previous ? <Anchor href={`#/focus/${previous.id}`} label={`Previous: ${previous.title}`} /> : <span />}
        {next && <Anchor href={`#/focus/${next.id}`} label={`Next: ${next.title}`} />}
      </Box>
    </PageLayout>
  );
}

export function Focus() {
  return (
    <PageLayout
      gap="medium"
      title="Focus areas"
      subtitle="What each priority looks like in products today, and what to build."
      parent={<Anchor href="#/insights" label="Overview" />}
      note={method}
    >
      <Panel gap="small">
        <Heading level={2} size="small" margin="none">{focusAreas.length} areas, in order of priority</Heading>
        <Box overflow={{ horizontal: 'auto' }}>
          <DataTable
            aria-label="Focus areas"
            data={focusAreas.map((area, index) => ({ ...area, rank: index + 1, ...stats(area.compositions[0]) }))}
            primaryKey="id"
            columns={[
              { property: 'rank', header: 'Priority', align: 'end' },
              { property: 'title', header: 'Focus area', primary: true, render: row => <Anchor href={`#/focus/${row.id}`} label={row.title} /> },
              { property: 'screens', header: 'Screens', align: 'end', render: row => `${row.screens} of ${total}` },
              { property: 'products', header: 'Products', align: 'end', render: row => `${row.products} of ${products.length}` },
              { property: 'ways', header: 'Ways seen', render: row => (row.variation ? `${waysSeen(row.variation[0])} ways across ${Object.keys(row.variation[0].screens).length} screens` : <Text color="text-weak">Not yet tagged</Text>) },
              { property: 'status', header: 'In the Examples Library', render: row => <Status status={statusKind[row.status]} label={row.status} /> },
            ]}
          />
        </Box>
      </Panel>
      <ExampleGrid>
        {focusAreas.map((area, index) => (
          <LibraryCard
            key={area.id}
            href={`#/focus/${area.id}`}
            image={focusImage(area.id, area.seen[0].example)}
            title={`${index + 1}. ${area.title}`}
            subtitle={area.why}
            tags={[area.status]}
          />
        ))}
      </ExampleGrid>
      <Text><Anchor href="#/insights/coverage" label="See every composition checked against the Examples Library" /></Text>
    </PageLayout>
  );
}
