// Item path syntax reference returned by `itemPath.check` without a query.
// Written for scripts and AI agents. Every example is parsed by the specs.
export const itemPathExamples: { query: string; meaning: string }[] = [
  { query: '//@today', meaning: 'items tagged @today, anywhere' },
  { query: '//not @done', meaning: 'items not tagged @done' },
  { query: '//@due <[d] today', meaning: '@due date before today' },
  { query: '//@due <=[d] +7 days', meaning: '@due within the next week' },
  { query: '//@priority >=[n] 2', meaning: 'numeric comparison' },
  { query: '//@type = task and not @done', meaning: 'unfinished tasks (attribute form)' },
  { query: '//task not @done', meaning: 'unfinished tasks (type shortcut)' },
  { query: '/project Inbox', meaning: 'top-level project whose text contains "Inbox"' },
  { query: '/project Inbox//task', meaning: 'all tasks inside that project' },
  { query: '/project Inbox/*', meaning: 'direct children of that project' },
  { query: '//project *//@today', meaning: '@today items inside any project' },
  { query: '//milk', meaning: 'text contains "milk" (case-insensitive)' },
  { query: '//"buy milk"', meaning: 'quote text with spaces or keywords' },
  { query: '//@text beginswith[s] "Buy"', meaning: 'case-sensitive prefix match' },
  { query: '//@text matches "\\\\d+ apples"', meaning: 'regular expression match (escape backslashes)' },
  { query: '//@tags contains[l] home', meaning: 'list modifier: comma-separated value contains "home"' },
  { query: '//@done except //@text = Archive://@done', meaning: 'done items outside Archive' },
  { query: '//@today union //@flag', meaning: 'either tag (also intersect, except)' },
  { query: '//task[0]', meaning: 'first task (slices: [0], [-1], [1:3])' },
  { query: '//@today/ancestor::project', meaning: 'projects containing @today items' },
  { query: '//@today/parent::*', meaning: 'parents of @today items' },
];

export const itemPathCookbook = [
  'TaskPaper item paths select items like XPath selects XML nodes.',
  '',
  'Steps: "/" searches children, "//" searches all descendants. Axes: ancestor::, ancestor-or-self::, parent::, child::, descendant::, descendant-or-self::, following-sibling::, following::, preceding-sibling::, preceding::, self::.',
  'Type shortcuts after a step: project, task, note. "*" matches any item.',
  'Predicates: [@attribute] [relation[modifier]] value. Without an attribute the predicate tests @text, the full line. Relations: contains (default), beginswith, endswith, matches, =, !=, <, <=, >, >=. Modifiers: [i] case-insensitive (default), [s] case-sensitive, [n] number, [d] date, [l] comma-separated list.',
  'Attributes: @text, @type, and tags by name (@due, @done). Combine predicates with and, or, not, and parentheses. Combine paths with union, intersect, except.',
  'Date values with [d]: today, tomorrow, yesterday, 2026-10-12, "+7 days", "next monday".',
  '',
  'Examples:',
  ...itemPathExamples.map((each) => `  ${each.query}    ${each.meaning}`),
].join('\n');
