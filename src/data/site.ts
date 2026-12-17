const docs = 'https://kubemg.readthedocs.io/en/latest'
const repo = 'https://github.com/kubemg/kubemg'

export const site = {
  name: 'kubemg',
  title: 'kubemg: no inbound ports, every call on the record',
  description:
    'An open source gateway and console for a fleet of Kubernetes clusters. Each cluster dials out, people come in through kubemg, and every call is recorded.',
}

export const doc = (path: string) => `${docs}/${path}`

export const links = {
  docs: doc(''),
  quickstart: doc('getting-started/quickstart/'),
  kubernetes: doc('install/kubernetes/'),
  compose: doc('install/docker-compose/'),
  airGapped: doc('install/air-gapped/'),
  checklist: doc('install/production-checklist/'),
  securityModel: doc('introduction/security-model/'),
  threatModel: doc('introduction/threat-model/'),
  contributing: doc('dev/contributing/'),
  developer: doc('dev/'),
  repo,
  releases: `${repo}/releases`,
  issues: `${repo}/issues`,
  discussions: `${repo}/discussions`,
  notice: `${repo}/blob/master/NOTICE`,
}
