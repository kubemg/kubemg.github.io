import { doc } from './site'

export interface Capability {
  name: string
  text: string
  href: string
}

interface Shot {
  /** A pair in src/assets/screens: `<name>-light.png` and `<name>-dark.png`. */
  name: string
  alt: string
  caption: string
  /** Tall and slim, so it stands beside the words instead of under them. */
  narrow?: boolean
}

interface Answer {
  question: string
  answer: string
  shot: Shot
}

export interface Area {
  slug: 'access' | 'operate' | 'observe' | 'audit' | 'protect'
  name: string
  /** One or two sentences, shown on the home page and at the top of the page. */
  summary: string
  answers: Answer[]
  capabilities: Capability[]
  guide: { label: string; href: string }
}

export const areas: Area[] = [
  {
    slug: 'access',
    name: 'Access',
    summary:
      'Give someone a role on a cluster, or on a few of its namespaces, for as long as they need it. Their credentials expire on their own.',
    answers: [
      {
        question: 'What does somebody get?',
        answer:
          'A person signs in with your identity provider or a local account, and reaches only the clusters and namespaces they were granted. They keep using kubectl. The kubeconfig they hold points at kubemg instead of the cluster, so there is a place to take it back.',
        shot: {
          name: 'kubeconfig',
          alt: 'The kubeconfig sheet: a choice of how long the credential lives, a countdown of the time left, and the generated file.',
          caption: 'Generating a kubeconfig. The choices stop at the longest lifetime your install allows.',
          narrow: true,
        },
      },
    ],
    capabilities: [
      {
        name: 'Grants by cluster and namespace',
        text: 'Give a person or a group view, edit or cluster-admin on one cluster, or on a list of its namespaces.',
        href: doc('access/model/'),
      },
      {
        name: 'Single sign-on',
        text: 'OIDC, SAML and LDAP, with your provider’s groups mapped onto kubemg groups.',
        href: doc('access/sso/'),
      },
      {
        name: 'Two-factor sign-in',
        text: 'Security keys, passkeys and authenticator apps, for local and LDAP accounts.',
        href: doc('access/mfa/'),
      },
      {
        name: 'Kubeconfigs that expire',
        text: 'One hour by default and never more than 90 days. On agent clusters, revoking one takes effect on its next call.',
        href: doc('access/kubeconfigs/'),
      },
      {
        name: 'The kubemg command line',
        text: 'Sign in once in the browser. After that kubectl, helm and k9s get credentials that last fifteen minutes.',
        href: doc('access/cli/'),
      },
      {
        name: 'A stronger role for a while',
        text: 'Ask for it with a reason and an end time. Somebody else has to approve it.',
        href: doc('access/jit/'),
      },
      {
        name: 'Machine accounts',
        text: 'Give a pipeline its own revocable token. It has no password and can never become an administrator.',
        href: doc('access/machine-accounts/'),
      },
    ],
    guide: { label: 'Read the access guide', href: doc('access/model/') },
  },
  {
    slug: 'operate',
    name: 'Operate',
    summary:
      'Live state, logs, terminals and Helm for every cluster in one console. It works under your own identity, so the cluster still decides what you may do.',
    answers: [
      {
        question: 'What can you do from here?',
        answer:
          'Most of what you open a terminal for. The console reads live cluster state through the same path a kubectl call takes, shows what is wrong in the cluster’s own words, and lets you act on it from the same panel.',
        shot: {
          name: 'pods',
          alt: 'The pods of one namespace. Use by workload, restarts, failed image pulls, throttling and pods at their limit stand above the list.',
          caption: 'The pods of one namespace. What is going wrong comes first, then the list.',
        },
      },
    ],
    capabilities: [
      {
        name: 'A browser for every resource',
        text: 'Workloads, networking, storage, config, RBAC and the custom resources each cluster actually serves.',
        href: doc('clusters/explore/'),
      },
      {
        name: 'Logs across a workload',
        text: 'Follow up to eight pods of a Deployment at once, in the order things happened.',
        href: doc('clusters/terminals-and-logs/#pooled-workload-logs'),
      },
      {
        name: 'Terminals in the browser',
        text: 'Open a shell in a container, or a kubectl shell on the cluster, without installing anything.',
        href: doc('clusters/terminals-and-logs/#the-in-browser-terminal'),
      },
      {
        name: 'Scale, restart, edit, create',
        text: 'Change one object or a selection. An edit shows you the difference before it writes.',
        href: doc('clusters/actions/'),
      },
      {
        name: 'The whole Helm lifecycle',
        text: 'Install, upgrade, roll back and uninstall releases through the same tunnel.',
        href: doc('clusters/helm/'),
      },
      {
        name: 'The traffic map',
        text: 'Follow a route from Ingress to Service to workload to pod. Broken links are drawn as broken.',
        href: doc('clusters/explore/#the-traffic-map'),
      },
      {
        name: 'The events timeline',
        text: 'What broke in the last fifteen minutes, grouped by the object it happened to.',
        href: doc('clusters/events/'),
      },
    ],
    guide: { label: 'Read the operations guide', href: doc('clusters/explore/') },
  },
  {
    slug: 'observe',
    name: 'Observe',
    summary:
      'Use, capacity, cost and GitOps drift, read from your clusters and the Prometheus, VictoriaMetrics or Loki you already run. kubemg stores no metrics of its own.',
    answers: [
      {
        question: 'Where do the numbers come from?',
        answer:
          'From each cluster and the backends next to it. Live use comes from the Metrics API, history from a datasource you register per cluster. The browser never sends a query: the server writes it, limited to the namespaces the reader was granted.',
        shot: {
          name: 'dashboard',
          alt: 'A cluster dashboard: dials for CPU and memory, use per node, and charts of the last day.',
          caption: 'A cluster’s dashboard, with live use at the top and the last day below it.',
        },
      },
    ],
    capabilities: [
      {
        name: 'Metrics and logs',
        text: 'Charts from Prometheus, VictoriaMetrics, Thanos or Mimir. Log search from Loki or VictoriaLogs.',
        href: doc('observability/metrics-and-logs/'),
      },
      {
        name: 'Node capacity',
        text: 'See what is reserved, what is used, and the largest pod that would still fit.',
        href: doc('clusters/capacity/'),
      },
      {
        name: 'Cost and waste',
        text: 'Find requests nobody uses, volumes nothing mounts and idle load balancers. Priced at your own rates.',
        href: doc('clusters/waste/'),
      },
      {
        name: 'GitOps drift',
        text: 'See which objects no longer match Git, as Argo CD or Flux recorded it.',
        href: doc('clusters/gitops/'),
      },
      {
        name: 'Alerts and silences',
        text: 'Read what Alertmanager is firing, silence it with a reason, and write alarms for an object you care about.',
        href: doc('observability/alerts/'),
      },
    ],
    guide: { label: 'Read the observability guide', href: doc('observability/datasources/') },
  },
  {
    slug: 'audit',
    name: 'Audit',
    summary:
      'Who did what, to which cluster, and whether it worked. Refused calls are recorded like the rest, and shells can be played back.',
    answers: [
      {
        question: 'What ends up on the record?',
        answer:
          'Every call kubemg passes to a cluster, and every one it turns away. Shells, followed logs and port-forwards are written down twice, when they open and when they close, so a long session is visible while it is still running.',
        shot: {
          name: 'replay',
          alt: 'Replaying a recorded shell session: who, where, for how long, and the terminal output with playback controls.',
          caption: 'Replaying a shell. Watching a recording is itself written to the trail.',
        },
      },
    ],
    capabilities: [
      {
        name: 'The audit trail',
        text: 'Search by person, cluster, verb, status or time. Each record names the account and the identity the cluster saw.',
        href: doc('audit/trail/'),
      },
      {
        name: 'Session recordings',
        text: 'Every exec and attach is recorded by default and can be encrypted at rest. Keystrokes stay out unless you ask for them.',
        href: doc('audit/session-recording/'),
      },
      {
        name: 'Access since disclosure',
        text: 'When a vulnerability becomes public, open the trail from that day and see who used the workload.',
        href: doc('clusters/vulnerability-alerts/#access-since-disclosure'),
      },
      {
        name: 'Forwarding to a SIEM',
        text: 'Push the complete trail to a syslog collector, as RFC 5424 with a JSON message.',
        href: doc('audit/trail/#forwarding-the-trail'),
      },
      {
        name: 'Alarms',
        text: 'Send cluster events, audit records and newly exploited vulnerabilities to Alertmanager, Slack, Teams, PagerDuty, ServiceNow or a webhook.',
        href: doc('audit/alarms/'),
      },
    ],
    guide: { label: 'Read the audit guide', href: doc('audit/trail/') },
  },
  {
    slug: 'protect',
    name: 'Protect',
    summary:
      'Refuse the command nobody should run, even for people who are allowed to run it. Know which workloads carry a vulnerability that attackers already use.',
    answers: [
      {
        question: 'What stands in the way?',
        answer:
          'Two checks. The cluster’s own RBAC decides what a role may do, exactly as it does without kubemg. Guardrails cover what RBAC cannot say, such as “an administrator may delete things, but never a whole namespace”.',
        shot: {
          name: 'guardrails',
          alt: 'The guardrails page, listing rules with their pattern, whether they cover API calls or commands, and whether they block or warn.',
          caption: 'Guardrail rules. The starter set arrives switched off, so an upgrade never begins refusing calls.',
        },
      },
      {
        question: 'Which vulnerability comes first?',
        answer:
          'The one you can do something about. Trivy Operator scans the images inside your cluster and kubemg reads what it finds. A workload turns red when attackers are known to use one of its vulnerabilities, or when a critical one has a fix and the workload can be reached from outside. The rest stays quiet.',
        shot: {
          name: 'vulnerabilities',
          alt: 'The Vulnerabilities page of a cluster, listing the workloads that need attention with their counts and how many findings are known to be exploited.',
          caption: 'Vulnerabilities in one cluster. Only its administrators see this page, because a list of what is vulnerable is also a list of targets.',
        },
      },
    ],
    capabilities: [
      {
        name: 'Command guardrails',
        text: 'Block or flag API calls and shell commands by pattern, for the whole fleet or one cluster.',
        href: doc('access/guardrails/'),
      },
      {
        name: 'Vulnerability alerts',
        text: 'See the workloads that need a fix now, marked on their own rows and panels as well as on a page of their own.',
        href: doc('clusters/vulnerability-alerts/'),
      },
      {
        name: 'Accepted risks',
        text: 'Set a finding aside with a reason and a date. It stays visible, and counts again when the date passes.',
        href: doc('clusters/vulnerability-alerts/#accepting-a-risk'),
      },
      {
        name: 'The cluster’s RBAC, readable',
        text: 'List roles and bindings, and ask the cluster what any identity may do.',
        href: doc('access/rbac-visibility/'),
      },
      {
        name: 'Security posture',
        text: 'Find privileged containers, host mounts and namespaces without a NetworkPolicy, ranked by what they permit.',
        href: doc('clusters/security-posture/'),
      },
      {
        name: 'Secrets stay in the cluster',
        text: 'Lists show key names only. Revealing one value needs its own permission and is always recorded.',
        href: doc('introduction/security-model/#what-is-redacted-and-what-never-leaves-the-server'),
      },
    ],
    guide: { label: 'Read the security model', href: doc('introduction/security-model/') },
  },
]
