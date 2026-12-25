import { type Ground, teeth } from "@/utils/weave";

/** The stepped edge where one ground meets the next, as on a kilim. */
export default function Teeth({ above, below }: { above: Ground; below: Ground }): React.ReactElement {
  return (
    <div
      aria-hidden
      className="h-[72px] bg-size-[120px_72px] bg-top [image-rendering:pixelated] max-md:h-[36px] max-md:bg-size-[60px_36px]"
      style={{ backgroundImage: teeth(above, below) }}
    />
  );
}
