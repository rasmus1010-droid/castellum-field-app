
"use client";

import { useState } from 'react';
import { FloorPlan, Hotspot } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Zap, Wind, Thermometer, ShieldAlert, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const iconMap = {
  'El': Zap,
  'Ventilation': Wind,
  'Värme': Thermometer,
  'Klimatskalet': ShieldAlert
};

const categoryColors = {
  'El': 'bg-yellow-500',
  'Ventilation': 'bg-blue-400',
  'Värme': 'bg-orange-500',
  'Klimatskalet': 'bg-green-600'
};

export function FloorPlanViewer({ plan }: { plan: FloorPlan }) {
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-headline font-semibold text-primary">{plan.title}</h3>
        <div className="flex gap-2">
          {Object.keys(iconMap).map((cat) => (
            <div key={cat} className="flex items-center gap-1 text-xs text-muted-foreground">
              <div className={cn("w-2 h-2 rounded-full", categoryColors[cat as keyof typeof categoryColors])} />
              {cat}
            </div>
          ))}
        </div>
      </div>

      <div className="relative border rounded-xl overflow-hidden bg-muted/50 shadow-inner group">
        <img 
          src={plan.imageUrl} 
          alt={plan.title} 
          className="w-full h-auto object-contain min-h-[400px]"
        />
        
        {plan.hotspots.map((hs) => {
          const Icon = iconMap[hs.category] || ShieldAlert;
          return (
            <button
              key={hs.id}
              className={cn(
                "hotspot p-2 rounded-full shadow-lg border-2 border-white text-white",
                categoryColors[hs.category]
              )}
              style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
              onClick={() => setSelectedHotspot(hs)}
            >
              <Icon className="h-4 w-4" />
            </button>
          );
        })}

        <div className="absolute bottom-4 right-4 bg-white/90 p-2 rounded-md shadow-sm text-[10px] text-muted-foreground pointer-events-none">
          Tips: Klicka på ikonerna för mer information
        </div>
      </div>

      <Dialog open={!!selectedHotspot} onOpenChange={() => setSelectedHotspot(null)}>
        <DialogContent className="max-w-md">
          {selectedHotspot && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary" className={cn("text-white", categoryColors[selectedHotspot.category])}>
                    {selectedHotspot.category}
                  </Badge>
                </div>
                <DialogTitle className="text-xl font-headline text-primary">{selectedHotspot.title}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  {selectedHotspot.description}
                </p>
                <div className="pt-4 border-t flex justify-end">
                  <button 
                    onClick={() => setSelectedHotspot(null)}
                    className="text-sm font-medium text-accent hover:underline"
                  >
                    Stäng vy
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
