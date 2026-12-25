import { type Ground, teeth } from "@/utils/weave";

/** The stepped edge where one ground meets the next, as on a kilim. */
export default function Teeth({ above, below }: { above: Ground; below: Ground }): React.ReactElement {
  return (
    // Fitted between the side borders, so no diamond is cut.
    <div
      aria-hidden
      className="mx-[12px] h-[36px] bg-size-[6px_6px,60px_36px,100%_100%] [background-repeat:repeat,round_no-repeat,no-repeat] [image-rendering:pixelated] md:mx-[56px] md:h-[72px] md:bg-size-[6px_6px,120px_72px,100%_100%]"
      style={{ backgroundImage: `var(--wool), ${teeth(above, below)}` }}
    />
  );
}
