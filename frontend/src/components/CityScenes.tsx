import type { ReactNode } from 'react';

// One small landmark picture per city, all drawn on the same 48x48 grid with the same few colours
const DARK = "#14532d";
const MID = "#4d7c5f";
const LIGHT = "#f5f5f4";
const RED = "#b8503a";
const SUN = "#e9b44c";

const SKY = { day: "#cfe0e3", dusk: "#f0d3b8", sand: "#eee0c2", sage: "#d5e0d0" };

const Scene = ({ sky, children }: { sky: string; children: ReactNode }) => (
  <svg viewBox="0 0 48 48" className="size-full" aria-hidden="true">
    <rect width="48" height="48" fill={sky} />
    {children}
  </svg>
);

// Sagrada Família
export const Barcelona = () => (
  <Scene sky={SKY.sand}>
    <circle cx="38" cy="12" r="4.5" fill={SUN} />
    <path d="M8 42 10 21q1.5-6 3 0l2 21zM33 42l2-21q1.5-6 3 0l2 21z" fill={MID} />
    <path d="M14.5 42 17 13q1.7-7 3.4 0L23 42zM25 42l2.6-29q1.7-7 3.4 0l2.5 29z" fill={DARK} />
    <path d="M13 42V33l11-8 11 8v9z" fill={DARK} />
    <path d="M21 42v-6a3 3 0 0 1 6 0v6z" fill={SUN} />
    <g fill={SKY.sand}>
      <path d="M18 18h1.4v4H18zM18 25h1.4v3H18zM28.6 18H30v4h-1.4zM28.6 25H30v3h-1.4z" />
    </g>
    <path d="M0 42h48v6H0z" fill={MID} />
  </Scene>
);

// Tokyo Tower
export const Tokyo = () => (
  <Scene sky={SKY.day}>
    <path d="M0 36q12-8 24-2t24-2v16H0z" fill={MID} />
    <path d="M23.3 4h1.4l.8 13 2.2 11L34 43h-5.5Q24 32 19.5 43H14l6.3-15 2.2-11z" fill={RED} />
    <path d="M20.5 17h7v2.6h-7zM17.5 28h13v3h-13z" fill={LIGHT} />
    <path d="M0 43h48v5H0z" fill={DARK} />
  </Scene>
);

// Marina Bay Sands
export const Singapore = () => (
  <Scene sky={SKY.dusk}>
    <circle cx="37" cy="9" r="4" fill={SUN} />
    <path d="M10 38 11.5 18h6L19 38zM19.8 38l1.2-20h6l1.2 20zM29 38l1.5-20h6L38 38z" fill={DARK} />
    <path d="M5 14q19-2 39 0-2 4.5-6 4.5H10Q6 18.5 5 14z" fill={LIGHT} />
    <path d="M12 23h5M11.7 28h5.8M11.4 33h6.4M21.5 23h5M21.2 28h5.6M21 33h6M31 23h5M30.7 28h5.8M30.4 33h6.4" stroke={SKY.dusk} strokeWidth="1" />
    <path d="M0 38h48v10H0z" fill={MID} />
    <path d="M8 42h12M26 44.5h14" stroke={LIGHT} strokeWidth="1.2" strokeLinecap="round" opacity=".7" />
  </Scene>
);

// Christ the Redeemer above the bay
export const Rio = () => (
  <Scene sky={SKY.sand}>
    <circle cx="10" cy="13" r="5" fill={SUN} />
    <path d="M28 42q3-19 9-19t11 14v5z" fill={MID} />
    <path d="M0 42q10-4 15-12 4-5 9-5t9 6q5 8 9 11z" fill={DARK} />
    <g fill={LIGHT} stroke={DARK} strokeWidth=".8" strokeLinejoin="round">
      <path d="M13.5 12.5h8V11h5v1.5h8v3l-7 .8.8 9.7h-8.6l.8-9.7-7-.8z" />
      <circle cx="24" cy="8.3" r="2.5" />
    </g>
    <path d="M0 41h48v7H0z" fill="#8fb3b5" />
  </Scene>
);

// Gondola
export const Venice = () => (
  <Scene sky={SKY.dusk}>
    <path d="M4 30V17h9v13zM15 30V12h8v18zM37 30V15h8v15z" fill={LIGHT} />
    <path d="M3 17l5.5-4 5.5 4zM14 12l5-4 5 4zM36 15l5-4 5 4z" fill={RED} />
    <path d="M7 20h3v4H7zM17.5 16h3v4h-3zM39.5 19h3v4h-3z" fill={DARK} />
    <path d="M0 30h48v18H0z" fill="#8fb3b5" />
    <path d="M5 29q0 8 8 8h20q8 0 10-9l2 .5Q44 41 33 41.5H14Q3.5 41 3 29.5z" fill={DARK} />
    <path d="M28 37v-9l2-3 2 3v9z" fill={LIGHT} />
    <circle cx="30" cy="22.8" r="2.2" fill={DARK} />
    <path d="M27 21h6" stroke={SUN} strokeWidth="1.4" strokeLinecap="round" />
    <path d="M35 20 25 45" stroke={DARK} strokeWidth="1.2" strokeLinecap="round" />
  </Scene>
);

// Golden Gate Bridge
export const SanFrancisco = () => (
  <Scene sky={SKY.day}>
    <path d="M0 36q8-11 17-5t14-3 17 4v16H0z" fill={MID} />
    <path d="M0 24Q8 23 13.5 9 24 41 34.5 9 40 23 48 24" fill="none" stroke={RED} strokeWidth="1.4" />
    <path d="M5 23v10M9 19v14M18 20v13M22 25v8M26 25v8M30 20v13M39 19v14M43 23v10" stroke={RED} strokeWidth=".7" />
    <path d="M11.5 7h4v35h-4zM32.5 7h4v35h-4z" fill={RED} />
    <path d="M0 32h48v2.6H0z" fill={RED} />
    <path d="M0 41h48v7H0z" fill="#8fb3b5" />
  </Scene>
);

// Nyhavn's painted houses
export const Copenhagen = () => (
  <Scene sky={SKY.day}>
    <path d="M3 38V18l5.5-7 5.5 7v20z" fill={SUN} />
    <path d="M14 38V14l5.5-7 5.5 7v24z" fill={RED} />
    <path d="M25 38V19l5-7 5 7v19z" fill={LIGHT} />
    <path d="M35 38V16l5-7 5 7v22z" fill={MID} />
    <g fill={DARK}>
      <path d="M5.5 20h2v3.5h-2zM9.5 20h2v3.5h-2zM5.5 27h2v3.5h-2zM9.5 27h2v3.5h-2z" />
      <path d="M16.5 17h2v3.5h-2zM20.5 17h2v3.5h-2zM16.5 24h2v3.5h-2zM20.5 24h2v3.5h-2z" />
      <path d="M27 21h2v3.5h-2zM31 21h2v3.5h-2zM27 28h2v3.5h-2zM31 28h2v3.5h-2z" />
      <path d="M37 18h2v3.5h-2zM41 18h2v3.5h-2zM37 25h2v3.5h-2zM41 25h2v3.5h-2z" />
    </g>
    <path d="M0 38h48v10H0z" fill="#8fb3b5" />
    <path d="M6 42.5h10M24 44.5h14" stroke={LIGHT} strokeWidth="1.2" strokeLinecap="round" opacity=".8" />
  </Scene>
);

// Church on Spilled Blood
export const StPetersburg = () => (
  <Scene sky={SKY.sage}>
    <path d="M24 3v7M22 5.5h4M11 14v5M37 14v5" stroke={DARK} strokeWidth="1.2" />
    <path d="M24 8q1 3 4.5 5.5 3 3.5-.5 7.5h-8q-3.5-4-.5-7.5Q23 11 24 8z" fill={SUN} />
    <path d="M11 18q.8 2 3.2 4 2 2.5-.4 5H8.2q-2.4-2.5-.4-5Q10.2 20 11 18z" fill={MID} />
    <path d="M37 18q.8 2 3.2 4 2 2.5-.4 5h-5.6q-2.4-2.5-.4-5 2.4-2 3.2-4z" fill={MID} />
    <path d="M20 21h8v8h-8zM8 27h6v6H8zM34 27h6v6h-6z" fill={LIGHT} />
    <path d="M6 43V32h9l9-5 9 5h9v11z" fill={RED} />
    <path d="M21 43v-6a3 3 0 0 1 6 0v6zM9 43v-5a2 2 0 0 1 4 0v5zM35 43v-5a2 2 0 0 1 4 0v5z" fill={LIGHT} />
    <path d="M0 43h48v5H0z" fill={DARK} />
  </Scene>
);

// Petronas Towers
export const KualaLumpur = () => (
  <Scene sky={SKY.dusk}>
    <circle cx="24" cy="13" r="5" fill={SUN} />
    <path d="M15.4 3h1.2l.6 7 1.8 3v5l1.5 2v9l1 2v12h-11V31l1-2v-9l1.5-2v-5l1.8-3zM31.4 3h1.2l.6 7 1.8 3v5l1.5 2v9l1 2v12h-11V31l1-2v-9l1.5-2v-5l1.8-3z" fill={DARK} />
    <path d="M20 26h8v2.2h-8z" fill={LIGHT} />
    <path d="M12.5 23h7M12.5 33h7M11.5 37.5h9M28.5 23h7M28.5 33h7M27.5 37.5h9M14 17h4M30 17h4" stroke={SKY.dusk} strokeWidth=".9" />
    <path d="M0 43q6-6 12-2t12 0 12-1 12 2v6H0z" fill={MID} />
  </Scene>
);
