import type { Exercise } from '../types/exercise.types';
import { Modal } from '../../../shared/components/ui/Modal';
import { Badge } from '../../../shared/components/ui/Badge';

export interface ExerciseDetailModalProps {
  exercise: Exercise | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ExerciseDetailModal({
  exercise,
  isOpen,
  onClose,
}: ExerciseDetailModalProps) {
  if (!exercise) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={exercise.exercise_name}>
      <div className="flex flex-col gap-5">
        {/* Badges de Grupos e Equipamentos */}
        <div className="flex flex-wrap gap-2">
          <Badge variant="primary" size="md" className="flex items-center gap-1.5">
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="6" />
              <circle cx="12" cy="12" r="2" />
            </svg>
            <span>Alvo Principal: {exercise.primary_muscle}</span>
          </Badge>

          <Badge variant="outline" size="md" className="flex items-center gap-1.5">
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6.5 6.5h11M6.5 17.5h11M4 9v6M20 9v6M9 6.5v11M15 6.5v11" />
            </svg>
            <span>Equipamento: {exercise.equipment_name}</span>
          </Badge>

          {exercise.user_id && (
            <Badge variant="success" size="md">
              Criado por você
            </Badge>
          )}
        </div>

        {/* Músculos Secundários */}
        {exercise.secondary_muscles.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <span className="text-xs uppercase font-bold text-text-secondary tracking-wider">
              Músculos Secundários / Sinergistas:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {exercise.secondary_muscles.map((sec, idx) => (
                <Badge key={idx} variant="secondary" size="sm">
                  {sec}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Guia de Execução */}
        <div className="bg-background p-4 rounded-xl border border-border">
          <h4 className="text-sm font-bold text-text mb-1 flex items-center gap-2">
            <svg
              className="w-4 h-4 text-primary"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
            <span>Guia de Execução</span>
          </h4>
          <p className="text-sm text-text-secondary leading-relaxed">
            {exercise.description || 'Nenhuma instrução cadastrada para este exercício.'}
          </p>
        </div>

        {/* Histórico / Recorde Recente de Carga */}
        <div className="bg-card p-4 rounded-xl border border-card-border">
          <h4 className="text-sm font-bold text-text mb-2 flex items-center gap-2">
            <svg
              className="w-4 h-4 text-primary"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
            <span>Histórico Recente de Carga (Sobrecarga)</span>
          </h4>
          {exercise.last_record ? (
            <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
              <div className="flex flex-col">
                <span className="text-xs text-text-secondary font-medium">
                  Última marca ({exercise.last_record.date})
                </span>
                <span className="text-base font-extrabold text-primary font-mono">
                  {exercise.last_record.weight} kg × {exercise.last_record.reps} reps
                </span>
              </div>
              <Badge variant="success" size="sm">
                Melhor Marca
              </Badge>
            </div>
          ) : (
            <p className="text-xs text-text-secondary italic">
              Nenhum treino registrado ainda com este exercício.
            </p>
          )}
        </div>

        {/* Ações do Modal */}
        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            type="button"
            className="px-5 py-2 bg-primary text-button-text font-semibold rounded-xl hover:bg-primary-hover transition-colors text-sm shadow-sm active:scale-95"
          >
            Fechar
          </button>
        </div>
      </div>
    </Modal>
  );
}
