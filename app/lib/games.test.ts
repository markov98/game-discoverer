import { beforeEach, describe, expect, it, vi } from "vitest";
import { fetchFromRawg } from "./rawg-client";
import { fetchGames } from "./games";

vi.mock("./rawg-client", () => ({
  fetchFromRawg: vi.fn().mockResolvedValue({ count: 0, next: null, previous: null, results: [] }),
}));

describe("fetchGames release year filter", () => {
  beforeEach(() => vi.mocked(fetchFromRawg).mockClear());

  it("requests a date range covering the selected year", async () => {
    await fetchGames({ year: "2022" });

    expect(fetchFromRawg).toHaveBeenCalledWith(
      "/games",
      expect.objectContaining({ dates: "2022-01-01,2022-12-31" }),
    );
  });

  it("omits a malformed year from the RAWG request", async () => {
    await fetchGames({ year: "not-a-year" });

    expect(fetchFromRawg).toHaveBeenCalledWith(
      "/games",
      expect.not.objectContaining({ dates: expect.anything() }),
    );
  });

  it("omits years outside the supported release-year range", async () => {
    await fetchGames({ year: "1949" });

    expect(fetchFromRawg).toHaveBeenCalledWith(
      "/games",
      expect.not.objectContaining({ dates: expect.anything() }),
    );
  });
});
