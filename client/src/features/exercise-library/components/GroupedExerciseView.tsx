import { useState } from 'react';
import type { Exercise, MuscleGroupItem } from '../types/exercise.types';
import { ExerciseCard } from './ExerciseCard';

export interface GroupedExerciseViewProps {
  exercises: Exercise[];
  groups: MuscleGroupItem[];
  onSelectExercise: (exercise: Exercise) => void;
}

export function GroupedExerciseView({
  exercises,
  groups,
  onSelectExercise,
}: GroupedExerciseViewProps) {
  // Collapsed state map per group
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (groupName: string) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [groupName]: !prev[groupName],
    }));
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      {groups.map((group) => {
        const groupExercises = exercises.filter(
          (ex) => ex.muscle_group === group.group_name
        );
        const isCollapsed = Boolean(collapsedGroups[group.group_name]);

        return (
          <div
            key={group.group_name}
            className="bg-surface rounded-2xl border border-border overflow-hidden shadow-sm transition-all"
          >
            {/* Cabeçalho da Categoria / Accordion Header */}
            <button
              onClick={() => toggleGroup(group.group_name)}
              className="w-full px-5 py-4 flex items-center justify-between bg-surface hover:bg-background/50 transition-colors text-left"
            >
              <div>
                <h3 className="font-bold text-lg text-primary uppercase tracking-wide">
                  {group.group_name}
                </h3>
                <span className="text-xs text-text-secondary">
                  {groupExercises.length} {groupExercises.length === 1 ? 'exercício' : 'exercícios'} cadastrados
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-text-secondary bg-background px-3 py-1 rounded-lg border border-border flex items-center gap-1.5">
                  <span>{isCollapsed ? 'Expandir' : 'Recolher'}</span>
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isCollapsed ? 'rotate-180' : ''
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 15l-6-6-6 6" />
                  </svg>
                </span>
              </div>
            </button>

            {/* Conteúdo dos Cards da Categoria */}
            {!isCollapsed && (
              <div className="p-4 pt-2 border-t border-border/60">
                {groupExercises.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {groupExercises.map((ex) => (
                      <ExerciseCard
                        key={ex.id}
                        exercise={ex}
                        onClick={onSelectExercise}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="py-6 text-center text-xs text-text-secondary italic">
                    Nenhum exercício cadastrado para o grupo {group.group_name}.
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
