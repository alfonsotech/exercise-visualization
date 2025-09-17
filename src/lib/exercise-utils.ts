import { Exercise, ParsedExercise, GroupedExercise } from '@/types/exercise';

//Fetch API data
export async function fetchExercises(): Promise<Exercise[]> {
  const response = await fetch('https://candidate.staging.future.co/sandbox/api/exercises');
  
  if (!response.ok) {
    throw new Error(`Failed to fetch exercises: ${response.status}`);
  }
  
  return response.json();
}

// Parse messy comma-separated data into array, handle null/undefined cases
function parseCommaSeparated(value: string | null | undefined): string[] {
  if (!value || value.trim() === '') return [];
  return value.split(',').map(item => item.trim()).filter(item => item.length > 0);
}

export function parseExercise(exercise: Exercise): ParsedExercise {
  return {
    ...exercise,
    muscle_groups_list: parseCommaSeparated(exercise.muscle_groups),
    equipment_required_list: parseCommaSeparated(exercise.equipment_required),
  };
}

// Return set of parsed exercises
export function parseExercises(exercises: Exercise[]): ParsedExercise[] {
  return exercises.map(parseExercise);
}

// Group exercises by video URL to handle bilateral variations
export function groupExercisesByVideo(exercises: ParsedExercise[]): GroupedExercise[] {
  const exerciseMap = new Map<string, ParsedExercise[]>();
  const noVideoExercises: ParsedExercise[] = [];
  
  // Group exercises by video URL
  exercises.forEach(exercise => {
    if (!exercise.video?.url) {
      noVideoExercises.push(exercise);
      return;
    }
    
    const videoUrl = exercise.video.url;
    if (!exerciseMap.has(videoUrl)) {
      exerciseMap.set(videoUrl, []);
    }
    exerciseMap.get(videoUrl)!.push(exercise);
  });
  
  const groupedExercises: GroupedExercise[] = [];
  
  // Process grouped exercises
  exerciseMap.forEach((exerciseGroup) => {
    if (exerciseGroup.length === 1) {
      // Single exercise, convert directly
      const exercise = exerciseGroup[0];
      groupedExercises.push({
        ...exercise,
        variations: [{
          side: exercise.side || 'default',
          video: exercise.video || null,
          audio: exercise.audio || null,
          originalExerciseId: exercise.id
        }],
        primaryVideo: exercise.video || null,
        primaryAudio: exercise.audio || null
      });
    } else {
      // Multiple exercises with same video - group them
      const baseExercise = exerciseGroup[0];
      const variations = exerciseGroup.map(ex => ({
        side: ex.side || 'default',
        video: ex.video ?? null,
        audio: ex.audio ?? null,
        originalExerciseId: ex.id
      }));
      
      // Sort variations so non-flipped comes first
      variations.sort((a, b) => {
        if (!a.video?.is_flipped && b.video?.is_flipped) return -1;
        if (a.video?.is_flipped && !b.video?.is_flipped) return 1;
        return 0;
      });
      
      // Use the first variation (now guaranteed to be non-flipped if available)
      const primaryVariation = variations[0];
      
      groupedExercises.push({
        ...baseExercise,
        id: baseExercise.id, // Use first exercise's ID as group ID
        variations,
        primaryVideo: primaryVariation.video || null,
        primaryAudio: primaryVariation.audio || null
      });
    }
  });
  
  // Add exercises without videos as single-variation groups
  noVideoExercises.forEach(exercise => {
    groupedExercises.push({
      ...exercise,
      variations: [{
        side: exercise.side || 'default',
        video: null,
        audio: exercise.audio || null,
        originalExerciseId: exercise.id
      }],
      primaryVideo: null,
      primaryAudio: exercise.audio || null
    });
  });
  
  return groupedExercises;
}

// Search func across name, description, synonyms, muscle groups, equipment, movement patterns, and side
// include() allows for partial matches 
// if match is made, stops checking returns out
export function filterExercises(exercises: ParsedExercise[], searchTerm: string): ParsedExercise[] {
  if (!searchTerm.trim()) return exercises;
  
  const term = searchTerm.toLowerCase();
  
  return exercises.filter(exercise => {
    if (exercise.name.toLowerCase().includes(term)) return true;
    
    if (exercise.description?.toLowerCase().includes(term)) return true;
    
    if (exercise.synonyms?.toLowerCase().includes(term)) return true;

    if (exercise.muscle_groups_list.some(group => 
      group.toLowerCase().includes(term)
    )) return true;
    
    if (exercise.equipment_required_list.some(equipment => 
      equipment.toLowerCase().includes(term)
    )) return true;
    
    if (exercise.movement_patterns?.toLowerCase().includes(term)) return true;
    
    if (exercise.side?.toLowerCase().includes(term)) return true;
    
    return false;
  });
}

// Filter grouped exercises
export function filterGroupedExercises(exercises: GroupedExercise[], searchTerm: string): GroupedExercise[] {
  if (!searchTerm.trim()) return exercises;
  
  const term = searchTerm.toLowerCase();
  
  return exercises.filter(exercise => {
    if (exercise.name.toLowerCase().includes(term)) return true;
    
    if (exercise.description?.toLowerCase().includes(term)) return true;
    
    if (exercise.synonyms?.toLowerCase().includes(term)) return true;

    if (exercise.muscle_groups_list.some(group => 
      group.toLowerCase().includes(term)
    )) return true;
    
    if (exercise.equipment_required_list.some(equipment => 
      equipment.toLowerCase().includes(term)
    )) return true;
    
    if (exercise.movement_patterns?.toLowerCase().includes(term)) return true;
    
    // Search in variations' sides
    if (exercise.variations.some(variation =>
      variation.side?.toLowerCase().includes(term)
    )) return true;
    
    return false;
  });
}


