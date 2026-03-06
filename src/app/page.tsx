import { dailyPackages, weeklyPackages, monthlyPackages } from "@/lib/data";
import { Header } from "@/components/header";
import { PackageCard } from "@/components/package-card";
import { PaymentInfo } from "@/components/payment-info";
import { Support } from "@/components/support";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Toaster } from "@/components/ui/toaster";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background font-body text-foreground">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        <section id="packages" className="mb-12 md:mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2 font-headline">
              Nossos Pacotes
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Escolha o período e a quantidade de dados que melhor se adapta a si.
            </p>
          </div>

          <Tabs defaultValue="daily" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full max-w-md grid-cols-3">
                <TabsTrigger value="daily">Diários</TabsTrigger>
                <TabsTrigger value="weekly">Semanais</TabsTrigger>
                <TabsTrigger value="monthly">Mensais</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="daily">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {dailyPackages.map((pkg) => (
                  <PackageCard key={pkg.megas} packageInfo={{ ...pkg, duration: "24 horas" }} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="weekly">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {weeklyPackages.map((pkg) => (
                  <PackageCard key={pkg.megas} packageInfo={{ ...pkg, duration: "7 dias" }} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="monthly">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {monthlyPackages.map((pkg) => (
                  <PackageCard key={pkg.megas} packageInfo={{ ...pkg, duration: "30 dias" }} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </section>

        <Separator className="my-12 md:my-16" />

        <section id="payment" className="mb-12 md:mb-16">
          <PaymentInfo />
        </section>

        <Separator className="my-12 md:my-16" />

        <section id="support">
          <Support />
        </section>
      </main>
      <footer className="text-center p-6 text-sm text-muted-foreground">
        © {new Date().getFullYear()} NET NEW STAR. Todos os direitos reservados.
      </footer>
      <Toaster />
    </div>
  );
}
