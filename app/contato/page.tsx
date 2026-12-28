
export default function Contato() {
  return (
    <main className="min-h-screen bg-white px-6 py-16 text-gray-800">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-purple-700 hover:underline">
          ← Voltar ao LIFEHACK
        </a>

        <h1 className="mt-8 text-4xl font-bold text-gray-900">
          Entre em contato
        </h1>

        <p className="mt-6 text-lg leading-8">
          Tem dúvidas, sugestões ou encontrou algum problema em uma
          de nossas ferramentas? Entre em contato conosco.
        </p>

        <section className="mt-10 rounded-2xl bg-purple-50 p-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Atendimento
          </h2>

          <p className="mt-3 leading-7">
            Para dúvidas, sugestões, solicitações relacionadas à
            privacidade ou relatos de problemas, envie um e-mail:
          </p>

          <p className="mt-4">
            <span className="font-semibold">E-mail:</span>{" "}
            [rycardorafa@gmail.com]
          </p>
        </section>

        <footer className="mt-16 border-t pt-6 text-sm text-gray-500">
          © 2026 LIFEHACK — Ferramentas Digitais Gratuitas.
        </footer>
      </div>
    </main>
  );
}
