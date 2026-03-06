import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { paymentInfo } from "@/lib/data";
import { Wallet, Smartphone, CreditCard } from "lucide-react";

export function PaymentInfo() {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-2 font-headline">Formas de Pagamento</h2>
      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
        Após o pagamento, clique em &quot;COMPRAR&quot; para enviar o comprovativo no WhatsApp.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center justify-center gap-3 text-2xl font-semibold text-primary">
              <CreditCard className="h-8 w-8" /> M-Pesa
            </CardTitle>
          </CardHeader>
          <CardContent className="text-lg space-y-2">
            <p className="flex items-center justify-center gap-2">
              <Smartphone className="h-5 w-5 text-muted-foreground" />
              <span>{paymentInfo.mPesa.number}</span>
            </p>
            <p className="flex items-center justify-center gap-2">
              <Wallet className="h-5 w-5 text-muted-foreground" />
              <span>{paymentInfo.mPesa.name}</span>
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center justify-center gap-3 text-2xl font-semibold text-primary">
              <CreditCard className="h-8 w-8" /> E-Mola
            </CardTitle>
          </CardHeader>
          <CardContent className="text-lg space-y-2">
            <p className="flex items-center justify-center gap-2">
              <Smartphone className="h-5 w-5 text-muted-foreground" />
              <span>{paymentInfo.eMola.number}</span>
            </p>
            <p className="flex items-center justify-center gap-2">
              <Wallet className="h-5 w-5 text-muted-foreground" />
              <span>{paymentInfo.eMola.name}</span>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
