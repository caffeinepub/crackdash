import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useReportIssue } from '../hooks/useQueries';
import { Severity, ExternalBlob } from '../backend';
import { MapPin, Upload, Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { useGeolocation } from '../hooks/useGeolocation';
import { Progress } from '@/components/ui/progress';

export default function ReportIssuePage() {
  const [location, setLocation] = useState('');
  const [severity, setSeverity] = useState<Severity | ''>('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { mutate: reportIssue, isPending } = useReportIssue();
  const { getCurrentLocation, isLoading: isLoadingLocation } = useGeolocation();

  const handleGetLocation = async () => {
    const coords = await getCurrentLocation();
    if (coords) {
      setLocation(`${coords.latitude}, ${coords.longitude}`);
      toast.success('Location captured successfully');
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhotoFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!location || !severity) {
      toast.error('Please fill in all required fields');
      return;
    }

    let photoBlob: ExternalBlob | null = null;

    if (photoFile) {
      const arrayBuffer = await photoFile.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      photoBlob = ExternalBlob.fromBytes(uint8Array).withUploadProgress((percentage) => {
        setUploadProgress(percentage);
      });
    }

    reportIssue(
      { location, severity: severity as Severity, photo: photoBlob },
      {
        onSuccess: () => {
          toast.success('Issue reported successfully! Thank you for contributing.');
          setLocation('');
          setSeverity('');
          setPhotoFile(null);
          setUploadProgress(0);
        },
        onError: (error) => {
          toast.error(`Failed to report issue: ${error.message}`);
          setUploadProgress(0);
        },
      }
    );
  };

  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Report a Road Issue
          </h1>
          <p className="text-lg text-muted-foreground">
            Help improve road safety by reporting potholes and road damage in your area.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Issue Details</CardTitle>
            <CardDescription>
              Provide information about the road issue you've encountered. Earn Social Credit Points for each report!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <div className="flex gap-2">
                  <Input
                    id="location"
                    placeholder="Enter coordinates or address"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleGetLocation}
                    disabled={isLoadingLocation}
                  >
                    {isLoadingLocation ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <MapPin className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Click the location icon to use your current position
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="severity">Severity *</Label>
                <Select value={severity} onValueChange={(value) => setSeverity(value as Severity)}>
                  <SelectTrigger id="severity">
                    <SelectValue placeholder="Select severity level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={Severity.green}>Safe - Minor surface issues</SelectItem>
                    <SelectItem value={Severity.blue}>Moderate - Noticeable damage</SelectItem>
                    <SelectItem value={Severity.red}>Severe - Dangerous conditions</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="photo">Photo (Optional)</Label>
                <div className="flex items-center gap-4">
                  <Input
                    id="photo"
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="cursor-pointer"
                  />
                  {photoFile && <CheckCircle2 className="h-5 w-5 text-crackdash-green" />}
                </div>
                {photoFile && (
                  <p className="text-xs text-muted-foreground">
                    Selected: {photoFile.name} ({(photoFile.size / 1024).toFixed(2)} KB)
                  </p>
                )}
              </div>

              {uploadProgress > 0 && uploadProgress < 100 && (
                <div className="space-y-2">
                  <Label>Upload Progress</Label>
                  <Progress value={uploadProgress} className="h-2" />
                  <p className="text-xs text-muted-foreground">{uploadProgress}% uploaded</p>
                </div>
              )}

              <Button type="submit" className="w-full" disabled={isPending || uploadProgress > 0}>
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Upload className="mr-2 h-4 w-4" />
                    Submit Report
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
