import { useEffect, useRef, useState } from 'react';
import { useGetReports } from '../hooks/useQueries';
import { Loader2 } from 'lucide-react';
import { Severity } from '../backend';

declare global {
  interface Window {
    google: any;
  }
}

const GOOGLE_MAPS_API_KEY = 'AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8';

export default function InteractiveMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const { data: reports, isLoading } = useGetReports();

  useEffect(() => {
    if (window.google && window.google.maps) {
      setIsMapLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}`;
    script.async = true;
    script.defer = true;
    script.onload = () => setIsMapLoaded(true);
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  useEffect(() => {
    if (!isMapLoaded || !mapRef.current || mapInstanceRef.current) return;

    mapInstanceRef.current = new window.google.maps.Map(mapRef.current, {
      center: { lat: 40.7128, lng: -74.006 },
      zoom: 12,
      styles: [
        {
          featureType: 'poi',
          elementType: 'labels',
          stylers: [{ visibility: 'off' }],
        },
      ],
    });
  }, [isMapLoaded]);

  useEffect(() => {
    if (!mapInstanceRef.current || !reports || !isMapLoaded) return;

    markersRef.current.forEach((marker) => marker.setMap(null));
    markersRef.current = [];

    reports.forEach((report) => {
      const coords = parseLocation(report.location);
      if (!coords) return;

      const color = getSeverityColor(report.severity);
      const marker = new window.google.maps.Marker({
        position: coords,
        map: mapInstanceRef.current,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: color,
          fillOpacity: 0.8,
          strokeColor: '#ffffff',
          strokeWeight: 2,
        },
      });

      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div style="padding: 8px;">
            <h3 style="font-weight: bold; margin-bottom: 4px;">Road Issue</h3>
            <p style="margin: 4px 0;"><strong>Severity:</strong> ${getSeverityLabel(report.severity)}</p>
            <p style="margin: 4px 0;"><strong>Location:</strong> ${report.location}</p>
            <p style="margin: 4px 0; font-size: 12px; color: #666;">Reported: ${new Date(Number(report.timestamp) / 1000000).toLocaleDateString()}</p>
          </div>
        `,
      });

      marker.addListener('click', () => {
        infoWindow.open(mapInstanceRef.current, marker);
      });

      markersRef.current.push(marker);
    });

    if (reports.length > 0) {
      const bounds = new window.google.maps.LatLngBounds();
      reports.forEach((report) => {
        const coords = parseLocation(report.location);
        if (coords) bounds.extend(coords);
      });
      mapInstanceRef.current.fitBounds(bounds);
    }
  }, [reports, isMapLoaded]);

  if (isLoading || !isMapLoaded) {
    return (
      <div className="flex h-[500px] items-center justify-center bg-muted">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <section id="map" className="py-16 md:py-24">
      <div className="container">
        <div className="mb-8 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Live Road Health Map
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            View real-time road conditions reported by the CrackDash community.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded-full bg-crackdash-safe"></div>
              <span>Safe</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded-full bg-crackdash-moderate"></div>
              <span>Moderate</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded-full bg-crackdash-severe"></div>
              <span>Severe</span>
            </div>
          </div>
        </div>
        <div className="overflow-hidden rounded-lg border border-border shadow-lg">
          <div ref={mapRef} className="h-[500px] w-full" />
        </div>
      </div>
    </section>
  );
}

function parseLocation(location: string): { lat: number; lng: number } | null {
  const match = location.match(/(-?\d+\.?\d*),\s*(-?\d+\.?\d*)/);
  if (match) {
    return { lat: parseFloat(match[1]), lng: parseFloat(match[2]) };
  }
  return null;
}

function getSeverityColor(severity: Severity): string {
  switch (severity) {
    case Severity.green:
      return '#10b981';
    case Severity.blue:
      return '#3b82f6';
    case Severity.red:
      return '#ef4444';
    default:
      return '#6b7280';
  }
}

function getSeverityLabel(severity: Severity): string {
  switch (severity) {
    case Severity.green:
      return 'Safe';
    case Severity.blue:
      return 'Moderate';
    case Severity.red:
      return 'Severe';
    default:
      return 'Unknown';
  }
}
