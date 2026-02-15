import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Shield, Upload, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Progress } from '../components/ui/progress';

type ProcessingState = 'idle' | 'uploading' | 'validating' | 'processing' | 'complete' | 'error';

export function ReportNew() {
  const [step, setStep] = useState(1);
  const [selectedMonth, setSelectedMonth] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [processingState, setProcessingState] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [processingMessage, setProcessingMessage] = useState('');
  const navigate = useNavigate();

  const months = [
    'January 2026',
    'December 2025',
    'November 2025',
    'October 2025',
  ];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleGenerate = () => {
    setStep(3);
    setProcessingState('uploading');
    setProgress(0);
    setProcessingMessage('Uploading file...');

    // Simulate upload
    setTimeout(() => {
      setProgress(25);
      setProcessingState('validating');
      setProcessingMessage('Validating CUR format...');
    }, 1000);

    setTimeout(() => {
      setProgress(50);
      setProcessingState('processing');
      setProcessingMessage('Analyzing spend patterns...');
    }, 2000);

    setTimeout(() => {
      setProgress(75);
      setProcessingMessage('Generating persona insights...');
    }, 3500);

    setTimeout(() => {
      setProgress(90);
      setProcessingMessage('Creating action checklist...');
    }, 5000);

    setTimeout(() => {
      setProgress(100);
      setProcessingState('complete');
      setProcessingMessage('Report complete!');
    }, 6000);

    setTimeout(() => {
      navigate('/reports/view');
    }, 7000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Generate Executive Report</h1>
          <p className="text-gray-600">Upload your CUR and get AI-powered insights</p>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center">
            <div
              className={`size-10 rounded-full flex items-center justify-center font-semibold ${
                step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}
            >
              1
            </div>
            <div className={`w-24 h-1 ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`} />
            <div
              className={`size-10 rounded-full flex items-center justify-center font-semibold ${
                step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}
            >
              2
            </div>
            <div className={`w-24 h-1 ${step >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`} />
            <div
              className={`size-10 rounded-full flex items-center justify-center font-semibold ${
                step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}
            >
              3
            </div>
          </div>
        </div>

        {/* Step 1: Select Month */}
        {step === 1 && (
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">Select reporting month</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Month</Label>
                <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a month" />
                  </SelectTrigger>
                  <SelectContent>
                    {months.map((month) => (
                      <SelectItem key={month} value={month}>
                        {month}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                className="w-full"
                size="lg"
                onClick={() => setStep(2)}
                disabled={!selectedMonth}
              >
                Next
              </Button>
            </div>
          </Card>
        )}

        {/* Step 2: Upload CUR */}
        {step === 2 && (
          <Card className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Upload CUR file</h2>
                <p className="text-gray-600">CSV or Parquet format accepted</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield className="size-4" />
                <span>Zero-Storage Processing</span>
              </div>
            </div>

            <div className="mb-6">
              <div className="border-2 border-dashed rounded-lg p-12 text-center hover:border-blue-400 transition-colors cursor-pointer">
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  accept=".csv,.parquet"
                  onChange={handleFileSelect}
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="size-12 text-gray-400 mx-auto mb-4" />
                  <p className="font-semibold mb-2">
                    {file ? file.name : 'Drop your CUR file here or click to browse'}
                  </p>
                  <p className="text-sm text-gray-500">CSV or Parquet • Max 500MB</p>
                </label>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <div className="flex gap-3">
                <Shield className="size-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-gray-900 mb-1">Privacy Guarantee</p>
                  <p className="text-gray-700">
                    Your raw data is processed transiently in memory and discarded immediately after
                    analysis. We never store your CUR file.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button className="flex-1" size="lg" onClick={handleGenerate} disabled={!file}>
                Generate Report
              </Button>
            </div>
          </Card>
        )}

        {/* Step 3: Processing */}
        {step === 3 && (
          <Card className="p-8">
            <div className="text-center">
              {processingState === 'complete' ? (
                <>
                  <CheckCircle2 className="size-16 text-green-600 mx-auto mb-6" />
                  <h2 className="text-2xl font-bold mb-2">Report Complete!</h2>
                  <p className="text-gray-600 mb-6">Redirecting to your report...</p>
                </>
              ) : processingState === 'error' ? (
                <>
                  <AlertCircle className="size-16 text-red-600 mx-auto mb-6" />
                  <h2 className="text-2xl font-bold mb-2">Processing Error</h2>
                  <p className="text-gray-600 mb-6">
                    Unable to process your CUR file. Please try again.
                  </p>
                  <Button onClick={() => setStep(2)}>Try Again</Button>
                </>
              ) : (
                <>
                  <Loader2 className="size-16 text-blue-600 mx-auto mb-6 animate-spin" />
                  <h2 className="text-2xl font-bold mb-2">Processing your report</h2>
                  <p className="text-gray-600 mb-8">{processingMessage}</p>

                  <div className="max-w-md mx-auto mb-8">
                    <Progress value={progress} className="mb-2" />
                    <p className="text-sm text-gray-500">{progress}% complete</p>
                  </div>

                  <div className="text-left max-w-md mx-auto space-y-3 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-green-600" />
                      <span>Analyzing spend patterns...</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-green-600" />
                      <span>Generating persona insights...</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Loader2 className="size-4 animate-spin text-blue-600" />
                      <span>Creating action checklist...</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-500 mt-8">
                    Estimated time: 2-5 minutes
                  </p>
                </>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
