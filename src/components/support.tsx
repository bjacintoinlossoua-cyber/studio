"use client";

import { Button } from "@/components/ui/button";
import { contactInfo } from "@/lib/data";
import { MessageCircle, Users, Sparkles } from "lucide-react";
import Link from "next/link";

export function Support() {
  const handleSupportChat = () => {
    const message = `Olá, preciso de ajuda.`;
    const whatsappUrl = `https://wa.me/${
      contactInfo.sellerWhatsApp
    }?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-2 font-headline">Suporte e Comunidade</h2>
      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
        Tem alguma dúvida ou sugestão? Fale conosco ou junte-se à nossa comunidade!
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Button variant="outline" size="lg" onClick={handleSupportChat}>
          <MessageCircle className="mr-2 h-5 w-5" /> Falar no WhatsApp
        </Button>
        <Button asChild size="lg">
          <Link
            href={contactInfo.groupLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Users className="mr-2 h-5 w-5" /> Entrar no grupo
          </Link>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <Link
            href={contactInfo.groupLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Sparkles className="mr-2 h-5 w-5" /> Ver promoções
          </Link>
        </Button>
      </div>
    </div>
  );
}
