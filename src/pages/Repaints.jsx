import { useContext, useLayoutEffect, useRef, useState } from 'react';
import { Anchor, Box, Button, Grid, Heading, Image, ResponsiveContext, Text, ToggleGroup } from 'grommet';
import { PageLayout } from '../PageLayout';
import { ExampleGrid, LibraryCard } from './Gallery';
import { getExample, imageUrl, thumbUrl } from '../data/examples';
import { modelUrl, repaints } from '../data/repaints';

const DESIGN_WIDTH = 1366;
const VIEWS = ['Side by side', 'Repaint only'];

// Renders its children at the width the page examples are designed for, scaled down to fit the space available.
function ScaledFrame({ children }) {
  const outer = useRef(null);
  const inner = useRef(null);
  const [{ scale, height }, setSize] = useState({ scale: 1, height: 0 });
  useLayoutEffect(() => {
    const update = () => {
      const next = Math.min(1, outer.current.clientWidth / DESIGN_WIDTH);
      setSize({ scale: next, height: inner.current.offsetHeight * next });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(outer.current);
    observer.observe(inner.current);
    return () => observer.disconnect();
  }, []);
  return (
    <Box border={{ color: 'border-weak' }} round="small" overflow="hidden" background="background">
      <div ref={outer} style={{ height, overflow: 'hidden' }}>
        <div ref={inner} style={{ width: DESIGN_WIDTH, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
          {children}
        </div>
      </div>
    </Box>
  );
}

export function RepaintIndex() {
  return (
    <PageLayout
      title="Repaints"
      parent={<Anchor href="#/insights" label="Overview" />}
      subtitle="Product screens rebuilt with HPE Design System components, each modelled on a page example from the Examples Library, shown beside the original."
    >
      <ExampleGrid>
        {repaints.map(repaint => (
          <LibraryCard
            key={repaint.id}
            href={`#/repaints/${repaint.id}`}
            image={thumbUrl(repaint.sources[0])}
            title={repaint.title}
            subtitle={repaint.product}
            tags={[repaint.pageType]}
          />
        ))}
      </ExampleGrid>
    </PageLayout>
  );
}

export function Repaint({ repaint }) {
  const breakpoint = useContext(ResponsiveContext);
  const [view, setView] = useState(VIEWS[0]);
  const Page = repaint.component;
  const sources = repaint.sources.map(getExample);
  const painted = (
    <Box gap="xsmall">
      <Heading level={2} size="small" margin="none">Repainted with the HPE Design System</Heading>
      <ScaledFrame><Page /></ScaledFrame>
    </Box>
  );

  return (
    <PageLayout
      title={repaint.title}
      subtitle={`${repaint.product}. ${repaint.pageType}, modelled on the ${repaint.model.label}.`}
      parent={<Anchor href="#/repaints" label="Repaints" />}
      actions={<Button secondary label="Open model in Figma" href={modelUrl(repaint)} target="_blank" rel="noreferrer" />}
    >
      <Box direction="row" align="center" gap="medium" wrap>
        <ToggleGroup a11yTitle="View" options={VIEWS} value={view} onToggle={event => event.value && setView(event.value)} />
        <Anchor href={`#/repaints/${repaint.id}/full`} target="_blank" rel="noreferrer" label="Open the repaint at full size" />
      </Box>
      {view === VIEWS[0] ? (
        <Grid columns={{ count: ['xsmall', 'small'].includes(breakpoint) ? 1 : 2, size: 'auto' }} gap="medium" align="start">
          <Box gap="xsmall">
            <Heading level={2} size="small" margin="none">Today</Heading>
            {sources.map(example => (
              <Box key={example.id} gap="3xsmall">
                <Box border={{ color: 'border-weak' }} round="small" overflow="hidden" background="background">
                  <Image src={imageUrl(example.id)} alt={`${example.title} in ${example.product}`} fill="horizontal" />
                </Box>
                <Text size="small"><Anchor href={`#/examples/${example.id}`} label={example.title} /></Text>
              </Box>
            ))}
          </Box>
          {painted}
        </Grid>
      ) : painted}
      <Box gap="small">
        <Heading level={2} size="small" margin="none">What changed</Heading>
        <Box as="ul" margin="none" pad={{ left: 'medium' }} gap="3xsmall">
          {repaint.changes.map(change => <li key={change}><Text>{change}</Text></li>)}
        </Box>
        <Text size="small" color="text-weak">
          The repaint reuses the content visible in the screenshot. It is a study of layout and components, not a proposal reviewed by the product team.
        </Text>
      </Box>
    </PageLayout>
  );
}
