import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface CreateAlbumDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (name: string) => void;
  isCreating: boolean;
}

const CreateAlbumDialog = ({ isOpen, onClose, onCreate, isCreating }: CreateAlbumDialogProps) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onCreate(name.trim());
      setName('');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-card w-full max-w-sm mx-4 rounded-2xl shadow-apple-xl p-6 animate-scale-in">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">New Album</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder="Album name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-12 bg-secondary border-0 rounded-xl"
            autoFocus
          />
          <Button
            type="submit"
            variant="apple"
            className="w-full"
            disabled={!name.trim() || isCreating}
          >
            {isCreating ? 'Creating...' : 'Create Album'}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default CreateAlbumDialog;
