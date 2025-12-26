import { useState, useRef } from 'react';
import { Folder, Upload, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Album } from '@/hooks/useAlbums';
import { Photo, usePhotos } from '@/hooks/usePhotos';
import PhotoGrid from '@/components/photos/PhotoGrid';

interface AlbumCardProps {
  album: Album;
  onDelete: (id: string) => void;
}

const AlbumCard = ({ album, onDelete }: AlbumCardProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { photos, uploadPhoto, deletePhotos, isUploading, isDeleting } = usePhotos(album.id);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        uploadPhoto({ file, albumId: album.id });
      });
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleDeleteSelected = () => {
    deletePhotos(Array.from(selectedIds));
    setSelectedIds(new Set());
    setSelectionMode(false);
  };

  const coverPhoto = photos[0];

  if (!isOpen) {
    return (
      <div
        className="bg-secondary rounded-2xl overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-apple-lg animate-scale-in"
        onClick={() => setIsOpen(true)}
      >
        <div className="aspect-square relative">
          {coverPhoto ? (
            <img
              src={coverPhoto.url}
              alt={album.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-muted">
              <Folder className="w-12 h-12 text-muted-foreground" />
            </div>
          )}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/80 to-transparent p-3">
            <h3 className="font-semibold text-foreground truncate">{album.name}</h3>
            <p className="text-xs text-muted-foreground">{photos.length} photos</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-40 bg-background animate-fade-in">
      {/* Header */}
      <div className="sticky top-0 z-10 glass border-b border-divider">
        <div className="flex items-center justify-between p-4">
          <Button variant="ghost" size="sm" onClick={() => {
            setIsOpen(false);
            setSelectionMode(false);
            setSelectedIds(new Set());
          }}>
            <X className="w-5 h-5 mr-1" />
            Close
          </Button>
          <h2 className="font-semibold text-lg">{album.name}</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              if (selectionMode) {
                setSelectionMode(false);
                setSelectedIds(new Set());
              } else {
                setSelectionMode(true);
              }
            }}
          >
            {selectionMode ? 'Cancel' : 'Select'}
          </Button>
        </div>

        {/* Actions bar */}
        <div className="flex items-center gap-2 px-4 pb-4">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleUpload}
          />
          <Button
            variant="secondary"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
          >
            <Upload className="w-4 h-4 mr-2" />
            {isUploading ? 'Uploading...' : 'Upload'}
          </Button>

          {selectionMode && selectedIds.size > 0 && (
            <Button
              variant="destructive"
              size="sm"
              onClick={handleDeleteSelected}
              disabled={isDeleting}
            >
              Delete ({selectedIds.size})
            </Button>
          )}
        </div>
      </div>

      {/* Photos */}
      <div className="pb-24">
        <PhotoGrid
          photos={photos}
          selectionMode={selectionMode}
          selectedIds={selectedIds}
          onToggleSelect={toggleSelect}
          onDelete={deletePhotos}
        />
      </div>
    </div>
  );
};

export default AlbumCard;
