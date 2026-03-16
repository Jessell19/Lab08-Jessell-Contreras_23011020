import { Button } from '@/components/ui/button';
import { GitCompareArrows } from 'lucide-react';

interface CompareButtonProps {
  propertyId: string;
  isSelected: boolean;
  isFull: boolean;
  onToggle: (id: string) => void;
}

export function CompareButton({
  propertyId,
  isSelected,
  isFull,
  onToggle,
}: CompareButtonProps) {
  const disabled = !isSelected && isFull;

  return (
    <Button
      variant={isSelected ? 'default' : 'outline'}
      size="sm"
      disabled={disabled}
      onClick={() => onToggle(propertyId)}
      className="gap-1"
      title={disabled ? 'Máximo 3 propiedades' : ''}
    >
      <GitCompareArrows className="h-4 w-4" />
      {isSelected ? 'En comparación' : 'Comparar'}
    </Button>
  );
}