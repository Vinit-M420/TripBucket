import worldMap from "../../images/world-map.svg";

// Dotted world map used as a quiet background. The SVG was drawn once with the dotted-map package,
// because drawing it in the browser froze the page for over a second on every visit.
const WorldMap = () => (
  <img
    src={worldMap}
    className="h-auto w-full opacity-60 [mask-image:linear-gradient(to_bottom,transparent,white_10%,white_90%,transparent)] pointer-events-none select-none"
    alt=""
    width={210}
    height={100}
    draggable={false}
  />
);

export default WorldMap;
