import React, { useState } from 'react';
import type {
  Exercise,
  MuscleGroupItem,
  MuscleItem,
  EquipmentItem,
} from '../types/exercise.types';
import { Modal } from '../../../shared/components/ui/Modal';
import { Input } from '../../../shared/components/ui/Input';
import { Badge } from '../../../shared/components/ui/Badge';

export interface CreateExerciseModalProps {
  isOpen: boolean;
  onClose: () => void;
  groups: MuscleGroupItem[];
  muscles: MuscleItem[];
  equipments: EquipmentItem[];
  onCreateExercise: (exercise: Exercise) => void;
  onAddEquipment: (newEq: EquipmentItem) => void;
  onAddMuscle: (newMuscle: MuscleItem) => void;
}

export function CreateExerciseModal({
  isOpen,
  onClose,
  groups,
  muscles,
  equipments,
  onCreateExercise,
  onAddEquipment,
  onAddMuscle,
}: CreateExerciseModalProps) {
  // Form Main State
  const [name, setName] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('Peito');
  const [selectedPrimaryMuscle, setSelectedPrimaryMuscle] = useState<string>('');
  const [selectedSecondaryMuscles, setSelectedSecondaryMuscles] = useState<string[]>([]);
  const [selectedEquipment, setSelectedEquipment] = useState<string>('Halteres');
  const [description, setDescription] = useState('');

  // Inline Quick-Create UI States
  const [isAddingEquipmentInline, setIsAddingEquipmentInline] = useState(false);
  const [newEquipmentInput, setNewEquipmentInput] = useState('');

  const [isAddingMuscleInline, setIsAddingMuscleInline] = useState(false);
  const [newMuscleInput, setNewMuscleInput] = useState('');

  // Options filtering based on selectedGroup
  const availableMusclesForGroup = muscles.filter(
    (m) => m.group_name === selectedGroup
  );
  const availableEquipmentsForGroup = equipments;

  // Quick inline creation handlers
  const handleSaveInlineEquipment = () => {
    const trimmed = newEquipmentInput.trim();
    if (!trimmed) return;
    const newEq: EquipmentItem = {
      id: Date.now(),
      group_name: selectedGroup,
      equipment_name: trimmed,
      user_id: 1,
    };
    onAddEquipment(newEq);
    setSelectedEquipment(trimmed);
    setNewEquipmentInput('');
    setIsAddingEquipmentInline(false);
  };

  const handleSaveInlineMuscle = () => {
    const trimmed = newMuscleInput.trim();
    if (!trimmed) return;
    const newM: MuscleItem = {
      id: Date.now(),
      group_name: selectedGroup,
      muscle_name: trimmed,
      user_id: 1,
    };
    onAddMuscle(newM);
    setSelectedPrimaryMuscle(trimmed);
    setNewMuscleInput('');
    setIsAddingMuscleInline(false);
  };

  const toggleSecondaryMuscle = (muscleName: string) => {
    setSelectedSecondaryMuscles((prev) =>
      prev.includes(muscleName)
        ? prev.filter((m) => m !== muscleName)
        : [...prev, muscleName]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const finalPrimary =
      selectedPrimaryMuscle ||
      (availableMusclesForGroup[0]?.muscle_name ?? 'Musculatura Principal');

    const newExercise: Exercise = {
      id: Date.now(),
      user_id: 1,
      exercise_name: name.trim(),
      muscle_group: selectedGroup,
      primary_muscle: finalPrimary,
      secondary_muscles: selectedSecondaryMuscles,
      equipment_name: selectedEquipment || 'Halteres',
      description:
        description.trim() || 'Exercício customizado criado pelo usuário.',
    };

    onCreateExercise(newExercise);

    // Reset Form
    setName('');
    setSelectedPrimaryMuscle('');
    setSelectedSecondaryMuscles([]);
    setDescription('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Novo Exercício Customizado">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Nome do Exercício */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
            Nome do Exercício *
          </label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Supino Inclinado na Polia Alta..."
            required
          />
        </div>

        {/* Grupo Muscular */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
            Grupo Muscular *
          </label>
          <select
            value={selectedGroup}
            onChange={(e) => {
              setSelectedGroup(e.target.value);
              setSelectedPrimaryMuscle('');
              setSelectedSecondaryMuscles([]);
            }}
            className="bg-background border border-border rounded-xl text-text pl-3 py-2.5 text-sm focus:outline-none focus:border-primary w-full shadow-sm cursor-pointer"
          >
            {groups.map((g) => (
              <option key={g.group_name} value={g.group_name}>
                {g.group_name}
              </option>
            ))}
          </select>
        </div>

        {/* Equipamento */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
            Equipamento *
          </label>
          <select
            value={selectedEquipment}
            onChange={(e) => setSelectedEquipment(e.target.value)}
            className="bg-background border border-border rounded-xl text-text pl-3 py-2.5 text-sm focus:outline-none focus:border-primary w-full shadow-sm cursor-pointer"
          >
            {availableEquipmentsForGroup.map((eq) => (
              <option key={eq.id} value={eq.equipment_name}>
                {eq.equipment_name} {eq.user_id ? '(Customizado)' : ''}
              </option>
            ))}
          </select>

          {/* Botão / Form Inline posicionados ABAIXO do select */}
          {isAddingEquipmentInline ? (
            <div className="flex items-center gap-2 mt-1">
              <Input
                value={newEquipmentInput}
                onChange={(e) => setNewEquipmentInput(e.target.value)}
                placeholder="Nome do novo equipamento (ex: TRX)..."
              />
              <button
                type="button"
                onClick={handleSaveInlineEquipment}
                className="px-3.5 py-2 bg-primary text-button-text font-semibold rounded-xl text-xs shrink-0"
              >
                Salvar
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAddingEquipmentInline(false);
                  setNewEquipmentInput('');
                }}
                className="px-3 py-2 bg-background border border-border text-text-secondary hover:text-text rounded-xl text-xs shrink-0"
              >
                Cancelar
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsAddingEquipmentInline(true)}
              className="text-xs font-semibold text-primary hover:underline self-start flex items-center gap-1 pt-0.5"
            >
              <span>+ Novo Equipamento</span>
            </button>
          )}
        </div>

        {/* Músculo Alvo Primário */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
            Músculo Alvo (Primário) *
          </label>
          <select
            value={selectedPrimaryMuscle}
            onChange={(e) => setSelectedPrimaryMuscle(e.target.value)}
            className="bg-background border border-border rounded-xl text-text pl-3 py-2.5 text-sm focus:outline-none focus:border-primary w-full shadow-sm cursor-pointer"
          >
            <option value="">Selecione o Músculo Principal...</option>
            {availableMusclesForGroup.map((m) => (
              <option key={m.id} value={m.muscle_name}>
                {m.muscle_name} {m.user_id ? '(Customizado)' : ''}
              </option>
            ))}
          </select>

          {/* Botão / Form Inline posicionados ABAIXO do select */}
          {isAddingMuscleInline ? (
            <div className="flex items-center gap-2 mt-1">
              <Input
                value={newMuscleInput}
                onChange={(e) => setNewMuscleInput(e.target.value)}
                placeholder={`Músculo de ${selectedGroup} (ex: Deltoide Posterior)...`}
              />
              <button
                type="button"
                onClick={handleSaveInlineMuscle}
                className="px-3.5 py-2 bg-primary text-button-text font-semibold rounded-xl text-xs shrink-0"
              >
                Salvar
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAddingMuscleInline(false);
                  setNewMuscleInput('');
                }}
                className="px-3 py-2 bg-background border border-border text-text-secondary hover:text-text rounded-xl text-xs shrink-0"
              >
                Cancelar
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsAddingMuscleInline(true)}
              className="text-xs font-semibold text-primary hover:underline self-start flex items-center gap-1 pt-0.5"
            >
              <span>+ Novo Músculo</span>
            </button>
          )}
        </div>

        {/* Músculos Secundários (Chips Multi-seleção) */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
            Músculos Secundários / Sinergistas (Opcional):
          </label>
          <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-2 bg-background rounded-xl border border-border">
            {muscles.map((m) => {
              const isSelected = selectedSecondaryMuscles.includes(m.muscle_name);
              return (
                <Badge
                  key={m.id}
                  variant={isSelected ? 'secondary' : 'ghost'}
                  size="sm"
                  clickable
                  onClick={() => toggleSecondaryMuscle(m.muscle_name)}
                >
                  {isSelected ? '✓ ' : '+ '}
                  {m.muscle_name}
                </Badge>
              );
            })}
          </div>
        </div>

        {/* Descrição / Instruções */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
            Guia de Execução / Dicas
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Descreva a postura, amplitude e pontos de atenção..."
            rows={2}
            className="w-full bg-background border border-border rounded-xl text-text placeholder:text-text-secondary/70 p-3 text-sm focus:outline-none focus:border-primary transition-all resize-none"
          />
        </div>

        {/* Ações do Formulário */}
        <div className="flex items-center justify-end gap-2 pt-3 border-t border-border">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-background border border-border text-text-secondary hover:text-text rounded-xl font-medium text-sm transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-primary text-button-text font-semibold rounded-xl hover:bg-primary-hover transition-colors text-sm shadow-sm active:scale-95"
          >
            Salvar Exercício
          </button>
        </div>
      </form>
    </Modal>
  );
}
