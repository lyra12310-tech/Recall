import { useState } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Photo } from '@/hooks/usePhotos';
import PhotoViewer from './PhotoViewer';

interface PhotoGridProps {
  photos: Photo[];
  selectionMode: boolean;
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onDelete: (ids: string[]) => void;
}

const PhotoGrid = ({
  photos,
  selectionMode,
  selectedIds,
  onToggleSelect,
  onDelete,
}: PhotoGridProps) => {
  const [viewerPhoto, setViewerPhoto] = useState<Photo | null>(null);

  const handlePhotoClick = (photo: Photo) => {
    if (selectionMode) {
      onToggleSelect(photo.id);
    } else {
      setViewerPhoto(photo);
    }
  };

  if (photos.length === 0) {
    return (
      <div className="flex items-center justify-center py-20 text-muted-foreground">
        No photos yet
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-3 gap-0.5">
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            className={cn(
              'relative aspect-square cursor-pointer overflow-hidden animate-scale-in',
              selectionMode && selectedIds.has(photo.id) && 'ring-2 ring-inset ring-foreground'
            )}
            style={{ animationDelay: `${index * 0.02}s` }}
            onClick={() => handlePhotoClick(photo)}
          >
            <img
              src={photo.url}
              alt={photo.file_name}
              className="w-full h-full object-cover transition-transform duration-200 hover:scale-105"
              loading="lazy"
            />
            {selectionMode && (
              <div
                className={cn(
                  'absolute top-2 right-2 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all',
                  selectedIds.has(photo.id)
                    ? 'bg-foreground border-foreground'
                    : 'bg-background/50 border-foreground/50'
                )}
              >
                {selectedIds.has(photo.id) && (
                  <Check className="w-4 h-4 text-background" strokeWidth={3} />
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {viewerPhoto && (
        <PhotoViewer
          photo={viewerPhoto}
          onClose={() => setViewerPhoto(null)}
          onDelete={() => {
            onDelete([viewerPhoto.id]);
            setViewerPhoto(null);
          }}
        />
      )}
    </>
  );
};

export default PhotoGrid;
