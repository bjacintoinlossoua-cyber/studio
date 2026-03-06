import { dailyPackages } from "@/lib/data";
import { Header } from "@/components/header";
import { PackageCard } from "@/components/package-card";
import { PaymentInfo } from "@/components/payment-info";
import { Support } from "@/components/support";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background font-body text-foreground">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        <section id="packages" className="mb-12 md:mb-16">
          <h2 className="text-3xl font-bold text-center mb-2 font-headline">
            Megas Diários (24h)
          </h2>
          <p className="text-center text-muted-foreground mb-8 max-w-md mx-auto">
            Escolha o pacote ideal para si e navegue sem preocupações.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dailyPackages.map((pkg) => (
              <PackageCard key={pkg.megas} packageInfo={pkg} />
            ))}
          </div>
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
    </div>
  );
}
