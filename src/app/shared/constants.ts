import { SelectItem } from 'primeng/api';
import { TransactionType } from '../../../generated_openapi';

export const ColorOptions: SelectItem[] = [
  { value: '#FF6B6B' }, // Soft Red
  { value: '#FF8E72' }, // Coral / Orange
  { value: '#FFB74A' }, // Amber
  { value: '#FFD93D' }, // Warm Yellow
  { value: '#B5E550' }, // Lime
  { value: '#6BCB77' }, // Fresh Green
  { value: '#31C48D' }, // Teal Green
  { value: '#4D96FF' }, // Sky Blue
  { value: '#3C64B1' }, // Indigo
  { value: '#5A5AE6' }, // Deep Blue Violet
  { value: '#835AF1' }, // Violet
  { value: '#A96CFF' }, // Lavender
  { value: '#C77DFF' }, // Purple Pink
  { value: '#FF6FF0' }, // Magenta
  { value: '#FF9CE3' }, // Pastel Pink
];

export const TransactionTypeOptions: SelectItem[] = [
  { label: 'Income', value: TransactionType.INCOME },
  { label: 'Outcome', value: TransactionType.OUTCOME },
  { label: 'Both', value: TransactionType.INCOME_OUTCOME },
];
