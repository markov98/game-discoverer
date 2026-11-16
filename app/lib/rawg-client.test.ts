import { describe, expect, it } from "vitest";
import {
  isRawgNotFound,
  isRawgUnavailable,
  RawgApiError,
} from "./rawg-client";

describe("RAWG error helpers", () => {
  it("identifies unavailable errors", () => {
    expect(isRawgUnavailable(new RawgApiError("Unavailable", "unavailable"))).toBe(true);
    expect(isRawgUnavailable(new RawgApiError("Not found", "not-found"))).toBe(false);
    expect(isRawgUnavailable(new RawgApiError("Request failed", "request"))).toBe(false);
    expect(isRawgUnavailable(new Error("Unavailable"))).toBe(false);
  });

  it("identifies not-found errors", () => {
    expect(isRawgNotFound(new RawgApiError("Not found", "not-found"))).toBe(true);
    expect(isRawgNotFound(new Error("Not found"))).toBe(false);
    expect(isRawgNotFound(new RawgApiError("Unavailable", "unavailable"))).toBe(false);
    expect(isRawgNotFound(new RawgApiError("Request failed", "request"))).toBe(false);
  });

  it("keeps the error message, kind, and status", () => {
    const error = new RawgApiError("Game not found", "not-found", 404);

    expect(error.name).toBe("RawgApiError");
    expect(error.message).toBe("Game not found");
    expect(error.kind).toBe("not-found");
    expect(error.status).toBe(404);
  });
});
