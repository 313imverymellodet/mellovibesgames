// The iPhone games that are on sale. Used by the home page and by tools/landings.mjs.
// Add a game here once Apple has released it, never before.
export const APPS = [
  { slug: "wide-awake", id: "6852853619", name: "Wide Awake", kind: "Coffee tycoon", line: "Wake a sleeping city, one cup at a time.", color: "#ffd21f" },
  { slug: "kind-regards", id: "6851913691", name: "Kind Regards", kind: "Cozy IT comedy", line: "You're the only IT person in town. It's never what the ticket says.", color: "#8fb4ff" },
  { slug: "jump-shop", id: "6850488758", name: "Jump Shop", kind: "Idle garage", line: "Fix the car. Hit nitro. Send it off the ramp.", color: "#ff9a3c" },
  { slug: "mendwell", id: "6849727998", name: "Mendwell", kind: "Cozy repair shop", line: "Mend what people love, then hand it back.", color: "#e0a246", icon: "icon.png" },
  { slug: "orbit-depot", id: "6848456851", name: "Orbit Depot", kind: "Space warehouse", line: "Pick, pack and ship from a depot in orbit.", color: "#ffd24a" },
];
export const icon = (a) => `/${a.slug}/img/${a.icon || "icon.jpg"}`;
export const storeUrl = (a, ct) => `https://apps.apple.com/app/apple-store/id${a.id}?pt=129691761&ct=${ct}&mt=8`;
export const dropUrl = (place) => `https://www.thegamerscene.news/subscribe?utm_source=mellovibes&utm_medium=referral&utm_campaign=games_hub&utm_content=${place}`;
