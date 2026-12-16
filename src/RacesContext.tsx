import { useEffect, useState, type ReactNode } from "react";
import type { Race } from "./data";
import { RacesContext, type RacesState } from "./racesState";

const RACES_URL =
  "https://heartland-enduro-api.rosenthallabs-dev.workers.dev/api/races"; // 'http://127.0.0.1:8787/api/races'
let racesRequest: Promise<Race[]> | undefined;

function fetchRaces() {
  if (!racesRequest) {
    const request = fetch(RACES_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Unable to load races (HTTP ${response.status}).`);
        }

        return response.json();
      })
      .then(parseRaces);

    racesRequest = request;
    void request.then(
      () => {
        if (racesRequest === request) racesRequest = undefined;
      },
      () => {
        if (racesRequest === request) racesRequest = undefined;
      },
    );
  }

  return racesRequest;
}

function parseRaces(payload: unknown): Race[] {
  if (!Array.isArray(payload)) {
    throw new Error("The races response has an invalid format.");
  }

  const isRace = (value: unknown): value is Race => {
    if (typeof value !== "object" || value === null) return false;

    const race = value as Record<string, unknown>;
    return (
      typeof race.name === "string" &&
      typeof race.date === "string" &&
      typeof race.location === "string" &&
      typeof race.stages === "number" &&
      (race.status === "Registration open" ||
        race.status === "Coming soon" ||
        race.status === "Registration closed")
    );
  };

  if (!payload.every(isRace)) {
    throw new Error("The races response contains invalid race data.");
  }

  return payload;
}

export function RacesProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<RacesState>({
    races: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    fetchRaces()
      .then((races) => {
        setState({ races, loading: false, error: null });
      })
      .catch((error: unknown) => {
        setState({
          races: [],
          loading: false,
          error:
            error instanceof Error ? error.message : "Unable to load races.",
        });
      });
  }, []);

  return (
    <RacesContext.Provider value={state}>{children}</RacesContext.Provider>
  );
}
