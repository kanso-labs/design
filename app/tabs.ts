// A component's pages, as Material's and Fluent's component pages split
// theirs. The first is the component's own path; each other is a path under
// it, prerendered as a page of its own.
export const TABS = [
  { path: '', title: 'Overview' },
  { path: 'usage', title: 'Usage' },
  { path: 'specs', title: 'Specs' },
  { path: 'accessibility', title: 'Accessibility' },
  { path: 'code', title: 'Code' },
] as const

export type Tab = (typeof TABS)[number]

export function tabOf(path: string | undefined) {
  return TABS.find((tab) => tab.path === (path ?? ''))
}
