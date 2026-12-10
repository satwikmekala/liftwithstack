import { awaitingConfirmation, STAGE } from "@/lib/availability";

const NAMES: Record<string, string> = {
  circleWeek: "Circle’s This Week feed", circleCheers: "Cheers", circleTalk: "For you and conversations", circlePrReplies: "Replying about a PR", momentsSharing: "Photo sharing to Circle",
  stackers: "Stackers", monthlyRecap: "Monthly recap", pricing: "Trial and pricing",
};

/** Preview deployments only: says which parts of the page are waiting on confirmation and are hidden in production. */
export function PreviewRibbon() {
  if (STAGE !== "preview") return null;
  const items = awaitingConfirmation().map((feature) => NAMES[feature] ?? feature);
  return (
    <aside className="preview-ribbon" aria-label="Preview notes">
      <b>Preview</b>
      <span>Shown here, hidden in production until confirmed: {items.join(", ")}.</span>
    </aside>
  );
}
