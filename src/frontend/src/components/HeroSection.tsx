import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import { MapPin, FileText } from 'lucide-react';

export default function HeroSection() {
  const navigate = useNavigate();

  const handleViewMap = () => {
    navigate({ to: '/' });
    setTimeout(() => {
      const mapElement = document.getElementById('map');
      if (mapElement) {
        mapElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-crackdash-blue/10 via-background to-crackdash-green/10">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url(/assets/generated/hero-background.dim_1920x600.png)' }}
      />
      <div className="container relative py-24 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Drive. Detect. Fix.
          </h1>
          <p className="mb-8 text-xl text-muted-foreground md:text-2xl">
            Smarter road monitoring powered by the community.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="w-full bg-crackdash-blue hover:bg-crackdash-blue/90 sm:w-auto"
              onClick={handleViewMap}
            >
              <MapPin className="mr-2 h-5 w-5" />
              View Road Health Map
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full border-crackdash-green text-crackdash-green hover:bg-crackdash-green/10 sm:w-auto"
              onClick={() => navigate({ to: '/report-issue' })}
            >
              <FileText className="mr-2 h-5 w-5" />
              Report an Issue
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
