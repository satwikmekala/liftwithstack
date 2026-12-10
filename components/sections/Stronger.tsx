import { Illuminated } from "./Illuminated";
import { Progress } from "./Progress";
import { ShareShowcase } from "./ShareShowcase";

/**
 * Chapter 05, Your progress. One scene (the workout, its muscles on the full-size figure, a lift
 * over ten weeks), the real Progress tab to explore, then sharing: real Stories made with Stack's cards.
 */
export function Stronger() {
  return (
    <div className="chapter stronger" id="progress" data-chapter="progress">
      <Illuminated />
      <div className="lit-bridge">
        <p className="lit-bridge__title">There’s a lot to discover in your progress.</p>
        <p className="lit-bridge__body">Explore your muscle map, revisit any lift and keep track of your personal records.</p>
      </div>
      <Progress />
      <ShareShowcase />
    </div>
  );
}
