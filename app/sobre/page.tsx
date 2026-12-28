
export default function Sobre() {
  return (
    <main className="min-h-screen bg-white px-6 py-16 text-gray-800">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-purple-700 hover:underline">
          ← Voltar ao LIFEHACK
        </a>

        <h1 className="mt-8 text-4xl font-bold text-gray-900">
          Sobre o LIFEHACK
        </h1>

        <p className="mt-6 text-lg leading-8">
          O LIFEHACK é uma plataforma de ferramentas digitais gratuitas,
          criada para tornar tarefas do dia a dia mais simples, rápidas
          e acessíveis.
        </p>

        <section className="mt-10 space-y-6 leading-7">
          <div>
            <h2 className="text-xl font-semibold">Nossa missão</h2>
            <p>
              Oferecer soluções digitais práticas para ajudar pessoas
              a economizar tempo e realizar tarefas com mais facilidade.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">Nossas ferramentas</h2>
            <p>
              Disponibilizamos ferramentas para trabalhar com PDFs,
              imagens, textos, QR Codes, senhas, dados JSON e conversões
              de unidades.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">Nosso compromisso</h2>
            <p>
              Buscamos oferecer uma experiência simples, intuitiva,
              acessível e transparente para todos os visitantes.
            </p>
          </div>
        </section>

        <footer className="mt-16 border-t pt-6 text-sm text-gray-500">
          © 2026 LIFEHACK — Ferramentas Digitais Gratuitas.
        </footer>
      </div>
    </main>
  );
}
