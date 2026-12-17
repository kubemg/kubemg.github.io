import { doc } from './site'

/** What the home page says about the newest release. Rewrite it with each one. */
export const release = {
  version: '0.18',
  notes: [
    {
      name: 'Vulnerability alerts',
      text: 'kubemg reads the scanner in your cluster and puts what matters first: vulnerabilities attackers already use, then severe ones with a fix. From each you can see who used the workload since it became public.',
      href: doc('clusters/vulnerability-alerts/'),
    },
    {
      name: 'A separate address for agents',
      text: 'Agents can have an address that answers only their tunnel and the install download. The console and the API can then stay on your own network.',
      href: doc('install/kubernetes/#a-separate-address-for-agents'),
    },
    {
      name: 'A calmer console',
      text: 'Every page says less and shows the same. Details moved into tabs, and integrations have a page of their own.',
      href: undefined,
    },
  ],
  shot: {
    name: 'findings',
    alt: 'The vulnerabilities of one workload. Each has its severity, the version that fixes it, and links to accept the risk or to see who used the workload since it became public.',
    caption: 'One workload’s findings. The last one was accepted with a reason, so it no longer counts.',
  },
}
