export const transitions: Record<string, string> = {
  "pause": "paused",
  "resume": "active",
  "complete": "completed",
  "archive": "archived"
};
export function resolveAction(action: string): string {
  const next = transitions[action];
  if (!next) throw new Error(`Unsupported workflow action: ${action}`);
  return next;
}
