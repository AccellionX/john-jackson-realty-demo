import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-28 text-center">
      <p className="text-[11px] uppercase tracking-[0.28em] text-gold">404</p>
      <h1 className="mt-4 font-display text-5xl text-charcoal">Page not found</h1>
      <p className="mt-4 max-w-md text-muted">
        That route isn’t part of this demo. Head back to the homepage or property
        search.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button href="/">Home</Button>
        <Button href="/properties" variant="secondary">
          Properties
        </Button>
      </div>
    </div>
  );
}
