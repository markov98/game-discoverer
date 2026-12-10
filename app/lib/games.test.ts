import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchFromRawg } from "./rawg-client";
import { fetchGames, fetchRandomGame } from "./games";
import type { Game, RawgListResponse } from "./types";

vi.mock("./rawg-client", () => ({
  fetchFromRawg: vi.fn().mockResolvedValue({ count: 0, next: null, previous: null, results: [] }),
}));

describe("fetchGames release year filter", () => {
  beforeEach(() => vi.mocked(fetchFromRawg).mockClear());
  afterEach(() => vi.restoreAllMocks());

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

  it("chooses a game from a random page while preserving filters", async () => {
    const firstPage: RawgListResponse<Game> = {
      count: 81,
      next: "next",
      previous: null,
      results: [{ id: 1, slug: "first", name: "First" }],
    };
    const randomPage: RawgListResponse<Game> = {
      count: 81,
      next: null,
      previous: "previous",
      results: [{ id: 81, slug: "random", name: "Random game" }],
    };
    vi.mocked(fetchFromRawg)
      .mockResolvedValueOnce(firstPage)
      .mockResolvedValueOnce(randomPage);
    vi.spyOn(Math, "random").mockReturnValueOnce(0.99);

    await expect(fetchRandomGame({
      query: "elden ring",
      genre: "role-playing-games-rpg",
      platform: "4",
      tag: "singleplayer",
      year: "2022",
    })).resolves.toEqual(randomPage.results[0]);

    expect(fetchFromRawg).toHaveBeenNthCalledWith(
      1,
      "/games",
      expect.objectContaining({
        search: "elden ring",
        genres: "role-playing-games-rpg",
        platforms: "4",
        tags: "singleplayer",
        dates: "2022-01-01,2022-12-31",
        page: 1,
        page_size: 40,
      }),
    );
    expect(fetchFromRawg).toHaveBeenNthCalledWith(
      2,
      "/games",
      expect.objectContaining({
        search: "elden ring",
        genres: "role-playing-games-rpg",
        platforms: "4",
        tags: "singleplayer",
        dates: "2022-01-01,2022-12-31",
        page: 3,
        page_size: 40,
      }),
    );
  });

  it("returns null when the filtered catalog has no games", async () => {
    vi.mocked(fetchFromRawg).mockResolvedValueOnce({
      count: 0,
      next: null,
      previous: null,
      results: [],
    });

    await expect(fetchRandomGame({ query: "no matching game" })).resolves.toBeNull();
    expect(fetchFromRawg).toHaveBeenCalledTimes(1);
  });
});
