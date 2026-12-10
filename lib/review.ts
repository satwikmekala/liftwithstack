/** The design-review explorations, for the review bar and index. */
export const OPENINGS = [
  { href: "/review/opening-a", label: "Opening A", title: "The product overture" },
  { href: "/review/opening-b", label: "Opening B", title: "One workout becomes a world" },
  { href: "/review/opening-c", label: "Opening C", title: "Strength training in motion" },
] as const;

export const CIRCLES = [
  { href: "/review/circle-a", label: "Circle A", title: "A room of Stacks" },
  { href: "/review/circle-b", label: "Circle B", title: "A week among friends" },
  { href: "/review/circle-c", label: "Circle C", title: "A conversation through training" },
] as const;

export const FUTURE = [
  { href: "/review/chatgpt", label: "ChatGPT", title: "Stack in ChatGPT (unreleased)" },
  { href: "/review/smart-stacking", label: "Smart Stacking", title: "Smart Stacking (unreleased)" },
] as const;

export const linksFor = (group: readonly { href: string; label: string }[], current: string) =>
  [{ href: "/review", label: "All" }, ...group.map((item) => ({ href: item.href, label: item.label, current: item.href === current }))];
