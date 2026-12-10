import { fetchRandomGame } from "@/app/lib/games";
import { isRawgUnavailable } from "@/app/lib/rawg-client";
import { normalizeReleaseYear } from "@/app/lib/release-years";

const unavailableMessage = "RAWG is temporarily unavailable, so we couldn't find a random game. Please try again later.";
const errorMessage = "Something went wrong while finding a random game. Please try again.";
const noGamesMessage = "No games match the selected filters.";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;

  try {
    const game = await fetchRandomGame({
      query: params.get("search") ?? undefined,
      genre: params.get("genre") ?? undefined,
      platform: params.get("platform") ?? undefined,
      tag: params.get("tag") ?? undefined,
      year: normalizeReleaseYear(params.get("year") ?? ""),
    });

    if (!game) {
      return Response.json({ error: noGamesMessage }, { status: 404 });
    }

    return Response.json({ game });
  } catch (error) {
    return Response.json(
      { error: isRawgUnavailable(error) ? unavailableMessage : errorMessage },
      { status: 500 },
    );
  }
}
