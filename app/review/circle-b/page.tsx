import { Nav } from "@/components/sections/Hero";
import { CircleWeek } from "@/components/review/CircleExplorations";
import { ReviewBar } from "@/components/review/ReviewFrame";
import { CIRCLES, linksFor } from "@/lib/review";

export default function CircleB() {
  return (
    <>
      <Nav home={false} />
      <main><CircleWeek /></main>
      <ReviewBar title={`${CIRCLES[1].label}: ${CIRCLES[1].title}`} links={linksFor(CIRCLES, "/review/circle-b")} />
    </>
  );
}
