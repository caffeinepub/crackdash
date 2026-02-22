import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Users, Shield, Zap } from 'lucide-react';

export default function AboutPage() {
  const features = [
    {
      icon: Target,
      title: 'Our Mission',
      description:
        'To create safer roads through community-powered monitoring and real-time reporting of road conditions.',
    },
    {
      icon: Users,
      title: 'Community-Driven',
      description:
        'Every report matters. Our platform is powered by drivers like you who care about road safety.',
    },
    {
      icon: Shield,
      title: 'Decentralized & Secure',
      description:
        'Built on the Internet Computer, ensuring your data is secure, transparent, and tamper-proof.',
    },
    {
      icon: Zap,
      title: 'Real-Time Updates',
      description:
        'Get instant access to the latest road conditions and help others avoid dangerous potholes.',
    },
  ];

  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            About CrackDash
          </h1>
          <p className="text-lg text-muted-foreground">
            Revolutionizing road safety through community collaboration and smart technology.
          </p>
        </div>

        <div className="mb-12 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>What is CrackDash?</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none dark:prose-invert">
              <p>
                CrackDash is a community-powered platform that leverages dashcam technology and GPS tracking to
                detect, validate, and map road damage in real-time. Our mission is to make roads safer for
                everyone by providing accurate, up-to-date information about road conditions.
              </p>
              <p>
                By participating in CrackDash, you're not just reporting potholes—you're contributing to a
                movement that prioritizes road safety and community engagement. Every report helps build a
                comprehensive map of road health, enabling better maintenance decisions and safer driving
                experiences.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((feature, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-crackdash-blue to-crackdash-green">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="bg-gradient-to-br from-crackdash-blue/10 to-crackdash-green/10">
          <CardHeader>
            <CardTitle>Join the Movement</CardTitle>
            <CardDescription>
              Together, we can create a comprehensive network of road health data that benefits everyone.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Start reporting road issues today and earn Social Credit Points while making a real difference in
              your community. Every contribution counts toward building safer roads for all.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
