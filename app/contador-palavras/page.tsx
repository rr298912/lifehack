
"use client";

import { useState } from "react";

export default function ContadorPalavras() {
  const [texto, setTexto] = useState("");

  const palavras = texto.trim()
    ? texto.trim().split(/\s+/).length
    : 0;

  const caracteres = texto.length;
  const semEspacos = texto.replace(/\s/g, "").length;
  const frases = texto.trim()
    ? texto.split(/[.!?]+/).filter((f) => f.trim()).length
    : 0;

  async function copiar() {
    if (!texto) return;
    await navigator.clipboard.writeText(texto);
    alert("Texto copiado com sucesso!");
  }

  return (
    <main className="min-h-screen bg-[#faf9ff] text-[#17152b]">
      <header className="bg-white border-b border-purple-100 px-6 md:px-16 py-6">
        <a href="/" className="text-2xl font-black">
          LIFE<span className="text-violet-600">HACK.</span>
        </a>
      </header>

      <section className="max-w-4xl mx-auto px-6 py-16">
        <a href="/" className="text-sm text-violet-600 font-semibold">
          ← Voltar para ferramentas
        </a>

        <div className="mt-8 mb-10">
          <span className="text-sm font-bold text-violet-600 uppercase">
            Ferramentas de texto
          </span>

          <h1 className="text-4xl md:text-5xl font-black mt-3">
            Contador de palavras
          </h1>

          <p className="text-gray-500 mt-4 text-lg">
            Conte palavras, caracteres e frases instantaneamente.
          </p>
        </div>

        <div className="bg-white border border-purple-100 rounded-3xl p-5 md:p-8 shadow-sm">
          <label className="block font-bold mb-4">
            Seu texto
          </label>

          <textarea
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Digite ou cole seu texto aqui..."
            className="w-full h-64 resize-y rounded-2xl border border-purple-200 p-5 outline-none focus:ring-2 focus:ring-violet-400 text-base"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
            {[
              { label: "Palavras", value: palavras },
              { label: "Caracteres", value: caracteres },
              { label: "Sem espaços", value: semEspacos },
              { label: "Frases", value: frases },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-[#f7f5ff] rounded-2xl p-4 text-center"
              >
                <div className="text-3xl font-black text-violet-600">
                  {item.value}
                </div>
                <div className="text-sm text-gray-500 mt-2">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 mt-6">
            <button
              onClick={copiar}
              disabled={!texto}
              className="bg-violet-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-violet-700 disabled:opacity-40"
            >
              Copiar texto
            </button>

            <button
              onClick={() => setTexto("")}
              disabled={!texto}
              className="border border-purple-200 px-6 py-3 rounded-xl font-bold hover:bg-purple-50 disabled:opacity-40"
            >
              Limpar texto
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-gray-400 mt-8">
          LIFEHACK — Ferramentas simples para facilitar sua vida.
        </p>
      </section>
    </main>
  );
}
