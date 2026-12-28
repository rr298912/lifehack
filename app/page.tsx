"use client";

import { useState } from "react";

const ferramentas = [
  {
    nome: "Compressor de Imagens",
    categoria: "Imagens",
    icone: "🖼️",
    descricao: "Reduza o tamanho das suas imagens sem complicação.",
    link: "/compressor-imagens",
  },
  {
    nome: "Unir PDFs",
    categoria: "PDF",
    icone: "📄",
    descricao: "Junte vários arquivos PDF em um único documento.",
    link: "/unir-pdfs",
  },
  {
    nome: "Gerador de QR Code",
    categoria: "Geradores",
    icone: "▦",
    descricao: "Crie QR Codes rapidamente a partir de textos e links.",
    link: "/gerador-qr-code",
  },
  {
    nome: "Gerador de Senhas",
    categoria: "Segurança",
    icone: "🔐",
    descricao: "Crie senhas aleatórias para proteger suas contas.",
    link: "/gerador-senhas",
  },
  {
    nome: "Conversor de Imagens",
    categoria: "Imagens",
    icone: "🔄",
    descricao: "Converta imagens entre PNG, JPG e WEBP.",
    link: "/conversor-imagens",
  },
  {
    nome: "Contador de Palavras",
    categoria: "Textos",
    icone: "📝",
    descricao: "Conte palavras, caracteres e frases.",
    link: "/contador-palavras",
  },
  {
    nome: "Formatador JSON",
    categoria: "Desenvolvimento",
    icone: "{ }",
    descricao: "Formate, organize e valide seus códigos JSON.",
    link: "/formatador-json",
  },
  {
    nome: "Conversor de Unidades",
    categoria: "Utilidades",
    icone: "📏",
    descricao: "Converta medidas de comprimento, peso, volume e temperatura.",
    link: "/conversor-unidades",
  },
];

export default function Home() {
  const [busca, setBusca] = useState("");

  const filtradas = ferramentas.filter((f) =>
    `${f.nome} ${f.categoria} ${f.descricao}`
      .toLowerCase()
      .includes(busca.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#f8f7fc] text-[#17152b]">

      {/* CABEÇALHO */}
      <header className="sticky top-0 z-50 border-b border-purple-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="text-2xl font-black tracking-tight">
            LIFE<span className="text-violet-600">HACK.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-gray-500 md:flex">
            <a href="#ferramentas" className="transition hover:text-violet-600">
              Ferramentas
            </a>
            <a href="#sobre" className="transition hover:text-violet-600">
              Sobre
            </a>
          </div>

          <span className="rounded-full bg-violet-50 px-4 py-2 text-xs font-bold text-violet-700">
            8 ferramentas disponíveis
          </span>
        </div>
      </header>

      {/* DESTAQUE */}
      <section className="relative overflow-hidden px-6 pb-24 pt-24 text-center md:pt-32">

        <div className="pointer-events-none absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-5 py-2 text-xs font-bold tracking-widest text-violet-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            SUA CAIXA DE FERRAMENTAS DIGITAIS
          </div>

          <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
            Simplifique sua vida.
            <br />
            <span className="text-violet-600">
              Faça mais com menos.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-gray-500 md:text-lg">
            Tudo o que você precisa para trabalhar, criar e resolver tarefas
            do dia a dia. Ferramentas gratuitas em um só lugar.
          </p>

          {/* PESQUISA */}
          <div className="mx-auto mt-12 max-w-2xl">
            <div className="flex items-center rounded-2xl border border-purple-100 bg-white p-2 shadow-xl shadow-purple-100/50 transition focus-within:border-violet-400">
              <span className="pl-4 text-xl">⌕</span>

              <input
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="O que você precisa fazer hoje?"
                className="w-full bg-transparent px-4 py-4 text-sm outline-none placeholder:text-gray-400"
              />

              {busca && (
                <button
                  onClick={() => setBusca("")}
                  className="mr-3 rounded-lg px-3 py-2 text-xs font-bold text-violet-600 hover:bg-violet-50"
                >
                  Limpar
                </button>
              )}
            </div>

            <p className="mt-4 text-xs text-gray-400">
              Pesquise por nome, categoria ou descrição.
            </p>
          </div>
        </div>
      </section>

      {/* FERRAMENTAS */}
      <section
        id="ferramentas"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-24"
      >

        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-violet-600">
              Explore
            </p>

            <h2 className="text-3xl font-black tracking-tight">
              Nossas ferramentas
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Soluções simples para tarefas do seu cotidiano.
            </p>
          </div>

          <span className="rounded-xl border border-purple-100 bg-white px-4 py-2 text-sm font-semibold text-gray-500">
            {filtradas.length} resultados
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {filtradas.map((ferramenta) => (
            <a
              key={ferramenta.nome}
              href={ferramenta.link}
              className="group block"
            >
              <article className="flex h-full flex-col rounded-3xl border border-purple-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-100/60">

                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-3xl transition group-hover:bg-violet-100">
                    {ferramenta.icone}
                  </div>

                  <span className="text-xl text-gray-300 transition group-hover:translate-x-1 group-hover:text-violet-600">
                    ↗
                  </span>
                </div>

                <p className="mb-3 text-[10px] font-black uppercase tracking-widest text-violet-600">
                  {ferramenta.categoria}
                </p>

                <h3 className="mb-3 text-lg font-bold tracking-tight">
                  {ferramenta.nome}
                </h3>

                <p className="flex-1 text-sm leading-relaxed text-gray-500">
                  {ferramenta.descricao}
                </p>

                <div className="mt-7 border-t border-gray-100 pt-5 text-sm font-bold text-violet-600">
                  Acessar ferramenta →
                </div>

              </article>
            </a>
          ))}

        </div>

        {filtradas.length === 0 && (
          <div className="rounded-3xl border border-purple-100 bg-white px-6 py-16 text-center">
            <div className="mb-4 text-4xl">🔎</div>
            <h3 className="text-lg font-bold">
              Nenhuma ferramenta encontrada
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Tente pesquisar com outro termo.
            </p>
            <button
              onClick={() => setBusca("")}
              className="mt-5 font-bold text-violet-600 hover:underline"
            >
              Limpar pesquisa
            </button>
          </div>
        )}

      </section>

      {/* SOBRE */}
      <section id="sobre" className="border-t border-purple-100 bg-white px-6 py-16 text-center">
        <h2 className="text-2xl font-black">
          Por que LIFE<span className="text-violet-600">HACK</span>?
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-500">
          Uma plataforma criada para reunir ferramentas digitais úteis,
          práticas e acessíveis. Menos complicação, mais produtividade.
        </p>
      </section>

      {/* RODAPÉ */}
     
<footer className="border-t border-purple-100 bg-white px-6 py-10">
  <div className="mx-auto flex max-w-7xl flex-col items-center gap-6">
    <span className="text-xl font-black">
      LIFE<span className="text-violet-600">HACK.</span>
    </span>

    <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-gray-500">
      <a href="/sobre" className="hover:text-violet-600">Sobre</a>
      <a href="/contato" className="hover:text-violet-600">Contato</a>
      <a href="/privacidade" className="hover:text-violet-600">Política de Privacidade</a>
      <a href="/termos" className="hover:text-violet-600">Termos de Uso</a>
    </nav>

    <a
      href="#ferramentas"
      className="text-xs font-bold text-violet-600 hover:underline"
    >
      Explorar ferramentas ↑
    </a>

    <p className="text-xs text-gray-400">
      © 2026 LIFEHACK. Todos os direitos reservados.
    </p>
  </div>
</footer>


    </main>
  );
}