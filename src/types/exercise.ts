// Basic data types based on the API structure

export interface Exercise {
    id: string;
    name: string;
    description?: string | null;
    muscle_groups?: string | null;
    equipment_required?: string | null;
    movement_patterns?: string | null;
    synonyms?: string | null;
    side?: string | null;
    is_alternating: boolean | null;
    video?: ExerciseVideo | null;
    audio?: ExerciseAudio | null;
}

// Separate interfaces because of nested objects.
export interface ExerciseVideo {
    url: string;
    is_flipped: boolean;
}

export interface ExerciseAudio {
    url: string;
}

// Parse comma-separated data fields for better searchability
export interface ParsedExercise extends Omit<Exercise, 'muscle_groups' | 'equipment_required'> {
  muscle_groups_list: string[];
  equipment_required_list: string[];
}

// Grouped exercise for handling bilateral variations
export interface GroupedExercise extends Omit<ParsedExercise, 'side' | 'video' | 'audio'> {
  variations: {
    side: string;
    video: ExerciseVideo | null;
    audio: ExerciseAudio | null;
    originalExerciseId: string;
  }[];
  // Primary video for display when no side is selected
  primaryVideo: ExerciseVideo | null;
  // Primary audio for display when no side is selected
  primaryAudio: ExerciseAudio | null;
}

// Application wide state
export interface ExerciseAppState {
  exercises: Exercise[];
  selectedExerciseId: string | null;
  searchTerm: string;
  filteredExercises: Exercise[];
}