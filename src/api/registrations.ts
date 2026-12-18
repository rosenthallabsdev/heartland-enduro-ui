import { apiUrl } from "./config";
import type {
  RegistrationRequest,
  RegistrationResponse,
} from "../types/registration";

const REGISTRATIONS_URL = apiUrl("registrations");

function isRegistrationResponse(
  payload: unknown,
): payload is RegistrationResponse {
  if (typeof payload !== "object" || payload === null) return false;

  const registration = payload as Record<string, unknown>;
  return (
    typeof registration.id === "number" &&
    typeof registration.name === "string" &&
    typeof registration.email === "string" &&
    typeof registration.race === "string" &&
    typeof registration.category === "string" &&
    (registration.guardianName === null ||
      typeof registration.guardianName === "string") &&
    (registration.waiverVersion === "adult-v1" ||
      registration.waiverVersion === "minor-v1") &&
    registration.accepted === true &&
    typeof registration.createdAt === "string" &&
    typeof registration.confirmationEmailSent === "boolean"
  );
}

function isRegistrationError(payload: unknown): payload is {
  error: string;
  details?: string[];
} {
  if (typeof payload !== "object" || payload === null) return false;

  const error = payload as Record<string, unknown>;
  return (
    typeof error.error === "string" &&
    (error.details === undefined ||
      (Array.isArray(error.details) &&
        error.details.every((detail) => typeof detail === "string")))
  );
}

export async function postRegistration(
  registration: RegistrationRequest,
): Promise<RegistrationResponse> {
  const response = await fetch(REGISTRATIONS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(registration),
  });

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error(
      `Unable to submit registration (HTTP ${response.status}).`,
    );
  }

  if (!response.ok) {
    if (isRegistrationError(payload)) {
      throw new Error(payload.details?.join(" ") || payload.error);
    }

    throw new Error(
      `Unable to submit registration (HTTP ${response.status}).`,
    );
  }

  if (response.status !== 201 || !isRegistrationResponse(payload)) {
    throw new Error("The registration response has an invalid format.");
  }

  return payload;
}
