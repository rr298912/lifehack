
export default function Termos() {
  return (
    <main className="min-h-screen bg-white px-6 py-16 text-gray-800">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-purple-700 hover:underline">
          ← Voltar ao LIFEHACK
        </a>

        <h1 className="mt-8 text-4xl font-bold text-gray-900">
          Termos de Uso
        </h1>

        <p className="mt-3 text-sm text-gray-500">
          Última atualização: dezembro de 2026
        </p>

        <section className="mt-10 space-y-6 leading-7">
          <div>
            <h2 className="text-xl font-semibold">1. Aceitação</h2>
            <p>
              Ao acessar o LIFEHACK, você concorda com estes Termos de Uso.
              Caso não concorde, recomendamos que não utilize o site.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">2. Sobre o serviço</h2>
            <p>
              O LIFEHACK oferece ferramentas digitais gratuitas para
              auxiliar em tarefas relacionadas a PDFs, imagens, textos,
              QR Codes, senhas, dados JSON e conversões de unidades.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">3. Uso adequado</h2>
            <p>
              O usuário concorda em utilizar as ferramentas de maneira
              lícita, sem prejudicar o funcionamento do site ou violar
              direitos de terceiros.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">4. Responsabilidade</h2>
            <p>
              O LIFEHACK busca manter suas ferramentas funcionando
              corretamente, mas não garante disponibilidade contínua
              nem resultados livres de erros. Recomendamos verificar
              os arquivos e resultados antes de utilizá-los.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              5. Propriedade intelectual
            </h2>
            <p>
              A identidade visual, o conteúdo e os elementos próprios
              do LIFEHACK são protegidos pela legislação aplicável.
              Não é permitido reproduzi-los sem autorização.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              6. Serviços de terceiros
            </h2>
            <p>
              O site pode apresentar anúncios e utilizar serviços
              externos, sujeitos aos respectivos termos e políticas.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">7. Alterações</h2>
            <p>
              Estes termos podem ser atualizados a qualquer momento.
              A versão vigente estará disponível nesta página.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">8. Contato</h2>
            <p>
              Para dúvidas sobre estes termos, acesse nossa{" "}
              <a
                href="/contato"
                className="text-purple-700 underline hover:text-purple-900"
              >
                página de contato
              </a>.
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
