import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Calendar } from 'lucide-react';
import { Severity, type PotholeReport } from '../backend';
import { useEffect, useState } from 'react';

interface ReportCardProps {
  report: PotholeReport;
}

export default function ReportCard({ report }: ReportCardProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    if (report.photo) {
      setImageUrl(report.photo.getDirectURL());
    }
  }, [report.photo]);

  const getSeverityBadge = (severity: Severity) => {
    switch (severity) {
      case Severity.green:
        return <Badge className="bg-crackdash-safe hover:bg-crackdash-safe/90">Safe</Badge>;
      case Severity.blue:
        return <Badge className="bg-crackdash-moderate hover:bg-crackdash-moderate/90">Moderate</Badge>;
      case Severity.red:
        return <Badge className="bg-crackdash-severe hover:bg-crackdash-severe/90">Severe</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      {imageUrl && (
        <div className="aspect-video w-full overflow-hidden bg-muted">
          <img src={imageUrl} alt="Pothole report" className="h-full w-full object-cover" />
        </div>
      )}
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-base">Report #{report.id.toString()}</CardTitle>
          {getSeverityBadge(report.severity)}
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-start gap-2 text-sm">
          <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-muted-foreground" />
          <span className="text-muted-foreground">{report.location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">{formatDate(report.timestamp)}</span>
        </div>
        <div className="pt-2 text-xs text-muted-foreground">
          Reporter: <span className="font-mono">{report.reporter.toString().slice(0, 15)}...</span>
        </div>
      </CardContent>
    </Card>
  );
}
