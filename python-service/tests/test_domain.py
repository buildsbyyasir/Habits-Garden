import pytest
from app.domain import run_tool, run_analytics


def test_habitsgarden_primary_tool():
    result = run_tool("habit_consistency", {"targetCompletions":20,"completedCount":17,"currentStreak":9})
    assert isinstance(result, dict)
    assert result


def test_unknown_tool_is_rejected():
    with pytest.raises(ValueError):
        run_tool("unknown-tool", {})


def test_unknown_analytics_is_rejected():
    with pytest.raises(ValueError):
        run_analytics("unknown-action", {})


def test_project_analytics():
    result = run_analytics("habit-trends", {"days":[{"completed":True},{"completed":True},{"completed":False},{"completed":True}]})
    assert result["adherencePct"] == 75
    assert result["longestStreakInRange"] == 2
