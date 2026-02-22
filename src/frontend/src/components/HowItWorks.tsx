import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const steps = [
  {
    title: 'Dashcam Detection',
    description: 'Your dashcam automatically captures road conditions while you drive, detecting potential potholes and road damage.',
    icon: '/assets/generated/dashcam-icon.dim_128x128.png',
  },
  {
    title: 'GPS Tracking',
    description: 'Every detection is precisely geo-tagged with GPS coordinates for accurate location mapping.',
    icon: '/assets/generated/gps-icon.dim_128x128.png',
  },
  {
    title: 'Data Transmission',
    description: 'Detected issues are securely transmitted to our decentralized network for validation and processing.',
    icon: '/assets/generated/transmission-icon.dim_128x128.png',
  },
  {
    title: 'Validation Clustering',
    description: 'Multiple reports from different users are clustered and validated to confirm road issues.',
    icon: '/assets/generated/validation-icon.dim_128x128.png',
  },
  {
    title: 'Map Display',
    description: 'Validated issues appear on our interactive map with color-coded severity indicators for all users.',
    icon: '/assets/generated/map-icon.dim_128x128.png',
  },
  {
    title: 'Community Reporting',
    description: 'Earn Social Credit Points by contributing reports and help make roads safer for everyone.',
    icon: '/assets/generated/community-icon.dim_128x128.png',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Our community-powered system makes road monitoring simple, accurate, and rewarding.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <Card key={index} className="border-2 transition-all hover:border-crackdash-blue/50 hover:shadow-lg">
              <CardHeader>
                <div className="mb-4 flex h-24 items-center justify-center">
                  <img src={step.icon} alt={step.title} className="h-20 w-20 object-contain" />
                </div>
                <CardTitle className="text-center">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">{step.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
