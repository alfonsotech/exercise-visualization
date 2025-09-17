import { parseExercise, parseExercises, filterExercises } from './exercise-utils';
import { Exercise, ParsedExercise } from '@/types/exercise';

// Test parseCommaSeparated indirectly through parseExercise since it's not exported
describe('parseExercise', () => {
  it('should parse comma-separated muscle groups and equipment', () => {
    const exercise: Exercise = {
      id: '1',
      name: 'Push Up',
      muscle_groups: 'chest, shoulders, triceps',
      equipment_required: 'none, bodyweight',
      is_alternating: false
    };

    const result = parseExercise(exercise);

    expect(result.muscle_groups_list).toEqual(['chest', 'shoulders', 'triceps']);
    expect(result.equipment_required_list).toEqual(['none', 'bodyweight']);
    expect(result.name).toBe('Push Up');
    expect(result.id).toBe('1');
  });

  it('should handle null muscle groups and equipment', () => {
    const exercise: Exercise = {
      id: '2',
      name: 'Squat',
      muscle_groups: null,
      equipment_required: null,
      is_alternating: false
    };

    const result = parseExercise(exercise);

    expect(result.muscle_groups_list).toEqual([]);
    expect(result.equipment_required_list).toEqual([]);
  });

  it('should handle undefined muscle groups and equipment', () => {
    const exercise: Exercise = {
      id: '3',
      name: 'Plank',
      is_alternating: false
    };

    const result = parseExercise(exercise);

    expect(result.muscle_groups_list).toEqual([]);
    expect(result.equipment_required_list).toEqual([]);
  });

  it('should handle empty string muscle groups and equipment', () => {
    const exercise: Exercise = {
      id: '4',
      name: 'Burpee',
      muscle_groups: '',
      equipment_required: '   ',
      is_alternating: false
    };

    const result = parseExercise(exercise);

    expect(result.muscle_groups_list).toEqual([]);
    expect(result.equipment_required_list).toEqual([]);
  });

  it('should trim whitespace and filter empty items', () => {
    const exercise: Exercise = {
      id: '5',
      name: 'Deadlift',
      muscle_groups: ' hamstrings , glutes,  , back  ',
      equipment_required: 'barbell,  , weights,  ',
      is_alternating: false
    };

    const result = parseExercise(exercise);

    expect(result.muscle_groups_list).toEqual(['hamstrings', 'glutes', 'back']);
    expect(result.equipment_required_list).toEqual(['barbell', 'weights']);
  });
});

describe('parseExercises', () => {
  it('should parse an array of exercises', () => {
    const exercises: Exercise[] = [
      {
        id: '1',
        name: 'Push Up',
        muscle_groups: 'chest, shoulders',
        equipment_required: 'none',
        is_alternating: false
      },
      {
        id: '2',
        name: 'Squat',
        muscle_groups: 'legs, glutes',
        equipment_required: 'bodyweight',
        is_alternating: false
      }
    ];

    const result = parseExercises(exercises);

    expect(result).toHaveLength(2);
    expect(result[0].muscle_groups_list).toEqual(['chest', 'shoulders']);
    expect(result[0].equipment_required_list).toEqual(['none']);
    expect(result[1].muscle_groups_list).toEqual(['legs', 'glutes']);
    expect(result[1].equipment_required_list).toEqual(['bodyweight']);
  });

  it('should return empty array for empty input', () => {
    const result = parseExercises([]);
    expect(result).toEqual([]);
  });
});

describe('filterExercises', () => {
  const mockExercises: ParsedExercise[] = [
    {
      id: '1',
      name: 'Push Up',
      description: 'Lower down and push back up from the floor',
      synonyms: 'press up, floor press',
      side: 'both',
      muscle_groups_list: ['chest', 'shoulders', 'triceps'],
      equipment_required_list: ['none'],
      movement_patterns: 'push, horizontal',
      is_alternating: false
    },
    {
      id: '2',
      name: 'Squat',
      description: 'Sit back and down, then stand up',
      synonyms: 'air squat, bodyweight squat',
      side: null,
      muscle_groups_list: ['legs', 'glutes', 'quadriceps'],
      equipment_required_list: ['bodyweight'],
      movement_patterns: 'squat, compound',
      is_alternating: false
    },
    {
      id: '3',
      name: 'Plank',
      description: 'Hold your body straight like a plank',
      synonyms: null,
      side: 'left_arm',
      muscle_groups_list: ['core', 'abs'],
      equipment_required_list: ['none'],
      movement_patterns: 'isometric, stability',
      is_alternating: false
    }
  ];

  it('should return all exercises when search term is empty', () => {
    const result = filterExercises(mockExercises, '');
    expect(result).toEqual(mockExercises);

    const result2 = filterExercises(mockExercises, '   ');
    expect(result2).toEqual(mockExercises);
  });

  it('should filter by exercise name (case insensitive)', () => {
    const result = filterExercises(mockExercises, 'push');
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Push Up');

    const result2 = filterExercises(mockExercises, 'SQUAT');
    expect(result2).toHaveLength(1);
    expect(result2[0].name).toBe('Squat');
  });

  it('should filter by synonyms (case insensitive)', () => {
    const result = filterExercises(mockExercises, 'press up');
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Push Up');

    const result2 = filterExercises(mockExercises, 'air');
    expect(result2).toHaveLength(1);
    expect(result2[0].name).toBe('Squat');
  });

  it('should filter by muscle groups (case insensitive)', () => {
    const result = filterExercises(mockExercises, 'chest');
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Push Up');

    const result2 = filterExercises(mockExercises, 'CORE');
    expect(result2).toHaveLength(1);
    expect(result2[0].name).toBe('Plank');
  });

  it('should filter by equipment (case insensitive)', () => {
    const result = filterExercises(mockExercises, 'bodyweight');
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Squat');

    const result2 = filterExercises(mockExercises, 'NONE');
    expect(result2).toHaveLength(2);
    expect(result2.map(e => e.name)).toContain('Push Up');
    expect(result2.map(e => e.name)).toContain('Plank');
  });

  it('should filter by movement patterns (case insensitive)', () => {
    const result = filterExercises(mockExercises, 'push');
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Push Up');

    const result2 = filterExercises(mockExercises, 'isometric');
    expect(result2).toHaveLength(1);
    expect(result2[0].name).toBe('Plank');
  });

  it('should handle partial matches', () => {
    const result = filterExercises(mockExercises, 'plan');
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Plank');

    const result2 = filterExercises(mockExercises, 'squ');
    expect(result2).toHaveLength(1);
    expect(result2[0].name).toBe('Squat');
  });

  it('should return empty array when no matches found', () => {
    const result = filterExercises(mockExercises, 'yoga');
    expect(result).toEqual([]);
  });

  it('should filter by description (case insensitive)', () => {
    const result = filterExercises(mockExercises, 'floor');
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Push Up');

    const result2 = filterExercises(mockExercises, 'STRAIGHT');
    expect(result2).toHaveLength(1);
    expect(result2[0].name).toBe('Plank');
  });

  it('should filter by side (case insensitive)', () => {
    const result = filterExercises(mockExercises, 'both');
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Push Up');

    const result2 = filterExercises(mockExercises, 'LEFT_ARM');
    expect(result2).toHaveLength(1);
    expect(result2[0].name).toBe('Plank');
  });

  it('should handle null synonyms and movement patterns gracefully', () => {
    const exercises: ParsedExercise[] = [
      {
        id: '1',
        name: 'Test Exercise',
        description: 'Test description',
        synonyms: null,
        side: null,
        muscle_groups_list: ['test'],
        equipment_required_list: ['none'],
        movement_patterns: null,
        is_alternating: false
      }
    ];

    const result = filterExercises(exercises, 'test');
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Test Exercise');
  });
});
