import { Anchor, Box, Button, DataChart, Grid, Heading, Menu, Meter, NameValueList, NameValuePair, Notification, PageHeader, Stack, Text } from 'grommet';
import { Panel, RepaintShell, Status, StatusIcon } from './Shell';

const kpis = [
  { label: 'VPGs', value: '3' },
  { label: 'VMs', value: '3' },
  { label: 'Protected', value: '54', unit: 'GB' },
  { label: 'Compression', value: '50', unit: '%' },
  { label: 'Average RPO', value: '9', unit: 'sec' },
];

const sla = [
  { label: 'Meeting SLA', value: 3, color: 'status-ok' },
  { label: 'RPO not meeting SLA', value: 0, color: 'status-warning' },
  { label: 'History not meeting SLA', value: 0, color: 'graph-2' },
  { label: 'Not meeting SLA', value: 0, color: 'status-critical' },
];

// Shapes approximated from the source charts: flat with short spikes around the two-hour mark.
const spikes = { 22: 0.35, 23: 1, 30: 0.05, 31: 0.12 };
const series = scale => Array.from({ length: 48 }, (_, index) => ({ t: index, v: (spikes[index] || 0) * scale }));
const charts = [
  { label: 'IOPS', value: '0', data: series(60) },
  { label: 'Throughput', unit: 'MB/sec', value: '0', data: series(5) },
  { label: 'WAN traffic', unit: 'MB/sec', value: '0', data: series(3) },
];

const alerts = [
  { text: 'VPG CRM was last successfully tested 198 days ago. It is configured for testing every 6 months.', when: '2h ago' },
  { text: 'VPG FileServer-01-Remote is overdue to be tested. It is configured for testing every 6 months.', when: '2h ago' },
];

function Section({ title, link, children }) {
  return (
    <Box gap="small" pad={{ bottom: 'medium' }} border={{ side: 'bottom', color: 'border-weak' }}>
      <Box direction="row" align="center" justify="between">
        <Heading level={2} size="small" margin="none">{title}</Heading>
        {link && <Anchor href="#" onClick={event => event.preventDefault()} label="View all" a11yTitle={`View all ${title.toLowerCase()}`} />}
      </Box>
      {children}
    </Box>
  );
}

export function ZertoDashboard() {
  return (
    <RepaintShell product="Zerto">
      <PageHeader
        title="Dashboard"
        subtitle="Prod Site"
        pad={{ top: 'none', bottom: 'large' }}
        actions={<Menu label="Actions" items={[{ label: 'Failover' }, { label: 'Restore' }, { label: 'Move' }]} />}
      />
      <Grid columns={['flex', 'medium']} gap="xlarge">
        <Box gap="small">
          <Grid columns={{ count: 5, size: 'auto' }} gap="small">
            {kpis.map(({ label, value, unit }) => (
              <Panel key={label} gap="3xsmall" pad="small">
                <Text size="small">{label}</Text>
                <Box direction="row" align="baseline" gap="3xsmall" responsive={false}>
                  <Text size="xxlarge" weight={500} color="text-strong">{value}</Text>
                  {unit && <Text size="small">{unit}</Text>}
                </Box>
              </Panel>
            ))}
          </Grid>
          <Grid columns={{ count: 2, size: 'auto' }} gap="small">
            <Panel title="VPG status">
              <Box align="center" pad={{ vertical: 'xsmall' }}>
                <Stack anchor="center">
                  <Meter type="circle" size="xsmall" thickness="medium" max={3} values={sla.filter(item => item.value)} a11yTitle="3 of 3 VPGs are meeting SLA" />
                  <Box align="center">
                    <Text size="3xl" weight={500} color="text-strong">3</Text>
                    <Text size="small">Total VPGs</Text>
                  </Box>
                </Stack>
              </Box>
              <Box gap="3xsmall">
                {sla.map(({ label, value, color }) => (
                  <Box key={label} direction="row" align="center" justify="between" gap="small" responsive={false}>
                    <Box direction="row" align="center" gap="xsmall" responsive={false}>
                      <Box width="12px" height="12px" round="3xsmall" background={color} flex={false} />
                      <Text size="small">{label}</Text>
                    </Box>
                    <Text size="small" weight={500}>{value}</Text>
                  </Box>
                ))}
              </Box>
            </Panel>
            <Box gap="small">
              <Panel title="VPG health">
                <Grid columns={{ count: 2, size: 'auto' }} gap="xsmall">
                  <Box background="background-warning" round="xsmall" pad="xsmall" gap="3xsmall">
                    <StatusIcon status="warning" />
                    <Text size="small"><Text weight={500} size="small">2</Text> Warning</Text>
                  </Box>
                  <Box background="background-ok" round="xsmall" pad="xsmall" gap="3xsmall">
                    <StatusIcon status="ok" />
                    <Text size="small"><Text weight={500} size="small">1</Text> OK</Text>
                  </Box>
                </Grid>
              </Panel>
              <Panel title="Site topology" flex>
                <NameValueList nameProps={{ width: 'xsmall' }} valueProps={{ width: 'auto' }}>
                  <NameValuePair name="Outgoing VPGs">2, Prod Site to DR Site</NameValuePair>
                  <NameValuePair name="Incoming VPGs">0</NameValuePair>
                </NameValueList>
              </Panel>
            </Box>
          </Grid>
          <Panel title="Performance">
            <Text size="small">Last 4 hours</Text>
            <Grid columns={{ count: 3, size: 'auto' }} gap="medium">
              {charts.map(({ label, unit, value, data }) => (
                <Box key={label} gap="xsmall">
                  <Box>
                    <Text size="small">{label}{unit ? ` (${unit})` : ''}</Text>
                    <Text size="xlarge" weight={500} color="text-strong">{value}</Text>
                  </Box>
                  <DataChart
                    a11yTitle={`${label} over the last 4 hours`}
                    data={data}
                    series={['t', 'v']}
                    chart={[{ property: 'v', type: 'line', thickness: 'hair', color: 'graph-0' }]}
                    axis={false}
                    guide={false}
                    pad="none"
                    size={{ width: 'fill', height: '4xsmall' }}
                  />
                </Box>
              ))}
            </Grid>
          </Panel>
        </Box>
        <Box gap="medium">
          <Section title="Active alerts" link>
            {alerts.map(({ text, when }) => (
              <Box key={text} direction="row" gap="xsmall" align="start" responsive={false}>
                <Box pad={{ top: '4xsmall' }} flex={false}><StatusIcon status="warning" /></Box>
                <Box>
                  <Text>{text}</Text>
                  <Text size="small" color="text-weak">{when}</Text>
                </Box>
              </Box>
            ))}
          </Section>
          <Section title="Running tasks" link>
            <Text>No running tasks.</Text>
          </Section>
          <Section title="Events" link>
            <Box>
              <Status status="ok" label="Login" />
              <Text>ZVM Login. Success.</Text>
              <Text size="small" color="text-weak">44s ago</Text>
            </Box>
          </Section>
          <Box gap="small">
            <Heading level={2} size="small" margin="none">License</Heading>
            <Notification status="info" message="Trial mode: 10 months, 12 days and 8 hours left." />
            <Box direction="row"><Button secondary label="Update" /></Box>
          </Box>
        </Box>
      </Grid>
    </RepaintShell>
  );
}
