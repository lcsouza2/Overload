export interface Exercise {
  id: number;
  user_id?: number | null; // null se for do sistema, number/UUID se for customizado
  exercise_name: string;
  description?: string | null;
  primary_muscle: string;
  muscle_group: string; // Ex: Peito, Costas, Pernas, Ombros, Braços, Abdômen
  secondary_muscles: string[];
  equipment_name: string; // Ex: Halteres, Barra, Polia, Máquina, Peso Corporal
  last_record?: {
    weight: number;
    reps: number;
    date: string;
  };
}

export interface MuscleGroupItem {
  group_name: string;
  user_id?: number | null;
}

export interface MuscleItem {
  id: number;
  group_name: string;
  muscle_name: string;
  user_id?: number | null;
}

export interface EquipmentItem {
  id: number;
  group_name: string;
  equipment_name: string;
  user_id?: number | null;
}

export type MuscleGroupFilter = 'Todos' | string;
export type EquipmentFilter = 'Todos' | string;
export type SourceFilter = 'Todos' | 'Sistema' | 'Customizados';
export type ViewMode = 'grid' | 'grouped';
