import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PawPrint, QrCode } from 'lucide-react';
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
                Conectando Patas, Uma Digitalização de Cada Vez.
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                CADPET é uma plataforma comunitária para proteger e cuidar de animais de rua e abrigados. Crie perfis, acompanhe o histórico médico e obtenha ajuda da comunidade.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/animals">Ver Animais</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/animals/new">Registrar um Animal</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 w-full overflow-hidden rounded-xl md:h-96">
                <Image
                  src="https://picsum.photos/600/400"
                  alt="Cachorro feliz correndo em um campo"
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
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Como Funciona</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Uma plataforma simples e poderosa para dar a cada animal uma identidade digital e uma comunidade de guardiões.
              </p>
            </div>
          </div>
          <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl">
            <Card className="h-full transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <PawPrint className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline">Perfis de Animais</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Crie perfis detalhados para animais, incluindo nome, raça, temperamento, localização e histórico médico. Cada detalhe ajuda a fornecer um cuidado melhor.</p>
              </CardContent>
            </Card>
            <Card className="h-full transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <QrCode className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline">Coleiras com QR Code</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Cada perfil gera um link único para um QR code. Grave-o em uma coleira para que qualquer pessoa possa escaneá-lo para acessar as informações do animal e fornecer ajuda.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
