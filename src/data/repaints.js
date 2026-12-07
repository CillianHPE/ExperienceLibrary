// Product screens rebuilt with HPE Design System components, each modelled on a page example
// from the Examples Library Figma file.
import { AccountDetails } from '../repaints/NavigationHub';
import { KubernetesResources } from '../repaints/DataCollection';
import { ModelEndpointDetail } from '../repaints/RecordDetail';
import { UsersListDetail } from '../repaints/ListDetail';
import { ZertoDashboard } from '../repaints/Dashboard';

const FILE = 'https://www.figma.com/design/Dstm0NZGHd03nkduvbRPA1/New-app-container-added';
export const modelUrl = repaint => `${FILE}?node-id=${repaint.model.node}`;

export const repaints = [
  {
    id: 'dashboard', pageType: 'Dashboard', title: 'Dashboard', product: 'Zerto', sources: ['zerto-dashboard'],
    model: { label: 'Dashboards page example', node: '21921-36198' }, component: ZertoDashboard,
    changes: [
      'The five headline metrics, which shared one strip, become a row of separate cards.',
      'VPG health was three unlabelled coloured squares. It now shows a count and a label for each status.',
      'VPG status keeps its ring chart and adds the count beside each legend entry.',
      'Alerts, running tasks, events and the license notice move to a second column of plain lists, as in the model.',
      'Failover, Restore and Move move from the foot of the side navigation to an Actions menu in the page header.',
      'The side navigation collapses behind the header menu button, as in the model.',
    ],
  },
  {
    id: 'data-collection', pageType: 'Data collection', title: 'Kubernetes resources', product: 'OpsRamp', sources: ['opsramp-kubernetes-resources'],
    model: { label: 'Data Collections page example', node: '21921-44981' }, component: KubernetesResources,
    changes: [
      'The availability counts become a toggle group beside search, so they read as the filter they are.',
      'Each row showed availability as a coloured bar only. It is now a status icon with a label in its own column.',
      'The item count sits above the table and pagination below it, using the design system components.',
      'The resource category tree leaves the page. A parent link in the page header gives the way back.',
      'Uppercase labels and headings become sentence case.',
    ],
  },
  {
    id: 'record-detail', pageType: 'Record detail', title: 'Model endpoint detail', product: 'HPE Private Cloud AI', sources: ['pcai-model-endpoint-detail'],
    model: { label: 'Record Details page example', node: '21921-30939' }, component: ModelEndpointDetail,
    changes: [
      'Details were laid out as labels above values across four columns. They become one name-value list that reads top to bottom.',
      'Each section sits in its own grey container on a white page, where the source used white cards on grey.',
      'The endpoint address becomes a link with a labelled copy button.',
      'The dark product sidebar is replaced by the design system navigation menu.',
      'The access table keeps its columns and gains a labelled actions menu per row.',
    ],
  },
  {
    id: 'navigation-hub', pageType: 'Navigation hub', title: 'Account details', product: 'OpsRamp', sources: ['opsramp-account-details'],
    model: { label: 'Navigational Hubs page example', node: '21921-23778' }, component: AccountDetails,
    changes: [
      'Account identity moves from a gradient banner with fields beside it to a panel of name-value pairs on the left.',
      'Each card becomes a title with an arrow and a description, and the whole card is the link.',
      'The decorative icon and divider line in each card are removed. The counts stay as supporting text.',
      'The "Quick start guide" link inside the Log configurations card is left out, because a card that is one link should not contain a second.',
      'Card titles become sentence case.',
    ],
  },
  {
    id: 'list-detail', pageType: 'List detail', title: 'Users', product: 'HPE GreenLake Platform', sources: ['glp-users', 'glp-user-detail'],
    model: { label: 'List Details page example', node: '21916-8101' }, component: UsersListDetail,
    changes: [
      'Two pages become one. The list stays on the left while the selected user shows on the right, with no page change or back link.',
      'The four summary cards are replaced by a verification filter on the list.',
      'The list shows name and role only. Email, status and last login move to the detail.',
      'The user detail keeps its Details and Roles sections and the Assign role action.',
      'Only one user detail was captured, so the other three users show what the list held and say that their roles are missing.',
    ],
  },
];

export const getRepaint = id => repaints.find(repaint => repaint.id === id);
