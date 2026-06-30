// Static mock ticket dataset for the Ticket Dashboard.
// No database is used; this data lives in memory on the server.

const seedTickets = [
  {
    id: 'TKT-1001',
    title: 'Login page returns 500 error',
    description:
      'Users are unable to sign in after the latest deployment. The login endpoint intermittently returns a 500 Internal Server Error. Affected users see a blank screen after submitting credentials.',
    status: 'Open',
    priority: 'Critical',
    assignedTo: 'Anita Sharma',
    requesterName: 'Global Retail Co.',
    createdAt: '2026-06-22T09:15:00Z',
    updatedAt: '2026-06-29T14:05:00Z',
    tags: ['authentication', 'production', 'regression'],
    comments: [
      {
        author: 'Anita Sharma',
        message: 'Reproduced on staging. Investigating the auth service logs.',
        createdAt: '2026-06-22T11:00:00Z'
      },
      {
        author: 'Global Retail Co.',
        message: 'This is blocking our morning shift. Please prioritize.',
        createdAt: '2026-06-22T12:30:00Z'
      }
    ]
  },
  {
    id: 'TKT-1002',
    title: 'Payment fails at checkout',
    description:
      'Customers receive a generic error while submitting payment. The payment gateway callback appears to time out for transactions above a certain amount.',
    status: 'In Progress',
    priority: 'High',
    assignedTo: 'Rahul Verma',
    requesterName: 'ShopEasy Ltd.',
    createdAt: '2026-06-20T08:00:00Z',
    updatedAt: '2026-06-28T16:45:00Z',
    tags: ['payments', 'gateway', 'timeout'],
    comments: [
      {
        author: 'Rahul Verma',
        message: 'Increased gateway timeout to 30s. Monitoring results.',
        createdAt: '2026-06-27T10:20:00Z'
      }
    ]
  },
  {
    id: 'TKT-1003',
    title: 'Dashboard chart misaligned on mobile',
    description:
      'On smaller screens the dashboard summary chart overflows its container and overlaps the navigation bar.',
    status: 'Open',
    priority: 'Low',
    assignedTo: 'Priya Nair',
    requesterName: 'Internal QA',
    createdAt: '2026-06-25T13:40:00Z',
    updatedAt: '2026-06-26T09:10:00Z',
    tags: ['ui', 'responsive', 'css'],
    comments: []
  },
  {
    id: 'TKT-1004',
    title: 'API timeout on report export',
    description:
      'Exporting large reports to PDF times out after 60 seconds. The export job needs to run asynchronously with a download link.',
    status: 'In Progress',
    priority: 'High',
    assignedTo: 'Rahul Verma',
    requesterName: 'FinServe Inc.',
    createdAt: '2026-06-18T07:25:00Z',
    updatedAt: '2026-06-29T08:00:00Z',
    tags: ['reports', 'performance', 'backend'],
    comments: [
      {
        author: 'FinServe Inc.',
        message: 'We need this for month-end reporting by next week.',
        createdAt: '2026-06-19T09:00:00Z'
      }
    ]
  },
  {
    id: 'TKT-1005',
    title: 'Access request for new analyst',
    description:
      'New team member requires read access to the analytics workspace and the shared reporting dashboards.',
    status: 'Resolved',
    priority: 'Medium',
    assignedTo: 'Karan Mehta',
    requesterName: 'Analytics Team',
    createdAt: '2026-06-10T10:00:00Z',
    updatedAt: '2026-06-12T15:30:00Z',
    tags: ['access', 'onboarding'],
    comments: [
      {
        author: 'Karan Mehta',
        message: 'Access granted and confirmed with the requester.',
        createdAt: '2026-06-12T15:30:00Z'
      }
    ]
  },
  {
    id: 'TKT-1006',
    title: 'Deployment rollback on release 4.2',
    description:
      'Release 4.2 introduced a memory leak in the worker service. A rollback was performed and the root cause needs investigation.',
    status: 'Closed',
    priority: 'Critical',
    assignedTo: 'Anita Sharma',
    requesterName: 'Platform Team',
    createdAt: '2026-06-05T18:00:00Z',
    updatedAt: '2026-06-08T11:20:00Z',
    tags: ['deployment', 'memory-leak', 'incident'],
    comments: [
      {
        author: 'Anita Sharma',
        message: 'Root cause identified: unbounded cache. Fix scheduled for 4.2.1.',
        createdAt: '2026-06-08T11:20:00Z'
      }
    ]
  },
  {
    id: 'TKT-1007',
    title: 'Email notifications not sending',
    description:
      'Transactional emails for password resets are delayed by several hours or not delivered at all.',
    status: 'Open',
    priority: 'High',
    assignedTo: 'Priya Nair',
    requesterName: 'Support Desk',
    createdAt: '2026-06-26T07:50:00Z',
    updatedAt: '2026-06-29T10:15:00Z',
    tags: ['email', 'notifications', 'smtp'],
    comments: []
  },
  {
    id: 'TKT-1008',
    title: 'Search returns stale results',
    description:
      'The global search shows records that were already deleted. The search index is not being refreshed after deletes.',
    status: 'In Progress',
    priority: 'Medium',
    assignedTo: 'Karan Mehta',
    requesterName: 'Internal QA',
    createdAt: '2026-06-21T12:10:00Z',
    updatedAt: '2026-06-27T13:40:00Z',
    tags: ['search', 'indexing'],
    comments: [
      {
        author: 'Karan Mehta',
        message: 'Added a reindex hook on delete events. Testing now.',
        createdAt: '2026-06-27T13:40:00Z'
      }
    ]
  },
  {
    id: 'TKT-1009',
    title: 'User profile photo upload fails',
    description:
      'Uploading a profile photo larger than 2MB returns an unclear error. Validation and messaging need improvement.',
    status: 'Open',
    priority: 'Low',
    assignedTo: 'Priya Nair',
    requesterName: 'HR Department',
    createdAt: '2026-06-24T09:30:00Z',
    updatedAt: '2026-06-25T11:00:00Z',
    tags: ['upload', 'validation', 'ui'],
    comments: []
  },
  {
    id: 'TKT-1010',
    title: 'Slow page load on dashboard',
    description:
      'The main dashboard takes more than 5 seconds to load for accounts with large datasets. Queries need optimization and pagination.',
    status: 'In Progress',
    priority: 'High',
    assignedTo: 'Rahul Verma',
    requesterName: 'Enterprise Client A',
    createdAt: '2026-06-17T14:00:00Z',
    updatedAt: '2026-06-28T09:25:00Z',
    tags: ['performance', 'database', 'pagination'],
    comments: [
      {
        author: 'Rahul Verma',
        message: 'Added indexes and server-side pagination. Load time down to 2s.',
        createdAt: '2026-06-28T09:25:00Z'
      }
    ]
  },
  {
    id: 'TKT-1011',
    title: 'Two-factor authentication setup unclear',
    description:
      'Users are confused by the 2FA setup flow. The QR code step needs clearer instructions and a fallback code option.',
    status: 'Resolved',
    priority: 'Medium',
    assignedTo: 'Anita Sharma',
    requesterName: 'Security Team',
    createdAt: '2026-06-11T10:45:00Z',
    updatedAt: '2026-06-15T16:00:00Z',
    tags: ['security', '2fa', 'ux'],
    comments: [
      {
        author: 'Anita Sharma',
        message: 'Updated the setup wizard with step-by-step guidance.',
        createdAt: '2026-06-15T16:00:00Z'
      }
    ]
  },
  {
    id: 'TKT-1012',
    title: 'Invoice totals rounding incorrectly',
    description:
      'Some invoices show totals off by one cent due to rounding at the line-item level instead of the invoice level.',
    status: 'Open',
    priority: 'Medium',
    assignedTo: 'Karan Mehta',
    requesterName: 'Finance Team',
    createdAt: '2026-06-23T11:05:00Z',
    updatedAt: '2026-06-27T08:30:00Z',
    tags: ['billing', 'rounding', 'finance'],
    comments: []
  },
  {
    id: 'TKT-1013',
    title: 'Mobile app crashes on startup',
    description:
      'On certain Android devices the app crashes immediately after the splash screen following the latest update.',
    status: 'In Progress',
    priority: 'Critical',
    assignedTo: 'Priya Nair',
    requesterName: 'Mobile Users',
    createdAt: '2026-06-19T06:40:00Z',
    updatedAt: '2026-06-29T12:00:00Z',
    tags: ['mobile', 'crash', 'android'],
    comments: [
      {
        author: 'Priya Nair',
        message: 'Crash traced to a null config value on older OS versions.',
        createdAt: '2026-06-29T12:00:00Z'
      }
    ]
  },
  {
    id: 'TKT-1014',
    title: 'Export to CSV missing columns',
    description:
      'The CSV export for the orders module omits the discount and tax columns that are visible in the UI.',
    status: 'Resolved',
    priority: 'Low',
    assignedTo: 'Karan Mehta',
    requesterName: 'Operations Team',
    createdAt: '2026-06-13T09:00:00Z',
    updatedAt: '2026-06-16T10:10:00Z',
    tags: ['export', 'csv'],
    comments: [
      {
        author: 'Karan Mehta',
        message: 'Added the missing columns and verified the output.',
        createdAt: '2026-06-16T10:10:00Z'
      }
    ]
  },
  {
    id: 'TKT-1015',
    title: 'Session expires too quickly',
    description:
      'Active users are being logged out after 10 minutes of light activity. The session refresh logic needs review.',
    status: 'Open',
    priority: 'High',
    assignedTo: 'Anita Sharma',
    requesterName: 'Enterprise Client B',
    createdAt: '2026-06-27T15:20:00Z',
    updatedAt: '2026-06-29T09:45:00Z',
    tags: ['session', 'authentication'],
    comments: []
  },
  {
    id: 'TKT-1016',
    title: 'Duplicate notifications for single event',
    description:
      'Users receive the same in-app notification multiple times for a single underlying event. Deduplication is needed.',
    status: 'Closed',
    priority: 'Low',
    assignedTo: 'Priya Nair',
    requesterName: 'Support Desk',
    createdAt: '2026-06-06T08:15:00Z',
    updatedAt: '2026-06-09T14:50:00Z',
    tags: ['notifications', 'deduplication'],
    comments: [
      {
        author: 'Priya Nair',
        message: 'Added an idempotency key per event. No more duplicates.',
        createdAt: '2026-06-09T14:50:00Z'
      }
    ]
  },
  {
    id: 'TKT-1017',
    title: 'Role permissions not applied immediately',
    description:
      'After changing a user role, the new permissions only take effect after the user logs out and back in.',
    status: 'In Progress',
    priority: 'Medium',
    assignedTo: 'Rahul Verma',
    requesterName: 'Admin Team',
    createdAt: '2026-06-22T13:00:00Z',
    updatedAt: '2026-06-28T11:30:00Z',
    tags: ['rbac', 'permissions', 'cache'],
    comments: []
  },
  {
    id: 'TKT-1018',
    title: 'Broken links in help documentation',
    description:
      'Several links in the in-app help center lead to 404 pages after the recent documentation restructure.',
    status: 'Open',
    priority: 'Low',
    assignedTo: 'Karan Mehta',
    requesterName: 'Customer Success',
    createdAt: '2026-06-28T10:05:00Z',
    updatedAt: '2026-06-29T08:20:00Z',
    tags: ['documentation', 'links'],
    comments: []
  },
  {
    id: 'TKT-1019',
    title: 'Dark mode contrast issues',
    description:
      'Several text labels are hard to read in dark mode due to low contrast against the background.',
    status: 'Open',
    priority: 'Low',
    assignedTo: 'Priya Nair',
    requesterName: 'Accessibility Team',
    createdAt: '2026-06-15T09:00:00Z',
    updatedAt: '2026-06-16T10:00:00Z',
    tags: ['ui', 'accessibility', 'theme'],
    comments: []
  },
  {
    id: 'TKT-1020',
    title: 'Webhook retries flooding endpoint',
    description:
      'Failed webhooks are retried too aggressively, causing a flood of requests to the customer endpoint.',
    status: 'In Progress',
    priority: 'High',
    assignedTo: 'Rahul Verma',
    requesterName: 'Integrate Co.',
    createdAt: '2026-06-14T11:30:00Z',
    updatedAt: '2026-06-27T14:00:00Z',
    tags: ['webhooks', 'reliability'],
    comments: []
  },
  {
    id: 'TKT-1021',
    title: 'Date filter ignores timezone',
    description:
      'The reporting date filter uses UTC instead of the user timezone, returning records for the wrong day.',
    status: 'Open',
    priority: 'Medium',
    assignedTo: 'Karan Mehta',
    requesterName: 'Analytics Team',
    createdAt: '2026-06-13T08:15:00Z',
    updatedAt: '2026-06-20T09:45:00Z',
    tags: ['reports', 'timezone'],
    comments: []
  },
  {
    id: 'TKT-1022',
    title: 'Bulk import fails on large files',
    description:
      'Importing a CSV with more than 10k rows fails silently. Needs chunked processing and progress feedback.',
    status: 'In Progress',
    priority: 'High',
    assignedTo: 'Anita Sharma',
    requesterName: 'Operations Team',
    createdAt: '2026-06-12T10:20:00Z',
    updatedAt: '2026-06-26T12:10:00Z',
    tags: ['import', 'performance'],
    comments: []
  },
  {
    id: 'TKT-1023',
    title: 'Notification preferences not saved',
    description:
      'Toggling email notification preferences does not persist after a page reload.',
    status: 'Open',
    priority: 'Medium',
    assignedTo: 'Priya Nair',
    requesterName: 'Support Desk',
    createdAt: '2026-06-11T13:00:00Z',
    updatedAt: '2026-06-18T15:30:00Z',
    tags: ['notifications', 'settings'],
    comments: []
  },
  {
    id: 'TKT-1024',
    title: 'PDF export missing company logo',
    description:
      'Generated PDF invoices no longer include the company logo after the branding update.',
    status: 'Resolved',
    priority: 'Low',
    assignedTo: 'Karan Mehta',
    requesterName: 'Finance Team',
    createdAt: '2026-06-09T09:40:00Z',
    updatedAt: '2026-06-14T11:00:00Z',
    tags: ['pdf', 'branding'],
    comments: []
  },
  {
    id: 'TKT-1025',
    title: 'Rate limiting blocks valid users',
    description:
      'Legitimate users behind shared corporate IPs are being rate limited and locked out temporarily.',
    status: 'In Progress',
    priority: 'Critical',
    assignedTo: 'Anita Sharma',
    requesterName: 'Enterprise Client C',
    createdAt: '2026-06-08T07:00:00Z',
    updatedAt: '2026-06-28T16:20:00Z',
    tags: ['security', 'rate-limit'],
    comments: []
  },
  {
    id: 'TKT-1026',
    title: 'Tooltip text overflows container',
    description:
      'Long tooltip text overflows its container and gets cut off on smaller screens.',
    status: 'Open',
    priority: 'Low',
    assignedTo: 'Priya Nair',
    requesterName: 'Internal QA',
    createdAt: '2026-06-07T14:25:00Z',
    updatedAt: '2026-06-10T09:15:00Z',
    tags: ['ui', 'tooltip'],
    comments: []
  },
  {
    id: 'TKT-1027',
    title: 'Audit log missing delete events',
    description:
      'Record deletions are not captured in the audit log, making it hard to trace removals.',
    status: 'Open',
    priority: 'High',
    assignedTo: 'Rahul Verma',
    requesterName: 'Compliance Team',
    createdAt: '2026-06-06T12:00:00Z',
    updatedAt: '2026-06-22T10:40:00Z',
    tags: ['audit', 'compliance'],
    comments: []
  },
  {
    id: 'TKT-1028',
    title: 'Currency symbol incorrect for EU',
    description:
      'European accounts display the dollar sign instead of the euro sign on pricing pages.',
    status: 'Resolved',
    priority: 'Medium',
    assignedTo: 'Karan Mehta',
    requesterName: 'Sales Team',
    createdAt: '2026-06-05T11:10:00Z',
    updatedAt: '2026-06-09T13:50:00Z',
    tags: ['i18n', 'billing'],
    comments: []
  },
  {
    id: 'TKT-1029',
    title: 'Session token not refreshed on tab focus',
    description:
      'When returning to a background tab, the session token is expired and the first request fails.',
    status: 'In Progress',
    priority: 'Medium',
    assignedTo: 'Anita Sharma',
    requesterName: 'Enterprise Client A',
    createdAt: '2026-06-04T09:30:00Z',
    updatedAt: '2026-06-25T08:05:00Z',
    tags: ['session', 'auth'],
    comments: []
  },
  {
    id: 'TKT-1030',
    title: 'Drag-and-drop reorder not persisting',
    description:
      'Reordering items via drag-and-drop works visually but resets after refresh.',
    status: 'Open',
    priority: 'Low',
    assignedTo: 'Priya Nair',
    requesterName: 'Product Team',
    createdAt: '2026-06-03T10:00:00Z',
    updatedAt: '2026-06-12T14:20:00Z',
    tags: ['ui', 'drag-drop'],
    comments: []
  },
  {
    id: 'TKT-1031',
    title: 'API returns 200 on validation error',
    description:
      'The create-order API returns HTTP 200 even when validation fails, confusing client error handling.',
    status: 'In Progress',
    priority: 'High',
    assignedTo: 'Rahul Verma',
    requesterName: 'IntegrateCo.',
    createdAt: '2026-06-02T08:45:00Z',
    updatedAt: '2026-06-24T11:35:00Z',
    tags: ['api', 'validation'],
    comments: []
  },
  {
    id: 'TKT-1032',
    title: 'Large avatar images slow profile load',
    description:
      'Uncompressed avatar uploads slow the profile page. Images should be resized server-side.',
    status: 'Open',
    priority: 'Medium',
    assignedTo: 'Karan Mehta',
    requesterName: 'HR Department',
    createdAt: '2026-06-01T13:20:00Z',
    updatedAt: '2026-06-11T09:55:00Z',
    tags: ['performance', 'images'],
    comments: []
  },
  {
    id: 'TKT-1033',
    title: 'Keyboard navigation skips modal',
    description:
      'Tab focus escapes the modal dialog to the page behind it, breaking keyboard accessibility.',
    status: 'Open',
    priority: 'High',
    assignedTo: 'Priya Nair',
    requesterName: 'Accessibility Team',
    createdAt: '2026-05-30T10:15:00Z',
    updatedAt: '2026-06-19T12:30:00Z',
    tags: ['accessibility', 'modal'],
    comments: []
  },
  {
    id: 'TKT-1034',
    title: 'Scheduled job runs twice',
    description:
      'The nightly cleanup job occasionally runs twice, causing duplicate archive entries.',
    status: 'In Progress',
    priority: 'Critical',
    assignedTo: 'Anita Sharma',
    requesterName: 'Platform Team',
    createdAt: '2026-05-29T07:50:00Z',
    updatedAt: '2026-06-27T06:40:00Z',
    tags: ['jobs', 'reliability'],
    comments: []
  },
  {
    id: 'TKT-1035',
    title: 'Search highlights wrong term',
    description:
      'Search result highlighting emphasizes the previous query rather than the current one.',
    status: 'Open',
    priority: 'Low',
    assignedTo: 'Karan Mehta',
    requesterName: 'Internal QA',
    createdAt: '2026-05-28T11:05:00Z',
    updatedAt: '2026-06-08T10:25:00Z',
    tags: ['search', 'ui'],
    comments: []
  },
  {
    id: 'TKT-1036',
    title: 'Empty state missing on filtered list',
    description:
      'When filters return no results, the list area is blank instead of showing an empty state message.',
    status: 'Resolved',
    priority: 'Low',
    assignedTo: 'Priya Nair',
    requesterName: 'Product Team',
    createdAt: '2026-05-27T09:35:00Z',
    updatedAt: '2026-06-02T15:10:00Z',
    tags: ['ui', 'ux'],
    comments: []
  },
  {
    id: 'TKT-1037',
    title: 'CSV delimiter breaks on commas',
    description:
      'Exported CSV breaks when field values contain commas because values are not quoted.',
    status: 'In Progress',
    priority: 'Medium',
    assignedTo: 'Rahul Verma',
    requesterName: 'Operations Team',
    createdAt: '2026-05-26T12:40:00Z',
    updatedAt: '2026-06-21T13:15:00Z',
    tags: ['export', 'csv'],
    comments: []
  },
  {
    id: 'TKT-1038',
    title: 'Password reset link expires too fast',
    description:
      'Reset links expire in 5 minutes, often before users receive the email. Extend to 30 minutes.',
    status: 'Open',
    priority: 'High',
    assignedTo: 'Anita Sharma',
    requesterName: 'Support Desk',
    createdAt: '2026-05-25T08:20:00Z',
    updatedAt: '2026-06-17T10:50:00Z',
    tags: ['auth', 'email'],
    comments: []
  },
  {
    id: 'TKT-1039',
    title: 'Graph tooltip blocks data points',
    description:
      'On the analytics graph, the hover tooltip covers nearby data points making them unclickable.',
    status: 'Open',
    priority: 'Low',
    assignedTo: 'Karan Mehta',
    requesterName: 'Analytics Team',
    createdAt: '2026-05-24T14:00:00Z',
    updatedAt: '2026-06-05T11:30:00Z',
    tags: ['charts', 'ui'],
    comments: []
  },
  {
    id: 'TKT-1040',
    title: 'Mobile menu does not close on navigate',
    description:
      'On mobile, the slide-out navigation menu stays open after selecting a destination.',
    status: 'Resolved',
    priority: 'Medium',
    assignedTo: 'Priya Nair',
    requesterName: 'Mobile Users',
    createdAt: '2026-05-23T09:10:00Z',
    updatedAt: '2026-05-29T16:45:00Z',
    tags: ['mobile', 'navigation'],
    comments: []
  },
  {
    id: 'TKT-1041',
    title: 'Duplicate email on account merge',
    description:
      'Merging two accounts sends two welcome emails instead of one consolidated message.',
    status: 'In Progress',
    priority: 'Low',
    assignedTo: 'Rahul Verma',
    requesterName: 'Customer Success',
    createdAt: '2026-05-22T10:30:00Z',
    updatedAt: '2026-06-15T09:20:00Z',
    tags: ['email', 'accounts'],
    comments: []
  },
  {
    id: 'TKT-1042',
    title: 'Filter chips overflow on tablet',
    description:
      'Active filter chips wrap awkwardly and overflow the toolbar on tablet-width screens.',
    status: 'Open',
    priority: 'Low',
    assignedTo: 'Karan Mehta',
    requesterName: 'Internal QA',
    createdAt: '2026-05-21T13:25:00Z',
    updatedAt: '2026-06-03T08:40:00Z',
    tags: ['ui', 'responsive'],
    comments: []
  },
  {
    id: 'TKT-1043',
    title: 'Stale cache after profile update',
    description:
      'After updating profile details, the old values are shown until a hard refresh clears the cache.',
    status: 'In Progress',
    priority: 'Medium',
    assignedTo: 'Anita Sharma',
    requesterName: 'Enterprise Client B',
    createdAt: '2026-05-20T11:50:00Z',
    updatedAt: '2026-06-23T14:05:00Z',
    tags: ['cache', 'profile'],
    comments: []
  }
];

const fs = require('fs');
const path = require('path');

// Persisted store file. Once tickets are created they are written here so they
// survive server restarts. The seed data above is only used the very first time
// (or if the store file is deleted).
const STORE_PATH = path.join(__dirname, 'tickets.store.json');

function loadTickets() {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(STORE_PATH, 'utf-8'));
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Could not read tickets.store.json, using seed data instead.', err);
  }
  return seedTickets;
}

const tickets = loadTickets();

// Write the current in-memory tickets back to disk so they persist.
function saveTickets() {
  try {
    fs.writeFileSync(STORE_PATH, JSON.stringify(tickets, null, 2), 'utf-8');
  } catch (err) {
    console.error('Could not persist tickets to disk.', err);
  }
}

module.exports = { tickets, saveTickets };
