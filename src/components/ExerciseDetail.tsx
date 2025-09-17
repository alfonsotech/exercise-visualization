import { GroupedExercise } from '@/types/exercise';
import { useEffect, useRef } from 'react';

interface ExerciseDetailProps {
  exercise: GroupedExercise | null;
  selectedVariationIndex: number;
}

export function ExerciseDetail({ exercise, selectedVariationIndex }: ExerciseDetailProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Force video to reload when exercise or variation changes
  const currentVideo = exercise?.variations[selectedVariationIndex]?.video;
  const currentAudio = exercise?.variations[selectedVariationIndex]?.audio;
  
  useEffect(() => {
    if (videoRef.current && currentVideo?.url) {
      videoRef.current.load();
    }
    if (audioRef.current && currentAudio?.url) {
      audioRef.current.load();
    }
  }, [currentVideo?.url, currentAudio?.url]);

  // Sync audio with video playback
  useEffect(() => {
    const video = videoRef.current;
    const audio = audioRef.current;
    
    if (!video || !audio) return;

    const syncAudioWithVideo = () => {
      if (video.paused) {
        audio.pause();
      } else {
        audio.currentTime = video.currentTime;
        audio.play();
      }
    };

    const syncVolumeWithVideo = () => {
      audio.volume = video.volume;
      audio.muted = video.muted;
    };

    video.addEventListener('play', syncAudioWithVideo);
    video.addEventListener('pause', syncAudioWithVideo);
    video.addEventListener('seeked', syncAudioWithVideo);
    video.addEventListener('volumechange', syncVolumeWithVideo);

    // Initial sync
    syncVolumeWithVideo();

    return () => {
      video.removeEventListener('play', syncAudioWithVideo);
      video.removeEventListener('pause', syncAudioWithVideo);
      video.removeEventListener('seeked', syncAudioWithVideo);
      video.removeEventListener('volumechange', syncVolumeWithVideo);
    };
  }, [currentVideo?.url, currentAudio?.url]);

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
      </header>

      {currentVideo?.url && (
        <div className="exercise-video">
          <div className={`video-container ${currentVideo.is_flipped ? 'video-flipped' : ''}`}>
            <video
              ref={videoRef}
              controls
              muted
              autoPlay
              preload="metadata"
              className="video-player"
              key={currentVideo.url} // Force React to create new video element
            >
              <source src={currentVideo.url} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            
            {/* Hidden audio element synced with video */}
            {currentAudio?.url && (
              <audio
                ref={audioRef}
                preload="metadata"
                key={currentAudio.url}
                src={currentAudio.url}
                style={{ display: 'none' }}
              />
            )}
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
        {exercise.synonyms && (
          <div className="metadata-item">
            <h4>Also Known As</h4>
            <p className="synonyms">{exercise.synonyms}</p>
          </div>
        )}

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
      </div>
    </div>
  );
}
