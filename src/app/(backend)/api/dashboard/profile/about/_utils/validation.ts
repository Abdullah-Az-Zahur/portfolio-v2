import {
  aboutColorOptions,
  aboutIconOptions,
} from "@/shared/data/aboutIconOptions";
import { isSafeResourceUrl } from "@/shared/utils/resourceUrl";

const iconKeys = new Set(Object.keys(aboutIconOptions));
const colorValues = new Set<string>(
  aboutColorOptions.map((option) => option.value),
);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function readRequestBody(
  request: Request,
): Promise<Record<string, unknown> | null> {
  try {
    const body: unknown = await request.json();
    return isRecord(body) ? body : null;
  } catch {
    return null;
  }
}

export function isValidOptionalEntryData(body: Record<string, unknown>) {
  return (
    (body.iconKey === undefined ||
      (typeof body.iconKey === "string" && iconKeys.has(body.iconKey))) &&
    (body.color === undefined ||
      (typeof body.color === "string" && colorValues.has(body.color))) &&
    (body.resourceUrl === undefined || isSafeResourceUrl(body.resourceUrl)) &&
    (body.showResource === undefined || typeof body.showResource === "boolean")
  );
}

export function isDuplicateKeyError(error: unknown) {
  return isRecord(error) && error.code === 11000;
}
