import { Logo } from "@/components/icons";

export function Header() {
  return (
    <header className="bg-primary text-primary-foreground py-8 px-4 text-center shadow-lg">
      <div className="container mx-auto">
        <div className="flex justify-center items-center gap-3 mb-2">
          <Logo className="h-10 w-10 text-accent" />
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight font-headline">
            NET NEW STAR
          </h1>
        </div>
        <p className="text-lg md:text-xl text-primary-foreground/90">
          NAVEGUE MAIS, GASTANDO MENOS
        </p>
      </div>
    </header>
  );
}
