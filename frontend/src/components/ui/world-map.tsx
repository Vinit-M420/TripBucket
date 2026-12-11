import React, { useMemo } from "react";
import DottedMap from "dotted-map";
import { useTheme } from "next-themes";

// Dotted world map used as a quiet background
function WorldMap() {
  const { theme } = useTheme();

  const { src, width, height } = useMemo(() => {
    const map = new DottedMap({ height: 100, grid: "diagonal" });
    const svg = map.getSVG({
      radius: 0.22,
      color: theme === "dark" ? "#FFFFFF40" : "#00000040",
      shape: "circle",
      backgroundColor: "transparent",
    });
    return {
      src: `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`,
      width: map.image.width,
      height: map.image.height,
    };
  }, [theme]);

  return (
    <img
      src={src}
      className="h-auto w-full opacity-60 [mask-image:linear-gradient(to_bottom,transparent,white_10%,white_90%,transparent)] pointer-events-none select-none"
      alt=""
      width={width}
      height={height}
      draggable={false}
    />
  );
}

export default React.memo(WorldMap);
