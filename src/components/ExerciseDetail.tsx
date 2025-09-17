import { ParsedExercise } from '@/types/exercise';
import { useEffect, useRef } from 'react';

interface ExerciseDetailProps {
  exercise: ParsedExercise | null;
}

export function ExerciseDetail({ exercise }: ExerciseDetailProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Force video to reload when exercise changes
  useEffect(() => {
    if (videoRef.current && exercise?.video?.url) {
      videoRef.current.load();
    }
  }, [exercise?.video?.url]);

  if (!exercise) {
    return (
      <div className="exercise-detail-empty">
        <p>Select an exercise to see details</p>
      </div>
    );
  }

  return (
    <div className="exercise-detail">
      <header className="exercise-header">
        <h2>{exercise.name}</h2>
        {exercise.side && (
          <span className="exercise-side">({exercise.side.replace('_', ' ')})</span>
        )}
      </header>

      {exercise.video?.url && (
        <div className="exercise-video">
          <div className={`video-container ${exercise.video.is_flipped ? 'video-flipped' : ''}`}>
            <video
              ref={videoRef}
              controls
              preload="metadata"
              className="video-player"
              key={exercise.video.url} // Force React to create new video element
            >
              <source src={exercise.video.url} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}

      {exercise.description && (
        <div className="exercise-description">
          <h3>Description</h3>
          <p>{exercise.description}</p>
        </div>
      )}

      <div className="exercise-metadata">
        {exercise.muscle_groups_list.length > 0 && (
          <div className="metadata-item">
            <h4>Muscle Groups</h4>
            <div className="tags">
              {exercise.muscle_groups_list.map((group) => (
                <span key={group} className="tag">{group}</span>
              ))}
            </div>
          </div>
        )}

        {exercise.equipment_required_list.length > 0 && (
          <div className="metadata-item">
            <h4>Equipment Required</h4>
            <div className="tags">
              {exercise.equipment_required_list.map((equipment) => (
                <span key={equipment} className="tag">{equipment}</span>
              ))}
            </div>
          </div>
        )}

        {exercise.movement_patterns && (
          <div className="metadata-item">
            <h4>Movement Pattern</h4>
            <span className="tag">{exercise.movement_patterns}</span>
          </div>
        )}

        {exercise.is_alternating && (
          <div className="metadata-item">
            <h4>Alternating Movement</h4>
            <span className="tag">Yes</span>
          </div>
        )}

        {exercise.synonyms && (
          <div className="metadata-item">
            <h4>Also Known As</h4>
            <p className="synonyms">{exercise.synonyms}</p>
          </div>
        )}
      </div>
    </div>
  );
}
