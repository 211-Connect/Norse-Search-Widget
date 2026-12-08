import { createContext } from "preact";
import {
  useContext,
  useState,
  useMemo,
  StateUpdater,
  Dispatch,
} from "preact/hooks";
import { SearchResults } from "../types/search-results";
import { QueryConfig } from "../types/query-config";

export type FocusedInput = "query" | "location" | null;

type SearchContextType = {
  results: SearchResults;
  setResults: Dispatch<StateUpdater<SearchResults>>;

  focusedInput: FocusedInput;
  setFocusedInput: Dispatch<StateUpdater<FocusedInput>>;

  queryConfig: QueryConfig | null;
  setQueryConfig: Dispatch<StateUpdater<QueryConfig | null>>;

  queryInputValue: string;
  setQueryInputValue: Dispatch<StateUpdater<string>>;

  locationInputValue: string;
  setLocationInputValue: Dispatch<StateUpdater<string>>;

  locationCoords: [number, number] | null;
  setLocationCoords: Dispatch<StateUpdater<[number, number] | null>>;

  /** Region id of the picked area; null for a point (address, my location). */
  locationRegionId: string | null;
  setLocationRegionId: Dispatch<StateUpdater<string | null>>;

  /**
   * Miles around a point, or past an area's outline. `null` is "Any" for a
   * point and "Area only" for an area.
   */
  distance: number | null;
  setDistance: Dispatch<StateUpdater<number | null>>;

  /**
   * The visitor's own radius pick for a point search (`undefined` until they
   * pick one): restored when they go from an area back to an address.
   */
  pointDistanceChoice: number | null | undefined;
  setPointDistanceChoice: Dispatch<StateUpdater<number | null | undefined>>;
};

const SearchContext = createContext<SearchContextType | null>(null);

export const useSearchContext = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearchContext must be used within SearchProvider");
  }
  return context;
};

type SearchProviderProps = {
  children: preact.ComponentChildren;
};

export const SearchProvider = ({ children }: SearchProviderProps) => {
  const [results, setResults] = useState<SearchResults>({
    groups: [],
    items: [],
  });
  const [focusedInput, setFocusedInput] = useState<FocusedInput>(null);
  const [queryConfig, setQueryConfig] = useState<QueryConfig | null>(null);
  const [queryInputValue, setQueryInputValue] = useState("");
  const [locationInputValue, setLocationInputValue] = useState("");
  const [locationCoords, setLocationCoords] = useState<[number, number] | null>(
    null,
  );
  const [locationRegionId, setLocationRegionId] = useState<string | null>(null);
  const [distance, setDistance] = useState<number | null>(null);
  const [pointDistanceChoice, setPointDistanceChoice] = useState<
    number | null | undefined
  >(undefined);

  const value = useMemo(
    () => ({
      results,
      setResults,

      focusedInput,
      setFocusedInput,

      queryConfig,
      setQueryConfig,

      queryInputValue,
      setQueryInputValue,

      locationInputValue,
      setLocationInputValue,

      locationCoords,
      setLocationCoords,

      locationRegionId,
      setLocationRegionId,

      distance,
      setDistance,

      pointDistanceChoice,
      setPointDistanceChoice,
    }),
    [
      results,
      focusedInput,
      queryConfig,
      queryInputValue,
      locationInputValue,
      locationCoords,
      locationRegionId,
      distance,
      pointDistanceChoice,
    ],
  );

  return (
    <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
  );
};
