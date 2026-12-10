import { Nav } from "@/components/sections/Hero";
import { ChatGptDemo } from "@/components/review/Unreleased";
import { ReviewBar } from "@/components/review/ReviewFrame";
import { FUTURE, linksFor } from "@/lib/review";

export default function ChatGPTReview() {
  return (
    <>
      <Nav home={false} />
      <main><ChatGptDemo /></main>
      <ReviewBar title="Unreleased: designed for review, not shown on the site" links={linksFor(FUTURE, "/review/chatgpt")} />
    </>
  );
}
