import { Anchor, Box, Button, DataTable, Menu, NameValueList, NameValuePair, PageHeader, Text } from 'grommet';
import { Copy, MoreVertical } from '@hpe-design/icons-grommet';
import { Panel, RepaintShell, Status } from './Shell';

const navItems = [
  { label: 'Home' },
  { label: 'Tools & Frameworks' },
  { label: 'Notebooks' },
  { label: 'Gen AI' },
  { label: 'Data Engineering' },
  { label: 'Analytics' },
  { label: 'Data Science' },
  { label: 'Projects' },
  { label: 'Administration' },
];

const endpoint = 'https://fb350m.project-user-demo-user1.serving.demo.example.com';
const access = [{ username: 'demo-user1', email: 'demo.user@example.com', type: 'Full access' }];
const noNavigation = event => event.preventDefault();
// The source shows these menus closed, so their items are unknown.
const notCaptured = [{ label: 'Menu items are not shown in the source', disabled: true }];

export function ModelEndpointDetail() {
  return (
    <RepaintShell product="Private Cloud AI" navItems={navItems} activeItem="Gen AI">
      <PageHeader
        parent={<Anchor href="#" onClick={noNavigation} label="Model Endpoints" />}
        title="fb350m"
        pad={{ top: 'none', bottom: 'large' }}
        actions={<Menu label="Actions" items={notCaptured} />}
      />
      <Box gap="medium" width="xlarge">
        <Panel title="Details">
          <NameValueList valueProps={{ width: 'large' }}>
            <NameValuePair name="Status"><Status status="ok" label="Scaled down" /></NameValuePair>
            <NameValuePair name="Namespace">project-user-demo-user1</NameValuePair>
            <NameValuePair name="Endpoint">
              <Box direction="row" align="center" gap="xsmall">
                <Text wordBreak="break-all"><Anchor href={endpoint} onClick={noNavigation} label={endpoint} /></Text>
                <Button icon={<Copy />} size="small" a11yTitle="Copy endpoint" />
              </Box>
            </NameValuePair>
            <NameValuePair name="Model">--</NameValuePair>
            <NameValuePair name="Modified on">11/26/2025 01:12:03 PM</NameValuePair>
            <NameValuePair name="Authentication">Yes</NameValuePair>
            <NameValuePair name="Autoscaling">Min - 0 Max - 1</NameValuePair>
            <NameValuePair name="Target utilization">3 (concurrency)</NameValuePair>
          </NameValueList>
        </Panel>
        <Panel title="Access details">
          <DataTable
            aria-label="Access details"
            data={access}
            primaryKey="username"
            columns={[
              { property: 'username', header: 'Username', primary: true },
              { property: 'email', header: 'Email' },
              { property: 'type', header: 'Access type' },
              { property: 'actions', header: 'Actions', align: 'end', sortable: false, render: row => <Menu icon={<MoreVertical />} a11yTitle={`Actions for ${row.username}`} items={notCaptured} /> },
            ]}
          />
        </Panel>
        <Panel title="API token management">
          <Text>This section is cut off in the source screenshot, so its content is not repainted.</Text>
        </Panel>
      </Box>
    </RepaintShell>
  );
}
