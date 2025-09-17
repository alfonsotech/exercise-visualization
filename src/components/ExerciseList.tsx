import { GroupedExercise } from '@/types/exercise';

interface ExerciseListProps {
  exercises: GroupedExercise[];
  selectedId: string | null;
  selectedVariationIndex: number;
  onSelect: (id: string) => void;
  onVariationSelect: (index: number) => void;
}

export function ExerciseList({ exercises, selectedId, selectedVariationIndex, onSelect, onVariationSelect }: ExerciseListProps) {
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
          {exercise.variations.length > 1 && (
            <div className="exercise-meta">
              <div className="side-selection-list">
                {exercise.variations.map((variation, index) => (
                  <button
                    key={index}
                    className={`side-button-list ${
                      selectedId === exercise.id && index === selectedVariationIndex ? 'active' : ''
                    }`}
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent exercise selection
                      if (selectedId !== exercise.id) {
                        onSelect(exercise.id); // Select exercise first
                      }
                      onVariationSelect(index); // Then select variation
                    }}
                  >
                    {variation.side.replace('_', ' ').replace(/^\w/, c => c.toUpperCase())}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
