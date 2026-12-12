import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const migrationSql = readFileSync(
  resolve(process.cwd(), "drizzle/migrations/0000_restrict_alert_reads_to_trusted_sources.sql"),
  "utf8",
);

describe("alerts read access", () => {
  it("limits signed-in reads to NOAA and USGS alerts", () => {
    expect(migrationSql).toContain(
      "USING (source IN ('NOAA Weather Service', 'USGS Earthquake Hazards Program'))",
    );
    expect(migrationSql).not.toContain("USING (true)");
  });
});