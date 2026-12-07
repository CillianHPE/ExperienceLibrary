// The analysis pages: an overview, then one page per question (priorities, usage, coverage).
// Each section leads with its finding as a statement, shows one visual, and keeps tables behind a toggle.
import { Children, useContext, useState } from 'react';
import { Anchor, Box, Button, Card, CardBody, CardHeader, Collapsible, DataTable, Grid, Heading, Meter, ResponsiveContext, Select, Tab, Tabs, Text } from 'grommet';
import { Down, LinkNext, Up } from '@hpe-design/icons-grommet';
import { PageLayout } from '../PageLayout';
import { Status } from '../repaints/Shell';
import { Heatmap } from './Charts';
import { compositionGroups, compositions, observed as examples, galleryHref as href, pageTypes, products, productSlug } from '../data/examples';
import { repaints } from '../data/repaints';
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

// One part of a MultiMeter. It renders nothing itself; MultiMeter reads its props.
// `value` sets the segment's length. The legend shows `value` as a percentage of `max`, then `detail`.
function Part() { return null; }

// The design system's multi-value meter bar with its legend underneath, as in the Landmark Surface
// "Energy by location" example: one rounded bar split into segments, then a row per segment with its
// colour, label and figure. Segments take the categorical colours in sequence unless a part sets `color`.
function MultiMeter({ children }) {
  const parts = Children.toArray(children).map(child => child.props);
  const sum = parts.reduce((all, part) => all + part.value, 0);
  return (
    <Box gap="xsmall">
      <Meter type="bar" round size="full" thickness="3xsmall" max={sum} values={parts.map((part, index) => ({ value: part.value, color: part.color || SERIES[index] }))} aria-hidden="true" />
      {/* Type and spacing follow the design system's Legend: small (14px) text, a 14px swatch 6px from its label, 8px between rows. */}
      <Box as="ul" margin="none" pad="none" gap="xxsmall" style={{ listStyle: 'none' }}>
        {parts.map((part, index) => (
          <Box as="li" key={part.label} direction="row" align="center" justify="between" gap="small" responsive={false}>
            <Box direction="row" align="center" gap="3xsmall" responsive={false}>
              <Box width="14px" height="14px" round="4px" background={part.color || SERIES[index]} flex={false} />
              <Text size="small">{part.href ? <Anchor href={part.href} label={part.label} /> : part.label}</Text>
            </Box>
            <Text size="small" weight={500} color="text-strong" style={{ whiteSpace: 'nowrap' }}>{Math.round((part.value / part.max) * 100)}% ({part.detail})</Text>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

// Fills that carry a status use the foreground status tokens, as the design system directs for meters.
const statusColor = { [COVERED]: 'foreground-ok', [PARTLY]: 'foreground-warning', [GAP]: 'foreground-critical' };
const Note = ({ children }) => <Text size="small">{children}</Text>;
const method = `Based on ${total} screens collected by hand, ${largest[0].total} of them from ${largest[0].label}, and tagged by one reviewer from screenshots. Concepts are not counted.`;

// A design system Card that summarises one analysis page and opens it. The whole card is the action, so it
// takes onClick, which also gives it the theme's hover elevation. Internal spacing follows the cards in the
// Landmark Surface "Devices" example: 24px padding, 24px from header to body, 8px from the value to the chart.
function SummaryCard({ title, subtitle, value, unit, href, children }) {
  return (
    <Box as="li">
      <Card fill="vertical" onClick={() => { window.location.hash = href; }}>
        <CardHeader align="start" justify="between" gap="small" pad={{ horizontal: 'medium', top: 'medium', bottom: 'none' }}>
          <Box>
            <Heading level={3} margin="none">{title}</Heading>
            <Text size="small">{subtitle}</Text>
          </Box>
          {/* Shows the card opens a page. The card itself is the action, so the icon is decorative. */}
          <Box pad={{ top: '3xsmall' }} flex={false}><LinkNext aria-hidden="true" color="icon-strong" /></Box>
        </CardHeader>
        <CardBody pad="medium" gap="xxsmall">
          <Box direction="row" align="end" gap="xxsmall" responsive={false}>
            <Text size="3xl" weight={500} color="text-strong">{value}</Text>
            <Box pad={{ bottom: '3xsmall' }}><Text size="small">{unit}</Text></Box>
          </Box>
          {children}
        </CardBody>
      </Card>
    </Box>
  );
}

// Spacing follows the design system's spacing foundation: xlarge (48px) between content sections,
// small (16px) between a section's heading and its body, and small (16px) between cards.
function Section({ title, description, children }) {
  return (
    <Box as="section" gap="small">
      <Box gap="3xsmall">
        <Heading level={2} margin="none">{title}</Heading>
        {description && <Text>{description}</Text>}
      </Box>
      {children}
    </Box>
  );
}

const CardGrid = ({ children }) => (
  <Grid as="ul" margin="none" pad="none" columns={{ count: 'fit', size: 'small' }} gap="small" style={{ listStyle: 'none' }}>{children}</Grid>
);

export function AnalysisOverview() {
  return (
    <PageLayout gap="xlarge" title="Overview" subtitle="What the library tells us so far about where a shared pattern would help most.">
      <Section title="Where to focus" description="What to settle first, what it looks like in products today, and what a fix could look like.">
        <CardGrid>
          <SummaryCard title="Priorities" subtitle="Widely used, with no full example" value={priorities.length} unit={priorities.length === 1 ? 'composition' : 'compositions'} href="#/insights/priorities">
            <MultiMeter>
              {priorities.slice(0, SERIES.length).map((row, index) => <Part key={row.slug} index={index} label={row.label} value={row.screens} max={total} detail={`${row.screens} of ${total}`} />)}
            </MultiMeter>
          </SummaryCard>
          <SummaryCard title="Focus areas" subtitle="How status is shown" value={variantCounts.length} unit={`ways across ${plural(new Set(examples.filter(example => variation.screens[example.id]).map(example => example.product)).size, 'product')}`} href="#/focus">
            <MultiMeter>
              {variantCounts.slice(0, SERIES.length).map((variant, index) => <Part key={variant.id} index={index} label={variant.id === variation.proposed ? `${variant.label} (proposed)` : variant.label} value={variant.screens} max={Object.keys(variation.screens).length} detail={plural(variant.screens, 'screen')} />)}
            </MultiMeter>
          </SummaryCard>
          <SummaryCard title="Repaints" subtitle="Rebuilt with the design system" value={repaints.length} unit={repaints.length === 1 ? 'product screen' : 'product screens'} href="#/repaints">
            <Box as="ul" margin="none" pad="none" style={{ listStyle: 'none' }}>
              {repaints.map(repaint => (
                <Box as="li" key={repaint.id} pad={{ vertical: 'xxsmall' }} border={{ side: 'top', color: 'border-weak' }}>
                  <Text size="small" weight={500} color="text-strong">{repaint.title}</Text>
                  <Text size="small">{repaint.product} · {repaint.pageType}</Text>
                </Box>
              ))}
            </Box>
          </SummaryCard>
        </CardGrid>
      </Section>
      <Section title="The evidence" description="What products use, and how much of it the Examples Library already covers.">
        <CardGrid>
          <SummaryCard title="Usage" subtitle="Most common compositions" value={`${Math.round((patternRows[0].screens / total) * 100)}%`} unit={`of screens have a ${lower(patternRows[0].label)}`} href="#/insights/usage">
            <MultiMeter>
              {patternRows.slice(0, 5).map((row, index) => <Part key={row.slug} index={index} label={row.label} value={row.screens} max={total} detail={`${row.screens} of ${total}`} />)}
            </MultiMeter>
          </SummaryCard>
          <SummaryCard title="Coverage" subtitle="Examples in the Examples Library" value={byStatus(COVERED).length} unit={`of ${rows.length} compositions covered`} href="#/insights/coverage">
            {/* Coverage is a status, so its segments take the status colours, most serious first. */}
            <MultiMeter>
              {[GAP, PARTLY, COVERED].map(status => <Part key={status} label={status} color={statusColor[status]} value={byStatus(status).length} max={rows.length} detail={`${byStatus(status).length} of ${rows.length}`} />)}
            </MultiMeter>
          </SummaryCard>
        </CardGrid>
      </Section>
      <Section title="About this collection" description={`A guide, not a measurement. These findings come from ${total} hand-picked screens, tagged by one reviewer. They describe this collection, not every HPE product.`}>
        <Box background="background-front" round="medium" pad="medium">
          <Grid columns={{ count: 'fit', size: 'xxsmall' }} gap="medium">
            {[['Screens', total], ['Products', products.length], ['Page types', pageTypes.length], ['UI compositions', compositions.length]].map(([label, value]) => (
              <Box key={label}>
                <Text size="small">{label}</Text>
                <Text size="3xl" weight={500} color="text-strong">{value}</Text>
              </Box>
            ))}
          </Grid>
        </Box>
      </Section>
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
      <Meter type="bar" round size="full" thickness="3xsmall" max={max} values={[{ value, color }]} aria-hidden="true" />
    </Box>
  );
}

const wide = row => row.screens >= minScreens && row.products >= minProducts;
const coveredWide = patternRows.filter(row => wide(row) && row.status === COVERED);
const narrowGaps = patternRows.filter(row => !wide(row) && row.status !== COVERED);

export function Priorities() {
  const tests = [
    ['Used a lot', `On ${minScreens} or more of ${total} screens`],
    ['In most products', `In ${minProducts} or more of ${products.length} products`],
    ['No full example', 'Partly covered or missing in the Examples Library'],
  ];
  return (
    <PageLayout gap="medium" title="Priorities" subtitle="Which compositions to settle first." parent={<Anchor href="#/insights" label="Overview" />} note={`${method} Navigation and banners are left out.`}>
      <Finding
        statement={`${sentence(list(priorities.map(row => lower(row.label))))} come first`}
        support="A composition is a priority when it passes all three tests."
      >
        {/* Columns are sized by the space available, not the window, so they stack when the panel is narrow. */}
        <Grid columns={{ count: 'fit', size: 'xsmall' }} gap="small">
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
              <Grid columns={{ count: 'fit', size: 'small' }} gap="medium" align="center">
                <Box direction="row" gap="medium" align="start" responsive={false}>
                  <Box width="24px" flex={false}><Text size="xxlarge" weight={500} color="text-strong">{index + 1}</Text></Box>
                  <Box gap="3xsmall">
                    <Text size="large" weight={500} color="text-strong">{row.label}</Text>
                    <Status status={statusKind[row.status]} label={row.status} />
                    <Text>{row.focus ? <Anchor href={`#/focus/${row.focus.id}`} label="Open focus area" a11yTitle={`Open the focus area for ${row.label}`} /> : <Anchor href={row.href} label="See the screens" a11yTitle={`See the screens with ${row.label}`} />}</Text>
                  </Box>
                </Box>
                <Grid columns={{ count: 'fit', size: 'xsmall' }} gap="medium">
                  <Measure label="Screens" value={row.screens} max={total} color={SERIES[index]} />
                  <Measure label="Products" value={row.products} max={products.length} color={SERIES[index]} />
                </Grid>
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
        {/* A list as in the design system's list cards: the linked name, then its values on one line, separated by a middle dot. */}
        <Grid columns={{ count: 'fit', size: 'small' }} gap="small">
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
                  <Box as="li" key={row.slug} pad={{ vertical: 'xsmall' }} border={{ side: 'top', color: 'border-weak' }}>
                    <Text weight={500}><Anchor href={row.href} label={row.label} /></Text>
                    <Text>{plural(row.screens, 'screen')} · {plural(row.products, 'product')}</Text>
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
      <MultiMeter>
        {shown.map((row, index) => <Part key={row.slug} index={index} label={row.label} href={galleryHref({ type: slug, composition: row.slug })} value={row.count} max={screens.length} detail={`${row.count} of ${screens.length}`} />)}
      </MultiMeter>
      {rest.length > 0 && <Note>On fewer screens: {rest.map(row => `${lower(row.label)} (${row.count})`).join(', ')}.</Note>}
    </Finding>
  );
}

export function Usage() {
  const narrow = ['xsmall', 'small'].includes(useContext(ResponsiveContext));
  const shared = rows.filter(row => row.products >= minProducts);
  const top = cardRows[0];
  return (
    <PageLayout gap="medium" title="Usage" subtitle="What products actually use, and how." parent={<Anchor href="#/insights" label="Overview" />} note={method}>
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
          <MultiMeter>
            {pairs.map((pair, index) => <Part key={pair.key} index={index} label={pair.label} value={pair.screens} max={total} detail={plural(pair.screens, 'screen')} />)}
          </MultiMeter>
        </Finding>
        <Finding statement={`${top.label} sit inside a card on ${top.contained} of ${top.screens} screens`} support="Of the screens with each composition, how many show it inside a card or panel.">
          <MultiMeter>
            {cardRows.map((row, index) => <Part key={row.slug} index={index} label={row.label} href={galleryHref({ inCard: row.slug })} value={row.contained} max={row.screens} detail={`${row.contained} of ${row.screens}`} />)}
          </MultiMeter>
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
    <PageLayout gap="medium" title="Coverage" subtitle="Two checks: do we offer an example for what products use, and have we collected enough screens to tell?" parent={<Anchor href="#/insights" label="Overview" />} note={`${method} The Examples Library was judged from a sample of its frames.`}>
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
                <MultiMeter>
                  {largest.map((product, index) => (
                    <Part key={product.key} index={index} label={product.label} href={`#/product/${productSlug(product.key)}`} value={product.total} max={total} detail={plural(product.total, 'screen')} />
                  ))}
                </MultiMeter>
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
