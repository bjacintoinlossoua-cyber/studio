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
};

export function PackageCard({ packageInfo }: { packageInfo: PackageInfo }) {
  const { megas, price } = packageInfo;

  const handleBuy = () => {
    const message = `Olá, quero comprar ${megas} por ${price}MT.\nNúmero que receberá os megas: \nJá fiz o pagamento.`;
    const whatsappUrl = `https://wa.me/${
      contactInfo.sellerWhatsApp
    }?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <Card className="flex flex-col text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="text-3xl font-bold text-primary font-headline">
          {megas}
        </CardTitle>
        <CardDescription>Válido por 24 horas</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex items-center justify-center my-4">
        <p className="text-5xl font-extrabold">
          {price}
          <span className="text-lg font-medium text-muted-foreground ml-1">
            MT
          </span>
        </p>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full font-bold text-lg bg-accent text-accent-foreground hover:bg-accent/90 focus-visible:ring-accent"
          size="lg"
          onClick={handleBuy}
        >
          COMPRAR
        </Button>
      </CardFooter>
    </Card>
  );
}
