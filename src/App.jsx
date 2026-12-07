import { useEffect, useState } from 'react';
import { Anchor, Box, Paragraph } from 'grommet';
import { AppShell } from './shell/AppShell';
import { PageLayout } from './PageLayout';
import { ExampleDetail } from './pages/ExampleDetail';
import { Compositions } from './pages/Compositions';
import { PageTypes } from './pages/PageTypes';
import { Flow } from './pages/Flow';
import { Focus, FocusDetail } from './pages/Focus';
import { focusAreas, getFocusArea } from './data/focus';
import { AnalysisOverview, Coverage, Priorities, Usage } from './pages/Analysis';
import { Gallery } from './pages/Gallery';
import { Home } from './pages/Home';
import { Repaint, RepaintIndex } from './pages/Repaints';
import { browseProducts, compositions, flows, getComposition, getExample, getFlow, getPageType, getProduct, pageTypes, productSlug, wizardFlowOf } from './data/examples';
import { getRepaint } from './data/repaints';

const HOME = '#/';
const EXAMPLES = '#/examples';
const PAGE_TYPES = '#/types';
const COMPOSITIONS = '#/compositions';
const REPAINTS = '#/repaints';
const INSIGHTS = '#/insights';
const FOCUS = '#/focus';

// Two groups: the library itself, and what we learn from it. Lists that grow with the content
// (products, flows) are collapsed parents built from the data, so new entries need no navigation change.
// `level: -1` puts a group's items at the top level, so they line up with Home (the menu indents a group's children by one level).
const navItems = [
  { label: 'Home', url: HOME },
  {
    label: 'Analysis', type: 'group', level: -1, children: [
      { label: 'Overview', url: INSIGHTS },
      { label: 'Priorities', url: `${INSIGHTS}/priorities` },
      { label: 'Usage', url: `${INSIGHTS}/usage` },
      { label: 'Coverage', url: `${INSIGHTS}/coverage` },
      { label: 'Focus areas', url: FOCUS },
      { label: 'Repaints', url: REPAINTS },
    ],
  },
  {
    label: 'Library', type: 'group', level: -1, children: [
      { label: 'Page types', url: PAGE_TYPES },
      { label: 'UI compositions', url: COMPOSITIONS },
      { label: 'Products', children: browseProducts.map(name => ({ label: name, url: `#/product/${productSlug(name)}` })) },
      { label: 'Flows', children: flows.map(flow => ({ label: flow.title, url: `#/flows/${flow.id}` })) },
    ],
  },
];

const currentRoute = () => {
  const [path, search] = window.location.hash.split('?');
  const [, section, id, mode] = path.split('/');
  // The full gallery has no navigation item. It opens from the header search and from filtered links in the analysis pages.
  // Filters on the bare path are links from before the landing page existed.
  if (!section && !search) return { page: 'home', active: HOME };
  if (!section || (section === 'examples' && !id)) return { page: 'gallery', params: Object.fromEntries(new URLSearchParams(search)) };
  if (section === 'product' && getProduct(id)) return { page: 'gallery', product: getProduct(id), active: `#/product/${id}` };
  if (section === 'insights' && !id) return { page: 'insights', active: INSIGHTS };
  if (section === 'insights' && ['priorities', 'usage', 'coverage'].includes(id)) return { page: id, active: `${INSIGHTS}/${id}` };
  if (section === 'focus' && !id) return { page: 'focus', active: FOCUS };
  if (section === 'focus' && getFocusArea(id)) return { page: 'focus-detail', id, active: FOCUS };
  if (section === 'types' && !id) return { page: 'page-types', active: PAGE_TYPES };
  if (section === 'type' && getPageType(id)) return { page: 'gallery', pageType: id, active: PAGE_TYPES };
  if (section === 'compositions' && !id) return { page: 'compositions', active: COMPOSITIONS };
  if (section === 'compositions' && getComposition(id)) return { page: 'gallery', composition: id, active: COMPOSITIONS };
  if (section === 'repaints' && !id) return { page: 'repaints', active: REPAINTS };
  if (section === 'repaints' && getRepaint(id)) return { page: mode === 'full' ? 'repaint-full' : 'repaint', id, active: REPAINTS };
  // A wizard step has no page of its own: its address opens the wizard at that step.
  if (section === 'examples' && wizardFlowOf(id)) {
    const flow = wizardFlowOf(id);
    return { page: 'flow', id: flow.id, step: flow.steps.findIndex(step => step.example === id), active: `#/flows/${flow.id}` };
  }
  if (section === 'examples' && getExample(id)) return { page: 'example', id, active: PAGE_TYPES };
  if (section === 'flows' && getFlow(id)) return { page: 'flow', id, active: `#/flows/${id}` };
  return { page: 'not-found' };
};

// Pages the header search can jump to. Typing and pressing Enter searches the screens instead.
const destinations = [
  ...pageTypes.map(type => ({ label: type.label, kind: 'Page type', href: `#/type/${type.slug}` })),
  ...compositions.map(item => ({ label: item.label, kind: 'UI composition', href: `#/compositions/${item.slug}` })),
  ...browseProducts.map(name => ({ label: name, kind: 'Product', href: `#/product/${productSlug(name)}` })),
  ...focusAreas.map(area => ({ label: area.title, kind: 'Focus area', href: `#/focus/${area.id}` })),
  ...flows.map(flow => ({ label: flow.title, kind: 'Flow', href: `#/flows/${flow.id}` })),
];
const search = query => { window.location.hash = `${EXAMPLES}?${new URLSearchParams({ q: query })}`; };

const help = (
  <Box gap="small">
    <Paragraph margin="none">This is a pilot. It collects real screens from HPE products so teams can compare how the same problem is solved today.</Paragraph>
    <Paragraph margin="none">Examples show current practice. They have not been reviewed as recommended patterns.</Paragraph>
    <Paragraph margin="none">Page types and UI compositions were tagged by one reviewer from screenshots, so treat counts as a guide.</Paragraph>
    <Paragraph margin="none">Screens tagged "Concept" are designs, not shipped product. Screens tagged "Design system" are examples from the HPE Design System of good ways to use it. Screens tagged "Redacted content" had names and identifiers replaced with placeholders.</Paragraph>
  </Box>
);

export function App() {
  const [route, setRoute] = useState(currentRoute);
  useEffect(() => {
    const onHashChange = () => setRoute(currentRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // The repaint on its own, at full size, without the library around it.
  if (route.page === 'repaint-full') {
    const Page = getRepaint(route.id).component;
    return <Box as="main" fill overflow="auto"><Page /></Box>;
  }

  return (
    <AppShell name="Experience Library" homeHref={HOME} navigationTitle="Navigation" navItems={navItems} activeItem={route.active} mainKey={window.location.hash} help={help} onSearch={search} destinations={destinations}>
      {route.page === 'home' && <Home />}
      {route.page === 'gallery' && <Gallery pageType={route.pageType} composition={route.composition} product={route.product} params={route.params} />}
      {route.page === 'insights' && <AnalysisOverview />}
      {route.page === 'priorities' && <Priorities />}
      {route.page === 'usage' && <Usage />}
      {route.page === 'coverage' && <Coverage />}
      {route.page === 'focus' && <Focus />}
      {route.page === 'focus-detail' && <FocusDetail area={getFocusArea(route.id)} />}
      {route.page === 'page-types' && <PageTypes />}
      {route.page === 'compositions' && <Compositions />}
      {route.page === 'repaints' && <RepaintIndex />}
      {route.page === 'repaint' && <Repaint repaint={getRepaint(route.id)} />}
      {route.page === 'example' && <ExampleDetail example={getExample(route.id)} />}
      {route.page === 'flow' && <Flow flow={getFlow(route.id)} initialStep={route.step} />}
      {route.page === 'not-found' && (
        <PageLayout title="Page not found" subtitle="This example or page type is not in the pilot set.">
          <Anchor href={PAGE_TYPES} label="Browse page types" />
        </PageLayout>
      )}
    </AppShell>
  );
}
