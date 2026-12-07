// Lo-fi sketches of what each focus area could become. Grey blocks stand in for content;
// only the parts under discussion carry real labels.
import { Box, Grid, Text } from 'grommet';
import { StatusIcon } from '../repaints/Shell';

function Marker({ n }) {
  return (
    <Box width="20px" height="20px" round="full" background="background-front" border={{ color: 'border' }} align="center" justify="center" flex={false}>
      <Text size="xsmall" weight={600} color="text-strong">{n}</Text>
    </Box>
  );
}

const Marked = ({ n, children }) => <Box direction="row" align="center" gap="3xsmall" responsive={false}><Marker n={n} />{children}</Box>;
const Bar = ({ width = 'xsmall', height = '10px' }) => <Box width={width} height={height} round="xsmall" background="border-weak" flex={false} />;
const Ctl = ({ children, strong, width }) => (
  <Box border={{ color: 'border', size: strong ? 'small' : 'xsmall' }} round="xsmall" pad={{ horizontal: 'xsmall', vertical: '3xsmall' }} background="background-front" width={width} flex={false}>
    <Text size="small" weight={strong ? 600 : undefined} color="text-strong">{children}</Text>
  </Box>
);
const Surface = props => <Box background="background-front" round="small" pad="small" gap="xsmall" {...props} />;
const Row = props => <Box direction="row" align="center" gap="small" wrap {...props} />;
const Lines = ({ rows = 3 }) => (
  <Box>
    {Array.from({ length: rows }, (_, index) => (
      <Box key={index} direction="row" gap="medium" pad={{ vertical: 'xsmall' }} border={{ side: 'bottom', color: 'border-weak' }} responsive={false}>
        <Bar width="small" /><Bar width="xsmall" /><Bar width="xxsmall" />
      </Box>
    ))}
  </Box>
);
const Sketch = ({ points = '0,34 20,30 40,32 60,18 80,22 100,8 120,12 140,4' }) => (
  <svg viewBox="0 0 140 40" width="100%" height="56" preserveAspectRatio="none" aria-hidden="true">
    <polyline points={points} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
  </svg>
);
const Label = ({ children }) => <Text size="small" weight={500} color="text-strong">{children}</Text>;

function ToolbarOrder() {
  return (
    <Surface>
      <Row justify="between" wrap={false} gap="xsmall">
        <Row gap="xsmall" wrap={false}>
          <Marked n={1}><Ctl width="xxsmall">Search</Ctl></Marked>
          <Marked n={2}><Row gap="3xsmall" wrap={false}><Ctl strong>All 43</Ctl><Ctl>Up 36</Ctl></Row></Marked>
          <Marked n={3}><Ctl>Filter</Ctl></Marked>
          <Marked n={4}><Ctl>View ▾</Ctl></Marked>
        </Row>
        <Marked n={5}><Row gap="3xsmall" wrap={false}><Ctl>Actions ▾</Ctl><Ctl strong>Create</Ctl></Row></Marked>
      </Row>
      <Text size="small">43 items</Text>
      <Lines />
    </Surface>
  );
}

function ToolbarSelected() {
  return (
    <Surface>
      <Row justify="between">
        <Marked n={1}><Label>3 selected</Label></Marked>
        <Marked n={2}><Row gap="3xsmall"><Ctl>Export</Ctl><Ctl>Delete</Ctl><Ctl>Clear selection</Ctl></Row></Marked>
      </Row>
      <Lines />
    </Surface>
  );
}

function StatusPlacements() {
  const pair = (status, label) => <Row gap="3xsmall" responsive={false}><StatusIcon status={status} /><Text size="small">{label}</Text></Row>;
  return (
    <Grid columns={{ count: 'fit', size: 'small' }} gap="small">
      <Surface><Marked n={1}><Label>Table cell</Label></Marked>
        {[['ok', 'Up'], ['critical', 'Down'], ['unknown', 'Unknown']].map(([status, label]) => (
          <Row key={label} wrap={false} border={{ side: 'bottom', color: 'border-weak' }} pad={{ vertical: '3xsmall' }}><Bar width="xxsmall" />{pair(status, label)}</Row>
        ))}
      </Surface>
      <Surface><Marked n={2}><Label>Page header</Label></Marked><Bar width="small" height="18px" />{pair('ok', 'Up · Last monitored 4:56 PM')}</Surface>
      <Surface><Marked n={3}><Label>Name-value list</Label></Marked>
        <Row><Box width="xxsmall"><Text size="small" weight={500}>Status</Text></Box>{pair('warning', 'Scaled down')}</Row>
        <Row><Box width="xxsmall"><Text size="small" weight={500}>Name</Text></Box><Bar /></Row>
      </Surface>
      <Surface><Marked n={4}><Label>Summary count</Label></Marked>
        <Row>{[['critical', '3 Critical'], ['warning', '2 Warning'], ['ok', '86 OK']].map(([status, label]) => <Box key={label}>{pair(status, label)}</Box>)}</Row>
      </Surface>
    </Grid>
  );
}

function MetricCards() {
  return (
    <Grid columns={{ count: 'fit', size: 'xsmall' }} gap="small">
      {[['Total users', '4'], ['Active', '1'], ['Inactive', '3'], ['Unverified', '0']].map(([label, value], index) => (
        <Surface key={label} gap="3xsmall">
          {index === 0 ? <Marked n={1}><Text size="small">{label}</Text></Marked> : <Text size="small">{label}</Text>}
          {index === 0 ? <Marked n={2}><Text size="xlarge" weight={500} color="text-strong">{value}</Text></Marked> : <Text size="xlarge" weight={500} color="text-strong">{value}</Text>}
          {index === 0 && <Marked n={3}><Text size="xsmall">↗ 2 this week</Text></Marked>}
        </Surface>
      ))}
    </Grid>
  );
}

function CountsThatFilter() {
  return (
    <Surface>
      <Row><Marked n={1}><Row gap="3xsmall"><Ctl strong>All 4</Ctl><Ctl>Active 1</Ctl><Ctl>Inactive 3</Ctl><Ctl>Unverified 0</Ctl></Row></Marked></Row>
      <Marked n={2}><Text size="small">4 items</Text></Marked>
      <Lines rows={2} />
    </Surface>
  );
}

function ChartCard() {
  return (
    <Grid columns={{ count: 'fit', size: 'small' }} gap="small">
      <Surface>
        <Row justify="between"><Marked n={1}><Label>Throughput</Label></Marked><Marked n={4}><Ctl>Last 4 hours ▾</Ctl></Marked></Row>
        <Marked n={2}><Text size="xlarge" weight={500} color="text-strong">12 <Text size="small">MB/sec</Text></Text></Marked>
        <Marked n={3}><Box flex><Sketch /></Box></Marked>
        <Marked n={5}><Row gap="small">{['Prod Site', 'DR Site'].map(item => <Row key={item} gap="3xsmall"><Box width="10px" height="10px" round="3xsmall" background="border" /><Text size="small">{item}</Text></Row>)}</Row></Marked>
      </Surface>
      <Surface>
        <Row justify="between"><Label>Throughput</Label><Ctl>Last 4 hours ▾</Ctl></Row>
        <Box align="center" justify="center" pad={{ vertical: 'medium' }} gap="3xsmall" flex>
          <Marked n={6}><Text size="small" weight={500} color="text-strong">No data for this period</Text></Marked>
          <Text size="small">Try a longer time range.</Text>
        </Box>
      </Surface>
    </Grid>
  );
}

function EmptySizes() {
  const body = (n, title, reason, action) => (
    <Box align="center" gap="3xsmall" pad={{ vertical: 'small' }}>
      <Marker n={n} />
      <Text size="small" weight={500} color="text-strong" textAlign="center">{title}</Text>
      <Text size="small" textAlign="center">{reason}</Text>
      {action && <Ctl strong>{action}</Ctl>}
    </Box>
  );
  return (
    <Grid columns={{ count: 'fit', size: 'small' }} gap="small">
      <Surface><Label>Page</Label>{body(1, 'No protection groups yet', 'Create one to start protecting VMs.', 'Create group')}</Surface>
      <Surface><Label>Table or section</Label><Row wrap={false} gap="xsmall"><Ctl width="xxsmall">Search</Ctl><Ctl>Filter</Ctl></Row>{body(2, 'No running tasks', 'Tasks appear here while they run.')}</Surface>
      <Surface><Label>Card</Label>{body(3, 'No device data', 'Add devices to show them here.', 'Add devices')}</Surface>
    </Grid>
  );
}

function RecordLayout() {
  const pairs = rows => Array.from({ length: rows }, (_, index) => <Row key={index}><Bar width="xxsmall" /><Bar width="small" /></Row>);
  return (
    <Surface>
      <Marked n={1}><Text size="small">‹ Parent collection</Text></Marked>
      <Row justify="between"><Marked n={2}><Bar width="small" height="18px" /></Marked><Marked n={3}><Ctl>Actions ▾</Ctl></Marked></Row>
      <Box background="background-back" round="small" pad="small" gap="xsmall"><Marked n={4}><Label>Details</Label></Marked>{pairs(4)}</Box>
      <Box background="background-back" round="small" pad="small" gap="xsmall"><Marked n={5}><Label>Related records</Label></Marked><Lines rows={2} /></Box>
    </Surface>
  );
}

export const wireframes = { ToolbarOrder, ToolbarSelected, StatusPlacements, MetricCards, CountsThatFilter, ChartCard, EmptySizes, RecordLayout };
