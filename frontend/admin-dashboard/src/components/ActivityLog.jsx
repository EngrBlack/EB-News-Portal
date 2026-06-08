import { format, parseISO } from "date-fns";
import { useData } from "../context/DataContext";

function ActivityLog() {
  const { logs } = useData();

  const getLogDotClass = (action) => {
    switch (action) {
      case "create":
        return "log-dot-create";
      case "update":
        return "log-dot-update";
      case "delete":
        return "log-dot-delete";
      case "login":
        return "log-dot-login";
      default:
        return "log-dot bg-muted-foreground";
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title text-lg">Recent Activity</h3>
        <p className="card-description">Latest actions in the system</p>
      </div>
      <div className="card-content">
        <div className="space-y-1 max-h-[400px] overflow-auto scrollbar-thin">
          {logs.slice(0, 20).map((log) => (
            <div key={log.id} className="log-item">
              <div className={getLogDotClass(log.action)} />
              <div className="flex-1 min-w-0">
                <p className="text-sm">{log.message}</p>
                <p className="text-xs text-muted-foreground">
                  {log.userName} •{" "}
                  {format(parseISO(log.timestamp), "MMM d, yyyy h:mm a")}
                </p>
              </div>
            </div>
          ))}
          {logs.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
              No activity yet
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
export default ActivityLog;
