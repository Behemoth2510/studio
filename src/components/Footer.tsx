export default function Footer() {
  return (
    <footer className="w-full border-t">
      <div className="container mx-auto flex h-16 items-center justify-center">
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} CADPET. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
