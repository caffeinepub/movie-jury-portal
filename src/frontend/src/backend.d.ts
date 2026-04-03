import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MovieWithScores {
    id: bigint;
    name: string;
    totalScore: number;
    jurorAverages: Array<number>;
    posterUrl?: string;
    finalAverage: number;
}
export interface Rating {
    acting: bigint;
    editing: bigint;
    storyline: bigint;
    musicAudio: bigint;
    cinematography: bigint;
}
export interface backendInterface {
    addMovie(name: string, posterUrl: string | null): Promise<bigint>;
    deleteMovie(movieId: bigint): Promise<void>;
    getAllMoviesWithScores(): Promise<Array<MovieWithScores>>;
    submitRating(movieId: bigint, jurorIndex: bigint, rating: Rating): Promise<void>;
}
