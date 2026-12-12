import type { Tables } from "@/integrations/supabase/types";

export type AlertRow = Tables<"alerts">;
export type AlertType = "danger" | "warning" | "info";

export const ALERTS_PAGE_RECENT_LIMIT = 10;
export const DASHBOARD_ALERT_RECENT_LIMIT = 5;

export const splitRecentAlerts = <T extends { created_at: string }>(alerts: readonly T[], limit: number) => {
  const sorted = [...alerts].sort(
    (first, second) => new Date(second.created_at).getTime() - new Date(first.created_at).getTime(),
  );
  const safeLimit = Math.max(0, Math.floor(limit));
  return { recent: sorted.slice(0, safeLimit), older: sorted.slice(safeLimit) };
};

export const alertType = (severity: string): AlertType => {
  if (severity === "critical" || severity === "high") return "danger";
  if (severity === "medium") return "warning";
  return "info";
};

export const relativeAlertTime = (timestamp: string) => {
  const elapsedSeconds = Math.round((Date.now() - new Date(timestamp).getTime()) / 1000);
  const units: Array<[Intl.RelativeTimeFormatUnit, number]> = [
    ["year", 31_536_000],
    ["month", 2_592_000],
    ["day", 86_400],
    ["hour", 3_600],
    ["minute", 60],
  ];
  const unit = units.find(([, seconds]) => Math.abs(elapsedSeconds) >= seconds) ?? ["second", 1] as const;
  return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(
    -Math.round(elapsedSeconds / unit[1]),
    unit[0],
  );
};

export const alertLocation = (alert: AlertRow) => alert.affected_region ?? "Location unavailable";