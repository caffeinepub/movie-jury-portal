# Movie Jury Portal

## Current State
New project - no existing application files.

## Requested Changes (Diff)

### Add
- Movie Jury Portal web app with cinematic dark theme
- Movie input: add new movie by name
- Per-movie rating form: 5 jury members x 5 parameters (Acting, Cinematography, Storyline, Editing, Music/Audio), scale 0-10
- Per Jury Score = avg of 5 parameters; Total Score = sum of all jury avgs; Final Average = Total / 5
- Main table showing all movies with each juror's avg, total score, final average
- Top 15 Movies leaderboard sorted by Final Average descending, top 3 podium (gold/silver/bronze) highlighted
- Sorting toggle for main table (ascending/descending by final average)
- Highest-rated movie highlighted in main table
- Input validation: 0-10 only
- Data persisted via localStorage (no backend required)
- Optional poster thumbnail upload per movie

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Backend: Store movies with ratings in Motoko actor (getMovies, addMovie, updateRatings, deleteMovie)
2. Frontend:
   - Hero/nav section with brand mark
   - Movie submission form: movie name input + optional poster, juror rating sliders (5 per juror, 5 jurors)
   - Main ratings table with sort controls, highest-rated highlighted
   - Top 15 leaderboard with gold/silver/bronze podium for top 3
   - All state synced to backend; leaderboard auto-updates on new submission
   - Responsive layout, cinematic dark theme (black, dark grey, gold accents)
