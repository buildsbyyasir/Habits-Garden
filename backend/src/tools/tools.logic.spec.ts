import { runDomainTool } from "./tools.logic";

describe("Habits Garden business logic", () => {
  it("returns a valid result for the demo input", () => {
    const result = runDomainTool("habit_consistency", {targetCompletions:10,completedCount:9,currentStreak:6});
    expect(result).toBeDefined();
  });

  it("rejects invalid input", () => {
    expect(runDomainTool("habit_consistency",{targetCompletions:10,completedCount:11,currentStreak:6})).toThrow();
  });

  it("rejects unknown tool keys", () => {
    expect(() => runDomainTool("unknown_tool", {})).toThrow("Unknown tool.");
  });
});
