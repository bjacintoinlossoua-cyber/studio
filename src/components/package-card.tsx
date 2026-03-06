"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { contactInfo } from "@/lib/data";

type PackageInfo = {
  megas: string;
  price: number;
  duration?: string;
};

export function PackageCard({ packageInfo }: { packageInfo: PackageInfo }) {
  const { megas, price, duration = "24 horas" } = packageInfo;

  const handleBuy = () => {
    const message = `Olá, quero comprar o pacote de ${megas} (${duration}) por ${price}MT.\n\nNúmero que receberá os megas: \nJá fiz o pagamento via M-Pesa/E-Mola.`;
    const whatsappUrl = `https://wa.me/${
      contactInfo.sellerWhatsApp
    }?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <Card className="flex flex-col text-center shadow-md hover:shadow-xl transition-all duration-300 border-t-4 border-t-primary">
      <CardHeader>
        <CardTitle className="text-3xl font-bold text-primary font-headline">
          {megas}
        </CardTitle>
        <CardDescription>Válido por {duration}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex items-center justify-center my-4">
        <p className="text-5xl font-extrabold tracking-tight">
          {price}
          <span className="text-lg font-medium text-muted-foreground ml-1">
            MT
          </span>
        </p>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full font-bold text-lg bg-accent text-accent-foreground hover:bg-accent/90 shadow-sm"
          size="lg"
          onClick={handleBuy}
        >
          COMPRAR AGORA
        </Button>
      </CardFooter>
    </Card>
  );
}
