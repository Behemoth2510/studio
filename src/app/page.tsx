import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PawPrint, QrCode, Users } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative w-full bg-primary/10 pt-16 md:pt-24 lg:pt-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
            <div className="flex flex-col items-start space-y-6">
              <h1 className="font-headline text-4xl font-bold tracking-tighter text-primary sm:text-5xl md:text-6xl">
                Connecting Paws, One Scan at a Time.
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                PetLink is a community-driven platform to protect and care for stray and sheltered animals. Create profiles, track medical history, and get help from the community.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/animals">View Animals</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/animals/new">Register an Animal</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 w-full overflow-hidden rounded-xl md:h-96">
                <Image
                  src="https://picsum.photos/600/400"
                  alt="Happy dog running in a field"
                  data-ai-hint="happy dog"
                  fill
                  className="object-cover"
                />
            </div>
          </div>
        </div>
        <div className="h-16"></div>
      </section>

      <section id="features" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto space-y-12 px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">How It Works</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                A simple yet powerful platform to give every animal a digital identity and a community of guardians.
              </p>
            </div>
          </div>
          <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3">
            <Card className="h-full transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <PawPrint className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline">Animal Profiles</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Create detailed profiles for animals, including their name, breed, temperament, location, and medical history. Every detail helps in providing better care.</p>
              </CardContent>
            </Card>
            <Card className="h-full transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <QrCode className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline">QR Code Collars</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Each profile generates a unique link for a QR code. Engrave it on a collar so anyone can scan it to access the animal's info and provide help.</p>
              </CardContent>
            </Card>
            <Card className="h-full transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline">Community Updates</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Our AI-powered system allows the community to suggest updates to an animal's profile, ensuring information is always current and trustworthy.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
