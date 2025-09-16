import { ParsedExercise } from '@/types/exercise';

interface ExerciseListProps {
  exercises: ParsedExercise[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function ExerciseList({ exercises, selectedId, onSelect }: ExerciseListProps) {
  if (exercises.length === 0) {
    return (
      <div className="exercise-list-empty">
        <p>No exercises found</p>
      </div>
    );
  }

  return (
    <div className="exercise-list">
      {exercises.map((exercise) => (
        <div
          key={exercise.id}
          className={`exercise-item ${selectedId === exercise.id ? 'selected' : ''}`}
          onClick={() => onSelect(exercise.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect(exercise.id);
            }
          }}
        >
          <h3 className="exercise-name">{exercise.name}</h3>
          {exercise.muscle_groups_list.length > 0 && (
            <div className="exercise-meta">
              <span className="muscle-groups">
                {exercise.muscle_groups_list.join(', ')}
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
