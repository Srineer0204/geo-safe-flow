import { describe, expect, it } from "vitest";
import {
  ALERTS_PAGE_RECENT_LIMIT,
  DASHBOARD_ALERT_RECENT_LIMIT,
  splitRecentAlerts,
} from "@/lib/alert-utils";

const sampleAlerts = Array.from({ length: 12 }, (_, index) => ({
  id: `alert-${index + 1}`,
  created_at: `2026-12-${String(index + 1).padStart(2, "0")}T00:00:00.000Z`,
}));

describe("recent alert display", () => {
  it("shows the ten latest on the Alerts page and keeps older alerts separate", () => {
    const { recent, older } = splitRecentAlerts(sampleAlerts, ALERTS_PAGE_RECENT_LIMIT);

    expect(recent).toHaveLength(10);
    expect(recent[0].id).toBe("alert-12");
    expect(older.map((alert) => alert.id)).toEqual(["alert-2", "alert-1"]);
  });

  it("limits the dashboard list to the five latest alerts", () => {
    const { recent } = splitRecentAlerts(sampleAlerts, DASHBOARD_ALERT_RECENT_LIMIT);

    expect(recent).toHaveLength(5);
    expect(recent[0].id).toBe("alert-12");
  });
});