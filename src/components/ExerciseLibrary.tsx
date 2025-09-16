'use client';

import { useState } from 'react';
import { ParsedExercise } from '@/types/exercise';
import { filterExercises } from '@/lib/exercise-utils';
import { SearchBar } from './SearchBar';
import { ExerciseList } from './ExerciseList';
import { ExerciseDetail } from './ExerciseDetail';

interface ExerciseLibraryProps {
  exercises: ParsedExercise[];
}

export function ExerciseLibrary({ exercises }: ExerciseLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(null);

  // Filter exercises based on search term
  const filteredExercises = filterExercises(exercises, searchTerm);
  
  // Find the selected exercise
  const selectedExercise = selectedExerciseId 
    ? exercises.find(ex => ex.id === selectedExerciseId) || null
    : null;

  return (
    <div className="exercise-library">
      <div className="left-pane">
        <SearchBar 
          value={searchTerm} 
          onChange={setSearchTerm}
          placeholder="Search exercises..."
        />
        <ExerciseList 
          exercises={filteredExercises}
          selectedId={selectedExerciseId}
          onSelect={setSelectedExerciseId}
        />
      </div>
      
      <div className="right-pane">
        <ExerciseDetail exercise={selectedExercise} />
      </div>
    </div>
  );
}
