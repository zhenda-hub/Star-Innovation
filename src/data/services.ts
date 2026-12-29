import catalog from "./services.json";

// Keep stable inquiry links and icons separate from editable product copy.
export const offers = [
  { id: "consulting", icon: "users", ...catalog.consulting },
  { id: "python", icon: "code", ...catalog.python },
  { id: "personal", icon: "layers", ...catalog.personal },
  { id: "company", icon: "globe", ...catalog.company },
] as const;

export const custom = { id: "custom", ...catalog.custom };
