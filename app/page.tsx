export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <header className="px-6 py-5 border-b">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="font-semibold tracking-tight">
            Performaxx Fisioterapia
          </span>
          <nav className="text-sm text-[color:var(--color-muted-foreground)] hidden sm:flex gap-6">
            <a href="#servicos" className="hover:text-[color:var(--color-foreground)]">Serviços</a>
            <a href="#sobre" className="hover:text-[color:var(--color-foreground)]">Sobre</a>
            <a href="#contato" className="hover:text-[color:var(--color-foreground)]">Contato</a>
          </nav>
        </div>
      </header>

      <section className="flex-1 px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight max-w-2xl">
            Recuperação, performance e bem-estar com fisioterapia personalizada.
          </h1>
          <p className="mt-6 text-lg text-[color:var(--color-muted-foreground)] max-w-2xl">
            Atendimento individualizado focado em resultados — da reabilitação
            de lesões à preparação esportiva.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contato"
              className="inline-flex items-center rounded-md bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)] px-5 py-2.5 text-sm font-medium"
            >
              Agendar avaliação
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center rounded-md border px-5 py-2.5 text-sm font-medium"
            >
              Ver serviços
            </a>
          </div>
        </div>
      </section>

      <footer className="px-6 py-8 border-t text-sm text-[color:var(--color-muted-foreground)]">
        <div className="max-w-5xl mx-auto">
          © {new Date().getFullYear()} Performaxx Fisioterapia
        </div>
      </footer>
    </main>
  );
}
