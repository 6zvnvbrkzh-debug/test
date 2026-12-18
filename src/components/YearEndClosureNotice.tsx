import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Heart, X } from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Dialog, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function YearEndClosureNotice() {
  const [open, setOpen] = useState(true);
  const { pathname } = useLocation();
  const isShopPage = pathname === "/" || pathname === "/produkte" || pathname.startsWith("/produkt/");

  return (
    <Dialog open={open && isShopPage} onOpenChange={setOpen}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[100] bg-foreground/40 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-[101] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-primary/20 bg-background/90 p-7 shadow-2xl backdrop-blur-2xl sm:p-10">
          <DialogPrimitive.Close aria-label="Hinweis schließen" className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <X className="h-5 w-5" aria-hidden="true" />
          </DialogPrimitive.Close>
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Heart className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Eine wichtige Nachricht</p>
          <DialogTitle className="pr-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Wir schließen zum Jahresende.</DialogTitle>
          <DialogDescription className="mt-5 text-base leading-relaxed text-muted-foreground">
            Leider wird Barbato Electronics zum Ende des Jahres 2026 schließen. Wir möchten euch deshalb schon jetzt darüber informieren.
          </DialogDescription>
          <p className="mt-4 text-base leading-relaxed text-foreground">Vielen Dank für euer Vertrauen und eure Unterstützung.</p>
          <DialogPrimitive.Close asChild>
            <Button className="mt-7 w-full rounded-full" size="lg">Verstanden – weiter zum Shop</Button>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </Dialog>
  );
}