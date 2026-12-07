// Pilot content pulled from the "Top candidates" section of the Examples Library Planning FigJam board
// from the Zerto "Relevant screens" Figma file, the Sales Cockpit Figma file and the Campaign Software Screens Figma file.
// Product, task and composition values were written while reviewing each capture and are not yet confirmed by product teams.

const BOARD = { app: 'FigJam', label: 'Examples Library Planning board', url: 'https://www.figma.com/board/FoohSpgNF5QhNv5d0se2ot/Examples-Library-Planning' };
const CAMPAIGN_FILE = { app: 'Figma', label: 'Campaign Software Screens file', url: 'https://www.figma.com/design/LwobeI4gKw5dI3IRks32Ie/Campaign-Software-Screens' };
const COCKPIT_FILE = { app: 'Figma', label: 'Sales Cockpit file', url: 'https://www.figma.com/design/mNCeAPPHJ2E8NtLaJlqSpM/Sales-Cockpit' };
const DS_FILE = { app: 'Figma', label: 'Landmark Surface examples file', url: 'https://www.figma.com/design/0UVnQ1aiflh2m5U0sxPKwd/Landmark-Surface-examples' };
const DS_EXAMPLES_FILE = { app: 'Figma', label: 'Examples Library V2 file', url: 'https://www.figma.com/design/y0i4MmahUvJFJ6rtMumcml/branch/Dstm0NZGHd03nkduvbRPA1/Examples-Library---V2' };
const DS_V2_FILE = { app: 'Figma', label: 'Examples Library V2 file', url: 'https://www.figma.com/design/y0i4MmahUvJFJ6rtMumcml/Examples-Library---V2' };
const DS_LIBRARY_FILE = { app: 'Figma', label: 'Examples Library file', url: 'https://www.figma.com/design/Dstm0NZGHd03nkduvbRPA1/New-app-container-added' };
const ZERTO_FILE = { app: 'Figma', label: 'Zerto: Relevant screens file', url: 'https://www.figma.com/design/IGTUVgZo9ShciId0LhuGCz/Zerto---Relevant-screens' };

export const sourceUrl = item => `${item.source.url}?node-id=${item.node}`;
export const imageUrl = id => `${import.meta.env.BASE_URL}examples/${id}.png`;
export const thumbUrl = id => `${import.meta.env.BASE_URL}examples/thumbs/${id}.jpg`;

export const pageTypes = [
  { slug: 'home', label: 'Home pages', singular: 'Home page', description: 'Landing pages that orient the user and offer routes into the product.' },
  { slug: 'dashboard', label: 'Dashboards', singular: 'Dashboard', description: 'At-a-glance summaries of status, health and activity.' },
  { slug: 'navigation-hub', label: 'Navigation hubs', singular: 'Navigation hub', description: 'Way-finding pages that present the available options so the user can compare and choose a next step.' },
  { slug: 'catalog', label: 'Catalogs', singular: 'Catalog', description: 'Browsable sets of services, tools or models. The planning board has not yet settled whether these are navigation hubs or data collections.' },
  { slug: 'data-collection', label: 'Data collections', singular: 'Data collection', description: 'Collections of records shown as tables or lists, with ways to find and act on records individually or in batches.' },
  { slug: 'record-detail', label: 'Record details', singular: 'Record detail', description: 'A single record with its attributes, relationships and actions.' },
  { slug: 'list-detail', label: 'List details', singular: 'List detail', description: 'A list of records beside the detail of the selected one, so the user can move between records without leaving the page.' },
  { slug: 'wizard', label: 'Wizards', singular: 'Wizard step', description: 'Steps of a guided, multi-step task.' },
];

export const compositionGroups = [
  {
    label: 'Data display',
    items: [
      { slug: 'table', cover: 'pcai-notebook-servers', label: 'Table', description: 'Records in rows and columns.' },
      { slug: 'list', cover: 'pcai-settings-tools', label: 'List', description: 'Records or items stacked in a single column.' },
      { slug: 'card-grid', cover: 'dscc-welcome-hub', label: 'Card grid', description: 'Options or items presented as a grid of cards.' },
      { slug: 'name-value-list', cover: 'glp-workspace-details', label: 'Name-value list', description: 'Attributes of a record shown as label and value pairs.' },
      { slug: 'summary-metrics', cover: 'opsramp-account-details', label: 'Summary metrics', description: 'Headline counts or KPIs that summarize the content below.' },
      { slug: 'charts-meters', cover: 'dscc-file-storage-dashboard', label: 'Charts & meters', description: 'Values shown as charts, meters or progress bars.' },
      { slug: 'timeline', cover: 'opsramp-resource-detail', label: 'Timeline', description: 'Events or states plotted over time.' },
      { slug: 'tree', cover: 'zerto-file-restore-step-4', label: 'Tree', description: 'A hierarchy of items that expand and collapse, such as folders and files.' },
    ],
  },
  {
    label: 'Controls',
    items: [
      { slug: 'search', cover: 'glp-services-catalog', label: 'Search', description: 'A search field scoped to the content on the page.' },
      { slug: 'filter', cover: 'opsramp-kubernetes-resources', label: 'Filter', description: 'Controls that narrow the content shown.' },
      { slug: 'tabs', cover: 'pcai-resource-management', label: 'Tabs', description: 'Tabs that switch between sections of a page.' },
      { slug: 'view-toggle', cover: 'dscc-storage-summary', label: 'View toggle', description: 'A toggle between views of the same data.' },
      { slug: 'row-selection', cover: 'dscc-storage-capacity', label: 'Row selection', description: 'Checkboxes for selecting records to act on in bulk.' },
      { slug: 'actions-menu', cover: 'glp-nhi-detail', label: 'Actions menu', description: 'A menu of actions for the page or for a single record.' },
      { slug: 'pagination', cover: 'glp-non-human-identities', label: 'Pagination', description: 'Controls for moving through pages of records.' },
      { slug: 'form', cover: 'zerto-file-restore-step-3', label: 'Form', description: 'Inputs for choosing or entering values, with an action to submit them.' },
    ],
  },
  {
    label: 'Navigation',
    items: [
      { slug: 'side-navigation', cover: 'pcai-tools-frameworks', label: 'Side navigation', description: 'Persistent product navigation down the side of the page.' },
      { slug: 'local-navigation', cover: 'glp-my-services', label: 'Local navigation', description: 'Navigation within one area of the product, beside the content.' },
      { slug: 'back-link', cover: 'glp-iam-hub', label: 'Back link', description: 'A link back to the parent page.' },
      { slug: 'stepper', cover: 'zerto-file-restore-step-2', label: 'Stepper', description: 'The steps of a task, showing which are done and which is current.' },
    ],
  },
  {
    label: 'Feedback',
    items: [
      { slug: 'banner', cover: 'glp-home', label: 'Banner', description: 'A page-level or inline notification.' },
      { slug: 'status-indicator', cover: 'pcai-model-catalog', label: 'Status indicator', description: 'An icon, color or label that conveys the state of a record.' },
      { slug: 'empty-state', cover: 'zerto-monitoring-tasks', label: 'Empty state', description: 'What a page or section shows when there is no data.' },
    ],
  },
  {
    label: 'Overlays',
    items: [
      { slug: 'modal', cover: 'zerto-file-restore-step-1', label: 'Modal dialog', description: 'Content shown over the page that must be dealt with before returning to it.' },
    ],
  },
];
export const compositions = compositionGroups.flatMap(group => group.items);
export const getComposition = slug => compositions.find(item => item.slug === slug);

const GLP = 'HPE GreenLake Platform';
const DSCC = 'Data Services Cloud Console';
const PCAI = 'HPE Private Cloud AI';
const OPSRAMP = 'OpsRamp';
const ZERTO = 'Zerto';
const COCKPIT = 'Sales Cockpit';
const MORPHEUS = 'HPE Morpheus Enterprise';
const VME = 'HPE Morpheus VM Essentials';
export const CONCEPT = 'Concept';
// Not a product: examples made by the design system team to show good use of its components and styles.
export const DESIGN_SYSTEM = 'HPE Design System';

const defaults = {
  captureType: 'Product screenshot',
  captured: 'Not recorded',
  guidanceStatus: 'Observed',
  contentReview: 'Pending',
  redaction: null,
  // Compositions that sit inside a card or panel on this screen.
  contained: [],
  source: BOARD,
};

const designSystemDefaults = {
  product: DESIGN_SYSTEM,
  designSystem: true,
  captureType: 'Design example',
  captured: '4 Dec 2026',
  guidanceStatus: 'Recommended',
  contentReview: 'Not needed: placeholder content',
  source: DS_FILE,
};

const REDACTED = 'Names, email addresses and identifiers replaced with placeholders';

export const examples = [
  {
    id: 'glp-home', node: '698-19890', title: 'Home', product: GLP, area: 'Home', pageType: 'home',
    task: 'Get started, return to a recent service and check workspace status.',
    compositions: ['card-grid', 'table', 'list', 'summary-metrics', 'charts-meters', 'tabs', 'banner', 'empty-state'], contained: ['charts-meters', 'summary-metrics', 'list', 'empty-state'],
  },
  {
    id: 'dscc-file-storage-dashboard', node: '1356-28447', title: 'File Storage dashboard', product: DSCC, area: 'File Storage', pageType: 'dashboard',
    task: 'Monitor file share capacity, protection, performance and open issues.',
    compositions: ['summary-metrics', 'charts-meters', 'list', 'filter'], contained: ['summary-metrics', 'charts-meters', 'list'],
  },
  {
    id: 'glp-iam-hub', node: '1281-25005', title: 'Identity & access management', product: GLP, area: 'Manage workspace', pageType: 'navigation-hub',
    task: 'Choose an identity and access task to carry out.',
    compositions: ['card-grid', 'back-link'], captureType: 'Design mockup',
  },
  {
    id: 'dscc-welcome-hub', node: '698-19968', title: 'Welcome to Data Services Cloud Console', product: DSCC, area: 'Home', pageType: 'navigation-hub',
    task: 'Choose a data service to launch.',
    compositions: ['card-grid'], captureType: 'Design mockup',
  },
  {
    id: 'opsramp-account-details', node: '698-20002', title: 'Account Details', product: OPSRAMP, area: 'Setup', pageType: 'navigation-hub',
    task: 'Choose an account setup area to manage.',
    compositions: ['card-grid', 'summary-metrics'], contained: ['summary-metrics'], captured: '5 Nov 2025',
  },
  {
    id: 'pcai-tools-frameworks', node: '698-20003', title: 'Tools & Frameworks', product: PCAI, area: 'AI Essentials', pageType: 'catalog',
    task: 'Find and open an installed tool or framework.',
    compositions: ['card-grid', 'search', 'filter', 'status-indicator', 'side-navigation', 'banner'], redaction: REDACTED,
  },
  {
    id: 'pcai-model-catalog', node: '698-20004', title: 'Model Catalog', product: PCAI, area: 'AI Essentials', pageType: 'catalog',
    task: 'Browse models by provider and deploy one.',
    compositions: ['card-grid', 'search', 'filter', 'status-indicator', 'side-navigation', 'banner'], redaction: REDACTED,
  },
  {
    id: 'glp-services-catalog', node: '1212-22612', title: 'Services catalog', product: GLP, area: 'Services', pageType: 'catalog',
    task: 'Discover available cloud services by category.',
    compositions: ['card-grid', 'search', 'filter', 'local-navigation', 'banner'],
  },
  {
    id: 'glp-my-services', node: '1356-28442', title: 'My services', product: GLP, area: 'Services', pageType: 'catalog',
    task: 'Launch a service that is already available to the workspace.',
    compositions: ['card-grid', 'filter', 'local-navigation'],
  },
  {
    id: 'glp-non-human-identities', node: '1281-24998', title: 'Non-human identities', product: GLP, area: 'Identity & access management', pageType: 'data-collection',
    task: 'Find an API client or agent identity, or create a new one.',
    compositions: ['table', 'search', 'filter', 'view-toggle', 'pagination', 'back-link'], contained: ['table', 'search', 'filter', 'pagination'], captureType: 'Design mockup',
  },
  {
    id: 'dscc-storage-summary', node: '1277-22606', title: 'Storage: summary view', product: DSCC, area: 'Block Storage', pageType: 'data-collection',
    task: 'Find volumes and volume sets and act on them.',
    compositions: ['table', 'search', 'filter', 'view-toggle', 'row-selection', 'actions-menu', 'pagination', 'status-indicator'], contained: ['table', 'search', 'filter', 'view-toggle', 'pagination'], captureType: 'Design mockup',
  },
  {
    id: 'dscc-storage-capacity', node: '1313-29431', title: 'Storage: capacity view', product: DSCC, area: 'Block Storage', pageType: 'data-collection',
    task: 'Compare capacity utilization across volumes.',
    compositions: ['table', 'search', 'filter', 'view-toggle', 'row-selection', 'charts-meters', 'pagination', 'status-indicator'], contained: ['table', 'search', 'filter', 'view-toggle', 'pagination'], captureType: 'Design mockup',
  },
  {
    id: 'opsramp-kubernetes-resources', node: '698-19942', title: 'Kubernetes resources', product: OPSRAMP, area: 'Infrastructure', pageType: 'data-collection',
    task: 'Find a Kubernetes resource and check its availability.',
    compositions: ['table', 'summary-metrics', 'filter', 'row-selection', 'pagination', 'status-indicator', 'local-navigation'], contained: ['table', 'summary-metrics', 'filter'], captured: '5 Nov 2025',
  },
  {
    id: 'pcai-notebook-servers', node: '1207-22584', title: 'Notebook Servers', product: PCAI, area: 'AI Essentials', pageType: 'data-collection',
    task: 'Manage notebook servers across projects.',
    compositions: ['table', 'search', 'filter', 'row-selection', 'actions-menu', 'side-navigation', 'banner'], contained: ['table', 'search', 'filter'], redaction: REDACTED,
  },
  {
    id: 'pcai-resource-management', node: '1207-22585', title: 'Resource Management', product: PCAI, area: 'AI Essentials', pageType: 'data-collection',
    task: 'Set framework priority and idle time thresholds.',
    compositions: ['table', 'tabs', 'actions-menu', 'side-navigation', 'banner'], contained: ['table'], redaction: REDACTED,
  },
  {
    id: 'pcai-settings-tools', node: '698-19939', title: 'Settings: Tools & Frameworks', product: PCAI, area: 'AI Essentials', pageType: 'data-collection',
    task: 'Review installed tools with their version and status.',
    compositions: ['list', 'tabs', 'search', 'filter', 'actions-menu', 'status-indicator', 'side-navigation', 'banner'], redaction: REDACTED,
  },
  {
    id: 'glp-users', node: '1245-24319', title: 'Users', product: GLP, area: 'Identity & access management', pageType: 'data-collection',
    task: 'Find a workspace user and manage their access.',
    compositions: ['table', 'summary-metrics', 'search', 'row-selection', 'actions-menu', 'back-link', 'banner', 'status-indicator'], contained: ['summary-metrics'], redaction: REDACTED,
  },
  {
    id: 'glp-service-subscriptions', node: '1356-28420', title: 'Service subscriptions', product: GLP, area: 'Services', pageType: 'data-collection',
    task: 'Track service subscriptions and upcoming expirations.',
    compositions: ['table', 'summary-metrics', 'search', 'filter', 'row-selection', 'local-navigation'], contained: ['summary-metrics'], redaction: REDACTED,
  },
  {
    id: 'pcai-audit-logs', node: '698-19938', title: 'Audit Logs', product: PCAI, area: 'AI Essentials', pageType: 'data-collection',
    task: 'Review recent user and system activity.',
    compositions: ['table', 'search', 'filter', 'pagination', 'status-indicator', 'side-navigation', 'banner'], contained: ['table', 'search', 'filter'], redaction: REDACTED,
  },
  {
    id: 'glp-nhi-detail', node: '698-19880', title: 'Non-human identity detail', product: GLP, area: 'Identity & access management', pageType: 'record-detail',
    task: "Review an identity's credentials and role assignments.",
    compositions: ['name-value-list', 'table', 'actions-menu', 'banner', 'back-link'], contained: ['name-value-list', 'table', 'banner'], captureType: 'Design mockup',
  },
  {
    id: 'glp-workspace-details', node: '1245-22771', title: 'Workspace details', product: GLP, area: 'Manage workspace', pageType: 'record-detail',
    task: "Review and edit a workspace's name, address and contact details.",
    compositions: ['name-value-list', 'local-navigation', 'back-link', 'banner'],
  },
  {
    id: 'opsramp-resource-detail', node: '1252-24359', title: 'Infrastructure resource detail', product: OPSRAMP, area: 'Infrastructure', pageType: 'record-detail',
    task: "Check a resource's attributes, availability and open alerts.",
    compositions: ['name-value-list', 'table', 'summary-metrics', 'timeline', 'tabs', 'status-indicator'], contained: ['name-value-list', 'table', 'timeline'], captured: '5 Nov 2025',
  },
  {
    id: 'glp-user-detail', node: '1245-24326', title: 'User detail', product: GLP, area: 'Identity & access management', pageType: 'record-detail',
    task: "Review a user's details and manage their role assignments.",
    compositions: ['name-value-list', 'table', 'actions-menu', 'back-link', 'banner'], redaction: REDACTED,
  },
  {
    id: 'glp-resource-restriction-policy', node: '1245-24337', title: 'Resource restriction policy detail', product: GLP, area: 'Identity & access management', pageType: 'record-detail',
    task: "Review a policy's details, resources and role assignments.",
    compositions: ['name-value-list', 'list', 'search', 'back-link', 'banner'], redaction: REDACTED,
  },
  {
    id: 'glp-device-subscription-detail', node: '1358-29460', title: 'Device subscription detail', product: GLP, area: 'Devices', pageType: 'record-detail',
    task: "Review a device subscription's terms, order details and devices.",
    compositions: ['name-value-list', 'empty-state', 'back-link'], redaction: REDACTED,
  },
  {
    id: 'pcai-model-endpoint-detail', node: '1252-24360', title: 'Model endpoint detail', product: PCAI, area: 'AI Essentials', pageType: 'record-detail',
    task: "Review a model endpoint's configuration and who can access it.",
    compositions: ['name-value-list', 'table', 'actions-menu', 'status-indicator', 'side-navigation', 'banner', 'back-link'], contained: ['name-value-list', 'table'], redaction: REDACTED,
  },
  {
    id: 'zerto-dashboard', node: '1-2', title: 'Dashboard', product: ZERTO, area: 'Dashboard', pageType: 'dashboard',
    task: 'Monitor protection health, performance and active alerts across sites.',
    compositions: ['summary-metrics', 'charts-meters', 'table', 'side-navigation'], contained: ['summary-metrics', 'charts-meters', 'table'], source: ZERTO_FILE, captured: '22 Jan 2026',
  },
  {
    id: 'zerto-reports', node: '1-12', title: 'Reports: VPG performance', product: ZERTO, area: 'Reports', pageType: 'dashboard',
    task: 'Review RPO, IOPS, throughput and WAN traffic for a protection group.',
    compositions: ['charts-meters', 'filter', 'side-navigation'], contained: ['charts-meters'], source: ZERTO_FILE, captured: '22 Jan 2026',
  },
  {
    id: 'zerto-reports-protection-over-time', node: '1-13', title: 'Reports: protection over time', product: ZERTO, area: 'Reports', pageType: 'dashboard',
    task: 'Compare protected data and VM counts across sites over time.',
    compositions: ['charts-meters', 'table', 'filter', 'side-navigation'], contained: ['charts-meters', 'table'], source: ZERTO_FILE, captured: '22 Jan 2026',
  },
  {
    id: 'zerto-vpgs', node: '1-17', title: 'VPGs', product: ZERTO, area: 'VPGs', pageType: 'data-collection',
    task: 'Find a virtual protection group and check its protection status.',
    compositions: ['table', 'search', 'filter', 'row-selection', 'actions-menu', 'status-indicator', 'side-navigation'], contained: ['table', 'search', 'filter'], source: ZERTO_FILE, captured: '22 Jan 2026',
  },
  {
    id: 'zerto-vms', node: '1-16', title: 'VMs', product: ZERTO, area: 'VMs', pageType: 'data-collection',
    task: 'Find a protected VM and check its protection status.',
    compositions: ['table', 'search', 'filter', 'row-selection', 'actions-menu', 'status-indicator', 'side-navigation'], contained: ['table', 'search', 'filter'], source: ZERTO_FILE, captured: '22 Jan 2026',
  },
  {
    id: 'zerto-monitoring-alerts', node: '1-9', title: 'Monitoring: alerts', product: ZERTO, area: 'Monitoring', pageType: 'data-collection',
    task: 'Review and acknowledge active alerts.',
    compositions: ['table', 'tabs', 'summary-metrics', 'search', 'filter', 'row-selection', 'status-indicator', 'side-navigation'], contained: ['table', 'search', 'filter'], source: ZERTO_FILE, captured: '22 Jan 2026',
  },
  {
    id: 'zerto-monitoring-events', node: '1-10', title: 'Monitoring: events', product: ZERTO, area: 'Monitoring', pageType: 'data-collection',
    task: 'Review recent events by type and date.',
    compositions: ['table', 'tabs', 'summary-metrics', 'search', 'filter', 'side-navigation'], contained: ['table', 'search', 'filter'], source: ZERTO_FILE, captured: '22 Jan 2026',
  },
  {
    id: 'zerto-monitoring-tasks', node: '1-11', title: 'Monitoring: tasks', product: ZERTO, area: 'Monitoring', pageType: 'data-collection',
    task: 'Track running and completed tasks.',
    compositions: ['table', 'tabs', 'summary-metrics', 'search', 'filter', 'empty-state', 'side-navigation'], contained: ['table', 'search', 'filter', 'empty-state'], source: ZERTO_FILE, captured: '22 Jan 2026',
  },
  {
    id: 'zerto-extended-journal', node: '1-3', title: 'Extended Journal', product: ZERTO, area: 'Extended Journal', pageType: 'data-collection',
    task: 'Review protection groups that keep an extended journal copy.',
    compositions: ['search', 'filter', 'actions-menu', 'banner', 'empty-state', 'side-navigation'], contained: ['search', 'filter', 'banner', 'empty-state'], source: ZERTO_FILE, captured: '22 Jan 2026',
  },
  {
    id: 'zerto-setup', node: '1-14', title: 'Setup: VRAs', product: ZERTO, area: 'Setup', pageType: 'data-collection',
    task: 'Review hosts and install or manage replication appliances.',
    compositions: ['table', 'tabs', 'summary-metrics', 'search', 'filter', 'row-selection', 'actions-menu', 'status-indicator', 'side-navigation'], contained: ['table', 'search', 'filter'], source: ZERTO_FILE, captured: '22 Jan 2026',
  },
  {
    id: 'zerto-setup-vra-details', node: '1-15', title: 'VRA detail', product: ZERTO, area: 'Setup', pageType: 'record-detail',
    task: "Check a replication appliance's status, resource usage and recent activity.",
    compositions: ['summary-metrics', 'charts-meters', 'actions-menu', 'status-indicator', 'empty-state', 'side-navigation'], contained: ['charts-meters', 'empty-state'], source: ZERTO_FILE, captured: '22 Jan 2026',
  },
  {
    id: 'zerto-file-restore-step-1', node: '1-4', title: 'File restore: select VM', product: ZERTO, area: 'Restore', pageType: 'wizard',
    task: 'Choose the VM that holds the files to restore.',
    compositions: ['modal', 'stepper', 'table', 'search', 'banner'], source: ZERTO_FILE, captured: '22 Jan 2026',
  },
  {
    id: 'zerto-file-restore-step-2', node: '1-5', title: 'File restore: select point in time', product: ZERTO, area: 'Restore', pageType: 'wizard',
    task: 'Choose the point in time to restore from.',
    compositions: ['modal', 'stepper', 'table', 'search', 'filter'], source: ZERTO_FILE, captured: '22 Jan 2026',
  },
  {
    id: 'zerto-file-restore-step-3', node: '1-6', title: 'File restore: browse files', product: ZERTO, area: 'Restore', pageType: 'wizard',
    task: 'Browse the mounted volumes and choose where to restore to.',
    compositions: ['modal', 'stepper', 'tree', 'name-value-list', 'form'], source: ZERTO_FILE, captured: '22 Jan 2026',
  },
  {
    id: 'zerto-file-restore-step-4', node: '1-7', title: 'File restore: select files', product: ZERTO, area: 'Restore', pageType: 'wizard',
    task: 'Select the files and folders to restore.',
    compositions: ['modal', 'stepper', 'tree', 'row-selection', 'name-value-list', 'form'], source: ZERTO_FILE, captured: '22 Jan 2026',
  },
  {
    id: 'zerto-file-restore-step-4-alert', node: '1-8', title: 'File restore: unmount warning', product: ZERTO, area: 'Restore', pageType: 'wizard',
    task: 'Acknowledge a warning before the restore continues.',
    compositions: ['modal', 'stepper', 'tree'], source: ZERTO_FILE, captured: '22 Jan 2026',
  },
  {
    id: 'sales-cockpit-dashboard', node: '11-3', title: 'Portfolio overview', product: COCKPIT, area: 'Account & User Insights', pageType: 'dashboard',
    task: 'See which accounts need attention today and why.',
    compositions: ['banner', 'summary-metrics', 'list', 'table', 'charts-meters', 'status-indicator', 'tabs'], contained: ['summary-metrics', 'list', 'table'], source: COCKPIT_FILE, captureType: 'Prototype', redaction: 'Customer names, email addresses and identifiers replaced with placeholders, and data notes cropped off',
  },
  {
    id: 'sales-cockpit-accounts', node: '251-17830', title: 'Portfolio accounts: user engagement', product: COCKPIT, area: 'Account & User Insights', pageType: 'data-collection',
    task: 'Compare user engagement across the accounts in a portfolio.',
    compositions: ['banner', 'summary-metrics', 'charts-meters', 'table', 'status-indicator', 'tabs'], contained: ['summary-metrics', 'charts-meters', 'table'], source: COCKPIT_FILE, captureType: 'Prototype', redaction: 'Customer names, email addresses and identifiers replaced with placeholders, and data notes cropped off',
  },
  {
    id: 'sales-cockpit-detail-summary', node: '65-89843', title: 'Account detail: summary', product: COCKPIT, area: 'Account & User Insights', pageType: 'record-detail',
    task: "Understand an account's health and what it should do next.",
    compositions: ['tabs', 'banner', 'summary-metrics', 'list', 'table', 'charts-meters', 'status-indicator'], contained: ['summary-metrics', 'list', 'table', 'charts-meters'], source: COCKPIT_FILE, captureType: 'Prototype', redaction: 'Customer names, email addresses and identifiers replaced with placeholders, and data notes cropped off',
  },
  {
    id: 'sales-cockpit-detail-user-engagement', node: '85-108556', title: 'Account detail: user engagement', product: COCKPIT, area: 'Account & User Insights', pageType: 'record-detail',
    task: "See how actively an account's users sign in and who the most active are.",
    compositions: ['tabs', 'summary-metrics', 'charts-meters', 'table', 'status-indicator'], contained: ['summary-metrics', 'charts-meters', 'table'], source: COCKPIT_FILE, captureType: 'Prototype', redaction: 'Customer names, email addresses and identifiers replaced with placeholders, and data notes cropped off',
  },
  {
    id: 'sales-cockpit-detail-adoption', node: '94-39833', title: 'Account detail: adoption', product: COCKPIT, area: 'Account & User Insights', pageType: 'record-detail',
    task: 'Check how much of what an account bought is in use.',
    compositions: ['tabs', 'table', 'charts-meters', 'status-indicator'], contained: ['table', 'charts-meters'], source: COCKPIT_FILE, captureType: 'Prototype', redaction: 'Customer names, email addresses and identifiers replaced with placeholders, and data notes cropped off',
  },
  {
    id: 'sales-cockpit-detail-configuration', node: '106-53380', title: 'Account detail: configuration', product: COCKPIT, area: 'Account & User Insights', pageType: 'record-detail',
    task: "Check an account's security and workspace configuration.",
    compositions: ['tabs', 'name-value-list', 'status-indicator'], contained: ['name-value-list'], source: COCKPIT_FILE, captureType: 'Prototype', redaction: 'Customer names, email addresses and identifiers replaced with placeholders, and data notes cropped off',
  },
  {
    id: 'sales-cockpit-detail-subscriptions', node: '94-49831', title: 'Account detail: subscriptions', product: COCKPIT, area: 'Account & User Insights', pageType: 'record-detail',
    task: "Review an account's subscriptions and when they end.",
    compositions: ['tabs', 'table'], contained: ['table'], source: COCKPIT_FILE, captureType: 'Prototype', redaction: 'Customer names, email addresses and identifiers replaced with placeholders, and data notes cropped off',
  },
  {
    id: 'opsramp-observability-dashboard', node: '362-3092', title: 'Cloud-native observability dashboard', product: OPSRAMP, area: 'Dashboards', pageType: 'dashboard',
    task: 'Monitor the health, tickets and latency of a monitored application.',
    compositions: ['summary-metrics', 'charts-meters', 'table', 'status-indicator', 'list'], contained: ['summary-metrics', 'charts-meters', 'table', 'list'], source: CAMPAIGN_FILE,
  },
  {
    id: 'morpheus-enterprise-dashboard', node: '375-3092', title: 'Operations dashboard', product: MORPHEUS, area: 'Operations', pageType: 'dashboard',
    task: 'Check environment size, system status, favorites and alarms.',
    compositions: ['tabs', 'summary-metrics', 'table', 'status-indicator', 'charts-meters', 'search'], contained: ['summary-metrics', 'table', 'status-indicator', 'charts-meters'], source: CAMPAIGN_FILE, redaction: 'User name and photo replaced with placeholders',
  },
  {
    id: 'morpheus-essentials-dashboard', node: '375-3093', title: 'Operations dashboard', product: VME, area: 'Operations', pageType: 'dashboard',
    task: 'Check environment size, system status and favorites.',
    compositions: ['tabs', 'summary-metrics', 'table', 'status-indicator', 'charts-meters', 'search'], contained: ['summary-metrics', 'table', 'status-indicator', 'charts-meters'], source: CAMPAIGN_FILE,
  },
  {
    id: 'glp-home-copilot', node: '375-3094', title: 'Home with GreenLake Copilot', product: GLP, area: 'Home', pageType: 'home',
    task: 'Return to a recent service and ask the assistant about devices.',
    compositions: ['card-grid', 'list', 'summary-metrics', 'charts-meters', 'search'], contained: ['summary-metrics', 'charts-meters'], source: CAMPAIGN_FILE, redaction: 'User name, device MAC addresses and serial numbers replaced with placeholders',
  },
  {
    id: 'concept-opsramp-dashboard', node: '40-217', title: 'Concept: cloud-native observability dashboard', product: OPSRAMP, area: 'Dashboards', pageType: 'dashboard',
    task: 'Monitor the health, tickets and latency of a monitored application.',
    compositions: ['summary-metrics', 'charts-meters', 'table', 'status-indicator', 'list', 'local-navigation'], contained: ['summary-metrics', 'charts-meters', 'table', 'list'], source: CAMPAIGN_FILE, captureType: CONCEPT,
  },
  {
    id: 'concept-opsramp-vm-dashboard-greenlake', node: '2-5528', title: 'Concept: virtual machines dashboard in the GreenLake shell', product: OPSRAMP, area: 'Dashboards', pageType: 'dashboard',
    task: 'Compare network usage and datastore availability across virtual machines.',
    compositions: ['charts-meters', 'table', 'tabs', 'search', 'back-link'], contained: ['charts-meters', 'table'], source: CAMPAIGN_FILE, captureType: CONCEPT,
  },
  {
    id: 'concept-morpheus-enterprise-dashboard', node: '43-772', title: 'Concept: operations dashboard', product: MORPHEUS, area: 'Operations', pageType: 'dashboard',
    task: 'Check executions, instance status, environment size and system status.',
    compositions: ['tabs', 'local-navigation', 'summary-metrics', 'charts-meters', 'name-value-list', 'table', 'status-indicator', 'search'], contained: ['summary-metrics', 'charts-meters', 'name-value-list', 'table', 'status-indicator'], source: CAMPAIGN_FILE, captureType: CONCEPT,
  },
  {
    id: 'concept-morpheus-dashboard-greenlake', node: '2-5072', title: 'Concept: operations dashboard in the GreenLake shell', product: MORPHEUS, area: 'Operations', pageType: 'dashboard',
    task: 'Check executions, monitoring, environment size and instance status.',
    compositions: ['tabs', 'summary-metrics', 'charts-meters', 'table', 'search', 'back-link'], contained: ['summary-metrics', 'charts-meters', 'table'], source: CAMPAIGN_FILE, captureType: CONCEPT,
  },
  {
    id: 'concept-morpheus-essentials-dashboard', node: '56-339', title: 'Concept: operations dashboard', product: VME, area: 'Operations', pageType: 'dashboard',
    task: 'Check instance status, environment size, system status and favorites.',
    compositions: ['tabs', 'local-navigation', 'summary-metrics', 'charts-meters', 'name-value-list', 'table', 'status-indicator', 'search'], contained: ['charts-meters', 'name-value-list', 'table', 'status-indicator'], source: CAMPAIGN_FILE, captureType: CONCEPT,
  },
  {
    id: 'concept-glp-home-copilot', node: '322-3075', title: 'Concept: home with GreenLake Copilot', product: GLP, area: 'Home', pageType: 'home',
    task: 'Return to a recent service and ask the assistant about devices.',
    compositions: ['card-grid', 'list', 'summary-metrics', 'charts-meters', 'search'], contained: ['summary-metrics', 'charts-meters', 'list'], source: CAMPAIGN_FILE, captureType: CONCEPT, redaction: 'Device MAC addresses and serial numbers replaced with placeholders',
  },
  {
    id: 'concept-glp-workspace-home', node: '1-3335', title: 'Concept: workspace home', product: GLP, area: 'Home', pageType: 'home',
    task: 'See services, devices, capacity, locations and platform status for a workspace.',
    compositions: ['list', 'summary-metrics', 'charts-meters', 'status-indicator', 'search'], contained: ['list', 'summary-metrics', 'charts-meters', 'status-indicator'], source: CAMPAIGN_FILE, captureType: CONCEPT,
  },
  {
    id: 'concept-glp-workspace-home-dark', node: '1-4081', title: 'Concept: workspace home, dark theme', product: GLP, area: 'Home', pageType: 'home',
    task: 'See services, devices, capacity, locations and platform status for a workspace.',
    compositions: ['list', 'summary-metrics', 'charts-meters', 'status-indicator', 'search'], contained: ['list', 'summary-metrics', 'charts-meters', 'status-indicator'], source: CAMPAIGN_FILE, captureType: CONCEPT,
  },
  {
    id: 'concept-zerto-dashboard-greenlake', node: '298-4102', title: 'Concept: dashboard in the GreenLake shell', product: ZERTO, area: 'Dashboard', pageType: 'dashboard',
    task: 'Check protection health, throughput, alerts and running tasks.',
    compositions: ['side-navigation', 'summary-metrics', 'charts-meters', 'table', 'status-indicator', 'banner', 'search'], contained: ['summary-metrics', 'charts-meters'], source: CAMPAIGN_FILE, captureType: CONCEPT,
  },
  {
    id: 'concept-zerto-dashboard-side-nav', node: '290-6040', title: 'Concept: dashboard with side navigation', product: ZERTO, area: 'Dashboard', pageType: 'dashboard',
    task: 'Check protection health, throughput, alerts and running tasks.',
    compositions: ['side-navigation', 'summary-metrics', 'charts-meters', 'table', 'status-indicator', 'banner'], contained: ['summary-metrics', 'charts-meters', 'table', 'banner'], source: CAMPAIGN_FILE, captureType: CONCEPT,
  },
  {
    id: 'concept-zerto-dashboard-top-nav', node: '298-3244', title: 'Concept: dashboard with top navigation', product: ZERTO, area: 'Dashboard', pageType: 'dashboard',
    task: 'Check protection health, throughput, alerts and running tasks.',
    compositions: ['local-navigation', 'summary-metrics', 'charts-meters', 'table', 'status-indicator', 'search'], contained: ['summary-metrics', 'charts-meters', 'table'], source: CAMPAIGN_FILE, captureType: CONCEPT,
  },
  {
    id: 'concept-zerto-vpgs', node: '290-6514', title: 'Concept: VPGs', product: ZERTO, area: 'VPGs', pageType: 'data-collection',
    task: 'Find a virtual protection group and check its status.',
    compositions: ['side-navigation', 'table', 'search', 'filter', 'row-selection', 'actions-menu', 'status-indicator', 'charts-meters'], contained: ['table', 'search', 'filter'], source: CAMPAIGN_FILE, captureType: CONCEPT,
  },
  {
    id: 'ds-dashboard', node: '2635-97614', title: 'Dashboard', area: 'Home', pageType: 'dashboard',
    task: 'Check health, costs and items that need attention, then discover services.',
    compositions: ['summary-metrics', 'charts-meters', 'card-grid', 'tabs', 'status-indicator', 'side-navigation'], contained: ['summary-metrics', 'charts-meters', 'status-indicator'],
    ...designSystemDefaults,
  },
  {
    id: 'ds-data-collection-charts', node: '2937-79681', title: 'Data collection: detailed charts on', area: 'Devices', pageType: 'data-collection',
    task: 'Review power, energy and carbon charts above a table of devices.',
    compositions: ['table', 'summary-metrics', 'charts-meters', 'tabs', 'search', 'filter', 'view-toggle', 'row-selection', 'actions-menu', 'pagination', 'status-indicator', 'side-navigation'], contained: ['summary-metrics', 'charts-meters'],
    ...designSystemDefaults,
  },
  {
    id: 'ds-data-collection', node: '2937-77264', title: 'Data collection: detailed charts off', area: 'Devices', pageType: 'data-collection',
    task: 'Keep the summary cards compact so the table of devices sits higher on the page.',
    compositions: ['table', 'summary-metrics', 'tabs', 'search', 'filter', 'view-toggle', 'row-selection', 'actions-menu', 'pagination', 'status-indicator', 'side-navigation'], contained: ['summary-metrics'],
    ...designSystemDefaults,
  },
  {
    id: 'ds-record-detail', node: '2701-330211', title: 'Record detail with context pane', area: 'Device subscriptions', pageType: 'record-detail',
    task: "Review a subscription and its devices with the app shell's context pane open beside the page.",
    compositions: ['summary-metrics', 'list', 'tabs', 'search', 'filter', 'actions-menu', 'pagination', 'status-indicator', 'back-link', 'side-navigation'], contained: ['summary-metrics'],
    ...designSystemDefaults,
  },
  {
    id: 'ds-record-detail-1', node: '12386-10739', title: 'Record detail: details card with lists', area: 'Resource restriction policies', pageType: 'record-detail',
    task: "Review a policy's details, its resources and who is assigned to it.",
    compositions: ['name-value-list', 'list', 'back-link', 'side-navigation'], contained: ['name-value-list'],
    ...designSystemDefaults, source: DS_EXAMPLES_FILE,
  },
  {
    id: 'ds-record-detail-2', node: '12386-10865', title: 'Record detail: details card with status', area: 'Model endpoints', pageType: 'record-detail',
    task: "Check a model endpoint's status and configuration, then its resources and role assignments.",
    compositions: ['name-value-list', 'list', 'status-indicator', 'back-link', 'side-navigation'], contained: ['name-value-list', 'status-indicator'],
    ...designSystemDefaults, source: DS_EXAMPLES_FILE,
  },
  {
    id: 'ds-record-detail-3', node: '12386-10690', title: 'Record detail: editable details with table', area: 'Users', pageType: 'record-detail',
    task: "Review and edit a user's details and manage their role assignments.",
    compositions: ['name-value-list', 'table', 'back-link', 'side-navigation'], contained: ['name-value-list'],
    ...designSystemDefaults, source: DS_EXAMPLES_FILE,
  },
  {
    id: 'ds-navigation-hub-1', node: '21921-15912', title: 'Navigation hub: cards beside a summary', area: 'Manage workspace', pageType: 'navigation-hub',
    task: 'Choose a workspace management task, with the workspace identified alongside.',
    compositions: ['card-grid', 'name-value-list'],
    ...designSystemDefaults, source: DS_EXAMPLES_FILE,
  },
  {
    id: 'ds-navigation-hub-2', node: '21921-16174', title: 'Navigation hub: cards with back link', area: 'Identity & access management', pageType: 'navigation-hub',
    task: 'Choose an identity and access task to carry out.',
    compositions: ['card-grid', 'back-link'],
    ...designSystemDefaults, source: DS_EXAMPLES_FILE,
  },
  {
    id: 'ds-list-detail-1', node: '21718-36518', title: 'List detail: resources with status filter', area: 'Monitored resources', pageType: 'list-detail',
    task: 'Pick a monitored resource from the list and review its alerts, attributes and traits.',
    compositions: ['list', 'name-value-list', 'search', 'filter', 'tabs', 'status-indicator'], contained: ['list', 'search', 'filter', 'status-indicator'],
    ...designSystemDefaults, source: DS_LIBRARY_FILE,
  },
  {
    id: 'ds-list-detail-2', node: '21718-32781', title: 'List detail: servers with actions', area: 'Servers', pageType: 'list-detail',
    task: "Pick a server from the list, review its status and configuration, and act on it.",
    compositions: ['list', 'name-value-list', 'search', 'filter', 'tabs', 'actions-menu', 'status-indicator'], contained: ['list', 'search', 'filter', 'status-indicator'],
    ...designSystemDefaults, source: DS_LIBRARY_FILE,
  },
  {
    id: 'ds-list-detail-3', node: '21718-29354', title: 'List detail: team members', area: 'Team members', pageType: 'list-detail',
    task: "Pick a team member from the list, review their profile and access, and act on them.",
    compositions: ['list', 'name-value-list', 'search', 'filter', 'tabs', 'actions-menu'], contained: ['list', 'search', 'filter'],
    ...designSystemDefaults, source: DS_LIBRARY_FILE,
  },
  {
    id: 'ds-wizard-protect-group-1', node: '21556-976', title: 'Wizard: group', area: 'Protect virtual machine group', pageType: 'wizard',
    task: 'Name a protection group and choose the virtual machines it protects.',
    compositions: ['stepper', 'form'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-protect-group-2', node: '21556-989', title: 'Wizard: recovery', area: 'Protect virtual machine group', pageType: 'wizard',
    task: 'Choose where the group recovers to.',
    compositions: ['stepper', 'form'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-protect-group-3', node: '21556-1004', title: 'Wizard: policy', area: 'Protect virtual machine group', pageType: 'wizard',
    task: 'Set how far back the group can recover and when to be warned.',
    compositions: ['stepper', 'form'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-protect-group-4', node: '21556-1035', title: 'Wizard: review, submitting', area: 'Protect virtual machine group', pageType: 'wizard',
    task: 'Check every choice before protecting the group; the button shows the request is in progress.',
    compositions: ['stepper', 'name-value-list'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-protect-group-error', node: '21556-1110', title: 'Wizard: review, request failed', area: 'Protect virtual machine group', pageType: 'wizard',
    task: 'See why the group was not protected and what to do next.',
    compositions: ['stepper', 'name-value-list'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-protect-group-validation-1', node: '21556-1129', title: 'Wizard: group, validation errors', area: 'Protect virtual machine group', pageType: 'wizard',
    task: 'Fix a missing name and selection before moving on.',
    compositions: ['stepper', 'form'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-protect-group-validation-2', node: '21556-1142', title: 'Wizard: recovery, validation error', area: 'Protect virtual machine group', pageType: 'wizard',
    task: 'Choose a recovery site before moving on.',
    compositions: ['stepper', 'form'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-protect-group-validation-3', node: '21556-1157', title: 'Wizard: policy, validation error', area: 'Protect virtual machine group', pageType: 'wizard',
    task: 'Correct an invalid value before moving on.',
    compositions: ['stepper', 'form'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-network-policy-1', node: '21556-1191', title: 'Wizard with sub-steps: details', area: 'Create network policy', pageType: 'wizard',
    task: 'Name the policy and choose where it applies.',
    compositions: ['stepper', 'form'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-network-policy-2', node: '21556-1214', title: 'Wizard with sub-steps: inbound rule', area: 'Create network policy', pageType: 'wizard',
    task: 'Set the rule for traffic entering the workload.',
    compositions: ['stepper', 'form'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-network-policy-3', node: '21556-1237', title: 'Wizard with sub-steps: outbound rule', area: 'Create network policy', pageType: 'wizard',
    task: 'Set the rule for traffic the workload initiates.',
    compositions: ['stepper', 'form'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-network-policy-4', node: '21556-1259', title: 'Wizard with sub-steps: logging', area: 'Create network policy', pageType: 'wizard',
    task: 'Choose what to record and where to send it.',
    compositions: ['stepper', 'form'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-network-policy-5', node: '21556-1276', title: 'Wizard with sub-steps: enforcement', area: 'Create network policy', pageType: 'wizard',
    task: 'Decide whether the policy is enforced as soon as it is created.',
    compositions: ['stepper', 'form'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-network-policy-6', node: '21556-1323', title: 'Wizard with sub-steps: review', area: 'Create network policy', pageType: 'wizard',
    task: 'Check every choice before creating the policy.',
    compositions: ['stepper', 'name-value-list'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-network-policy-submitting', node: '21556-1370', title: 'Wizard with sub-steps: submitting', area: 'Create network policy', pageType: 'wizard',
    task: 'Wait while the policy is created; the button shows the request is in progress.',
    compositions: ['stepper', 'name-value-list'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-network-policy-error', node: '21556-1430', title: 'Wizard with sub-steps: request failed', area: 'Create network policy', pageType: 'wizard',
    task: 'See why the policy was not created and what to do next.',
    compositions: ['stepper', 'name-value-list'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-network-policy-validation-1', node: '21556-1449', title: 'Wizard with sub-steps: details, validation errors', area: 'Create network policy', pageType: 'wizard',
    task: 'Fix missing details before moving on.',
    compositions: ['stepper', 'form'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-network-policy-validation-2', node: '21556-1472', title: 'Wizard with sub-steps: inbound rule, validation errors', area: 'Create network policy', pageType: 'wizard',
    task: 'Correct an invalid address and port before moving on.',
    compositions: ['stepper', 'form'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-network-policy-validation-3', node: '21556-1495', title: 'Wizard with sub-steps: outbound rule, validation errors', area: 'Create network policy', pageType: 'wizard',
    task: 'Correct an invalid address and port before moving on.',
    compositions: ['stepper', 'form'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-network-policy-validation-4', node: '21556-1517', title: 'Wizard with sub-steps: logging, validation error', area: 'Create network policy', pageType: 'wizard',
    task: 'Correct an invalid retention period before moving on.',
    compositions: ['stepper', 'form'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
  {
    id: 'ds-wizard-network-policy-validation-5', node: '21556-1534', title: 'Wizard with sub-steps: enforcement, validation error', area: 'Create network policy', pageType: 'wizard',
    task: 'Correct an invalid email address before moving on.',
    compositions: ['stepper', 'form'],
    ...designSystemDefaults, source: DS_V2_FILE,
  },
].map(example => ({ ...defaults, ...example }));

// Screens that exist in a product, design file or prototype. Concepts and design system examples are left out of the analysis pages.
export const observed = examples.filter(example => example.captureType !== CONCEPT && !example.designSystem);

export const products = [...new Set(examples.filter(example => !example.designSystem).map(example => example.product))].sort();
// What the library can be browsed by: the products, then the design system's own examples.
export const browseProducts = [...products, DESIGN_SYSTEM];
export const productSlug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const getProduct = slug => browseProducts.find(name => productSlug(name) === slug);
// Link to the gallery with filters applied: { type, product, composition, inCard }.
export const galleryHref = filters => `#/examples?${new URLSearchParams(filters)}`;
export const getExample = id => examples.find(example => example.id === id);
export const examplesWith = slug => examples.filter(example => example.compositions.includes(slug));
export const getPageType = slug => pageTypes.find(type => type.slug === slug);

export const flows = [
  {
    id: 'flow-1', node: '698-19893', source: BOARD, title: 'Home to record detail', product: GLP,
    description: 'From the home page to a single record, through each of the prioritized page types.',
    steps: [
      { label: 'Home / welcome', example: 'glp-home' },
      { label: 'Navigation hub', example: 'glp-iam-hub' },
      { label: 'Data collection', example: 'glp-non-human-identities' },
      { label: 'Detail', example: 'glp-nhi-detail' },
    ],
  },
  {
    id: 'zerto-file-restore', wizard: true, node: '1-18', source: ZERTO_FILE, title: 'Restore files and folders', product: ZERTO,
    description: 'A three-step wizard for restoring files from a protected VM, shown in five screens and ending with a warning.',
    steps: [
      { label: 'Select VM', example: 'zerto-file-restore-step-1' },
      { label: 'Select point in time', example: 'zerto-file-restore-step-2' },
      { label: 'Browse files', example: 'zerto-file-restore-step-3' },
      { label: 'Select files', example: 'zerto-file-restore-step-4' },
      { label: 'Unmount warning', example: 'zerto-file-restore-step-4-alert' },
    ],
  },
  {
    id: 'ds-wizard-protect-group', wizard: true, node: '21556-949', source: DS_V2_FILE, title: 'Wizard: protect virtual machine group', product: DESIGN_SYSTEM,
    description: 'The design system wizard template: four steps with a horizontal stepper, ending in a review. The request can fail on the last step, and each step has a validation state.',
    steps: [
      { label: 'Group', example: 'ds-wizard-protect-group-1' },
      { label: 'Recovery', example: 'ds-wizard-protect-group-2' },
      { label: 'Policy', example: 'ds-wizard-protect-group-3' },
      { label: 'Review, submitting', example: 'ds-wizard-protect-group-4' },
      { label: 'Request failed', example: 'ds-wizard-protect-group-error' },
      { label: 'Group: validation errors', example: 'ds-wizard-protect-group-validation-1' },
      { label: 'Recovery: validation error', example: 'ds-wizard-protect-group-validation-2' },
      { label: 'Policy: validation error', example: 'ds-wizard-protect-group-validation-3' },
    ],
  },
  {
    id: 'ds-wizard-network-policy', wizard: true, node: '21556-1164', source: DS_V2_FILE, title: 'Wizard with sub-steps: create network policy', product: DESIGN_SYSTEM,
    description: 'A longer design system wizard: six steps with a vertical stepper, three of them grouped as sub-steps under Rules. It shows the submitting and failed states and a validation state for each step.',
    steps: [
      { label: 'Details', example: 'ds-wizard-network-policy-1' },
      { label: 'Rules: inbound', example: 'ds-wizard-network-policy-2' },
      { label: 'Rules: outbound', example: 'ds-wizard-network-policy-3' },
      { label: 'Rules: logging', example: 'ds-wizard-network-policy-4' },
      { label: 'Enforcement', example: 'ds-wizard-network-policy-5' },
      { label: 'Review', example: 'ds-wizard-network-policy-6' },
      { label: 'Submitting', example: 'ds-wizard-network-policy-submitting' },
      { label: 'Request failed', example: 'ds-wizard-network-policy-error' },
      { label: 'Details: validation errors', example: 'ds-wizard-network-policy-validation-1' },
      { label: 'Inbound: validation errors', example: 'ds-wizard-network-policy-validation-2' },
      { label: 'Outbound: validation errors', example: 'ds-wizard-network-policy-validation-3' },
      { label: 'Logging: validation error', example: 'ds-wizard-network-policy-validation-4' },
      { label: 'Enforcement: validation error', example: 'ds-wizard-network-policy-validation-5' },
    ],
  },
];
export const getFlow = id => flows.find(flow => flow.id === id);
// A wizard is shown as one entry that clicks through its steps, never as separate step cards.
export const wizardFlowOf = id => flows.find(flow => flow.wizard && flow.steps.some(step => step.example === id));
// Replaces a wizard's steps in a list with one `{ flow }` entry, placed where its first matching step was.
export const combineWizards = list => {
  const seen = new Set();
  return list.flatMap(example => {
    const flow = wizardFlowOf(example.id);
    if (!flow) return [example];
    if (seen.has(flow.id)) return [];
    seen.add(flow.id);
    return [{ flow }];
  });
};
