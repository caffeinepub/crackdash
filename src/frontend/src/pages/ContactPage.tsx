import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, MessageSquare, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ContactPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Contact Us
          </h1>
          <p className="text-lg text-muted-foreground">
            Have questions or feedback? We'd love to hear from you.
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-crackdash-blue to-crackdash-green">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Email Support</CardTitle>
              <CardDescription>
                For general inquiries and support requests
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" asChild>
                <a href="mailto:support@crackdash.com">support@crackdash.com</a>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-crackdash-blue to-crackdash-green">
                <MessageSquare className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Community Forum</CardTitle>
              <CardDescription>
                Join discussions with other CrackDash users
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Connect with the community, share tips, and stay updated on the latest features.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-crackdash-blue to-crackdash-green">
                <Github className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Open Source</CardTitle>
              <CardDescription>
                CrackDash is built on open principles
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Interested in contributing? Check out our project on the Internet Computer ecosystem.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
