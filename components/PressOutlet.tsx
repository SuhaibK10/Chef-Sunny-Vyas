import { InstagramIcon } from "./Icons"

type Props = { outlet: string; logo?: string; instagram?: boolean };

/** The outlet line on a press clipping: its logo (or the Instagram glyph) next to the name. */
export default function PressOutlet({ outlet, logo, instagram }: Props) {
  return (
    <p className="rule-double-b flex items-center gap-2.5 pb-2.5 font-display text-sm font-bold text-chai">
      {logo && <img src={logo} alt="" className="h-7 w-auto rounded-sm" />}
      {instagram && <InstagramIcon className="size-7" />}
      {outlet}
    </p>
  );
}
