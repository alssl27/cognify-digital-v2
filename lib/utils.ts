export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/London",
  }).format(new Date(date));
}

export function estimateReadingTime(words: string) {
  const count = words.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(count / 220));
}
