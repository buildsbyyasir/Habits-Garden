import { resolveAction } from "./workflow";
describe("workflow actions", () => {
  it("maps valid actions to a status", () => { expect(resolveAction(Object.keys({"pause": "paused", "resume": "active", "complete": "completed", "archive": "archived"})[0])).toBe(Object.values({"pause": "paused", "resume": "active", "complete": "completed", "archive": "archived"})[0]); });
  it("rejects unsupported actions", () => { expect(() => resolveAction("not-a-real-action")).toThrow("Unsupported workflow action"); });
});
