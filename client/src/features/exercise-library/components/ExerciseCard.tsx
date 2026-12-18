import type { Exercise } from '../types/exercise.types';
import { Card } from '../../../shared/components/ui/Card';
import { Badge } from '../../../shared/components/ui/Badge';

export interface ExerciseCardProps {
  exercise: Exercise;
  onClick: (exercise: Exercise) => void;
}

export function ExerciseCard({ exercise, onClick }: ExerciseCardProps) {
  const isCustom = Boolean(exercise.user_id);
  const MAX_VISIBLE_SECONDARY = 2;
  const visibleSecondary = exercise.secondary_muscles.slice(0, MAX_VISIBLE_SECONDARY);
  const extraCount = exercise.secondary_muscles.length - MAX_VISIBLE_SECONDARY;

  return (
    <Card
      hoverable
      onClick={() => onClick(exercise)}
      className="flex flex-col justify-between h-full group"
    >
      <div className="flex flex-col gap-3">
        {/* Cabeçalho do Card: Nome e Tag Customizado */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-base text-text group-hover:text-primary transition-colors line-clamp-2">
            {exercise.exercise_name}
          </h3>
          {isCustom && (
            <Badge variant="success" size="sm" className="shrink-0">
              Custom
            </Badge>
          )}
        </div>

        {/* Badges / Pills de Músculos (Primário e Secundários) */}
        <div className="flex flex-wrap gap-1.5 items-center">
          {/* Músculo Primário (Roxo com ícone de Alvo SVG) */}
          <Badge variant="primary" size="sm" className="flex items-center gap-1">
            <svg
              className="w-3.5 h-3.5 opacity-90"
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
            <span>{exercise.primary_muscle}</span>
          </Badge>

          {/* Músculos Secundários (Laranja - Máximo 2) */}
          {visibleSecondary.map((sec, idx) => (
            <Badge key={idx} variant="secondary" size="sm">
              {sec}
            </Badge>
          ))}

          {/* Badge Indicador de Músculos Extras (+N) */}
          {extraCount > 0 && (
            <Badge
              variant="outline"
              size="sm"
              className="font-semibold text-text-secondary border-dashed"
              title={`Outros músculos secundários: ${exercise.secondary_muscles.slice(MAX_VISIBLE_SECONDARY).join(', ')}`}
            >
              +{extraCount}
            </Badge>
          )}
        </div>
      </div>

      {/* Rodapé do Card: Equipamento com Ícone SVG & Carga Recente */}
      <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between gap-2 text-xs">
        {/* Equipamento */}
        <span className="text-text-secondary flex items-center gap-1.5 font-medium">
          <svg
            className="w-3.5 h-3.5 text-text-secondary/80"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6.5 6.5h11M6.5 17.5h11M4 9v6M20 9v6M9 6.5v11M15 6.5v11" />
          </svg>
          <span>{exercise.equipment_name}</span>
        </span>

        {/* Marca de Carga Recente */}
        {exercise.last_record ? (
          <span className="bg-primary/10 text-primary px-2 py-1 rounded-md font-semibold font-mono">
            {exercise.last_record.weight}kg × {exercise.last_record.reps}
          </span>
        ) : (
          <span className="text-text-secondary/60 italic">Sem registros</span>
        )}
      </div>
    </Card>
  );
}
