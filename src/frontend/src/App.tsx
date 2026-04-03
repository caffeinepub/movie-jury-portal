import { Toaster } from "@/components/ui/sonner";
import {
  Clapperboard,
  Film,
  LayoutDashboard,
  RefreshCw,
  Trophy,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { MovieWithScores } from "./backend.d";
import { Leaderboard } from "./components/Leaderboard";
import { MovieForm } from "./components/MovieForm";
import { MoviesTable } from "./components/MoviesTable";
import { useMovies } from "./hooks/useQueries";

const NAV_LINKS = [
  { label: "Dashboard", href: "#dashboard", icon: LayoutDashboard },
  { label: "Movies", href: "#movies", icon: Film },
  { label: "Leaderboard", href: "#leaderboard", icon: Trophy },
];

export default function App() {
  const { data: movies = [], isLoading, refetch } = useMovies();
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [isRefreshing, setIsRefreshing] = useState(false);

  async function handleRefresh() {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  }

  function handleMovieAdded(_movie: MovieWithScores) {
    refetch();
  }

  const topMovie =
    movies.length > 0
      ? movies.reduce(
          (best, m) => (m.finalAverage > best.finalAverage ? m : best),
          movies[0],
        )
      : null;

  return (
    <div className="min-h-screen flex flex-col">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "oklch(0.18 0.004 250)",
            border: "1px solid oklch(0.30 0.006 80)",
            color: "oklch(0.93 0.008 80)",
          },
        }}
      />

      {/* ==================== NAV ==================== */}
      <header
        className="sticky top-0 z-50 flex items-center justify-between px-6 py-3"
        style={{
          background: "oklch(0.11 0.004 250 / 0.95)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid oklch(0.22 0.004 250)",
        }}
      >
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.72 0.12 80), oklch(0.55 0.09 78))",
              boxShadow: "0 0 10px oklch(0.72 0.12 80 / 0.4)",
            }}
          >
            <Clapperboard
              className="w-4 h-4"
              style={{ color: "oklch(0.10 0.004 250)" }}
            />
          </div>
          <span
            className="font-cinzel font-bold text-sm tracking-widest hidden sm:block"
            style={{ color: "oklch(0.72 0.12 80)" }}
          >
            MOVIE JURY PORTAL
          </span>
        </div>

        {/* Nav Links */}
        <nav className="flex items-center gap-6">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setActiveNav(label)}
              className={`text-sm font-medium transition-colors ${
                activeNav === label ? "nav-active" : ""
              }`}
              style={{
                color:
                  activeNav === label
                    ? "oklch(0.72 0.12 80)"
                    : "oklch(0.60 0.006 80)",
                fontFamily: "'Cinzel', serif",
                letterSpacing: "0.06em",
                fontSize: "12px",
                textDecoration: "none",
              }}
              data-ocid="nav.link"
            >
              {label.toUpperCase()}
            </a>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="w-7 h-7 flex items-center justify-center rounded-full transition-colors"
            style={{
              color: "oklch(0.55 0.006 80)",
              background: "oklch(0.18 0.004 250)",
            }}
            title="Refresh movies"
            data-ocid="nav.secondary_button"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`}
            />
          </button>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
            style={{
              background: "oklch(0.20 0.004 250)",
              color: "oklch(0.72 0.12 80)",
              border: "1px solid oklch(0.30 0.006 80)",
              fontFamily: "'Cinzel', serif",
            }}
          >
            JU
          </div>
        </div>
      </header>

      {/* ==================== HERO ==================== */}
      <section
        id="dashboard"
        className="relative py-12 px-6 text-center overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.14 0.008 75 / 0.15) 0%, transparent 100%)",
        }}
      >
        {/* Background decoration */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 0%, oklch(0.72 0.12 80 / 0.07), transparent)",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative z-10"
        >
          <p
            className="font-cinzel text-xs tracking-[0.3em] mb-3"
            style={{ color: "oklch(0.60 0.08 80)" }}
          >
            ✦ FILM FESTIVAL JURY PORTAL ✦
          </p>
          <h1
            className="font-cinzel font-bold mb-4 gold-text-glow"
            style={{
              fontSize: "clamp(32px, 5vw, 60px)",
              color: "oklch(0.72 0.12 80)",
              letterSpacing: "0.12em",
              lineHeight: 1.1,
            }}
          >
            EVALUATE THE CINEMA
          </h1>
          <p
            className="text-sm mb-6 max-w-md mx-auto"
            style={{ color: "oklch(0.55 0.006 80)" }}
          >
            Rate, rank, and discover the finest cinematic achievements judged by
            our distinguished jury panel.
          </p>

          {/* Stats Row */}
          <div className="flex items-center justify-center gap-8 text-center">
            <div>
              <p
                className="font-cinzel font-bold text-2xl"
                style={{ color: "oklch(0.72 0.12 80)" }}
              >
                {movies.length}
              </p>
              <p className="text-xs" style={{ color: "oklch(0.45 0.005 250)" }}>
                Movies
              </p>
            </div>
            <div
              className="w-px h-8"
              style={{ background: "oklch(0.28 0.004 250)" }}
            />
            <div>
              <p
                className="font-cinzel font-bold text-2xl"
                style={{ color: "oklch(0.72 0.12 80)" }}
              >
                5
              </p>
              <p className="text-xs" style={{ color: "oklch(0.45 0.005 250)" }}>
                Jurors
              </p>
            </div>
            <div
              className="w-px h-8"
              style={{ background: "oklch(0.28 0.004 250)" }}
            />
            <div>
              <p
                className="font-cinzel font-bold text-2xl"
                style={{ color: "oklch(0.72 0.12 80)" }}
              >
                {topMovie ? topMovie.finalAverage.toFixed(1) : "–"}
              </p>
              <p className="text-xs" style={{ color: "oklch(0.45 0.005 250)" }}>
                Top Score
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ==================== SECTION HEADER ==================== */}
      <div className="px-6 pb-2">
        <div className="section-divider">
          <span
            className="font-cinzel text-sm tracking-[0.2em] font-semibold"
            style={{ color: "oklch(0.72 0.12 80)" }}
          >
            JURY RATING PORTAL
          </span>
        </div>
      </div>

      {/* ==================== MAIN CONTENT ==================== */}
      <main
        id="movies"
        className="flex-1 px-4 pb-8 pt-2 max-w-[1600px] mx-auto w-full"
      >
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_1.1fr] gap-4 items-start">
          {/* Left: Movie Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <MovieForm onMovieAdded={handleMovieAdded} />
          </motion.div>

          {/* Right: Table + Leaderboard */}
          <div className="flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <MoviesTable movies={movies} isLoading={isLoading} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Leaderboard movies={movies} isLoading={isLoading} />
            </motion.div>
          </div>
        </div>
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer
        className="px-6 py-4 text-center"
        style={{ borderTop: "1px solid oklch(0.22 0.004 250)" }}
      >
        <p className="text-xs" style={{ color: "oklch(0.38 0.005 250)" }}>
          © {new Date().getFullYear()}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors"
            style={{ color: "oklch(0.55 0.06 80)" }}
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
