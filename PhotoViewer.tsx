import { X, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Photo } from '@/hooks/usePhotos';

interface PhotoViewerProps {
  photo: Photo;
  onClose: () => void;
  onDelete: () => void;
}

const PhotoViewer = ({ photo, onClose, onDelete }: PhotoViewerProps) => {
  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-divider">
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-6 h-6" />
        </Button>
        <span className="text-sm text-muted-foreground truncate max-w-[200px]">
          {photo.file_name}
        </span>
        <div className="w-10" />
      </div>

      {/* Image */}
      <div className="flex-1 flex items-center justify-center p-4 overflow-hidden">
        <img
          src={photo.url}
          alt={photo.file_name}
          className="max-w-full max-h-full object-contain animate-scale-in"
        />
      </div>

      {/* AI Description */}
      {photo.ai_description && (
        <div className="px-6 py-3 text-center">
          <p className="text-sm text-muted-foreground">{photo.ai_description}</p>
        </div>
      )}

      {/* Delete Button */}
      <div className="p-6 pt-2 flex justify-center">
        <Button
          variant="ghost"
          size="lg"
          onClick={onDelete}
          className="text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <Trash2 className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
};

export default PhotoViewer;
