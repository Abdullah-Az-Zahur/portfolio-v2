export type ContactFormData = {
  name: string;
  email: string;
  message: string;
};

const MAX_REQUEST_BYTES = 16 * 1024;

class ContactPayloadTooLargeError extends Error {}

export class ContactFormRequestError extends Error {
  constructor(
    message: string,
    public readonly status: 400 | 413,
  ) {
    super(message);
    this.name = "ContactFormRequestError";
  }
}

export function isContactJsonRequest(request: Request) {
  return (
    request.headers
      .get("content-type")
      ?.split(";", 1)[0]
      .trim()
      .toLowerCase() === "application/json"
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function readJsonPayload(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError("Missing request body.");

  const chunks: Uint8Array[] = [];
  let byteLength = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      byteLength += value.byteLength;
      if (byteLength > MAX_REQUEST_BYTES) {
        await reader.cancel();
        throw new ContactPayloadTooLargeError();
      }

      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(byteLength);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return JSON.parse(new TextDecoder().decode(bytes));
}

export async function parseContactForm(
  request: Request,
): Promise<ContactFormData> {
  let payload: unknown;
  try {
    payload = await readJsonPayload(request);
  } catch (error) {
    if (error instanceof ContactPayloadTooLargeError) {
      throw new ContactFormRequestError(
        "Contact form request is too large.",
        413,
      );
    }
    throw new ContactFormRequestError("Invalid contact form data.", 400);
  }

  if (!isRecord(payload)) {
    throw new ContactFormRequestError("Invalid contact form data.", 400);
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";

  if (
    !name ||
    name.length > 100 ||
    /[\u0000-\u001f\u007f]/.test(name) ||
    !email ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !message ||
    message.length > 5000
  ) {
    throw new ContactFormRequestError(
      "Provide a valid name, email, and message within the allowed length.",
      400,
    );
  }

  return { name, email, message };
}
