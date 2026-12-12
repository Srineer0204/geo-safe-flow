import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, AlertCircle, Info, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import { useAlerts } from "@/hooks/useAlerts";
import { alertType, DASHBOARD_ALERT_RECENT_LIMIT, relativeAlertTime, splitRecentAlerts } from "@/lib/alert-utils";
import { useLanguage } from "@/i18n/LanguageContext";

const iconMap = {
  danger: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

const AlertItem = ({ alert, index }: { alert: ReturnType<typeof useAlerts>["alerts"][number]; index: number }) => {
  const type = alertType(alert.severity);
  const Icon = iconMap[type];
  const isNew = Date.now() - new Date(alert.created_at).getTime() < 86_400_000;
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`p-3 rounded-lg border transition-all ${
         type === "danger"
          ? "bg-risk-high/10 border-risk-high"
           : type === "warning"
          ? "bg-risk-medium/10 border-risk-medium"
          : "bg-primary/5 border-primary/20"
      }`}
    >
      <div className="flex items-start gap-2.5">
        <Icon className={`h-4 w-4 mt-0.5 shrink-0 ${
           type === "danger" ? "text-risk-high" : type === "warning" ? "text-risk-medium" : "text-primary"
        }`} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-foreground truncate">{alert.title}</p>
            {isNew && (
              <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-primary/20 text-primary">New</span>
            )}
          </div>
           <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{alert.description}</p>
           <p className="text-[10px] text-muted-foreground mt-1 font-mono">{alert.source} • {alert.status} • {relativeAlertTime(alert.created_at)}</p>
        </div>
      </div>
    </motion.div>
  );
};

const AlertsPanel = () => {
  const { alerts, loading, error } = useAlerts();
  const { t } = useLanguage();
  const newCount = alerts.filter((alert) => Date.now() - new Date(alert.created_at).getTime() < 86_400_000).length;
  const { recent: recentAlerts } = splitRecentAlerts(alerts, DASHBOARD_ALERT_RECENT_LIMIT);

  return (
    <div className="glass-panel p-4 h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold uppercase tracking-wider">Alerts</h2>
        </div>
        {newCount > 0 && (
          <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-destructive text-destructive-foreground">
            {newCount}
          </span>
        )}
      </div>
       <div className="flex-1 overflow-y-auto space-y-2 pr-1">
         {loading && <p className="text-xs text-muted-foreground text-center py-8">Loading live alerts…</p>}
         {!loading && error && alerts.length === 0 && <p className="text-xs text-risk-high text-center py-8">Live alerts are unavailable.</p>}
         {!loading && !error && alerts.length === 0 && <p className="text-xs text-muted-foreground text-center py-8">No active alerts.</p>}
        <AnimatePresence>
          {recentAlerts.map((alert, i) => (
            <AlertItem key={alert.id} alert={alert} index={i} />
          ))}
        </AnimatePresence>
        {alerts.length > DASHBOARD_ALERT_RECENT_LIMIT && (
          <Link to="/alerts" className="block pt-2 text-center text-xs text-primary hover:underline">
            {t("alerts.viewAll")} ({alerts.length})
          </Link>
        )}
      </div>
    </div>
  );
};

export default AlertsPanel;
