import { useMemo, useState } from 'react';
import { Anchor, Box, Button, DataTable, PageHeader, Pagination, Text, TextInput, ToggleGroup } from 'grommet';
import { Filter, Search } from '@hpe-design/icons-grommet';
import { RepaintShell, Status } from './Shell';

const VMWARE = 'VMware, Inc.';
const PLATFORM = 'VMware Virtual Platform';
const VM = 'VirtualMachine';
const rows = [
  ['k8s-flow-master01', '172.25.22.90', PLATFORM, 'up'],
  ['k8s-cluster-02-master', '172.25.22.53', VM, 'down'],
  ['k8s-flow-worker02', '172.25.22.92', PLATFORM, 'up'],
  ['k8s-cluster-02-worker03', '172.25.22.56', VM, 'up'],
  ['k8s-flow-worker01', '172.25.22.91', PLATFORM, 'up'],
  ...Array.from({ length: 6 }, () => ['k8s-cluster-02', '10.42.0.15', PLATFORM, 'up']),
  ['k8s-cluster-02-worker01', '172.25.22.54', VM, 'up'],
].map(([name, ip, model, state], index) => ({ id: `${name}-${index}`, name, ip, make: VMWARE, model, state }));

const states = { up: ['ok', 'Up'], down: ['critical', 'Down'], unknown: ['unknown', 'Unknown'] };
// Counts are the totals shown in the source; the capture itself shows 12 of those resources.
const filters = [['All', 43], ['Up', 36], ['Down', 1], ['Unknown', 2], ['Undefined', 4]];

const columns = [
  { property: 'name', header: 'Name', primary: true, render: row => <Anchor href="#" onClick={event => event.preventDefault()} label={row.name} /> },
  { property: 'state', header: 'Availability', render: row => <Status status={states[row.state][0]} label={states[row.state][1]} /> },
  { property: 'ip', header: 'IP address' },
  { property: 'make', header: 'Make' },
  { property: 'model', header: 'Model' },
];

export function KubernetesResources() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState([]);
  const data = useMemo(() => rows.filter(row =>
    (filter === 'All' || states[row.state]?.[1] === filter) &&
    Object.values(row).join(' ').toLowerCase().includes(query.toLowerCase())), [query, filter]);

  return (
    <RepaintShell product="OpsRamp">
      <PageHeader
        parent={<Anchor href="#" onClick={event => event.preventDefault()} label="Container orchestration" />}
        title="Kubernetes"
        pad={{ top: 'none', bottom: 'large' }}
        actions={<Button secondary label="Refresh" />}
      />
      <Box gap="small">
        <Box direction="row" align="center" justify="between" gap="small">
          <Box direction="row" align="center" gap="small">
            <Box width="small">
              <TextInput icon={<Search />} type="search" placeholder="Search" aria-label="Search Kubernetes resources" value={query} onChange={event => setQuery(event.target.value)} />
            </Box>
            <ToggleGroup
              a11yTitle="Availability state"
              options={filters.map(([label, count]) => ({ value: label, label: `${label} ${count}` }))}
              value={filter}
              onToggle={event => event.value && setFilter(event.value)}
            />
            <Button icon={<Filter />} a11yTitle="More filters" />
          </Box>
          <Button secondary label="Export" />
        </Box>
        <Text role="status">{data.length} {data.length === 1 ? 'item' : 'items'}</Text>
        <DataTable
          aria-label="Kubernetes resources"
          columns={columns}
          data={data}
          primaryKey="id"
          sortable
          select={selected}
          onSelect={setSelected}
        />
        {!data.length && <Text>None of the 12 resources captured in the screenshot match.</Text>}
        <Pagination numberItems={data.length} step={20} summary stepOptions={[10, 20, 50]} border={{ side: 'top', color: 'border-weak' }} pad={{ top: 'xsmall' }} />
      </Box>
    </RepaintShell>
  );
}
