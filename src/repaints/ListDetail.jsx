import { useState } from 'react';
import { Anchor, Avatar, Box, Button, DataTable, Grid, Heading, List, Menu, NameValueList, NameValuePair, PageHeader, Text, TextInput, ToggleGroup } from 'grommet';
import { Search } from '@hpe-design/icons-grommet';
import { RepaintShell } from './Shell';

// Names and emails are the placeholders used in the redacted source screenshots.
const users = [
  {
    name: 'Casey Parker', initials: 'CP', email: 'casey.parker@example.com', role: 'Workspace Administrator', lastLogin: 'Feb 20, 2026, 02:50 PM',
    joined: 'Feb, 12, 2024', lastSession: 'Feb, 20, 2026',
    roles: [
      { application: 'Aruba Central cordelia', role: 'Aruba Central Administrator', access: 'Full access' },
      { application: 'HPE GreenLake Platform', role: 'Workspace Administrator', access: 'None' },
    ],
  },
  { name: 'Morgan M Ibarra', initials: 'MM', email: 'morgan.ibarra@example.com', role: 'Workspace Administrator', lastLogin: 'Feb 12, 2026, 07:59 AM' },
  { name: 'Jamie Morgan Lowe', initials: 'JM', email: 'jamie.lowe@example.com', role: 'Workspace Administrator, Orders Administrator', lastLogin: 'Jul 02, 2025, 02:35 PM' },
  { name: 'Tester One', initials: 'TO', email: 'tester.one@example.com', role: 'Workspace Administrator', lastLogin: 'Nov 07, 2024, 11:19 PM' },
];

export function UsersListDetail() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [selectedName, setSelectedName] = useState(users[0].name);
  const visible = users.filter(user => filter !== 'Unverified' && `${user.name} ${user.email} ${user.role}`.toLowerCase().includes(query.toLowerCase()));
  const user = users.find(item => item.name === selectedName);

  return (
    <RepaintShell product="GreenLake">
      <PageHeader
        parent={<Anchor href="#" onClick={event => event.preventDefault()} label="Workspace identity & access" />}
        title="Users"
        pad={{ top: 'none', bottom: 'large' }}
        actions={<Button primary label="Invite users" />}
      />
      <Grid columns={['medium', 'flex']} gap="xlarge" align="start">
        <Box background="background-contrast" round="medium" pad="medium" gap="xsmall">
          <TextInput icon={<Search />} type="search" placeholder="Search users" aria-label="Search users" value={query} onChange={event => setQuery(event.target.value)} />
          <Box direction="row">
            <ToggleGroup a11yTitle="Verification status" options={['All', 'Verified', 'Unverified']} value={filter} onToggle={event => event.value && setFilter(event.value)} />
          </Box>
          <Text role="status">{visible.length} {visible.length === 1 ? 'item' : 'items'}</Text>
          {visible.length ? (
            <List
              aria-label="Users"
              data={visible}
              primaryKey="name"
              pad={{ horizontal: 'xsmall', vertical: 'xsmall' }}
              itemProps={Object.fromEntries(visible.map((item, index) => [index, item.name === selectedName ? { background: 'background-contrast' } : {}]))}
              onClickItem={({ item }) => setSelectedName(item.name)}
            >
              {item => (
                <Box direction="row" align="center" gap="xsmall" aria-current={item.name === selectedName ? 'true' : undefined}>
                  <Avatar size="medium" background="background-contrast" flex={false}><Text size="small" weight={500}>{item.initials}</Text></Avatar>
                  <Box>
                    <Text weight={500} color="text-strong">{item.name}</Text>
                    <Text size="small">{item.role}</Text>
                  </Box>
                </Box>
              )}
            </List>
          ) : <Text>No users match.</Text>}
        </Box>
        <Box gap="medium" pad={{ top: 'medium' }}>
          <Box direction="row" align="start" justify="between" gap="small">
            <Box>
              <Heading level={2} margin="none">{user.name}</Heading>
              <Text size="small">{user.role} · Verified</Text>
            </Box>
            <Menu label="Actions" items={[{ label: 'Menu items are not shown in the source', disabled: true }]} />
          </Box>
          <Box gap="small" pad={{ bottom: 'medium' }} border={{ side: 'bottom', color: 'border-weak' }}>
            <Heading level={3} size="small" margin="none">Details</Heading>
            <NameValueList>
              <NameValuePair name="Email">{user.email}</NameValuePair>
              <NameValuePair name="Status">Verified</NameValuePair>
              {user.joined && <NameValuePair name="Joined date">{user.joined}</NameValuePair>}
              {user.lastSession && <NameValuePair name="Last session">{user.lastSession}</NameValuePair>}
              <NameValuePair name="Last login">{user.lastLogin}</NameValuePair>
            </NameValueList>
          </Box>
          <Box gap="small">
            <Box direction="row" align="center" justify="between" gap="small">
              <Box>
                <Heading level={3} size="small" margin="none">Roles</Heading>
                <Text size="small">Manage service access and permissions.</Text>
              </Box>
              <Button secondary label="Assign role" />
            </Box>
            {user.roles ? (
              <DataTable
                aria-label={`Roles for ${user.name}`}
                data={user.roles}
                primaryKey="application"
                columns={[
                  { property: 'application', header: 'Application', primary: true },
                  { property: 'role', header: 'Role' },
                  { property: 'access', header: 'Resource access' },
                ]}
              />
            ) : <Text>Role assignments for this user are not in the source screenshots.</Text>}
          </Box>
        </Box>
      </Grid>
    </RepaintShell>
  );
}
