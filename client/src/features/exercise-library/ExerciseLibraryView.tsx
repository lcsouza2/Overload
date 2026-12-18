import { useState, useMemo } from 'react';
import type {
  Exercise,
  MuscleGroupItem,
  MuscleItem,
  EquipmentItem,
  MuscleGroupFilter,
  EquipmentFilter,
  SourceFilter,
  ViewMode,
} from './types/exercise.types';
import {
  INITIAL_GROUPS,
  INITIAL_MUSCLES,
  INITIAL_EQUIPMENTS,
  INITIAL_EXERCISES,
} from './data/mockExercises';
import { ExerciseCard } from './components/ExerciseCard';
import { ExerciseDetailModal } from './components/ExerciseDetailModal';
import { CreateExerciseModal } from './components/CreateExerciseModal';
import { GroupedExerciseView } from './components/GroupedExerciseView';
import { Input } from '../../shared/components/ui/Input';
import { Badge } from '../../shared/components/ui/Badge';

export function ExerciseLibraryView() {
  // Master States
  const [exercises, setExercises] = useState<Exercise[]>(INITIAL_EXERCISES);
  const [groups] = useState<MuscleGroupItem[]>(INITIAL_GROUPS);
  const [muscles, setMuscles] = useState<MuscleItem[]>(INITIAL_MUSCLES);
  const [equipments, setEquipments] = useState<EquipmentItem[]>(INITIAL_EQUIPMENTS);

  // View Mode & Filters
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState<MuscleGroupFilter>('Todos');
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentFilter>('Todos');
  const [selectedSource, setSelectedSource] = useState<SourceFilter>('Todos');

  // Modals States
  const [activeDetailExercise, setActiveDetailExercise] = useState<Exercise | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Handler functions
  const handleCreateExercise = (newEx: Exercise) => {
    setExercises((prev) => [newEx, ...prev]);
  };

  const handleAddMuscle = (newMuscle: MuscleItem) => {
    setMuscles((prev) => [newMuscle, ...prev]);
  };

  const handleAddEquipment = (newEq: EquipmentItem) => {
    setEquipments((prev) => [newEq, ...prev]);
  };

  // Filtered exercises computation
  const filteredExercises = useMemo(() => {
    return exercises.filter((ex) => {
      // 1. Text Search
      const matchesSearch =
        searchQuery.trim() === '' ||
        ex.exercise_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ex.primary_muscle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ex.secondary_muscles.some((m) =>
          m.toLowerCase().includes(searchQuery.toLowerCase())
        );

      // 2. Muscle Group Filter
      const matchesMuscle =
        selectedMuscleGroup === 'Todos' || ex.muscle_group === selectedMuscleGroup;

      // 3. Equipment Filter
      const matchesEquipment =
        selectedEquipment === 'Todos' || ex.equipment_name === selectedEquipment;

      // 4. Source Filter
      const matchesSource =
        selectedSource === 'Todos' ||
        (selectedSource === 'Customizados' && Boolean(ex.user_id)) ||
        (selectedSource === 'Sistema' && !ex.user_id);

      return matchesSearch && matchesMuscle && matchesEquipment && matchesSource;
    });
  }, [
    exercises,
    searchQuery,
    selectedMuscleGroup,
    selectedEquipment,
    selectedSource,
  ]);

  const activeFiltersCount =
    (selectedMuscleGroup !== 'Todos' ? 1 : 0) +
    (selectedEquipment !== 'Todos' ? 1 : 0) +
    (selectedSource !== 'Todos' ? 1 : 0) +
    (searchQuery.trim() !== '' ? 1 : 0);

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* =========================================================================
          CABEÇALHO DA SEÇÃO & AÇÕES
         ========================================================================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
            Biblioteca de Exercícios
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary mt-0.5">
            Exibindo <strong>{filteredExercises.length}</strong> de <strong>{exercises.length}</strong> exercícios cadastrados.
          </p>
        </div>

        {/* Botão Novo Exercício */}
        <div className="self-start md:self-auto shrink-0">
          <button
            onClick={() => setIsCreateModalOpen(true)}
            type="button"
            className="px-4 py-2.5 bg-primary text-button-text font-semibold rounded-xl hover:bg-primary-hover transition-all active:scale-95 shadow-sm flex items-center gap-2 text-xs"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span>Novo Exercício</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          ALTERNADOR DE MODO DE VISUALIZAÇÃO (Segmented Control)
         ========================================================================= */}
      <div className="flex items-center justify-between gap-3 bg-surface p-1.5 rounded-xl border border-border">
        <div className="flex items-center gap-1">
          {(
            [
              { id: 'grid', label: 'Galeria Rápida', icon: (
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                </svg>
              )},
              { id: 'grouped', label: 'Agrupado por Categoria', icon: (
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              )},
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              onClick={() => setViewMode(mode.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === mode.id
                  ? 'bg-primary text-button-text shadow-sm'
                  : 'text-text-secondary hover:text-text'
              }`}
            >
              {mode.icon}
              <span>{mode.label}</span>
            </button>
          ))}
        </div>

        {activeFiltersCount > 0 && (
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedMuscleGroup('Todos');
              setSelectedEquipment('Todos');
              setSelectedSource('Todos');
            }}
            className="text-xs font-semibold text-primary hover:underline px-2"
          >
            Limpar Filtros ({activeFiltersCount})
          </button>
        )}
      </div>

      {/* =========================================================================
          BARRA DE BUSCA & FILTROS (Modo Grid)
         ========================================================================= */}
      {viewMode === 'grid' && (
        <div className="bg-surface p-4 rounded-2xl border border-border shadow-sm flex flex-col gap-4">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por nome do exercício ou músculo (ex: Supino, Tríceps)..."
            leftIcon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            }
            rightIcon={
              searchQuery ? (
                <button onClick={() => setSearchQuery('')} className="text-xs hover:text-text">
                  ✖
                </button>
              ) : undefined
            }
          />

          {/* Chips de Filtros por Grupo Muscular */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">
              Grupo Muscular:
            </span>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <Badge
                variant="primary"
                size="md"
                active={selectedMuscleGroup === 'Todos'}
                clickable
                onClick={() => setSelectedMuscleGroup('Todos')}
              >
                Todos
              </Badge>
              {groups.map((g) => (
                <Badge
                  key={g.group_name}
                  variant="primary"
                  size="md"
                  active={selectedMuscleGroup === g.group_name}
                  clickable
                  onClick={() => setSelectedMuscleGroup(g.group_name)}
                >
                  {g.group_name}
                </Badge>
              ))}
            </div>
          </div>

          {/* Filtros Secundários: Equipamento & Origem */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/60 text-xs">
            <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
              <span className="font-semibold text-text-secondary shrink-0">Equipamento:</span>
              <Badge
                variant="outline"
                size="sm"
                active={selectedEquipment === 'Todos'}
                clickable
                onClick={() => setSelectedEquipment('Todos')}
              >
                Todos
              </Badge>
              {equipments.map((eq) => (
                <Badge
                  key={eq.id}
                  variant="outline"
                  size="sm"
                  active={selectedEquipment === eq.equipment_name}
                  clickable
                  onClick={() => setSelectedEquipment(eq.equipment_name)}
                >
                  {eq.equipment_name}
                </Badge>
              ))}
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {(['Todos', 'Sistema', 'Customizados'] as SourceFilter[]).map((src) => (
                <Badge
                  key={src}
                  variant="ghost"
                  size="sm"
                  active={selectedSource === src}
                  clickable
                  onClick={() => setSelectedSource(src)}
                >
                  {src}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          CONTEÚDO DA PÁGINA (Grid vs Agrupado)
         ========================================================================= */}
      {viewMode === 'grid' ? (
        filteredExercises.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredExercises.map((ex) => (
              <ExerciseCard
                key={ex.id}
                exercise={ex}
                onClick={(exercise) => setActiveDetailExercise(exercise)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-surface p-8 rounded-2xl border border-border text-center flex flex-col items-center justify-center gap-3">
            <svg
              className="w-10 h-10 text-text-secondary/50"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <h3 className="font-bold text-lg text-text">Nenhum exercício encontrado</h3>
            <p className="text-sm text-text-secondary max-w-md">
              Não encontramos nenhum exercício com os filtros selecionados. Tente limpar os filtros ou cadastrar um novo exercício.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedMuscleGroup('Todos');
                setSelectedEquipment('Todos');
                setSelectedSource('Todos');
              }}
              type="button"
              className="px-4 py-2 bg-background border border-border hover:border-primary text-primary font-medium rounded-xl text-xs transition-colors"
            >
              Limpar Todos os Filtros
            </button>
          </div>
        )
      ) : (
        /* VISÃO AGRUPADA POR CATEGORIA */
        <GroupedExerciseView
          exercises={filteredExercises}
          groups={groups}
          onSelectExercise={(exercise) => setActiveDetailExercise(exercise)}
        />
      )}

      {/* =========================================================================
          MODAIS (Detalhes & Criação de Exercício)
         ========================================================================= */}
      <ExerciseDetailModal
        exercise={activeDetailExercise}
        isOpen={Boolean(activeDetailExercise)}
        onClose={() => setActiveDetailExercise(null)}
      />

      <CreateExerciseModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        groups={groups}
        muscles={muscles}
        equipments={equipments}
        onCreateExercise={handleCreateExercise}
        onAddEquipment={handleAddEquipment}
        onAddMuscle={handleAddMuscle}
      />
    </div>
  );
}
