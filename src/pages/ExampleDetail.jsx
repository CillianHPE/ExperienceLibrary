import { Anchor, Box, Button, Image, NameValueList, NameValuePair, Notification, Tag, Text } from 'grommet';
import { PageLayout } from '../PageLayout';
import { CONCEPT, getComposition, getPageType, imageUrl, sourceUrl } from '../data/examples';

export function ExampleDetail({ example }) {
  const type = getPageType(example.pageType);
  return (
    <PageLayout
      title={example.title}
      subtitle={example.task}
      parent={<Anchor href={`#/type/${type.slug}`} label={type.label} />}
      actions={<Button secondary label={`Open in ${example.source.app}`} href={sourceUrl(example)} target="_blank" rel="noreferrer" />}
    >
      {example.designSystem ? (
        <Notification
          status="info"
          title="Design system example"
          message="This comes from the HPE Design System as a good way to use its components and styles. It is not a product screen."
        />
      ) : example.captureType === CONCEPT ? (
        <Notification
          status="info"
          title="Concept"
          message="This is a design concept, not a screen from the product. It has not been reviewed as a recommended pattern."
        />
      ) : (
        <Notification
          status="info"
          title="Observed example"
          message="This shows what the product does today. It has not been reviewed as a recommended pattern."
        />
      )}
      {example.redaction && <Box direction="row"><Tag size="small" value="Sensitive content redacted" /></Box>}
      <Anchor href={imageUrl(example.id)} target="_blank" rel="noreferrer" a11yTitle={`Open ${example.title} at full size`}>
        <Box background="background-front" border={{ color: 'border-weak' }} round="small" overflow="hidden">
          <Image src={imageUrl(example.id)} alt={`${example.title} in ${example.product}`} fill="horizontal" />
        </Box>
      </Anchor>
      <NameValueList>
        <NameValuePair name={example.designSystem ? 'From' : 'Product'}>{example.product}</NameValuePair>
        <NameValuePair name="Area">{example.area}</NameValuePair>
        <NameValuePair name="Page type"><Anchor href={`#/type/${type.slug}`} label={type.singular} /></NameValuePair>
        <NameValuePair name="User task">{example.task}</NameValuePair>
        <NameValuePair name="UI compositions">
          <Box direction="row" gap="xsmall" wrap>
            {example.compositions.map(slug => (
              <Box key={slug} margin={{ bottom: 'xsmall' }}>
                <Tag size="small" value={getComposition(slug).label} onClick={() => { window.location.hash = `#/compositions/${slug}`; }} />
              </Box>
            ))}
          </Box>
        </NameValuePair>
        <NameValuePair name="Capture type">{example.captureType}</NameValuePair>
        <NameValuePair name="Captured">{example.captured}</NameValuePair>
        <NameValuePair name="Guidance status">{example.guidanceStatus}</NameValuePair>
        <NameValuePair name="Content review">{example.contentReview}</NameValuePair>
        <NameValuePair name="Redaction">{example.redaction || 'None'}</NameValuePair>
        <NameValuePair name="Source"><Text><Anchor href={sourceUrl(example)} target="_blank" rel="noreferrer" label={example.source.label} /></Text></NameValuePair>
      </NameValueList>
    </PageLayout>
  );
}
