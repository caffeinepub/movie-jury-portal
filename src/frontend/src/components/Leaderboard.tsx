import { Medal, Trophy } from "lucide-react";
import type { MovieWithScores } from "../backend.d";

interface LeaderboardProps {
  movies: MovieWithScores[];
  isLoading: boolean;
}

export function Leaderboard({ movies, isLoading }: LeaderboardProps) {
  const sorted = [...movies]
    .sort((a, b) => b.finalAverage - a.finalAverage)
    .slice(0, 15);

  const top3 = sorted.slice(0, 3);
  const rest = sorted.slice(3);

  if (isLoading) {
    return (
      <div className="cinema-card p-4" data-ocid="leaderboard.loading_state">
        <h2
          className="font-cinzel text-base font-semibold tracking-widest mb-4"
          style={{ color: "oklch(0.72 0.12 80)" }}
        >
          🏆 TOP 15 LEADERBOARD
        </h2>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="shimmer h-10 rounded" />
          ))}
        </div>
      </div>
    );
  }

  function truncateName(name: string, maxLen: number) {
    if (name.length > maxLen) return `${name.slice(0, maxLen - 1)}…`;
    return name;
  }

  return (
    <div className="cinema-card p-4">
      {/* Header */}
      <h2
        className="font-cinzel text-base font-semibold tracking-widest mb-4"
        style={{ color: "oklch(0.72 0.12 80)" }}
      >
        🏆 TOP 15 LEADERBOARD
      </h2>

      {sorted.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-8"
          data-ocid="leaderboard.empty_state"
        >
          <Trophy
            className="w-10 h-10 mb-3"
            style={{ color: "oklch(0.28 0.006 80)" }}
          />
          <p className="text-sm" style={{ color: "oklch(0.45 0.005 250)" }}>
            No movies rated yet.
          </p>
        </div>
      ) : (
        <>
          {/* Podium Section */}
          {top3.length >= 1 && (
            <div className="mb-5">
              <div className="flex items-end justify-center gap-3 h-36">
                {/* #2 Silver - Left */}
                {top3[1] ? (
                  <div className="flex flex-col items-center flex-1 max-w-[110px]">
                    <div className="text-center mb-1.5">
                      <p
                        className="text-xs font-medium truncate max-w-full px-1"
                        style={{ color: "oklch(0.78 0.006 250)" }}
                        title={top3[1].name}
                      >
                        {truncateName(top3[1].name, 12)}
                      </p>
                      <p
                        className="text-xs font-bold"
                        style={{ color: "oklch(0.78 0.006 250)" }}
                      >
                        {top3[1].finalAverage > 0
                          ? top3[1].finalAverage.toFixed(2)
                          : "–"}
                      </p>
                    </div>
                    <div
                      className="podium-silver w-full rounded-t-sm flex items-center justify-center"
                      style={{ height: "72px" }}
                    >
                      <Medal
                        className="w-6 h-6"
                        style={{ color: "oklch(0.12 0.004 250)" }}
                      />
                    </div>
                    <div
                      className="font-cinzel font-bold text-sm w-full text-center py-1 rounded-b-sm"
                      style={{
                        background: "oklch(0.62 0.005 250)",
                        color: "oklch(0.12 0.004 250)",
                      }}
                    >
                      #2
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 max-w-[110px]" />
                )}

                {/* #1 Gold - Center */}
                {top3[0] && (
                  <div className="flex flex-col items-center flex-1 max-w-[130px]">
                    <div className="text-center mb-1.5">
                      <Trophy
                        className="w-5 h-5 mx-auto mb-1"
                        style={{ color: "oklch(0.72 0.12 80)" }}
                      />
                      <p
                        className="text-xs font-semibold truncate max-w-full px-1"
                        style={{ color: "oklch(0.85 0.10 80)" }}
                        title={top3[0].name}
                      >
                        {truncateName(top3[0].name, 14)}
                      </p>
                      <p
                        className="text-sm font-bold"
                        style={{ color: "oklch(0.72 0.12 80)" }}
                      >
                        {top3[0].finalAverage > 0
                          ? top3[0].finalAverage.toFixed(2)
                          : "–"}
                      </p>
                    </div>
                    <div
                      className="podium-gold w-full rounded-t-sm flex items-center justify-center"
                      style={{ height: "96px" }}
                    >
                      <Trophy
                        className="w-8 h-8"
                        style={{ color: "oklch(0.12 0.004 250)" }}
                      />
                    </div>
                    <div
                      className="font-cinzel font-bold text-sm w-full text-center py-1 rounded-b-sm"
                      style={{
                        background: "oklch(0.58 0.10 78)",
                        color: "oklch(0.12 0.004 250)",
                      }}
                    >
                      #1
                    </div>
                  </div>
                )}

                {/* #3 Bronze - Right */}
                {top3[2] ? (
                  <div className="flex flex-col items-center flex-1 max-w-[110px]">
                    <div className="text-center mb-1.5">
                      <p
                        className="text-xs font-medium truncate max-w-full px-1"
                        style={{ color: "oklch(0.60 0.09 55)" }}
                        title={top3[2].name}
                      >
                        {truncateName(top3[2].name, 12)}
                      </p>
                      <p
                        className="text-xs font-bold"
                        style={{ color: "oklch(0.60 0.09 55)" }}
                      >
                        {top3[2].finalAverage > 0
                          ? top3[2].finalAverage.toFixed(2)
                          : "–"}
                      </p>
                    </div>
                    <div
                      className="podium-bronze w-full rounded-t-sm flex items-center justify-center"
                      style={{ height: "56px" }}
                    >
                      <Medal
                        className="w-5 h-5"
                        style={{ color: "oklch(0.12 0.004 250)" }}
                      />
                    </div>
                    <div
                      className="font-cinzel font-bold text-sm w-full text-center py-1 rounded-b-sm"
                      style={{
                        background: "oklch(0.48 0.07 50)",
                        color: "oklch(0.12 0.004 250)",
                      }}
                    >
                      #3
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 max-w-[110px]" />
                )}
              </div>
            </div>
          )}

          {/* Ranks 4–15 */}
          {rest.length > 0 && (
            <div
              className="rounded-lg overflow-hidden"
              style={{ border: "1px solid oklch(0.22 0.004 250)" }}
            >
              {rest.map((movie, idx) => (
                <div
                  key={String(movie.id)}
                  className="flex items-center gap-3 px-3 py-2 transition-colors hover:bg-white/[0.03]"
                  style={{
                    borderBottom:
                      idx < rest.length - 1
                        ? "1px solid oklch(0.20 0.004 250)"
                        : "none",
                  }}
                  data-ocid={`leaderboard.item.${idx + 4}`}
                >
                  <span
                    className="font-cinzel font-bold text-xs min-w-[28px]"
                    style={{ color: "oklch(0.50 0.006 80)" }}
                  >
                    #{idx + 4}
                  </span>
                  <span
                    className="flex-1 text-xs truncate"
                    style={{ color: "oklch(0.75 0.007 80)" }}
                    title={movie.name}
                  >
                    {movie.name}
                  </span>
                  <span
                    className="font-bold text-xs"
                    style={{ color: "oklch(0.72 0.12 80)" }}
                  >
                    {movie.finalAverage > 0
                      ? movie.finalAverage.toFixed(2)
                      : "–"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
