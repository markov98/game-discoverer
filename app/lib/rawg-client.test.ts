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
  });

  it("identifies not-found errors", () => {
    expect(isRawgNotFound(new RawgApiError("Not found", "not-found"))).toBe(true);
    expect(isRawgNotFound(new Error("Not found"))).toBe(false);
  });
});
