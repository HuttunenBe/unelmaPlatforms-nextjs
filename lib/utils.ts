import { ZodError } from "zod";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function formatError(error: any) {
  if (error instanceof ZodError) {
    return error.issues.map((e) => e.message).join(". ");
  } else {
    return typeof error?.message === "string"
      ? error.message
      : JSON.stringify(error);
  }
}
