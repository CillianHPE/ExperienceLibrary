import { Box, Footer, Page, PageContent, PageHeader, Text } from 'grommet';

// `gap` separates the page's content sections. Pages whose children are sections pass xlarge, per the spacing foundation.
// `note` is a single line on method or caveats, kept at the foot so it does not compete with the content.
export function PageLayout({ children, gap = 'large', note, ...header }) {
  return (
    <Page kind="wide" fill="horizontal" flex={false} pad={{ bottom: '3xlarge' }}>
      <PageContent>
        <PageHeader {...header} />
        <Box gap={gap}>
          {children}
          {note && <Text size="small">{note}</Text>}
          <Footer pad={{ vertical: 'xsmall' }}>
            <Text size="small">© 2026 Hewlett Packard Enterprise Development LP</Text>
            <Text size="small">Internal pilot. Examples show current practice, not recommended patterns.</Text>
          </Footer>
        </Box>
      </PageContent>
    </Page>
  );
}
