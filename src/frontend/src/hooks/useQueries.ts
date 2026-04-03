import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { MovieWithScores, Rating } from "../backend.d";
import { useActor } from "./useActor";

export function useMovies() {
  const { actor, isFetching } = useActor();
  return useQuery<MovieWithScores[]>({
    queryKey: ["movies"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMoviesWithScores();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddMovie() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      posterUrl,
    }: {
      name: string;
      posterUrl: string | null;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMovie(name, posterUrl);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["movies"] });
    },
  });
}

export function useDeleteMovie() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (movieId: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteMovie(movieId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["movies"] });
    },
  });
}

export function useSubmitRating() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      movieId,
      jurorIndex,
      rating,
    }: {
      movieId: bigint;
      jurorIndex: bigint;
      rating: Rating;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.submitRating(movieId, jurorIndex, rating);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["movies"] });
    },
  });
}
