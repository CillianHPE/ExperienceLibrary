import { useContext, useMemo, useState } from 'react';
import { Anchor, Box, Grid, Heading, Image, ResponsiveContext, Select, Tag, Text, TextInput } from 'grommet';
import { Search } from '@hpe-design/icons-grommet';
import { hpe } from 'grommet-theme-hpe';
import { PageLayout } from '../PageLayout';
import { Card } from '../vendor/Card';
import { browseProducts, CONCEPT, compositions, DESIGN_SYSTEM, examples, getComposition, getPageType, pageTypes, thumbUrl, combineWizards } from '../data/examples';

const ALL_PRODUCTS = 'All products';
const ALL_TYPES = { slug: '', label: 'All page types' };
const ALL_COMPOSITIONS = { slug: '', label: 'All UI compositions' };
const columnCount = { xsmall: 1, small: 2 };
const byTitle = (a, b) => a.title.localeCompare(b.title);
const typeOrder = example => pageTypes.findIndex(type => type.slug === example.pageType);
const SORTS = [
  { slug: '', label: 'Sort by page type', compare: (a, b) => typeOrder(a) - typeOrder(b) },
  { slug: 'product', label: 'Sort by product', compare: (a, b) => a.product.localeCompare(b.product) || byTitle(a, b) },
  { slug: 'title', label: 'Sort by title', compare: byTitle },
];

// Cards in a group are a list, per the design system's card accessibility guidance.
export function ExampleGrid({ children }) {
  const breakpoint = useContext(ResponsiveContext);
  return <Grid as="ul" pad="none" margin="none" columns={{ count: columnCount[breakpoint] || 3, size: 'auto' }} gap="small">{children}</Grid>;
}

// The design system's navigational card: the whole card is the single action, so it takes onClick.
// `level` is the semantic heading level for where the card sits; the size stays that of the documented card title.
export function LibraryCard({ href, image, title, subtitle, tags, level = 2 }) {
  return (
    <Card
      as="li"
      media={(
        <Box className="example-thumb" flex={false} background="background-back" border={{ side: 'bottom', color: 'border-weak' }}>
          <Image src={image} alt="" fit="cover" loading="lazy" />
        </Box>
      )}
      title={<Heading as={`h${level}`} level={3} margin="none">{title}</Heading>}
      subtitle={subtitle}
      actions={tags && (
        <Box direction="row" gap="3xsmall" wrap>
          {tags.map(tag => <Tag key={tag} size="small" value={tag} margin={{ bottom: '3xsmall' }} />)}
        </Box>
      )}
      onClick={() => { window.location.hash = href; }}
    />
  );
}

export function ExampleCard({ example }) {
  return (
    <LibraryCard
      href={`#/examples/${example.id}`}
      image={thumbUrl(example.id)}
      title={example.title}
      subtitle={example.product}
      tags={[getPageType(example.pageType).singular, ...(example.captureType === CONCEPT ? ['Concept'] : []), ...(example.designSystem ? ['Design system'] : []), ...(example.redaction ? ['Redacted content'] : [])]}
    />
  );
}

// One card for a whole wizard, showing its first step.
export function WizardCard({ flow }) {
  return (
    <LibraryCard
      href={`#/flows/${flow.id}`}
      image={thumbUrl(flow.steps[0].example)}
      title={flow.title}
      subtitle={flow.product}
      tags={['Wizard', `${flow.steps.length} screens`, ...(flow.product === DESIGN_SYSTEM ? ['Design system'] : [])]}
    />
  );
}

const matches = (example, query) => {
  const text = [
    example.title, example.product, example.area, example.task, getPageType(example.pageType).singular,
    ...example.compositions.map(slug => getComposition(slug).label),
  ].join(' ').toLowerCase();
  return query.toLowerCase().split(/\s+/).filter(Boolean).every(word => text.includes(word));
};

function OptionSelect({ label, options, value, onChange }) {
  return (
    <Box width="small">
      <Select
        aria-label={label}
        options={options}
        labelKey="label"
        valueKey={{ key: 'slug', reduce: true }}
        value={value}
        onChange={({ value: next }) => onChange(next)}
      />
    </Box>
  );
}

export function Gallery({ pageType, composition, product: scopeProduct, params = {} }) {
  const scopeType = pageType && getPageType(pageType);
  const scopeComposition = composition && getComposition(composition);
  const [query, setQuery] = useState(params.q || '');
  const [productFilter, setProduct] = useState(browseProducts.includes(params.product) ? params.product : ALL_PRODUCTS);
  const [typeFilter, setTypeFilter] = useState(getPageType(params.type) ? params.type : '');
  const [compositionFilter, setCompositionFilter] = useState(getComposition(params.composition) ? params.composition : '');
  const inCard = getComposition(params.inCard);
  const hideConcepts = params.concepts === 'hide';
  const product = scopeProduct || productFilter;
  const [sort, setSort] = useState('');
  const type = scopeType ? scopeType.slug : typeFilter;
  const element = scopeComposition ? scopeComposition.slug : compositionFilter;

  const results = useMemo(() => examples.filter(example =>
    (!type || example.pageType === type) &&
    (!element || example.compositions.includes(element)) &&
    (!inCard || example.contained.includes(inCard.slug)) &&
    (!hideConcepts || (example.captureType !== CONCEPT && !example.designSystem)) &&
    (product === ALL_PRODUCTS || example.product === product) &&
    matches(example, query)).sort(SORTS.find(option => option.slug === sort).compare), [type, element, inCard, hideConcepts, product, query, sort]);
  const cards = combineWizards(results);

  const header = scopeComposition
    ? { title: scopeComposition.label, subtitle: scopeComposition.description, parent: <Anchor href="#/compositions" label="UI compositions" /> }
    : scopeType
      ? { title: scopeType.label, subtitle: scopeType.description, parent: <Anchor href="#/types" label="Page types" /> }
      : scopeProduct
        ? scopeProduct === DESIGN_SYSTEM
          ? { title: scopeProduct, subtitle: 'Example pages from the HPE Design System that show good ways to use its components and styles. They are not product screens.' }
          : { title: scopeProduct, subtitle: `Screens captured from ${scopeProduct}.` }
      : { title: 'All examples', subtitle: 'Real HPE product screens, a few tagged concepts and design system examples, gathered so teams can find and compare how products solve the same problem today.' };

  return (
    <PageLayout {...header}>
      <Box gap="small">
        <Box direction="row" gap="small" wrap align="center" style={{ rowGap: hpe.global.edgeSize.xsmall }}>
          <Box width="medium">
            <TextInput icon={<Search />} type="search" placeholder="Search by task, product or composition" aria-label="Search examples" value={query} onChange={event => setQuery(event.target.value)} />
          </Box>
          {!scopeProduct && (
            <Box width="small">
              <Select aria-label="Product" options={[ALL_PRODUCTS, ...browseProducts]} value={product} onChange={({ option }) => setProduct(option)} />
            </Box>
          )}
          {!scopeType && <OptionSelect label="Page type" options={[ALL_TYPES, ...pageTypes.map(({ slug, singular }) => ({ slug, label: singular }))]} value={typeFilter} onChange={setTypeFilter} />}
          {!scopeComposition && <OptionSelect label="UI composition" options={[ALL_COMPOSITIONS, ...compositions]} value={compositionFilter} onChange={setCompositionFilter} />}
          <OptionSelect label="Sort" options={SORTS} value={sort} onChange={setSort} />
        </Box>
        {inCard && (
          <Text>
            Showing screens where <Text weight={500} color="text-strong">{inCard.label.toLowerCase()}</Text> sit inside a card or panel. <Anchor href="#/examples" label="Clear" />
          </Text>
        )}
        {hideConcepts && <Text>Concepts and design system examples are hidden, to match the analysis pages. <Anchor href="#/examples" label="Clear" /></Text>}
        <Text size="small" role="status">{cards.length} {cards.length === 1 ? 'example' : 'examples'}</Text>
        {cards.length ? (
          <ExampleGrid>
            {cards.map(item => (item.flow ? <WizardCard key={item.flow.id} flow={item.flow} /> : <ExampleCard key={item.id} example={item} />))}
          </ExampleGrid>
        ) : (
          <Box pad={{ vertical: 'large' }} gap="xsmall">
            <Text weight="bold" color="text-strong">No examples match</Text>
            <Text>Try a different search term or filter.</Text>
          </Box>
        )}
      </Box>
    </PageLayout>
  );
}
