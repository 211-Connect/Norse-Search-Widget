import { Select } from "../../ui/select/select";
import { useCmsConfig } from "../../context/config-context";
import { useConfigContext } from "../../context/config-context";
import { useSearchContext } from "../../context/search-context";
import {
  getDistanceLabel,
  getAnyDistanceLabel,
  getAreaOnlyLabel,
  getRadiusLabel,
} from "../../locales";
import { MAX_AREA_DISTANCE_MI } from "../../utils";
import * as styles from "./distance-select.css";

export const DistanceSelect = () => {
  const config = useCmsConfig();
  const configContext = useConfigContext();
  const {
    distance,
    setDistance,
    locationCoords,
    locationRegionId,
    setPointDistanceChoice,
  } = useSearchContext();

  // For an area (state, county, city, ZIP) the radius is miles past its
  // outline, so no radius is "Area only". The API reaches at most
  // MAX_AREA_DISTANCE_MI past an outline.
  const radii = locationRegionId
    ? config.radiusSelectValues.filter(
        (radius) => Number(radius) <= MAX_AREA_DISTANCE_MI,
      )
    : config.radiusSelectValues;

  return (
    <div className={styles.radiusGroup}>
      <label
        htmlFor="sw-search-modal-distance-select"
        className={styles.radiusLabel}
      >
        {getRadiusLabel(configContext.locale)}
      </label>
      <Select
        id="sw-search-modal-distance-select"
        value={distance ?? "any"}
        onChange={(value) => {
          const picked = value === "any" ? null : Number(value);
          setDistance(picked);
          if (!locationRegionId) setPointDistanceChoice(picked);
        }}
        options={[
          {
            value: "any",
            label: locationRegionId
              ? getAreaOnlyLabel(configContext.locale)
              : getAnyDistanceLabel(configContext.locale),
          },
          ...radii.map((radius) => ({
            value: radius,
            label: getDistanceLabel(radius, configContext.locale),
          })),
        ]}
        size="sm"
        className={styles.distanceSelect}
        disabled={!locationCoords}
      />
    </div>
  );
};
