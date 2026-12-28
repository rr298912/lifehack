
export default function Privacidade() {
  return (
    <main className="min-h-screen bg-white px-6 py-16 text-gray-800">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-purple-700 hover:underline">
          ← Voltar ao LIFEHACK
        </a>

        <h1 className="mt-8 text-4xl font-bold text-gray-900">
          Política de Privacidade
        </h1>

        <p className="mt-3 text-sm text-gray-500">
          Última atualização: dezembro de 2026
        </p>

        <section className="mt-10 space-y-6 leading-7">
          <div>
            <h2 className="text-xl font-semibold">1. Introdução</h2>
            <p>
              O LIFEHACK respeita a privacidade dos visitantes.
              Esta política explica como informações podem ser
              coletadas e utilizadas durante a navegação no site.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">2. Informações coletadas</h2>
            <p>
              Podemos coletar informações técnicas, como endereço IP,
              tipo de navegador, dispositivo, páginas visitadas e dados
              de navegação, por meio de cookies e tecnologias semelhantes.
            </p>
            <p>
              As ferramentas do LIFEHACK podem processar arquivos e textos
              diretamente no navegador. Não enviamos esses conteúdos aos
              nossos servidores intencionalmente, salvo quando informado
              de maneira específica na própria ferramenta.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">3. Cookies e publicidade</h2>
            <p>
              O LIFEHACK utiliza o Google AdSense para exibir anúncios.
              O Google e seus parceiros podem utilizar cookies ou
              identificadores para exibir anúncios, medir resultados
              e, quando permitido, personalizar publicidade.
            </p>
            <p>
              Os visitantes podem consultar e gerenciar as configurações
              de anúncios em:
              {" "}
              <a
                href="https://myadcenter.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-700 underline"
              >
                Central de anúncios do Google
              </a>.
            </p>
            <p>
              Saiba mais sobre como o Google utiliza informações:
              {" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-700 underline"
              >
                Como o Google utiliza informações de sites e aplicativos
              </a>.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">4. Serviços de terceiros</h2>
            <p>
              Podemos utilizar serviços de terceiros para publicidade,
              análise de tráfego e funcionamento do site. Esses serviços
              possuem suas próprias políticas de privacidade.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">5. Segurança</h2>
            <p>
              Adotamos medidas razoáveis para proteger o site e as
              informações tratadas. Entretanto, nenhum ambiente digital
              oferece segurança absoluta.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">6. Direitos dos usuários</h2>
            <p>
              Nos termos da legislação aplicável, incluindo a LGPD,
              os usuários podem solicitar informações sobre o tratamento
              de seus dados pessoais e exercer os direitos previstos em lei.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">7. Alterações nesta política</h2>
            <p>
              Esta política poderá ser atualizada para refletir mudanças
              nos serviços, na legislação ou nas práticas de privacidade.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">8. Contato</h2>
            <p>
              Para dúvidas ou solicitações relacionadas à privacidade,
              entre em contato pelo canal de atendimento do LIFEHACK:
              {" "}
              <a
                href="/contato"
                className="text-purple-700 underline"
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
