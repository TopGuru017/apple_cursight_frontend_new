import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Switch } from '../components/ui/switch';
import { Label } from '../components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { AlertCircle, Trash2, Shield } from 'lucide-react';
import { Alert, AlertDescription } from '../components/ui/alert';

export function Settings() {
  const { user, historyEnabled, setHistoryEnabled, deletionScheduled, scheduleDeletion, cancelDeletion, deletionTimeLeft } = useApp();
  const [showDeleteHistoryDialog, setShowDeleteHistoryDialog] = useState(false);
  const [showCloseAccountDialog, setShowCloseAccountDialog] = useState(false);

  const handleDeleteHistory = () => {
    scheduleDeletion();
    setShowDeleteHistoryDialog(false);
  };

  const handleCloseAccount = () => {
    scheduleDeletion();
    setShowCloseAccountDialog(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Settings</h1>
          <p className="text-gray-600">Manage your account and privacy preferences</p>
        </div>

        {/* Deletion Scheduled Banner */}
        {deletionScheduled && (
          <Alert className="mb-8 border-red-600 bg-red-50">
            <AlertCircle className="size-5 text-red-600" />
            <AlertDescription className="flex items-center justify-between">
              <span>
                <strong>Deletion scheduled</strong> — {deletionTimeLeft} remaining
              </span>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={cancelDeletion}>
                  Cancel Deletion
                </Button>
                <Button size="sm" variant="destructive">
                  Delete Immediately
                </Button>
              </div>
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-6">
          {/* Account Section */}
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-6">Account</h2>
            <div className="space-y-4">
              <div>
                <Label className="text-gray-600">Email</Label>
                <p className="text-lg">{user?.email}</p>
                <p className="text-sm text-gray-500">(read-only)</p>
              </div>
              <div>
                <Button variant="outline">Reset Password</Button>
              </div>
            </div>
          </Card>

          {/* Privacy & Data Controls */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="size-6 text-blue-600" />
              <h2 className="text-2xl font-bold">Privacy & Data Controls</h2>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <Label htmlFor="history-enabled" className="text-base font-semibold cursor-pointer">
                    History Enabled
                  </Label>
                  <p className="text-sm text-gray-600 mt-1">
                    Store AI-generated report metadata for month-over-month trend analysis. Raw CUR
                    data is never stored.
                  </p>
                </div>
                <Switch
                  id="history-enabled"
                  checked={historyEnabled}
                  onCheckedChange={setHistoryEnabled}
                />
              </div>

              {historyEnabled && (
                <div className="pt-4 border-t">
                  <Button
                    variant="destructive"
                    onClick={() => setShowDeleteHistoryDialog(true)}
                  >
                    <Trash2 className="size-4 mr-2" />
                    Delete All History
                  </Button>
                  <p className="text-xs text-gray-500 mt-2">
                    This will schedule deletion of all stored report metadata. 48-hour grace period
                    applies.
                  </p>
                </div>
              )}
            </div>
          </Card>

          {/* Close Account */}
          <Card className="p-6 border-red-200">
            <h2 className="text-2xl font-bold mb-4 text-red-600">Danger Zone</h2>
            <div className="space-y-4">
              <div>
                <p className="text-gray-700 mb-4">
                  Closing your account will delete all your data and cancel your subscription.
                  This action cannot be undone after the 48-hour grace period.
                </p>
                <Button
                  variant="destructive"
                  onClick={() => setShowCloseAccountDialog(true)}
                >
                  Close My Account
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Delete History Dialog */}
        <Dialog open={showDeleteHistoryDialog} onOpenChange={setShowDeleteHistoryDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete All History?</DialogTitle>
              <DialogDescription>
                This will schedule deletion of all your stored report metadata.
              </DialogDescription>
            </DialogHeader>

            <div className="py-4 space-y-3">
              <Alert>
                <AlertCircle className="size-4" />
                <AlertDescription>
                  We will schedule deletion in 48 hours. You can cancel the deletion within this
                  grace period.
                </AlertDescription>
              </Alert>

              <div className="text-sm text-gray-600">
                <p className="font-semibold mb-2">What will be deleted:</p>
                <ul className="space-y-1 ml-4">
                  <li>• All stored executive summaries</li>
                  <li>• Historical optimization scores</li>
                  <li>• Month-over-month trend data</li>
                </ul>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowDeleteHistoryDialog(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleDeleteHistory}>
                Schedule Deletion
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Close Account Dialog */}
        <Dialog open={showCloseAccountDialog} onOpenChange={setShowCloseAccountDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Close Your Account?</DialogTitle>
              <DialogDescription>
                This will permanently delete your account and all associated data.
              </DialogDescription>
            </DialogHeader>

            <div className="py-4 space-y-3">
              <Alert variant="destructive">
                <AlertCircle className="size-4" />
                <AlertDescription>
                  We will schedule account closure in 48 hours. You can cancel within the grace
                  period by signing back in.
                </AlertDescription>
              </Alert>

              <div className="text-sm text-gray-600">
                <p className="font-semibold mb-2">What will happen:</p>
                <ul className="space-y-1 ml-4">
                  <li>• Your subscription will be cancelled</li>
                  <li>• All report history will be deleted</li>
                  <li>• Your account will be permanently closed</li>
                  <li>• You can sign up again later with the same email</li>
                </ul>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowCloseAccountDialog(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleCloseAccount}>
                Close Account
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
