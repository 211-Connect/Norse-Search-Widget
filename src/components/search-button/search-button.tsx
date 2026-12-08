import { Button } from "../../ui/button/button";
import { useSearchContext } from "../../context/search-context";
import { useCmsConfig, useConfigContext } from "../../context/config-context";
import { getEverywhereLabel, getOtherTranslations } from "../../locales/utils";
import { deriveQueryType, MAX_AREA_DISTANCE_MI } from "../../utils";

interface SearchButtonProps {
  onClose: () => void;
}

export const SearchButton = ({ onClose }: SearchButtonProps) => {
  const config = useCmsConfig();
  const { locale, searchTarget, widgetId } = useConfigContext();
  const otherTexts = getOtherTranslations(locale);
  const {
    queryConfig,
    queryInputValue,
    locationInputValue,
    locationCoords,
    locationRegionId,
    distance,
  } = useSearchContext();

  const handleSearch = () => {
    const queryParams = new URLSearchParams();

    // Always use "Everywhere" in English for the query parameter
    const everywhereLabel = getEverywhereLabel(locale);
    const locationParam =
      locationInputValue === everywhereLabel || !locationInputValue
        ? "Everywhere"
        : locationInputValue;
    queryParams.set("location", locationParam);
    if (locationCoords) {
      queryParams.set("coords", locationCoords.join(","));
    }
    if (distance !== null && locationParam !== "Everywhere") {
      queryParams.set("distance", distance.toString());
    }

    if (widgetId) {
      queryParams.set("widgetId", widgetId);
    }

    const localePath = locale ? `/${locale}` : "";
    const target = searchTarget || "_blank";

    if (queryConfig && "href" in queryConfig && queryConfig.href) {
      window.open(
        `${queryConfig.href}${localePath}?${queryParams.toString()}`,
        queryConfig.openInNewTab ? "_blank" : target,
      );
    }

    // An area pick searches the area's shape on Norse. `coords` stay as the
    // distance-sort origin; `distance` is miles past the outline (at most
    // MAX_AREA_DISTANCE_MI), left out for "Area only".
    if (locationRegionId && locationParam !== "Everywhere") {
      queryParams.set("region", locationRegionId);
      if (distance && distance > 0) {
        queryParams.set(
          "distance",
          Math.min(distance, MAX_AREA_DISTANCE_MI).toString(),
        );
      } else {
        queryParams.delete("distance");
      }
    }

    if (queryConfig && "query" in queryConfig) {
      if (queryConfig.query) {
        queryParams.set("query", queryConfig.query);
      }

      queryParams.set("query_label", queryConfig.queryLabel);
      queryParams.set("query_type", queryConfig.queryType);

      if (queryConfig.organizationId) {
        queryParams.set("organization_id", queryConfig.organizationId);
      }
    } else {
      queryParams.set("query", queryInputValue);
      queryParams.set("query_label", queryInputValue);
      queryParams.set(
        "query_type",
        deriveQueryType(queryInputValue, config.hybridSemanticSearchEnabled),
      );
    }

    window.open(
      `https://${config.domain}${localePath}/search?${queryParams.toString()}`,
      target,
    );

    onClose();
  };

  return (
    <Button
      id="sw-search-modal-search-button"
      onClick={handleSearch}
      size="md"
      variant="primary"
      disabled={!queryInputValue.trim()}
    >
      {otherTexts.search}
    </Button>
  );
};
