import { Nav } from "@/components/sections/Hero";
import { SmartStackingDemo } from "@/components/review/Unreleased";
import { ReviewBar } from "@/components/review/ReviewFrame";
import { FUTURE, linksFor } from "@/lib/review";

export default function SmartStackingReview() {
  return (
    <>
      <Nav home={false} />
      <main><SmartStackingDemo /></main>
      <ReviewBar title="Unreleased: designed for review, not shown on the site" links={linksFor(FUTURE, "/review/smart-stacking")} />
    </>
  );
}
