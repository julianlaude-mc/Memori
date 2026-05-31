import { BarChart3, Bell, FileText, LayoutDashboard, Link2, Search, ShieldCheck } from "lucide-react";
import { ContainerScroll } from "./ui/container-scroll-animation";

const previewNavigation = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Connections", icon: Link2 },
  { label: "Documents", icon: FileText },
  { label: "Security", icon: ShieldCheck }
];
const previewMetrics = [
  { label: "Records Secured", value: "12,540", delta: "+12.5%" },
  { label: "Active Today", value: "1,024", delta: "+8.2%" },
  { label: "Integrations", value: "8,631", delta: "+15.3%" },
  { label: "Uptime", value: "99.99%", delta: "Excellent" }
];
const previewActivity = [
  { label: "Document verified", time: "2 min ago" },
  { label: "Workflow connected", time: "10 min ago" },
  { label: "Security review complete", time: "1 hr ago" }
];
const previewBars = [32, 58, 46, 70, 54, 66, 82, 74];

export function ResourcesSection() {
  return (
    <section className="section resources-section section-transition" id="resources" aria-labelledby="resources-title">
      <ContainerScroll
        titleComponent={
          <div className="showcase-heading">
            <p className="eyebrow">Platform Preview</p>
            <h2 id="resources-title">
              Every record. Every workflow. <span>One clear system.</span>
            </h2>
            <p>
              An intelligent command view designed for secure, connected operations and decisions that last.
            </p>
          </div>
        }
      >
        <div
          className="platform-preview"
          role="img"
          aria-label="Memori platform dashboard preview with secured records, integrations, system activity, and performance data."
        >
          <div className="preview-sidebar" aria-hidden="true">
            <p className="preview-wordmark">memori</p>
            <div className="preview-navigation">
              {previewNavigation.map((item, index) => (
                <span className={index === 0 ? "is-current" : ""} key={item.label}>
                  <item.icon size={16} />
                  {item.label}
                </span>
              ))}
            </div>
          </div>
          <div className="preview-workspace" aria-hidden="true">
            <header className="preview-topbar">
              <p>Operations Dashboard</p>
              <span>
                <Search size={17} />
                <Bell size={17} />
              </span>
            </header>
            <div className="preview-metrics">
              {previewMetrics.map((metric) => (
                <div className="preview-metric" key={metric.label}>
                  <span>{metric.label}</span>
                  <strong>{metric.value}</strong>
                  <small>{metric.delta}</small>
                </div>
              ))}
            </div>
            <div className="preview-detail">
              <div className="preview-activity">
                <p>System Activity</p>
                {previewActivity.map((activity) => (
                  <span key={activity.label}>
                    <ShieldCheck size={14} />
                    <strong>{activity.label}</strong>
                    <small>{activity.time}</small>
                  </span>
                ))}
              </div>
              <div className="preview-performance">
                <div>
                  <p>Performance Overview</p>
                  <BarChart3 size={16} />
                </div>
                <div className="preview-bars">
                  {previewBars.map((height, index) => (
                    <span key={`bar-${index}`} style={{ height: `${height}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </ContainerScroll>
    </section>
  );
}
