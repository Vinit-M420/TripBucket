import type { ReactNode } from "react";
import TripPhoto from "./TripPhoto";

type TicketCardProps = {
  image?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  lazy?: boolean;
  children: ReactNode;
};

// Half circle that "cuts" into the card's side. Filled with the page background, so use the card on stone-50.
const notch = "absolute top-1/2 size-6 -translate-y-1/2 rounded-full border-2 border-green-800 bg-stone-50";

// Trip card shaped like a travel ticket: photo on top, then a tear line, then the stub
const TicketCard = ({ image, title, subtitle, lazy, children }: TicketCardProps) => (
  <li className="group relative flex flex-col rounded-2xl border-2 border-green-800 bg-white
                 transition duration-300 ease-out md:hover:-translate-y-2 md:hover:shadow-xl md:hover:shadow-green-950/15
                 has-[.card-link:focus-visible]:outline-2 has-[.card-link:focus-visible]:outline-offset-2
                 has-[.card-link:focus-visible]:outline-green-700">
    <div className="relative flex aspect-[4/3] flex-col justify-end p-5">
      <TripPhoto src={image} lazy={lazy} className="rounded-t-[14px]" />
      <h3 className="z-[1] text-3xl font-bold tracking-tight text-white [overflow-wrap:anywhere]">{title}</h3>
      {subtitle && <p className="relative mt-1 font-medium text-green-100">{subtitle}</p>}
    </div>

    <div aria-hidden="true" className="relative h-6">
      <div className="absolute inset-x-5 top-1/2 border-t-2 border-dashed border-green-800/40" />
      <div className={`${notch} -left-3.5 [clip-path:inset(0_0_0_50%)]`} />
      <div className={`${notch} -right-3.5 [clip-path:inset(0_50%_0_0)]`} />
    </div>

    <div className="flex grow flex-col px-5 pb-5 pt-1">{children}</div>
  </li>
);

export default TicketCard;
