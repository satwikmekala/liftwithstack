import { ChapterHead } from "@/components/ui/Chapter";
import { BodyMap } from "./BodyMap";
import { Progress } from "./Progress";
import { Recap } from "./Recap";

/**
 * Chapter 05, See yourself getting stronger: one chapter for what used to be three sections.
 * First what has changed (a lift, the muscles, a highlight), then the Body Map as it works
 * inside a workout, then the summary of the workout the page has been following.
 */
export function Stronger() {
  return (
    <div className="chapter stronger" id="progress" data-chapter="progress">
      <ChapterHead number="05" label="SEE YOURSELF GETTING STRONGER" id="progress-title" title="Progress has substance.">
        The muscles you’ve trained, how each lift has moved, and the highlights worth knowing.
      </ChapterHead>
      <Progress />
      <BodyMap />
      <Recap />
    </div>
  );
}
