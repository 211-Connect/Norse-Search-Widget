import { useLayoutEffect } from "preact/hooks";
import { useCmsConfig } from "../context/config-context";
import { useSearchContext } from "../context/search-context";

/**
 * Sets the radius whenever the location changes kind. An area (state, county,
 * city, ZIP) starts at "Area only" (`null`); a point (address, "Use my
 * location", or no location yet) gets the visitor's own pick, else the CMS
 * default radius. Same rule as Norse's search page.
 */
export const useInitializeDistanceFromConfig = () => {
  const config = useCmsConfig();
  const { locationRegionId, setDistance, pointDistanceChoice } =
    useSearchContext();

  // A layout effect runs as the pick commits, so a Search click right after
  // it already sends the new radius.
  useLayoutEffect(() => {
    if (locationRegionId) {
      setDistance(null);
      return;
    }
    setDistance(
      pointDistanceChoice !== undefined
        ? pointDistanceChoice
        : (config.defaultRadius ?? null),
    );
    // Only a change of location kind resets the radius, not every pick.
  }, [config.defaultRadius, locationRegionId, setDistance]);
};
