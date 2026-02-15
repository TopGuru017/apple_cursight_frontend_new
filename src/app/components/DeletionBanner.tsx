import { useApp } from '../context/AppContext';
import { Button } from './ui/button';
import { AlertCircle } from 'lucide-react';

export function DeletionBanner() {
  const { deletionScheduled, cancelDeletion, deletionTimeLeft } = useApp();

  if (!deletionScheduled) {
    return null;
  }

  return (
    <div className="bg-red-600 text-white py-3 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AlertCircle className="size-5" />
          <span className="font-semibold">
            Deletion scheduled — {deletionTimeLeft} remaining
          </span>
        </div>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={cancelDeletion}
          >
            Cancel Deletion
          </Button>
        </div>
      </div>
    </div>
  );
}
