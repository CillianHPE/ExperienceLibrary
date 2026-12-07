// Where pattern work should go first: what product screens do today compared with what the
// Examples Library Figma file already offers. Observations were written by one reviewer from the
// screenshots in this library and from a sample of frames in the Figma file.
const FILE = 'https://www.figma.com/design/Dstm0NZGHd03nkduvbRPA1/New-app-container-added';
export const figmaUrl = node => `${FILE}?node-id=${node}`;
// Screenshots cropped to the part each observation is about.
export const focusImage = (area, example) => `${import.meta.env.BASE_URL}focus/${area}-${example}.jpg`;
export const modelImage = name => `${import.meta.env.BASE_URL}models/${name}.jpg`;

export const GAP = 'No example yet';
export const PARTLY = 'Partly covered';
export const COVERED = 'Covered';
export const statusKind = { [GAP]: 'critical', [PARTLY]: 'warning', [COVERED]: 'ok' };

export const focusAreas = [
  {
    id: 'collection-toolbar', title: 'Collection toolbar: search, filter and actions', status: PARTLY, compositions: ['table', 'search', 'filter'],
    why: 'The most common thing in the library, and the place where products differ most.',
    // How each data collection screen does the same job, tagged by one reviewer from the screenshots.
    // A screen can use more than one approach. `proposed` is the approach the sketches below recommend.
    variation: [
      {
        title: 'How the list is narrowed',
        question: 'Besides search, what does each data collection give people to filter the list?',
        proposed: 'button',
        variants: [
          { id: 'button', label: 'A filter button' },
          { id: 'selects', label: 'Dropdowns in the toolbar' },
          { id: 'tabs', label: 'Tabs or a toggle group' },
          { id: 'counts', label: 'Status counts that filter' },
          { id: 'none', label: 'Nothing' },
        ],
        screens: {
          'glp-non-human-identities': ['button', 'tabs'], 'dscc-storage-summary': ['button'], 'dscc-storage-capacity': ['button'],
          'opsramp-kubernetes-resources': ['counts', 'button', 'selects'], 'pcai-notebook-servers': ['button'], 'pcai-resource-management': ['none'],
          'pcai-settings-tools': ['button'], 'glp-users': ['none'], 'glp-service-subscriptions': ['button'], 'pcai-audit-logs': ['button', 'selects'],
          'zerto-vpgs': ['selects', 'counts'], 'zerto-vms': ['selects'], 'zerto-monitoring-alerts': ['tabs'], 'zerto-monitoring-events': ['tabs', 'selects'],
          'zerto-monitoring-tasks': ['tabs', 'selects'], 'zerto-extended-journal': ['selects', 'counts'], 'zerto-setup': ['tabs', 'selects'],
          'sales-cockpit-accounts': ['none'],
        },
      },
      {
        title: 'Where the actions sit',
        question: 'Where does each data collection put its create, export and bulk actions?',
        proposed: 'toolbar',
        variants: [
          { id: 'toolbar', label: 'Right of the toolbar' },
          { id: 'header', label: 'In the page header' },
          { id: 'none', label: 'Row menus only, or none' },
        ],
        screens: {
          'glp-non-human-identities': ['toolbar'], 'dscc-storage-summary': ['toolbar'], 'dscc-storage-capacity': ['toolbar'],
          'opsramp-kubernetes-resources': ['toolbar'], 'pcai-notebook-servers': ['header', 'toolbar'], 'pcai-resource-management': ['none'],
          'pcai-settings-tools': ['none'], 'glp-users': ['header', 'toolbar'], 'glp-service-subscriptions': ['none'], 'pcai-audit-logs': ['toolbar'],
          'zerto-vpgs': ['toolbar'], 'zerto-vms': ['toolbar'], 'zerto-monitoring-alerts': ['toolbar'], 'zerto-monitoring-events': ['toolbar'],
          'zerto-monitoring-tasks': ['toolbar'], 'zerto-extended-journal': ['toolbar'], 'zerto-setup': ['toolbar'], 'sales-cockpit-accounts': ['none'],
        },
      },
    ],
    seen: [
      { example: 'glp-users', note: 'Search alone on the left, an Actions menu far right, no filter.' },
      { example: 'pcai-notebook-servers', note: 'Search, filter and column icons inside the card, with a plain "Delete" on the right.' },
      { example: 'opsramp-kubernetes-resources', note: 'Status counts act as the filter, beside a separate "Filters" button and three icons.' },
      { example: 'zerto-vpgs', note: 'Search, "Group by" and "View" selects, status checkboxes, then actions and export.' },
      { example: 'dscc-storage-summary', note: 'Search and icons on the left, Create, Delete and Actions on the right, a view toggle below.' },
    ],
    have: [
      { label: 'Data Collections page example', node: '21921-44981', image: 'data-collection-users' },
      { label: 'DataTables compositions', node: '2002-2', image: 'datatables' },
    ],
    gap: 'The examples show one arrangement: search, a toggle group, then actions. Products also need status counts that filter, grouping and saved views, column settings, and somewhere to put bulk actions once rows are selected.',
    build: [
      'A toolbar composition with a fixed order: search, quick filters, filter button, view options, then actions.',
      'A variant where status counts are the quick filter.',
      'The selected state: what the toolbar shows when rows are ticked.',
    ],
    mockups: [
      { wireframe: 'ToolbarOrder', title: 'One order for the controls', notes: ['Search always comes first.', 'Quick filters, with counts when status is what people filter by.', 'One filter button for everything else.', 'View options: grouping, saved views and columns.', 'Actions on the right, with the primary action last.'] },
      { wireframe: 'ToolbarSelected', title: 'When rows are selected', notes: ['The count of selected rows replaces search and filters.', 'Bulk actions appear here, so they are never mixed with page actions.'] },
    ],
    steps: [
      'Agree the order of controls with the design system team, using the five product toolbars above as test cases.',
      'Add a toolbar composition page to the Examples Library with three states: default, status counts and rows selected.',
      'Update the Data Collections page examples to use it.',
      'Repaint one more product collection to check it holds. Zerto VPGs has the most controls, so it is the hardest test.',
    ],
  },
  {
    id: 'status', title: 'Showing status', status: GAP, compositions: ['status-indicator'],
    why: 'Six different treatments across eight products, and no composition page to point teams to.',
    variation: [
      {
        title: 'How status is shown',
        question: 'What does each screen use to say that something is healthy, at risk or failing?',
        proposed: 'icon-label',
        variants: [
          { id: 'icon-label', label: 'Icon or dot with a label' },
          { id: 'coloured-text', label: 'Coloured text or number' },
          { id: 'icon-only', label: 'Icon alone' },
          { id: 'colour-only', label: 'Colour bar or block alone' },
          { id: 'badge', label: 'Filled badge' },
          { id: 'text-only', label: 'Plain text alone' },
        ],
        screens: {
          'pcai-tools-frameworks': ['icon-label'], 'pcai-model-catalog': ['icon-label'], 'dscc-storage-summary': ['icon-label'], 'dscc-storage-capacity': ['icon-label'],
          'opsramp-kubernetes-resources': ['colour-only', 'coloured-text'], 'pcai-settings-tools': ['icon-label'], 'pcai-audit-logs': ['icon-label'],
          'opsramp-resource-detail': ['badge', 'icon-label', 'colour-only', 'coloured-text'], 'pcai-model-endpoint-detail': ['icon-label'],
          'zerto-vpgs': ['icon-only', 'text-only'], 'zerto-vms': ['icon-only', 'text-only'], 'zerto-monitoring-alerts': ['icon-only'],
          'zerto-setup': ['icon-only', 'icon-label'], 'zerto-setup-vra-details': ['icon-label'],
          'sales-cockpit-dashboard': ['icon-label', 'badge', 'coloured-text'], 'sales-cockpit-accounts': ['coloured-text'],
          'sales-cockpit-detail-summary': ['coloured-text', 'icon-label'], 'sales-cockpit-detail-user-engagement': ['coloured-text'],
          'sales-cockpit-detail-adoption': ['icon-label', 'coloured-text'], 'sales-cockpit-detail-configuration': ['icon-label', 'coloured-text'],
          'opsramp-observability-dashboard': ['colour-only'], 'morpheus-enterprise-dashboard': ['icon-label', 'coloured-text'],
          'morpheus-essentials-dashboard': ['icon-label'], 'glp-users': ['text-only'],
        },
      },
    ],
    seen: [
      { example: 'dscc-storage-summary', note: 'Icon with a label, in its own column.' },
      { example: 'opsramp-kubernetes-resources', note: 'A coloured bar at the start of the row, with no label.' },
      { example: 'zerto-vpgs', note: 'An icon alone, in an unlabelled column.' },
      { example: 'glp-users', note: 'Uppercase text ("VERIFIED") with no icon or colour.' },
      { example: 'opsramp-resource-detail', note: 'A filled pill ("UP") beside the page title.' },
    ],
    have: [{ label: 'Audit logs page example (State column)', node: '21921-58263', image: 'data-collection-audit-logs' }],
    gap: 'The design system has a status indicator, and one page example uses it in a table column. Nothing shows it in a page header, a name-value list or a summary count, which is where products improvise.',
    build: [
      'A status composition page covering four placements: table cell, page header, name-value list and summary count.',
      'A rule that status always pairs an icon with a label, since two of the five treatments rely on colour alone.',
    ],
    mockups: [
      { wireframe: 'StatusPlacements', title: 'One treatment in four places', notes: ['In a table: its own column, icon then label.', 'In a page header: under the title, with supporting text after the label.', 'In a name-value list: as the value.', 'As summary counts: icon, number and label together.'] },
    ],
    steps: [
      'Agree the rule that status is always an icon with a label.',
      'Add a status composition page to the Examples Library showing the four placements.',
      'Start with the screen that relies on colour alone: the row bar in OpsRamp Kubernetes resources.',
      'Then the screens with no label or no icon: Zerto VPGs and HPE GreenLake Platform Users.',
    ],
  },
  {
    id: 'summary-metrics', title: 'Summary metrics above content', status: PARTLY, compositions: ['summary-metrics'],
    why: 'Headline counts appear on a third of screens, in forms that range from cards to tabs to filters.',
    seen: [
      { example: 'glp-users', note: 'Four count cards with icons, above the table.' },
      { example: 'glp-service-subscriptions', note: 'Four count cards, one highlighted as if selected.' },
      { example: 'zerto-monitoring-alerts', note: 'A strip of counts that doubles as the tabs.' },
      { example: 'opsramp-kubernetes-resources', note: 'Counts that double as the availability filter.' },
      { example: 'opsramp-account-details', note: 'Counts in the footer of each navigation card.' },
    ],
    have: [{ label: 'Data Collections page example with metric cards', node: '21921-53282', image: 'data-collection-metrics' }],
    gap: 'The example pairs each metric with a chart. Most product screens show a plain count, and three of the five use the counts as a control. There is no guidance on when a count is display only and when it filters.',
    build: [
      'A metric card composition: label, value, unit and optional trend, without a chart.',
      'A decision on counts that filter: either a toggle group with counts or selectable cards, not both.',
    ],
    mockups: [
      { wireframe: 'MetricCards', title: 'A metric card for display', notes: ['A short label.', 'The value, with a unit where one applies.', 'An optional trend or supporting line. No chart is needed.'] },
      { wireframe: 'CountsThatFilter', title: 'When the counts filter the content', notes: ['A toggle group with counts replaces the cards.', 'The item count below reflects the choice.'] },
    ],
    steps: [
      'Decide the rule: cards are display only, and counts that filter are a toggle group.',
      'Add a metric card composition page to the Examples Library, without a chart.',
      'Add the toggle group with counts to the toolbar composition from focus area 1.',
      'Try both on HPE GreenLake Platform Users, which has four cards that do not filter.',
    ],
  },
  {
    id: 'chart-cards', title: 'Charts in cards', status: PARTLY, compositions: ['charts-meters'],
    why: 'Almost every chart sits in a card, but each product frames it differently.',
    seen: [
      { example: 'zerto-dashboard', note: 'Title and current value in the card corner, no time range, a legend only on the ring chart.' },
      { example: 'dscc-file-storage-dashboard', note: 'A ring chart with a side legend, and bar meters listed as rows.' },
      { example: 'zerto-reports', note: 'Four stacked line charts sharing one filter bar.' },
      { example: 'glp-home', note: 'A pie chart in a small widget card with a link arrow.' },
      { example: 'zerto-setup-vra-details', note: 'Usage charts with the percentage in the corner.' },
    ],
    have: [{ label: 'Dashboards page example', node: '21921-36198', image: 'dashboard' }],
    gap: 'The dashboard example shows chart cards in context, and the only composition page is the chart legend. The parts of a chart card are not set out: where the title, headline value, time range and legend go, and what an empty chart looks like.',
    build: [
      'A chart card composition with its anatomy: title, headline value, time range, chart, legend and link.',
      'Variants for ring, line and bar meters, and an empty state.',
    ],
    mockups: [
      { wireframe: 'ChartCard', title: 'The parts of a chart card', notes: ['Title, naming what is measured.', 'Headline value with its unit.', 'The chart.', 'Time range, top right.', 'Legend, only when there is more than one series.', 'An empty state that keeps the title and time range.'] },
    ],
    steps: [
      'Collect more dashboards first. The library still holds few of them.',
      'Draft the anatomy with the design system team, starting from the Dashboards page example.',
      'Add a chart card composition page to the Examples Library, with ring, line and bar meter variants.',
      'Check it against the Zerto dashboard repaint.',
    ],
  },
  {
    id: 'empty-states', title: 'Empty states', status: GAP, compositions: ['empty-state'],
    why: 'Few screens were captured empty, but none of them agree, and there is no example to follow.',
    seen: [
      { example: 'zerto-monitoring-tasks', note: '"No Data To Display" as small grey text in the middle of the table.' },
      { example: 'zerto-extended-journal', note: 'The same text under an information banner explaining the page.' },
      { example: 'glp-device-subscription-detail', note: 'An icon and a sentence inside a section.' },
      { example: 'glp-home', note: 'An icon, a sentence and an "Add devices" link inside a widget card.' },
    ],
    have: [],
    gap: 'Nothing in the Examples Library shows an empty page, table, section or card. Only one of the four screens tells the user what to do next.',
    build: [
      'An empty state composition at three sizes: page, table or section, and card.',
      'Each with a short reason and, where one exists, the action that fills it.',
    ],
    mockups: [
      { wireframe: 'EmptySizes', title: 'Three sizes of empty state', notes: ['Page: a title, a reason and the action that fills it.', 'Table or section: controls stay in place, with a short reason.', 'Card: the same parts, kept to two lines.'] },
    ],
    steps: [
      'Capture more empty screens. Only five were collected, from two products.',
      'Agree the three sizes and what each must contain.',
      'Add an empty state composition page to the Examples Library.',
      'Add empty variants to the DataTables compositions and to the chart card from focus area 4.',
    ],
  },
  {
    id: 'record-detail', title: 'Record detail layout', status: COVERED, compositions: ['name-value-list'], pageType: 'record-detail', repaint: 'record-detail',
    why: 'Already well covered. The work here is adoption, since five products lay out the same content five ways.',
    seen: [
      { example: 'glp-nhi-detail', note: 'Labels left of values, inside a card.' },
      { example: 'glp-resource-restriction-policy', note: 'Small labels above each value, no card.' },
      { example: 'pcai-model-endpoint-detail', note: 'Labels above values, spread across four columns.' },
      { example: 'opsramp-resource-detail', note: 'Two columns of labels and values in a card.' },
      { example: 'glp-device-subscription-detail', note: 'Labels left of values, sections split by rules.' },
    ],
    have: [
      { label: 'Record Details page example', node: '21921-30939', image: 'record-detail' },
      { label: 'Name Value List compositions', node: '3181-8058', image: 'name-value-list' },
    ],
    gap: 'No new pattern is needed. The page example and the name-value list compositions already answer the layout question that each product has answered differently.',
    build: ['Nothing new. Use repaints of real product screens to show teams what adopting it looks like.'],
    mockups: [
      { wireframe: 'RecordLayout', title: 'The layout the page example already sets', notes: ['A link back to the parent collection.', 'The record name as the page title.', 'Page actions, top right.', 'Details as one name-value list in a container.', 'Related records in their own containers below.'] },
    ],
    steps: [
      'Share the Record Details page example and the model endpoint repaint with the four product teams.',
      'Repaint a second screen with a different starting layout. The HPE GreenLake Platform resource restriction policy puts labels above values.',
      'Ask each team what stops them adopting it, and feed that back into the page example.',
    ],
  },
];

export const getFocusArea = id => focusAreas.find(area => area.id === id);

// Where each library composition stands in the Examples Library Figma file.
const asset = (status, label, node) => ({ status, label, node });
export const coverage = {
  table: asset(COVERED, 'DataTables', '2002-2'),
  list: asset(COVERED, 'Lists', '15074-7851'),
  'card-grid': asset(COVERED, 'Navigational Hubs page examples', '9651-11720'),
  'name-value-list': asset(COVERED, 'Name Value List', '3181-8058'),
  'summary-metrics': asset(PARTLY, 'Inside two page examples only', '21921-53282'),
  'charts-meters': asset(PARTLY, 'Dashboards page example and DataVis Legend', '9651-11717'),
  timeline: asset(GAP),
  tree: asset(GAP),
  search: asset(COVERED, 'DataTables', '2002-2'),
  filter: asset(COVERED, 'DataTables', '2002-2'),
  tabs: asset(PARTLY, 'Inside the List Details page examples only', '21626-2'),
  'view-toggle': asset(PARTLY, 'Inside two page examples only', '21921-44981'),
  'row-selection': asset(COVERED, 'DataTables', '2002-2'),
  'actions-menu': asset(PARTLY, 'Inside page examples only', '21921-44981'),
  pagination: asset(COVERED, 'DataTables', '2002-2'),
  form: asset(COVERED, 'Forms', '2789-376'),
  'side-navigation': asset(COVERED, 'NavigationMenu', '3694-650'),
  'local-navigation': asset(PARTLY, 'NavigationMenu, not shown beside content', '3694-650'),
  'back-link': asset(COVERED, 'Page header in the page examples', '21921-30939'),
  stepper: asset(COVERED, 'Stepper and Wizard', '3449-9343'),
  banner: asset(GAP),
  'status-indicator': asset(PARTLY, 'One table column in a page example', '21921-58263'),
  'empty-state': asset(GAP),
  modal: asset(COVERED, 'Center Layer', '2377-5918'),
};

// In the Examples Library, but not yet seen in any screen collected here.
export const unseen = [
  { label: 'List Details page examples', node: '21626-2', note: 'No product screen in the library uses a list beside its detail.' },
  { label: 'Range Selector', node: '8716-8683', note: 'Not seen on any collected screen.' },
  { label: 'Tags', node: '14065-17176', note: 'Not tagged in the library yet, so its use is unknown.' },
  { label: 'Feedback', node: '2380-11601', note: 'Rating and feedback forms. Not seen on any collected screen.' },
];
