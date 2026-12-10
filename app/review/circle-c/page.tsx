import { Nav } from "@/components/sections/Hero";
import { CircleConversation } from "@/components/review/CircleExplorations";
import { ReviewBar } from "@/components/review/ReviewFrame";
import { CIRCLES, linksFor } from "@/lib/review";

export default function CircleC() {
  return (
    <>
      <Nav home={false} />
      <main><CircleConversation /></main>
      <ReviewBar title={`${CIRCLES[2].label}: ${CIRCLES[2].title}`} links={linksFor(CIRCLES, "/review/circle-c")} />
    </>
  );
}
