import { fetchExercises, parseExercises, groupExercisesByVideo } from '@/lib/exercise-utils';
import { ExerciseLibrary } from '@/components/ExerciseLibrary';

export default async function Home() {
  // Server-side data fetching - runs at build time and on server
  const rawExercises = await fetchExercises();
  const parsedExercises = parseExercises(rawExercises);
  const exercises = groupExercisesByVideo(parsedExercises);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Exercise Library</h1>
      </header>
      <main className="app-main">
        <ExerciseLibrary exercises={exercises} />
      </main>
    </div>
  );
}
