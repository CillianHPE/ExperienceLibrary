// The analysis pages: an overview, then one page per question (priorities, usage, coverage).
// Each section leads with its finding as a statement, shows one visual, and keeps tables behind a toggle.
import { useContext, useState } from 'react';
import { Anchor, Box, Button, Collapsible, DataTable, Grid, Heading, Meter, Notification, ResponsiveContext, Select, Stack, Tab, Tabs, Text } from 'grommet';
import { Down, Up } from '@hpe-design/icons-grommet';
import { PageLayout } from '../PageLayout';
import { Status } from '../repaints/Shell';
import { Heatmap } from './Charts';
import { compositionGroups, compositions, observed as examples, galleryHref as href, pageTypes, products, productSlug } from '../data/examples';
import { COVERED, GAP, PARTLY, coverage as figmaCoverage, figmaUrl, focusAreas, statusKind, unseen } from '../data/focus';

// Concepts are not counted, and links into the gallery hide them so the numbers match.
const galleryHref = filters => href({ ...filters, concepts: 'hide' });
const total = examples.length;
const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;
const list = items => (items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : items[0]);
const lower = label => label.toLowerCase();
const sentence = text => text.charAt(0).toUpperCase() + text.slice(1);
const external = { target: '_blank', rel: 'noreferrer' };

// App-level furniture says little about page patterns, so it is left out of rankings and pairings.
const shell = compositionGroups.find(group => group.label === 'Navigation').items.map(item => item.slug).concat('banner');

const rows = compositions.map(({ slug, label }) => {
  const screens = examples.filter(example => example.compositions.includes(slug));
  return {
    slug, label, screens: screens.length,
    products: new Set(screens.map(example => example.product)).size,
    contained: screens.filter(example => example.contained.includes(slug)).length,
    status: figmaCoverage[slug].status, asset: figmaCoverage[slug].label, node: figmaCoverage[slug].node,
    href: galleryHref({ composition: slug }),
    focus: focusAreas.find(area => area.compositions[0] === slug),
  };
}).sort((a, b) => b.screens - a.screens || b.products - a.products);
const patternRows = rows.filter(row => !shell.includes(row.slug));

// The shaded area of the priority chart: on at least a quarter of screens and in more than half the products.
const minScreens = Math.ceil(total / 4);
const minProducts = Math.floor(products.length / 2) + 1;
const priorities = patternRows.filter(row => row.screens >= minScreens && row.products >= minProducts && row.status !== COVERED);
const byStatus = status => rows.filter(row => row.status === status);
const productTotals = products.map(product => ({ key: product, label: product, total: examples.filter(example => example.product === product).length }));
const largest = [...productTotals].sort((a, b) => b.total - a.total);
const pairs = patternRows
  .flatMap((a, index, all) => all.slice(index + 1).map(b => ({
    key: `${a.slug}+${b.slug}`, label: `${a.label} with ${lower(b.label)}`,
    screens: examples.filter(example => example.compositions.includes(a.slug) && example.compositions.includes(b.slug)).length,
  })))
  .sort((a, b) => b.screens - a.screens)
  .slice(0, 6);
const cardRows = ['charts-meters', 'table', 'summary-metrics', 'name-value-list', 'list', 'empty-state']
  .map(slug => rows.find(row => row.slug === slug))
  .sort((a, b) => b.contained / b.screens - a.contained / a.screens);
const variation = focusAreas.find(area => area.id === 'status').variation[0];
const variantCounts = variation.variants
  .map(variant => ({ ...variant, screens: Object.values(variation.screens).filter(used => used.includes(variant.id)).length }))
  .sort((a, b) => b.screens - a.screens);

// A section that leads with its finding. `data` is shown behind a toggle so the visual carries the section.
// `plain` drops the surface, for use inside a panel that already has one (such as a tab).
function Finding({ eyebrow, statement, support, children, data, action, level = 2, plain }) {
  const [open, setOpen] = useState(false);
  return (
    <Box as="section" gap="medium" {...(plain ? { pad: { top: 'medium' } } : { background: 'background-front', round: 'medium', pad: 'medium' })}>
      <Box gap="3xsmall">
        {eyebrow && <Text size="small" weight={500}>{eyebrow}</Text>}
        <Heading level={level} size="small" margin="none">{statement}</Heading>
        {support && <Text>{support}</Text>}
      </Box>
      {children}
      {action}
      {data && (
        <Box gap="small" align="start">
          <Button label={open ? 'Hide the data' : 'Show the data'} icon={open ? <Up /> : <Down />} reverse size="small" aria-expanded={open} onClick={() => setOpen(!open)} />
          <Collapsible open={open}><Box overflow={{ horizontal: 'auto' }}>{data}</Box></Collapsible>
        </Box>
      )}
    </Box>
  );
}

// Label and bar share the width and shrink with the container; the count keeps its own width.
// The categorical data visualisation colours, in the order the design system says to apply them:
// start with the first token and proceed in sequence. There are eight, so a chart shows at most eight series.
const SERIES = [10, 20, 30, 40, 50, 60, 70, 80].map(step => `dataVis-categorical-${step}`);

// `index` is the row's position in its chart, which picks its colour from the sequence.
function BarRow({ label, href: to, value, max, detail, index }) {
  const color = SERIES[index];
  return (
    <Grid columns={['flex', 'flex', 'auto']} gap="small" align="center" responsive={false}>
      <Text>{to ? <Anchor href={to} label={label} /> : label}</Text>
      <Meter type="bar" size="full" thickness="xsmall" max={max} values={[{ value, color }]} aria-hidden="true" />
      <Box width={{ min: '4xsmall' }}><Text style={{ whiteSpace: 'nowrap' }}>{detail}</Text></Box>
    </Grid>
  );
}

// Fills that carry a status use the foreground status tokens, as the design system directs for meters.
const statusColor = { [COVERED]: 'foreground-ok', [PARTLY]: 'foreground-warning', [GAP]: 'foreground-critical' };
// Status colours are used here because covered, partly covered and no example are statuses.
const coverageValues = [COVERED, PARTLY, GAP].map(status => ({ value: byStatus(status).length, color: statusColor[status], label: status }));
const CoverageLegend = props => (
  <Box gap="3xsmall" {...props}>
    {[COVERED, PARTLY, GAP].map(status => <Status key={status} status={statusKind[status]} label={`${byStatus(status).length} ${lower(status)}`} />)}
  </Box>
);

function CoverageDonut() {
  return (
    <Box direction="row" align="center" gap="medium" wrap>
      <Stack anchor="center">
        <Meter type="circle" size="xsmall" thickness="medium" max={rows.length} values={coverageValues} aria-hidden="true" />
        <Box align="center">
          <Text size="xxlarge" weight={500} color="text-strong">{byStatus(COVERED).length}</Text>
          <Text size="small">of {rows.length}</Text>
        </Box>
      </Stack>
      <CoverageLegend />
    </Box>
  );
}

const Note = ({ children }) => <Text size="small">{children}</Text>;
const method = `Based on ${total} screens collected by hand, ${largest[0].total} of them from ${largest[0].label}, and tagged by one reviewer from screenshots. Concepts are not counted.`;

export function AnalysisOverview() {
  const narrow = ['xsmall', 'small'].includes(useContext(ResponsiveContext));
  const more = label => <Text><Anchor href={label[1]} label={label[0]} /></Text>;
  return (
    <PageLayout gap="medium" title="Analysis" subtitle="What the library tells us so far about where a shared pattern would help most.">
      <Notification
        status="warning"
        title="Read this as a guide, not a measurement"
        message={`${method} Counts describe this collection, not HPE products as a whole.`}
      />
      <Grid columns={{ count: narrow ? 2 : 4, size: 'auto' }} gap="small">
        {[['Screens', total], ['Products', products.length], ['Page types', pageTypes.length], ['UI compositions', compositions.length]].map(([label, value]) => (
          <Box key={label} background="background-front" round="medium" pad="medium">
            <Text size="small">{label}</Text>
            <Text size="3xl" weight={500} color="text-strong">{value}</Text>
          </Box>
        ))}
      </Grid>
      <Grid columns={{ count: narrow ? 1 : 2, size: 'auto' }} gap="small">
        <Finding eyebrow="Priorities" statement={`${plural(priorities.length, 'widely used composition')} ${priorities.length === 1 ? 'has' : 'have'} no full example`} support="Used on many screens, in most products, and only partly covered in the Examples Library." action={more(['See the priorities', '#/insights/priorities'])}>
          <Box gap="xsmall">
            {priorities.slice(0, SERIES.length).map((row, index) => <BarRow key={row.slug} index={index} label={row.label} value={row.screens} max={total} detail={`${row.screens} of ${total}`} />)}
          </Box>
        </Finding>
        <Finding eyebrow="Usage" statement={`${patternRows[0].label}s are on ${patternRows[0].screens} of ${total} screens, in ${patternRows[0].products === products.length ? 'every product' : `${patternRows[0].products} products`}`} support="The five compositions that appear most often." action={more(['See what products use', '#/insights/usage'])}>
          <Box gap="xsmall">
            {patternRows.slice(0, 5).map((row, index) => <BarRow key={row.slug} index={index} label={row.label} value={row.screens} max={total} detail={`${row.screens} of ${total}`} />)}
          </Box>
        </Finding>
        <Finding eyebrow="Coverage" statement={`${byStatus(COVERED).length} of ${rows.length} compositions have a full example`} support={`${byStatus(GAP).length} have none: ${lower(list(byStatus(GAP).map(row => row.label)))}.`} action={more(['See what is covered', '#/insights/coverage'])}>
          <CoverageDonut />
        </Finding>
        <Finding eyebrow="Focus areas" statement={`Status is shown ${variantCounts.length} ways across ${plural(new Set(examples.filter(example => variation.screens[example.id]).map(example => example.product)).size, 'product')}`} support="How many screens use each treatment. One screen can use several." action={more(['See the focus areas', '#/focus'])}>
          <Box gap="xsmall">
            {variantCounts.slice(0, SERIES.length).map((variant, index) => <BarRow key={variant.id} index={index} label={variant.id === variation.proposed ? `${variant.label} (proposed)` : variant.label} value={variant.screens} max={Object.keys(variation.screens).length} detail={plural(variant.screens, 'screen')} />)}
          </Box>
        </Finding>
      </Grid>
    </PageLayout>
  );
}

// A labelled bar with its figure, used side by side for two measures of the same thing.
function Measure({ label, value, max, color }) {
  return (
    <Box gap="3xsmall">
      <Box direction="row" justify="between" gap="small" responsive={false}>
        <Text size="small">{label}</Text>
        <Text size="small" weight={500} color="text-strong">{value} of {max}</Text>
      </Box>
      <Meter type="bar" size="full" thickness="xsmall" max={max} values={[{ value, color }]} aria-hidden="true" />
    </Box>
  );
}

const wide = row => row.screens >= minScreens && row.products >= minProducts;
const coveredWide = patternRows.filter(row => wide(row) && row.status === COVERED);
const narrowGaps = patternRows.filter(row => !wide(row) && row.status !== COVERED);

export function Priorities() {
  const narrow = ['xsmall', 'small'].includes(useContext(ResponsiveContext));
  const tests = [
    ['Used a lot', `On ${minScreens} or more of ${total} screens`],
    ['In most products', `In ${minProducts} or more of ${products.length} products`],
    ['No full example', 'Partly covered or missing in the Examples Library'],
  ];
  return (
    <PageLayout gap="medium" title="Priorities" subtitle="Which compositions to settle first." parent={<Anchor href="#/insights" label="Analysis" />} note={`${method} Navigation and banners are left out.`}>
      <Finding
        statement={`${sentence(list(priorities.map(row => lower(row.label))))} come first`}
        support="A composition is a priority when it passes all three tests."
      >
        <Grid columns={{ count: narrow ? 1 : 3, size: 'auto' }} gap="small">
          {tests.map(([title, detail], index) => (
            <Box key={title} background="background-contrast" round="small" pad="medium" direction="row" gap="small" align="start" responsive={false}>
              <Text size="xlarge" weight={500} color="text-strong">{index + 1}</Text>
              <Box>
                <Text weight={500} color="text-strong">{title}</Text>
                <Text size="small">{detail}</Text>
              </Box>
            </Box>
          ))}
        </Grid>
        <Box as="ol" margin="none" pad="none" style={{ listStyle: 'none' }}>
          {priorities.slice(0, SERIES.length).map((row, index) => (
            <Box as="li" key={row.slug} border={{ side: 'top', color: 'border-weak' }} pad={{ vertical: 'small' }}>
              <Grid columns={narrow ? ['auto', 'flex'] : ['5xsmall', 'small', 'flex', 'flex', 'xsmall']} gap="medium" align="center">
                <Text size="xxlarge" weight={500} color="text-strong">{index + 1}</Text>
                <Box>
                  <Text size="large" weight={500} color="text-strong">{row.label}</Text>
                  <Status status={statusKind[row.status]} label={row.status} />
                </Box>
                {!narrow && <Measure label="Screens" value={row.screens} max={total} color={SERIES[index]} />}
                {!narrow && <Measure label="Products" value={row.products} max={products.length} color={SERIES[index]} />}
                {!narrow && <Text textAlign="end">{row.focus ? <Anchor href={`#/focus/${row.focus.id}`} label="Open focus area" a11yTitle={`Open the focus area for ${row.label}`} /> : <Anchor href={row.href} label="See the screens" a11yTitle={`See the screens with ${row.label}`} />}</Text>}
              </Grid>
            </Box>
          ))}
        </Box>
      </Finding>
      <Finding
        statement="Why the others are not on the list"
        support={`The other ${patternRows.length - priorities.length} compositions fail at least one test.`}
        data={(
          <DataTable
            aria-label="Every composition by screens, products and Examples Library status"
            data={patternRows}
            primaryKey="slug"
            sortable
            columns={[
              { property: 'label', header: 'Composition', primary: true, render: row => <Anchor href={row.href} label={row.label} /> },
              { property: 'screens', header: 'Screens', align: 'end' },
              { property: 'products', header: 'Products', align: 'end', render: row => `${row.products} of ${products.length}` },
              { property: 'status', header: 'In the Examples Library', render: row => <Status status={statusKind[row.status]} label={row.status} /> },
            ]}
          />
        )}
      >
        <Grid columns={{ count: narrow ? 1 : 2, size: 'auto' }} gap="small">
          {[
            ['Widely used, but already covered', 'Nothing new to build. Check products use what exists.', coveredWide],
            ['No full example, but not widely used yet', 'Worth watching as more screens are collected.', narrowGaps],
          ].map(([title, detail, group]) => (
            <Box key={title} background="background-contrast" round="small" pad="medium" gap="small">
              <Box gap="3xsmall">
                <Text size="3xl" weight={500} color="text-strong">{group.length}</Text>
                <Text weight={500} color="text-strong">{title}</Text>
                <Text size="small">{detail}</Text>
              </Box>
              <Box as="ul" margin="none" pad="none" style={{ listStyle: 'none' }}>
                {group.map(row => (
                  <Box as="li" key={row.slug} direction="row" justify="between" gap="small" pad={{ vertical: '3xsmall' }} border={{ side: 'top', color: 'border-weak' }} responsive={false}>
                    <Text><Anchor href={row.href} label={row.label} /></Text>
                    <Text size="small" style={{ whiteSpace: 'nowrap' }}>{plural(row.screens, 'screen')}, {plural(row.products, 'product')}</Text>
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Grid>
        <Note>The remaining {patternRows.length - priorities.length - coveredWide.length - narrowGaps.length} are covered and not widely used.</Note>
      </Finding>
    </PageLayout>
  );
}

function Recipe() {
  const [slug, setSlug] = useState('data-collection');
  const type = pageTypes.find(item => item.slug === slug);
  const screens = examples.filter(example => example.pageType === slug);
  const made = patternRows
    .map(row => ({ ...row, count: screens.filter(example => example.compositions.includes(row.slug)).length }))
    .filter(row => row.count)
    .sort((a, b) => b.count - a.count);
  const shown = made.slice(0, SERIES.length);
  const rest = made.slice(SERIES.length);
  const typical = made.filter(row => row.count > screens.length / 2).map(row => lower(row.label));
  return (
    <Finding statement={typical.length ? `A typical ${lower(type.singular)} has ${list(typical)}` : `No composition is on most ${lower(type.label)}`} support={`Compositions on the ${plural(screens.length, `${lower(type.singular)} screen`)} in the library. Navigation and banners are left out.`}>
      <Box width="small">
        <Select aria-label="Page type" options={pageTypes} labelKey="label" valueKey={{ key: 'slug', reduce: true }} value={slug} onChange={({ value }) => setSlug(value)} />
      </Box>
      <Box gap="xsmall">
        {shown.map((row, index) => <BarRow key={row.slug} index={index} label={row.label} href={galleryHref({ type: slug, composition: row.slug })} value={row.count} max={screens.length} detail={`${row.count} of ${screens.length}`} />)}
      </Box>
      {rest.length > 0 && <Note>On fewer screens: {rest.map(row => `${lower(row.label)} (${row.count})`).join(', ')}.</Note>}
    </Finding>
  );
}

export function Usage() {
  const narrow = ['xsmall', 'small'].includes(useContext(ResponsiveContext));
  const shared = rows.filter(row => row.products >= minProducts);
  const top = cardRows[0];
  return (
    <PageLayout gap="medium" title="Usage" subtitle="What products actually use, and how." parent={<Anchor href="#/insights" label="Analysis" />} note={method}>
      <Finding
        statement={`${shared.length} of ${rows.length} compositions appear in most products`}
        support="Screens in each product that contain each composition. Darker is a larger share of that product's screens."
      >
        <Heatmap
          caption="Screens containing each composition, by product"
          rowHeader="Composition"
          columns={productTotals}
          rows={rows.map(row => ({
            key: row.slug, label: row.label, href: row.href,
            counts: Object.fromEntries(products.map(product => [product, examples.filter(example => example.product === product && example.compositions.includes(row.slug)).length])),
          }))}
          cellLabel={(row, column, count) => `${count} of ${column.total} ${column.label} screens contain ${row.label}`}
        />
        <Note>A row filled across is a shared need. A row with one cell belongs to one product. Products with one screen say little yet.</Note>
      </Finding>
      <Recipe />
      <Grid columns={{ count: narrow ? 1 : 2, size: 'auto' }} gap="small" align="start">
        <Finding statement={`${pairs[0].label} is the most common pairing`} support="Pairs of compositions on the same screen. These are worth designing together.">
          <Box gap="xsmall">
            {pairs.map((pair, index) => <BarRow key={pair.key} index={index} label={pair.label} value={pair.screens} max={total} detail={plural(pair.screens, 'screen')} />)}
          </Box>
        </Finding>
        <Finding statement={`${top.label} sit inside a card on ${top.contained} of ${top.screens} screens`} support="Of the screens with each composition, how many show it inside a card or panel.">
          <Box gap="xsmall">
            {cardRows.map((row, index) => <BarRow key={row.slug} index={index} label={row.label} href={galleryHref({ inCard: row.slug })} value={row.contained} max={row.screens} detail={`${row.contained} of ${row.screens}`} />)}
          </Box>
        </Finding>
      </Grid>
    </PageLayout>
  );
}

const thin = largest.filter(product => product.total < 5);

// A titled part of a tab, set apart from the part above by a rule and extra space.
function Block({ title, caption, children }) {
  return (
    <Box gap="small" border={{ side: 'top', color: 'border-weak' }} pad={{ top: 'medium' }}>
      <Box gap="3xsmall">
        <Heading level={3} size="small" margin="none">{title}</Heading>
        {caption && <Text size="small">{caption}</Text>}
      </Box>
      {children}
    </Box>
  );
}

// What each status means, in plain words.
const meaning = {
  [GAP]: 'Nothing to point teams to.',
  [PARTLY]: 'Exists, but only in part or inside another example.',
  [COVERED]: 'There is an example to point teams to.',
};

export function Coverage() {
  const narrow = ['xsmall', 'small'].includes(useContext(ResponsiveContext));
  return (
    <PageLayout gap="medium" title="Coverage" subtitle="Two checks: do we offer an example for what products use, and have we collected enough screens to tell?" parent={<Anchor href="#/insights" label="Analysis" />} note={`${method} The Examples Library was judged from a sample of its frames.`}>
      <Box background="background-front" round="medium" pad="medium">
        <Tabs justify="start">
          <Tab title="Examples we offer">
            <Finding
              plain
              statement={`${byStatus(GAP).length} compositions that products use have no example`}
              support="Each composition seen in product screens, checked against the Examples Library Figma file."
              data={(
                <DataTable
                  aria-label="Composition coverage in the Examples Library"
                  data={rows}
                  primaryKey="slug"
                  sortable
                  columns={[
                    { property: 'label', header: 'Composition', primary: true, render: row => <Anchor href={row.href} label={row.label} /> },
                    { property: 'screens', header: 'Screens', align: 'end' },
                    { property: 'status', header: 'Status', render: row => <Status status={statusKind[row.status]} label={row.status} /> },
                    { property: 'asset', header: 'Where', render: row => (row.node ? <Text><Anchor href={figmaUrl(row.node)} {...external} label={row.asset} /></Text> : <Text color="text-weak">None found</Text>) },
                  ]}
                />
              )}
            >
              <Grid columns={{ count: narrow ? 1 : 3, size: 'auto' }} gap="small">
                {[GAP, PARTLY, COVERED].map(status => (
                  <Box key={status} background="background-contrast" round="small" pad="medium" gap="small">
                    <Box gap="3xsmall">
                      <Status status={statusKind[status]} label={status} />
                      <Text size="3xl" weight={500} color="text-strong">{byStatus(status).length}</Text>
                      <Text size="small">{meaning[status]}</Text>
                    </Box>
                    <Box as="ul" margin="none" pad="none" style={{ listStyle: 'none' }}>
                      {byStatus(status).map(row => (
                        <Box as="li" key={row.slug} direction="row" justify="between" gap="small" pad={{ vertical: '3xsmall' }} border={{ side: 'top', color: 'border-weak' }} responsive={false}>
                          <Text><Anchor href={row.href} label={row.label} /></Text>
                          <Text size="small" style={{ whiteSpace: 'nowrap' }}>{plural(row.screens, 'screen')}</Text>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                ))}
              </Grid>
              <Note>The screen count is how many product screens in this library use the composition.</Note>
            </Finding>
          </Tab>
          <Tab title="Screens we have collected">
            <Finding
              plain
              statement={`${largest[0].label} and ${largest[1].label} make up ${largest[0].total + largest[1].total} of ${total} screens`}
              support="The collection is uneven, so findings lean towards these products."
            >
              <Grid columns={{ count: narrow ? 1 : 3, size: 'auto' }} gap="small">
                {[
                  ['Products', products.length, 'with at least one screen'],
                  ['Largest share', `${Math.round((largest[0].total / total) * 100)}%`, `${largest[0].label}, ${largest[0].total} of ${total} screens`],
                  ['Thin coverage', thin.length, `${plural(thin.length, 'product')} with fewer than 5 screens`],
                ].map(([label, value, detail]) => (
                  <Box key={label} background="background-contrast" round="small" pad="medium">
                    <Text size="small" weight={500}>{label}</Text>
                    <Text size="3xl" weight={500} color="text-strong">{value}</Text>
                    <Text size="small">{detail}</Text>
                  </Box>
                ))}
              </Grid>
              <Block title="Screens per product" caption="Most to fewest.">
                <Box gap="xsmall">
                  {largest.map((product, index) => (
                    <BarRow key={product.key} index={index} label={product.label} href={`#/product/${productSlug(product.key)}`} value={product.total} max={largest[0].total} detail={plural(product.total, 'screen')} />
                  ))}
                </Box>
              </Block>
              <Block title="Screens per product and page type" caption="An empty cell means no screen has been collected yet, not that the product lacks that page.">
                <Heatmap
                  caption="Screens in the library by product and page type"
                  rowHeader="Product"
                  columns={pageTypes.map(type => ({ key: type.slug, label: type.label }))}
                  rows={largest.map(product => ({
                    key: product.key, label: product.label, href: `#/product/${productSlug(product.key)}`,
                    counts: Object.fromEntries(pageTypes.map(type => [type.slug, examples.filter(example => example.product === product.key && example.pageType === type.slug).length])),
                  }))}
                  cellLabel={(row, column, count) => `${count} ${column.label} from ${row.label}`}
                />
              </Block>
            </Finding>
          </Tab>
          <Tab title="Not yet seen in products">
            <Finding
              plain
              statement={`${plural(unseen.length, 'Examples Library item')} do not appear on any collected screen`}
              support="Either the library needs more screens, or products have yet to adopt them."
            >
              <Grid columns={{ count: narrow ? 1 : 2, size: 'auto' }} gap="small">
                {unseen.map(({ label, node, note }) => (
                  <Box key={label} background="background-contrast" round="small" pad="medium" gap="3xsmall">
                    <Text weight={500} color="text-strong">{label}</Text>
                    <Text>{note}</Text>
                    <Text size="small"><Anchor href={figmaUrl(node)} {...external} label="Open in Figma" a11yTitle={`Open ${label} in Figma`} /></Text>
                  </Box>
                ))}
              </Grid>
            </Finding>
          </Tab>
        </Tabs>
      </Box>
    </PageLayout>
  );
}
