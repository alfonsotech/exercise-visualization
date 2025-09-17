'use client';

import { useState } from 'react';
import { GroupedExercise } from '@/types/exercise';
import { filterGroupedExercises } from '@/lib/exercise-utils';
import { SearchBar } from './SearchBar';
import { ExerciseList } from './ExerciseList';
import { ExerciseDetail } from './ExerciseDetail';

interface ExerciseLibraryProps {
  exercises: GroupedExercise[];
}

export function ExerciseLibrary({ exercises }: ExerciseLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(null);
  const [selectedVariationIndex, setSelectedVariationIndex] = useState<number>(0);

  // Reset variation index when exercise changes
  const handleExerciseSelect = (id: string) => {
    setSelectedExerciseId(id);
    setSelectedVariationIndex(0); // Always start with first variation (non-flipped)
  };

  // Filter exercises based on search term
  const filteredExercises = filterGroupedExercises(exercises, searchTerm);
  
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
          selectedVariationIndex={selectedVariationIndex}
          onSelect={handleExerciseSelect}
          onVariationSelect={setSelectedVariationIndex}
        />
      </div>
      
      <div className="right-pane">
        <ExerciseDetail 
          exercise={selectedExercise} 
          selectedVariationIndex={selectedVariationIndex}
        />
      </div>
    </div>
  );
}
