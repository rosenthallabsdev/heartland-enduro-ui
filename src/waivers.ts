import type { WaiverData, WaiverVersion } from "./data";

const WAIVERS_URL =
  "https://heartland-enduro-api.rosenthallabs-dev.workers.dev/api/waivers";
//"http://127.0.0.1:8787/api/waivers";

export type Waivers = {
  adult: WaiverData;
  minor: WaiverData;
};

let waiversRequest: Promise<Waivers> | undefined;

function parseWaiver(
  payload: unknown,
  expectedVersion: WaiverVersion,
): WaiverData {
  if (typeof payload !== "object" || payload === null) {
    throw new Error("The waiver response has an invalid format.");
  }

  const waiver = payload as Record<string, unknown>;
  if (
    waiver.version_identifier !== expectedVersion ||
    typeof waiver.exact_text !== "string" ||
    waiver.exact_text.length === 0 ||
    typeof waiver.effective_date !== "string" ||
    typeof waiver.sha256_hash !== "string" ||
    !/^[0-9a-f]{64}$/.test(waiver.sha256_hash)
  ) {
    throw new Error("The waiver response contains invalid waiver data.");
  }

  return waiver as WaiverData;
}

async function fetchWaiver(version: WaiverVersion): Promise<WaiverData> {
  const response = await fetch(`${WAIVERS_URL}/${version}`);
  if (!response.ok) {
    throw new Error(`Unable to load waivers (HTTP ${response.status}).`);
  }

  return parseWaiver(await response.json(), version);
}

export function fetchWaivers(): Promise<Waivers> {
  if (!waiversRequest) {
    const request = Promise.all([
      fetchWaiver("adult-v1"),
      fetchWaiver("minor-v1"),
    ]).then(([adult, minor]) => ({ adult, minor }));

    waiversRequest = request;
    void request.then(
      () => {
        if (waiversRequest === request) waiversRequest = undefined;
      },
      () => {
        if (waiversRequest === request) waiversRequest = undefined;
      },
    );
  }

  return waiversRequest;
}
