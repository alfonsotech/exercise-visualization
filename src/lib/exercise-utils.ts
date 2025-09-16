import { Exercise, ParsedExercise } from '@/types/exercise';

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

// Search func across name, synonyms, muscle groups, equipment, and movement patterns
// include() allows for partial matches 
// if match is made, stops checking returns out
export function filterExercises(exercises: ParsedExercise[], searchTerm: string): ParsedExercise[] {
  if (!searchTerm.trim()) return exercises;
  
  const term = searchTerm.toLowerCase();
  
  return exercises.filter(exercise => {
    if (exercise.name.toLowerCase().includes(term)) return true;
    
    if (exercise.synonyms?.toLowerCase().includes(term)) return true;

    if (exercise.muscle_groups_list.some(group => 
      group.toLowerCase().includes(term)
    )) return true;
    
    if (exercise.equipment_required_list.some(equipment => 
      equipment.toLowerCase().includes(term)
    )) return true;
    
    if (exercise.movement_patterns?.toLowerCase().includes(term)) return true;
    
    return false;
  });
}


