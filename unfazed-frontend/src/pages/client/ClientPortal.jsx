import { useAuth } from "../../context/AuthContext.jsx";
import useEntitlement from "../../hooks/useEntitlement.js";
import Button from "../../components/common/Button.jsx";

export default function ClientPortal() {
  const { user } = useAuth();
  const { tier, hasAccess } = useEntitlement();

  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Client Portal</span>
        <h1 className="h1">Welcome, {user?.name || "there"}</h1>
        <p className="lead">Your current plan: {tier}</p>

        <div className="grid grid-3" style={{ marginTop: 34 }}>
          <PortalCard title="Upcoming Sessions" description="View and manage your scheduled therapy sessions." />
          <PortalCard title="Therapist Notes" description="Access session summaries and shared resources." locked={!hasAccess("notes")} />
          <PortalCard title="Secure Chat" description="Message your therapist between sessions." locked={!hasAccess("chat")} />
        </div>

        <div style={{ marginTop: 34 }}>
          <Button href="/booking">Book Another Session</Button>
        </div>
      </div>
    </section>
  );
}

function PortalCard({ title, description, locked }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p className="lead" style={{ fontSize: 15 }}>{description}</p>
      <Button href={locked ? "/payment" : "#"} variant={locked ? "outline" : "primary"}>
        {locked ? "Upgrade to Access" : "Open"}
      </Button>
    </div>
  );
}