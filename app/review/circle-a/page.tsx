import { Nav } from "@/components/sections/Hero";
import { CircleRoom } from "@/components/review/CircleExplorations";
import { ReviewBar } from "@/components/review/ReviewFrame";
import { CIRCLES, linksFor } from "@/lib/review";

export default function CircleA() {
  return (
    <>
      <Nav home={false} />
      <main><CircleRoom /></main>
      <ReviewBar title={`${CIRCLES[0].label}: ${CIRCLES[0].title}`} links={linksFor(CIRCLES, "/review/circle-a")} />
    </>
  );
}
