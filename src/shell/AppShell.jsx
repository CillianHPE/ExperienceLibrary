// The application shell from the HPE Design System's navigation example, adapted for this app:
// https://github.com/grommet/hpe-design-system/tree/34282e9f2a4a3cec1e7d57d8d716a47fcb72ec08/shared/aries-core/src/stories/navigation/content
// The layout, spacing and behaviour follow AppShell, AppHeader, ContextPane, NavigationPanel and LayerHeader there.
// The example's placeholder context content is replaced with one real help pane.
import { useContext, useEffect, useRef, useState } from 'react';
import { Box, Button, Grid, Header, Heading, Keyboard, Layer, Main, ResponsiveContext, Text, TextInput } from 'grommet';
import { Close, Element, Help, Search, Sidebar } from '@hpe-design/icons-grommet';
import { NavigationMenu } from '../vendor/NavigationMenu';

const gridAreas = [
  ['nav', 'header', 'header'],
  ['nav', 'main', 'context-pane'],
];

const responsiveGridAreas = {
  xsmall: [
    ['nav', 'header', 'header'],
    ['main', 'main', 'context-pane'],
  ],
};

function LayerHeader({ onClose, title }) {
  return (
    <Header pad={{ left: 'medium', right: '3xsmall', vertical: 'xsmall' }} direction="row" align="center" justify="between">
      <Heading level={2} margin="none">{title}</Heading>
      <Button active icon={<Sidebar aria-hidden style={{ rotate: '180deg' }} />} a11yTitle="Close navigation menu" onClick={onClose} />
    </Header>
  );
}

function NavigationPanel({ title, activeItem, items }) {
  const [openLayer, setOpenLayer] = useState(false);
  const mobile = useContext(ResponsiveContext) === 'xsmall';
  const navigationMenuProps = { title, activeItem, items };

  useEffect(() => {
    if (!mobile && openLayer) setOpenLayer(false);
  }, [mobile, openLayer]);

  if (!mobile) return <NavigationMenu {...navigationMenuProps} />;
  return (
    <>
      <Box justify="center" fill pad={{ horizontal: 'xxsmall' }}>
        <Button a11yTitle="Open navigation menu" icon={<Sidebar />} onClick={() => setOpenLayer(true)} />
      </Box>
      {openLayer && (
        <Layer onEsc={() => setOpenLayer(false)} onClickOutside={() => setOpenLayer(false)} position="left">
          <Box overflow="auto">
            <NavigationMenu
              {...navigationMenuProps}
              gap="medium"
              fill="horizontal"
              header={<LayerHeader onClose={() => setOpenLayer(false)} title={title} />}
              onSelect={({ item }) => { if (!item.children) setOpenLayer(false); }}
            />
          </Box>
        </Layer>
      )}
    </>
  );
}

// Search as in the design system's "Header with search and actions" example: a plain TextInput of type search on
// background-contrast, collapsing to an icon button on small screens. Suggestions use TextInput's own drop and
// items, with plain text labels and no more than five entries, the last being "View all results".
// Enter searches the screens; picking a suggestion goes straight to that page.
function HeaderSearch({ onSearch, destinations }) {
  const inputRef = useRef();
  const size = useContext(ResponsiveContext);
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState('');
  const term = value.trim();
  const lower = term.toLowerCase();
  // Sorted by relevance: names that start with the term come before names that only contain it.
  const starts = ({ label }) => (label.toLowerCase().startsWith(lower) ? 0 : 1);
  const matches = destinations.filter(({ label }) => label.toLowerCase().includes(lower)).sort((a, b) => starts(a) - starts(b));
  const viewAll = `View all results for "${term}"`;
  const suggestions = term
    ? [
      ...matches.slice(0, 4).map(({ label, kind, href }) => ({ label: `${label} (${kind})`, value: href })),
      { label: viewAll, value: viewAll },
    ]
    : [];
  const search = () => { onSearch(term); setValue(''); };

  useEffect(() => {
    if (focused && inputRef.current) inputRef.current.focus();
  }, [focused]);

  if (!focused && ['xsmall', 'small'].includes(size)) {
    return <Button a11yTitle="Search" icon={<Search />} hoverIndicator onClick={() => setFocused(true)} />;
  }
  return (
    <Box role="search" background="background-contrast" round="xsmall" width="medium">
      <Keyboard
        onEsc={() => setFocused(false)}
        // TextInput handles Enter itself when a suggestion is highlighted.
        onEnter={event => { if (term && !event.defaultPrevented) search(); }}
      >
        <TextInput
          ref={inputRef}
          aria-label="Search the library"
          icon={<Search />}
          dropHeight="small"
          placeholder="Search"
          plain
          reverse
          type="search"
          value={value}
          onChange={event => setValue(event.target.value)}
          onBlur={() => setFocused(false)}
          suggestions={suggestions}
          onSuggestionSelect={({ suggestion }) => {
            if (suggestion.value === viewAll) search();
            else { setValue(''); window.location.hash = suggestion.value; }
          }}
        />
      </Keyboard>
    </Box>
  );
}

function AppHeader({ name, homeHref, helpOpen, setHelpOpen, helpRef, onSearch, destinations, ...rest }) {
  return (
    <Header height={{ min: '5xsmall' }} pad={{ horizontal: 'medium', vertical: '3xsmall' }} gap="medium" {...rest}>
      {/* The brand zone from the design system's header examples: the HPE element, then "HPE" and the app name. */}
      <Button href={homeHref} a11yTitle={`HPE ${name} home`}>
        <Box direction="row" align="start" gap="medium" pad={{ vertical: 'xsmall' }} responsive={false}>
          <Element color="brand" />
          <Box direction="row" gap="3xsmall" wrap>
            <Text color="text-strong" weight="bold">HPE</Text>
            <Text color="text-strong">{name}</Text>
          </Box>
        </Box>
      </Button>
      <HeaderSearch onSearch={onSearch} destinations={destinations} />
      <Button
        ref={helpRef}
        a11yTitle={helpOpen ? 'Hide help content' : 'Show help content'}
        icon={<Help aria-hidden />}
        active={helpOpen}
        onClick={() => setHelpOpen(!helpOpen)}
        size="small"
      />
    </Header>
  );
}

function ContextPane({ title, onClose, children, ...rest }) {
  return (
    <Box width={{ min: 'small', max: 'medium' }} overflow="auto" {...rest}>
      <Header pad={{ vertical: '3xsmall', left: 'medium', right: 'xsmall' }} flex={false}>
        <Heading level={2} size="small" margin="none">{title}</Heading>
        <Button a11yTitle="Close context pane" icon={<Close aria-hidden />} onClick={onClose} size="small" />
      </Header>
      <Box pad={{ horizontal: 'medium', bottom: 'xsmall' }} flex={false}>{children}</Box>
    </Box>
  );
}

export function AppShell({ name, homeHref, navigationTitle, navItems, activeItem, mainKey, help, onSearch, destinations, children }) {
  const breakpoint = useContext(ResponsiveContext);
  const [helpOpen, setHelpOpen] = useState(false);
  const helpRef = useRef(null);
  // Only round the top-right corner of the main content when the context pane is visible.
  const mainRound = helpOpen ? { corner: 'top', size: 'small' } : { corner: 'top-left', size: 'small' };

  return (
    <Grid areas={responsiveGridAreas[breakpoint] || gridAreas} columns={['auto', 'flex', 'auto']} rows={['auto', 'flex']} height="100vh">
      <Box gridArea="nav" as="aside" aria-label="navigation" background="background-front">
        <NavigationPanel title={navigationTitle} activeItem={activeItem} items={navItems} />
      </Box>
      <AppHeader gridArea="header" name={name} homeHref={homeHref} helpOpen={helpOpen} setHelpOpen={setHelpOpen} helpRef={helpRef} onSearch={onSearch} destinations={destinations} />
      <Main key={mainKey} gridArea="main" background="background-back" round={mainRound} overflow="auto">
        {children}
      </Main>
      {helpOpen && (
        <ContextPane gridArea="context-pane" as="aside" background="background-front" title="Help" onClose={() => { setHelpOpen(false); helpRef.current?.focus(); }}>
          {help}
        </ContextPane>
      )}
    </Grid>
  );
}
