import { Anchor, Avatar, Box, Card, CardBody, Grid, Heading, NameValueList, NameValuePair, PageHeader, Paragraph, Text } from 'grommet';
import { LinkNext, Organization } from '@hpe-design/icons-grommet';
import { RepaintShell } from './Shell';

const areas = [
  ['Integrations and apps', 'Manage your integrations and apps.', '10 integrations'],
  ['Collector profiles', 'Manage your OpsRamp gateways.', '3 profiles'],
  ['Credentials', 'Manage credentials for your discovery and monitoring, and to remotely access your infrastructure.', '4 credentials'],
  ['User and permissions', 'Manage users across your organization and their permissions.', '25 users · 3 groups · 3 rosters'],
  ['Log configurations', 'Configure log integrations, set up alerts on logs, and send logs to external cloud archives.'],
  ['Maintenance windows', 'Manage scheduled maintenance periods for all the managed resources.', '3 active maintenances'],
  ['Custom attributes', 'Create custom tags or metadata and assign them to various entities to organize and categorize them.', '78 tags'],
  ['Monitoring', 'Define events, metrics, templates and alert definitions to monitor your infrastructure.', '245 metrics · 17 events · 56 templates'],
  ['Alert policies', 'Manage your alert policies.'],
];

export function AccountDetails() {
  return (
    <RepaintShell product="OpsRamp">
      <PageHeader title="Account details" pad={{ top: 'none', bottom: 'large' }} />
      <Grid columns={['medium', 'flex']} gap="xlarge" align="start">
        <Box pad="medium" gap="medium">
          <Box gap="xsmall" align="start">
            <Avatar size="xlarge" background="background-contrast"><Organization size="large" /></Avatar>
            <Heading level={2} margin="none">Client Name</Heading>
          </Box>
          <NameValueList layout="column" pairProps={{ direction: 'column' }}>
            <NameValuePair name="Region">US East</NameValuePair>
            <NameValuePair name="Tenant ID"><Text wordBreak="break-all">9b046a75-101e-31f7-b9b2-3eeed14613fc</Text></NameValuePair>
            <NameValuePair name="URL"><Text><Anchor href="https://app.opsramp.com" onClick={event => event.preventDefault()} label="https://app.opsramp.com" /></Text></NameValuePair>
            <NameValuePair name="Account created">December 22, 2022</NameValuePair>
          </NameValueList>
        </Box>
        <Grid as="ul" columns={{ count: 3, size: 'auto' }} gap="small" pad="none" margin="none">
          {areas.map(([title, description, summary]) => (
            <Box as="li" key={title}>
              <Card background="background-contrast" fill="vertical" onClick={() => {}}>
                <CardBody gap="small">
                  <Box direction="row" align="start" justify="between" gap="small">
                    <Heading level={2} size="small" margin="none">{title}</Heading>
                    <Box flex={false} pad={{ top: '4xsmall' }}><LinkNext size="small" aria-hidden="true" /></Box>
                  </Box>
                  <Paragraph margin="none">{description}</Paragraph>
                  {summary && <Text size="small" color="text-weak">{summary}</Text>}
                </CardBody>
              </Card>
            </Box>
          ))}
        </Grid>
      </Grid>
    </RepaintShell>
  );
}
