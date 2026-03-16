import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, X } from 'lucide-react';
import type { Property } from '@/types/property';

interface ComparePageProps {
  properties: Property[];
  selectedIds: string[];
  onRemove: (id: string) => void;
}

export function ComparePage({ properties, selectedIds, onRemove }: ComparePageProps) {
  const navigate = useNavigate();

  const compareList = properties.filter(p => selectedIds.includes(p.id));

  const lowestPrice = Math.min(...compareList.map(p => p.price));
  const highestArea  = Math.max(...compareList.map(p => p.area ?? 0));

  // Estado vacío
  if (compareList.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground text-lg mb-4">
          No hay propiedades seleccionadas para comparar.
        </p>
        <Button variant="outline" onClick={() => navigate('/')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver al inicio
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
            <ArrowLeft className="h-4 w-4 mr-1" />
            Volver
          </Button>
          <h1 className="text-2xl font-bold">Comparar propiedades</h1>
        </div>
        <span className="text-sm text-muted-foreground">
          {compareList.length} de 3 propiedades
        </span>
      </div>

      {/* Tabla */}
      <div className="rounded-lg border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-muted/50">
              <th className="text-left p-4 text-sm font-medium text-muted-foreground w-36">
                Métrica
              </th>
              {compareList.map(p => (
                <th key={p.id} className="p-4 text-left">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-sm">{p.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {p.city ?? ''}
                      </p>
                    </div>
                    <button
                      onClick={() => onRemove(p.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                      title="Quitar"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {/* Precio */}
            <tr className="border-t">
              <td className="p-4 text-sm text-muted-foreground font-medium">Precio</td>
              {compareList.map(p => (
                <td key={p.id} className={`p-4 text-sm ${p.price === lowestPrice ? 'bg-green-50 dark:bg-green-950' : ''}`}>
                  ${p.price.toLocaleString()}
                  {p.price === lowestPrice && (
                    <span className="ml-2 text-xs text-green-700 dark:text-green-400 font-medium">
                      Mejor precio
                    </span>
                  )}
                </td>
              ))}
            </tr>

            {/* Área */}
            <tr className="border-t bg-muted/20">
              <td className="p-4 text-sm text-muted-foreground font-medium">Área</td>
              {compareList.map(p => (
                <td key={p.id} className={`p-4 text-sm ${p.area === highestArea && p.area != null ? 'bg-blue-50 dark:bg-blue-950' : ''}`}>
                  {p.area != null ? `${p.area} m²` : '—'}
                  {p.area === highestArea && p.area != null && (
                    <span className="ml-2 text-xs text-blue-700 dark:text-blue-400 font-medium">
                      Mayor área
                    </span>
                  )}
                </td>
              ))}
            </tr>

            {/* Habitaciones */}
            <tr className="border-t">
              <td className="p-4 text-sm text-muted-foreground font-medium">Habitaciones</td>
              {compareList.map(p => (
                <td key={p.id} className="p-4 text-sm">{p.bedrooms ?? '—'}</td>
              ))}
            </tr>

            {/* Baños */}
            <tr className="border-t bg-muted/20">
              <td className="p-4 text-sm text-muted-foreground font-medium">Baños</td>
              {compareList.map(p => (
                <td key={p.id} className="p-4 text-sm">{p.bathrooms ?? '—'}</td>
              ))}
            </tr>

            {/* Precio por m² */}
            <tr className="border-t">
              <td className="p-4 text-sm text-muted-foreground font-medium">Precio / m²</td>
              {compareList.map(p => (
                <td key={p.id} className="p-4 text-sm">
                  {p.area ? `$${Math.round(p.price / p.area).toLocaleString()}` : '—'}
                </td>
              ))}
            </tr>

            {/* Tipo */}
            <tr className="border-t bg-muted/20">
              <td className="p-4 text-sm text-muted-foreground font-medium">Tipo</td>
              {compareList.map(p => (
                <td key={p.id} className="p-4 text-sm">{p.propertyType ?? '—'}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}