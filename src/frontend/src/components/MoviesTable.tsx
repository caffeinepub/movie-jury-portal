import { ArrowUpDown, Film, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { MovieWithScores } from "../backend.d";
import { useDeleteMovie } from "../hooks/useQueries";

interface MoviesTableProps {
  movies: MovieWithScores[];
  isLoading: boolean;
}

const JURORS = [
  "Tinkoo",
  "Nitin Kumar Jha",
  "Ganesh",
  "Ram Pathak",
  "Harikrishan Jakhar",
];

export function MoviesTable({ movies, isLoading }: MoviesTableProps) {
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const deleteMovieMutation = useDeleteMovie();

  const sorted = [...movies].sort((a, b) =>
    sortDir === "desc"
      ? b.finalAverage - a.finalAverage
      : a.finalAverage - b.finalAverage,
  );

  const topMovie =
    movies.length > 0
      ? movies.reduce(
          (best, m) => (m.finalAverage > best.finalAverage ? m : best),
          movies[0],
        )
      : null;

  async function handleDelete(movieId: bigint, name: string) {
    try {
      await deleteMovieMutation.mutateAsync(movieId);
      toast.success(`"${name}" removed`);
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete movie");
    }
  }

  return (
    <div className="cinema-card p-4 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2
          className="font-cinzel text-base font-semibold tracking-widest"
          style={{ color: "oklch(0.93 0.008 80)" }}
        >
          ALL MOVIES & JURY RATINGS
        </h2>
        <button
          type="button"
          className="btn-outline-gold flex items-center gap-1.5 text-xs px-3 py-1.5"
          onClick={() => setSortDir((d) => (d === "desc" ? "asc" : "desc"))}
          data-ocid="table.toggle"
        >
          <ArrowUpDown className="w-3.5 h-3.5" />
          {sortDir === "desc" ? "Highest First" : "Lowest First"}
        </button>
      </div>

      {/* Table */}
      <div className="overflow-auto flex-1">
        {isLoading ? (
          <div className="space-y-2" data-ocid="table.loading_state">
            {[1, 2, 3].map((i) => (
              <div key={i} className="shimmer h-10 rounded" />
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-12"
            data-ocid="table.empty_state"
          >
            <Film
              className="w-12 h-12 mb-3"
              style={{ color: "oklch(0.28 0.006 80)" }}
            />
            <p className="text-sm" style={{ color: "oklch(0.45 0.005 250)" }}>
              No movies yet. Add your first movie!
            </p>
          </div>
        ) : (
          <table
            className="w-full text-xs"
            style={{ borderCollapse: "separate", borderSpacing: "0 2px" }}
          >
            <thead>
              <tr>
                <th
                  className="text-left py-2 px-3 font-cinzel text-[11px] tracking-wider"
                  style={{ color: "oklch(0.55 0.006 80)" }}
                >
                  MOVIE
                </th>
                {JURORS.map((j) => (
                  <th
                    key={j}
                    className="text-center py-2 px-2 font-cinzel text-[10px] tracking-wide"
                    style={{ color: "oklch(0.55 0.006 80)" }}
                  >
                    {j.split(" ")[0].toUpperCase()}
                  </th>
                ))}
                <th
                  className="text-center py-2 px-2 font-cinzel text-[10px] tracking-wide"
                  style={{ color: "oklch(0.55 0.006 80)" }}
                >
                  TOTAL
                </th>
                <th
                  className="text-center py-2 px-2 font-cinzel text-[10px] tracking-wide"
                  style={{ color: "oklch(0.72 0.12 80)" }}
                >
                  AVG
                </th>
                <th className="w-8" />
              </tr>
            </thead>
            <tbody>
              {sorted.map((movie) => {
                const isTop = topMovie?.id === movie.id && movies.length > 1;
                return (
                  <tr
                    key={String(movie.id)}
                    className={`transition-colors ${
                      isTop ? "row-gold-highlight" : "hover:bg-white/[0.03]"
                    }`}
                    data-ocid="table.row"
                  >
                    <td className="py-2 px-3 max-w-[120px]">
                      <div className="flex items-center gap-2">
                        {movie.posterUrl ? (
                          <img
                            src={movie.posterUrl}
                            alt={movie.name}
                            className="w-6 h-8 object-cover rounded flex-shrink-0"
                            style={{
                              border: "1px solid oklch(0.28 0.004 250)",
                            }}
                          />
                        ) : (
                          <div
                            className="w-6 h-8 rounded flex items-center justify-center flex-shrink-0"
                            style={{ background: "oklch(0.18 0.004 250)" }}
                          >
                            <Film
                              className="w-3 h-3"
                              style={{ color: "oklch(0.35 0.006 80)" }}
                            />
                          </div>
                        )}
                        <span
                          className="truncate font-medium text-[12px]"
                          style={{
                            color: isTop
                              ? "oklch(0.85 0.10 80)"
                              : "oklch(0.85 0.008 80)",
                          }}
                          title={movie.name}
                        >
                          {movie.name}
                        </span>
                      </div>
                    </td>
                    {movie.jurorAverages.map((avg, jIdx) => (
                      <td
                        key={JURORS[jIdx]}
                        className="text-center py-2 px-2"
                        style={{ color: "oklch(0.70 0.007 80)" }}
                      >
                        {avg > 0 ? avg.toFixed(1) : "–"}
                      </td>
                    ))}
                    <td
                      className="text-center py-2 px-2 font-medium"
                      style={{ color: "oklch(0.75 0.008 80)" }}
                    >
                      {movie.totalScore > 0 ? movie.totalScore.toFixed(1) : "–"}
                    </td>
                    <td className="text-center py-2 px-2">
                      <span
                        className="font-bold text-sm"
                        style={{
                          color: isTop
                            ? "oklch(0.72 0.12 80)"
                            : "oklch(0.80 0.008 80)",
                        }}
                      >
                        {movie.finalAverage > 0
                          ? movie.finalAverage.toFixed(2)
                          : "–"}
                      </span>
                    </td>
                    <td className="py-2 px-1">
                      <button
                        type="button"
                        onClick={() => handleDelete(movie.id, movie.name)}
                        disabled={deleteMovieMutation.isPending}
                        className="w-6 h-6 flex items-center justify-center rounded opacity-30 hover:opacity-100 transition-opacity"
                        style={{ color: "oklch(0.65 0.18 25)" }}
                        title="Delete movie"
                        data-ocid="table.delete_button"
                      >
                        {deleteMovieMutation.isPending ? (
                          <div className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Trash2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
