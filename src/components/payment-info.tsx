"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { paymentInfo } from "@/lib/data";
import { Wallet, Smartphone, CreditCard, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function PaymentInfo() {
  const [copied, setCopied] = useState<string | null>(null);
  const { toast } = useToast();

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    toast({
      title: "Copiado!",
      description: `O número do ${label} foi copiado para a área de transferência.`,
    });
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-2 font-headline">Formas de Pagamento</h2>
      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
        Clique no número para copiar e facilitar o seu pagamento.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* M-Pesa Card */}
        <Card className="shadow-lg overflow-hidden group">
          <CardHeader className="bg-primary/5">
            <CardTitle className="flex items-center justify-center gap-3 text-2xl font-semibold text-primary">
              <CreditCard className="h-8 w-8" /> M-Pesa
            </CardTitle>
          </CardHeader>
          <CardContent className="text-lg space-y-4 pt-6">
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2 bg-muted p-3 rounded-lg w-full justify-between">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5 text-muted-foreground" />
                  <span className="font-mono font-bold text-xl">{paymentInfo.mPesa.number}</span>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => handleCopy(paymentInfo.mPesa.number, "M-Pesa")}
                >
                  {copied === paymentInfo.mPesa.number ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Wallet className="h-4 w-4" />
                <span>{paymentInfo.mPesa.name}</span>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* E-Mola Card */}
        <Card className="shadow-lg overflow-hidden group">
          <CardHeader className="bg-primary/5">
            <CardTitle className="flex items-center justify-center gap-3 text-2xl font-semibold text-primary">
              <CreditCard className="h-8 w-8" /> E-Mola
            </CardTitle>
          </CardHeader>
          <CardContent className="text-lg space-y-4 pt-6">
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2 bg-muted p-3 rounded-lg w-full justify-between">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5 text-muted-foreground" />
                  <span className="font-mono font-bold text-xl">{paymentInfo.eMola.number}</span>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => handleCopy(paymentInfo.eMola.number, "E-Mola")}
                >
                  {copied === paymentInfo.eMola.number ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Wallet className="h-4 w-4" />
                <span>{paymentInfo.eMola.name}</span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
