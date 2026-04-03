import { Film, Loader2, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import type { MovieWithScores } from "../backend.d";
import { useAddMovie, useSubmitRating } from "../hooks/useQueries";

interface MovieFormProps {
  onMovieAdded: (movie: MovieWithScores) => void;
}

const JURORS = [
  "Tinkoo",
  "Nitin Kumar Jha",
  "Ganesh",
  "Ram Pathak",
  "Harikrishan Jakhar",
];

const PARAMETERS = [
  { key: "acting" as const, label: "Acting" },
  { key: "cinematography" as const, label: "Cinematography" },
  { key: "storyline" as const, label: "Storyline" },
  { key: "editing" as const, label: "Editing" },
  { key: "musicAudio" as const, label: "Music / Audio" },
];

type RatingKey =
  | "acting"
  | "cinematography"
  | "storyline"
  | "editing"
  | "musicAudio";

type JurorRatings = Record<RatingKey, number>;

const defaultRatings = (): JurorRatings => ({
  acting: 5,
  cinematography: 5,
  storyline: 5,
  editing: 5,
  musicAudio: 5,
});

export function MovieForm({ onMovieAdded }: MovieFormProps) {
  const [movieName, setMovieName] = useState("");
  const [posterPreview, setPosterPreview] = useState<string | null>(null);
  const [posterDataUrl, setPosterDataUrl] = useState<string | null>(null);
  const [activeMovieId, setActiveMovieId] = useState<bigint | null>(null);
  const [activeMovieName, setActiveMovieName] = useState("");
  const [activeJuror, setActiveJuror] = useState(0);
  const [allJurorRatings, setAllJurorRatings] = useState<JurorRatings[]>(
    Array.from({ length: 5 }, defaultRatings),
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addMovieMutation = useAddMovie();
  const submitRatingMutation = useSubmitRating();

  const currentRatings = allJurorRatings[activeJuror];

  function handlePosterUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Poster image must be under 2MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = (evt) => {
      const result = evt.target?.result as string;
      setPosterPreview(result);
      setPosterDataUrl(result);
    };
    reader.readAsDataURL(file);
  }

  function removePoster() {
    setPosterPreview(null);
    setPosterDataUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleAddMovie() {
    if (!movieName.trim()) {
      toast.error("Please enter a movie name");
      return;
    }
    try {
      const id = await addMovieMutation.mutateAsync({
        name: movieName.trim(),
        posterUrl: posterDataUrl ?? null,
      });
      const newMovie: MovieWithScores = {
        id,
        name: movieName.trim(),
        totalScore: 0,
        jurorAverages: [0, 0, 0, 0, 0],
        finalAverage: 0,
        posterUrl: posterDataUrl ?? undefined,
      };
      setActiveMovieId(id);
      setActiveMovieName(movieName.trim());
      setAllJurorRatings(Array.from({ length: 5 }, defaultRatings));
      setActiveJuror(0);
      setMovieName("");
      setPosterPreview(null);
      setPosterDataUrl(null);
      onMovieAdded(newMovie);
      toast.success(`"${movieName.trim()}" added! Now rate each juror.`);
    } catch (err) {
      console.error(err);
      toast.error("Failed to add movie. Please try again.");
    }
  }

  function updateRating(key: RatingKey, value: number) {
    setAllJurorRatings((prev) => {
      const updated = [...prev];
      updated[activeJuror] = { ...updated[activeJuror], [key]: value };
      return updated;
    });
  }

  async function handleSubmitRating() {
    if (!activeMovieId) return;
    try {
      await Promise.all(
        allJurorRatings.map((ratings, idx) =>
          submitRatingMutation.mutateAsync({
            movieId: activeMovieId,
            jurorIndex: BigInt(idx),
            rating: {
              acting: BigInt(ratings.acting),
              cinematography: BigInt(ratings.cinematography),
              storyline: BigInt(ratings.storyline),
              editing: BigInt(ratings.editing),
              musicAudio: BigInt(ratings.musicAudio),
            },
          }),
        ),
      );
      toast.success("All ratings submitted!");
      setActiveMovieId(null);
      setActiveMovieName("");
      setAllJurorRatings(Array.from({ length: 5 }, defaultRatings));
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit ratings. Please try again.");
    }
  }

  function getSliderBackground(value: number) {
    const pct = (value / 10) * 100;
    return `linear-gradient(to right, oklch(0.72 0.12 80) ${pct}%, oklch(0.22 0.004 250) ${pct}%)`;
  }

  const isAddingMovie = addMovieMutation.isPending;
  const isSubmittingRating = submitRatingMutation.isPending;

  return (
    <div className="cinema-card p-6 h-full flex flex-col">
      <h2
        className="font-cinzel text-lg font-semibold mb-5 tracking-widest"
        style={{ color: "oklch(0.93 0.008 80)" }}
      >
        NEW MOVIE SUBMISSION
      </h2>

      {/* Movie Input */}
      <div className="mb-4">
        <label
          htmlFor="movie-name-input"
          className="block text-xs font-medium mb-2"
          style={{ color: "oklch(0.55 0.006 80)" }}
        >
          MOVIE NAME
        </label>
        <div className="flex gap-2">
          <input
            id="movie-name-input"
            className="cinema-input flex-1 text-sm"
            placeholder="Enter movie name..."
            value={movieName}
            onChange={(e) => setMovieName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddMovie()}
            data-ocid="movie.input"
          />
          <button
            type="button"
            className="btn-gold text-xs px-4 py-2 whitespace-nowrap flex items-center gap-2"
            onClick={handleAddMovie}
            disabled={isAddingMovie || !movieName.trim()}
            data-ocid="movie.primary_button"
          >
            {isAddingMovie ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : null}
            ADD MOVIE
          </button>
        </div>
      </div>

      {/* Poster Upload */}
      <div className="mb-5">
        <label
          htmlFor="poster-upload-input"
          className="block text-xs font-medium mb-2"
          style={{ color: "oklch(0.55 0.006 80)" }}
        >
          POSTER (OPTIONAL)
        </label>
        {posterPreview ? (
          <div
            className="relative w-20 h-28 rounded overflow-hidden border"
            style={{ borderColor: "oklch(0.35 0.006 80)" }}
          >
            <img
              src={posterPreview}
              alt="Poster"
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={removePoster}
              className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center text-white"
              style={{ background: "oklch(0.30 0.004 250)" }}
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="flex items-center gap-2 text-xs px-3 py-2 rounded border transition-colors"
            style={{
              borderColor: "oklch(0.28 0.004 250)",
              color: "oklch(0.50 0.005 250)",
              background: "transparent",
            }}
            onClick={() => fileInputRef.current?.click()}
            data-ocid="movie.upload_button"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload Poster
          </button>
        )}
        <input
          id="poster-upload-input"
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handlePosterUpload}
        />
      </div>

      {/* Divider */}
      <div className="section-divider mb-4">
        <span
          className="text-xs font-cinzel"
          style={{ color: "oklch(0.72 0.12 80)" }}
        >
          JURY RATINGS
        </span>
      </div>

      {/* Movie Selector for Ratings */}
      {!activeMovieId ? (
        <div
          className="flex-1 flex items-center justify-center rounded-lg"
          style={{ background: "oklch(0.12 0.004 250)" }}
          data-ocid="movie.empty_state"
        >
          <div className="text-center py-8">
            <Film
              className="w-10 h-10 mx-auto mb-3"
              style={{ color: "oklch(0.30 0.006 80)" }}
            />
            <p className="text-sm" style={{ color: "oklch(0.45 0.005 250)" }}>
              Add a movie above to start rating
            </p>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col">
          {/* Active Movie */}
          <div
            className="flex items-center gap-2 mb-4 p-3 rounded-lg"
            style={{ background: "oklch(0.13 0.004 250)" }}
          >
            <Film
              className="w-4 h-4 flex-shrink-0"
              style={{ color: "oklch(0.72 0.12 80)" }}
            />
            <span
              className="text-sm font-medium truncate"
              style={{ color: "oklch(0.85 0.008 80)" }}
            >
              {activeMovieName}
            </span>
          </div>

          {/* Juror Tabs */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {JURORS.map((juror, idx) => (
              <button
                type="button"
                key={juror}
                className={`juror-tab ${activeJuror === idx ? "active" : ""}`}
                onClick={() => setActiveJuror(idx)}
                data-ocid="rating.tab"
              >
                {juror.split(" ")[0]}
              </button>
            ))}
          </div>

          {/* Juror Name */}
          <p className="text-xs mb-4" style={{ color: "oklch(0.55 0.006 80)" }}>
            Rating as:{" "}
            <span style={{ color: "oklch(0.72 0.12 80)" }}>
              {JURORS[activeJuror]}
            </span>
          </p>

          {/* Sliders */}
          <div className="flex flex-col gap-4 flex-1">
            {PARAMETERS.map(({ key, label }) => (
              <div key={key}>
                <div className="flex justify-between items-center mb-1.5">
                  <span
                    className="text-xs font-medium"
                    style={{ color: "oklch(0.65 0.006 80)" }}
                  >
                    {label}
                  </span>
                  <span
                    className="text-sm font-bold min-w-[28px] text-right"
                    style={{ color: "oklch(0.72 0.12 80)" }}
                  >
                    {currentRatings[key]}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  step={1}
                  value={currentRatings[key]}
                  onChange={(e) => updateRating(key, Number(e.target.value))}
                  className="gold-slider"
                  style={{
                    background: getSliderBackground(currentRatings[key]),
                  }}
                  data-ocid="rating.input"
                />
                <div
                  className="flex justify-between text-[10px] mt-0.5"
                  style={{ color: "oklch(0.35 0.004 250)" }}
                >
                  <span>0</span>
                  <span>5</span>
                  <span>10</span>
                </div>
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <button
            type="button"
            className="btn-gold w-full mt-5 flex items-center justify-center gap-2"
            onClick={handleSubmitRating}
            disabled={isSubmittingRating}
            data-ocid="rating.submit_button"
          >
            {isSubmittingRating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : null}
            SUBMIT ALL RATINGS
          </button>
        </div>
      )}
    </div>
  );
}
