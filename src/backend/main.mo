import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";

actor {
  type Rating = {
    acting : Nat;
    cinematography : Nat;
    storyline : Nat;
    editing : Nat;
    musicAudio : Nat;
  };

  type Movie = {
    id : Nat;
    name : Text;
    posterUrl : ?Text;
    jurorRatings : [Rating];
  };

  type MovieWithScores = {
    id : Nat;
    name : Text;
    posterUrl : ?Text;
    jurorAverages : [Float];
    totalScore : Float;
    finalAverage : Float;
  };

  module MovieWithScores {
    public func compare(movie1 : MovieWithScores, movie2 : MovieWithScores) : Order.Order {
      switch (Text.compare(movie1.name, movie2.name)) {
        case (#equal) { Nat.compare(movie1.id, movie2.id) };
        case (order) { order };
      };
    };
  };

  var nextMovieId = 1;

  let movies = Map.empty<Nat, Movie>();

  func computeRatingsAverage(rating : Rating) : Float {
    (rating.acting + rating.cinematography + rating.storyline + rating.editing + rating.musicAudio).toFloat() / 5.0;
  };

  func computeMovieScores(movie : Movie) : MovieWithScores {
    let jurorAverages = movie.jurorRatings.map(computeRatingsAverage);

    let totalScore = jurorAverages.foldLeft(
      0.0,
      func(acc, curr) { acc + curr },
    );

    {
      id = movie.id;
      name = movie.name;
      posterUrl = movie.posterUrl;
      jurorAverages;
      totalScore;
      finalAverage = totalScore / 5.0;
    };
  };

  public shared ({ caller }) func addMovie(name : Text, posterUrl : ?Text) : async Nat {
    if (name.size() == 0) { Runtime.trap("Movie name cannot be empty") };

    let newMovie : Movie = {
      id = nextMovieId;
      name;
      posterUrl;
      jurorRatings = Array.tabulate(
        5,
        func(_) {
          {
            acting = 0;
            cinematography = 0;
            storyline = 0;
            editing = 0;
            musicAudio = 0;
          };
        },
      );
    };

    movies.add(nextMovieId, newMovie);
    nextMovieId += 1;
    newMovie.id;
  };

  public shared ({ caller }) func submitRating(movieId : Nat, jurorIndex : Nat, rating : Rating) : async () {
    if (jurorIndex >= 5) { Runtime.trap("Invalid juror index") };
    if (rating.acting > 10 or rating.cinematography > 10 or rating.storyline > 10 or rating.editing > 10 or rating.musicAudio > 10) {
      Runtime.trap("Rating values must be between 0 and 10");
    };

    switch (movies.get(movieId)) {
      case (null) { Runtime.trap("Movie not found") };
      case (?movie) {
        let newJurorRatings = Array.tabulate(
          5,
          func(idx) {
            if (idx == jurorIndex) { rating } else {
              movie.jurorRatings[idx];
            };
          },
        );
        let updatedMovie = {
          movie with
          jurorRatings = newJurorRatings;
        };
        movies.add(movieId, updatedMovie);
      };
    };
  };

  public query ({ caller }) func getAllMoviesWithScores() : async [MovieWithScores] {
    movies.values().toArray().map(computeMovieScores).sort();
  };

  public shared ({ caller }) func deleteMovie(movieId : Nat) : async () {
    if (not movies.containsKey(movieId)) { Runtime.trap("Movie not found") };
    movies.remove(movieId);
  };
};
