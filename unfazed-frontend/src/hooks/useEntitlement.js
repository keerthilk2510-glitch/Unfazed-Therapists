import { useAuth } from "../context/AuthContext.jsx";

const TIER_ACCESS = {
  free: ["booking", "portal"],
  plus: ["booking", "portal", "notes", "chat"],
  premium: ["booking", "portal", "notes", "chat", "analytics"]
};

export default function useEntitlement() {
  const { user } = useAuth();
  const tier = user?.tier || "free";

  const hasAccess = (feature) => {
    return TIER_ACCESS[tier]?.includes(feature) || false;
  };

  return { tier, hasAccess };
}