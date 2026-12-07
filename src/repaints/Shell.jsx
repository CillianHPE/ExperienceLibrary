import { Box, Button, Header, Heading, Text, TextInput } from 'grommet';
import { Help, Menu as MenuIcon, Notification, Search, StatusCritical, StatusGood, StatusUnknown, StatusWarning, User } from '@hpe-design/icons-grommet';
import { NavigationMenu } from '../vendor/NavigationMenu';

// App shell of the Examples Library page examples: global header, optional navigation menu and padded main content.
export function RepaintShell({ product, navItems, activeItem, children }) {
  return (
    <Box background="background">
      <Header border={{ side: 'bottom', color: 'border-weak' }} pad={{ horizontal: 'xlarge', vertical: 'xsmall' }}>
        <Box direction="row" align="center" gap="medium">
          <Button icon={<MenuIcon />} a11yTitle="Main menu" />
          <Box direction="row" align="center" gap="xsmall">
            <img src={`${import.meta.env.BASE_URL}assets/hpe-logo.svg`} alt="HPE" width="48" height="24" />
            <Text color="text-strong" weight={500}>{product}</Text>
          </Box>
          <Box width="medium">
            <TextInput icon={<Search />} type="search" placeholder="Search" aria-label={`Search ${product}`} />
          </Box>
        </Box>
        <Box direction="row">
          <Button icon={<Notification />} a11yTitle="Notifications" />
          <Button icon={<Help />} a11yTitle="Help" />
          <Button icon={<User />} a11yTitle="Account" />
        </Box>
      </Header>
      <Box direction="row" pad="xsmall" gap="xsmall" align="stretch">
        {navItems && (
          <NavigationMenu background="background-back" round="small" flex={false} width="small" title={product} items={navItems} activeItem={activeItem} />
        )}
        <Box flex pad="xlarge">{children}</Box>
      </Box>
    </Box>
  );
}

export function Panel({ title, level = 2, actions, background = 'background-back', children, ...rest }) {
  return (
    <Box background={background} round="medium" pad="medium" gap="small" {...rest}>
      {title && (
        <Box direction="row" align="center" justify="between" gap="small">
          <Heading level={level} size="small" margin="none">{title}</Heading>
          {actions}
        </Box>
      )}
      {children}
    </Box>
  );
}

const statusIcons = {
  ok: [StatusGood, 'status-ok'],
  warning: [StatusWarning, 'status-warning'],
  critical: [StatusCritical, 'status-critical'],
  unknown: [StatusUnknown, 'status-unknown'],
};

export function StatusIcon({ status }) {
  const [Icon, color] = statusIcons[status];
  return <Icon color={color} size="small" />;
}

export function Status({ status, label }) {
  return (
    <Box direction="row" align="center" gap="3xsmall" responsive={false}>
      <StatusIcon status={status} />
      <Text>{label}</Text>
    </Box>
  );
}
