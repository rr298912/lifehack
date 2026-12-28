"use client";

import { useState } from "react";

export default function FormatadorJSON() {
  const [entrada, setEntrada] = useState("");
  const [saida, setSaida] = useState("");
  const [erro, setErro] = useState("");
  const [compacto, setCompacto] = useState(false);
  const [copiado, setCopiado] = useState(false);

  function formatar() {
    try {
      const json = JSON.parse(entrada);
      const resultado = compacto
        ? JSON.stringify(json)
        : JSON.stringify(json, null, 2);

      setSaida(resultado);
      setErro("");
      setCopiado(false);
    } catch (error) {
      setSaida("");
      setErro(
        error instanceof Error
          ? `JSON inválido: ${error.message}`
          : "JSON inválido. Verifique o conteúdo."
      );
    }
  }

  async function copiar() {
    if (!saida) return;

    await navigator.clipboard.writeText(saida);
    setCopiado(true);
  }

  function limpar() {
    setEntrada("");
    setSaida("");
    setErro("");
    setCopiado(false);
  }

  return (
    <main className="min-h-screen bg-[#f8f7fc] px-6 py-12 text-gray-900">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-purple-600 hover:underline">
          ← Voltar ao início
        </a>

        <div className="mt-8 rounded-3xl border border-purple-100 bg-white p-8 shadow-sm">
          <div className="mb-8 text-center">
            <div className="mb-3 text-4xl">{"{ }"}</div>
            <h1 className="text-3xl font-bold">Formatador JSON</h1>
            <p className="mt-2 text-gray-500">
              Organize, valide e compacte seus códigos JSON.
            </p>
          </div>

          <label className="mb-2 block font-semibold">
            Cole seu JSON aqui
          </label>

          <textarea
            value={entrada}
            onChange={(e) => setEntrada(e.target.value)}
            placeholder={'{\n  "nome": "LIFEHACK",\n  "ativo": true\n}'}
            className="min-h-64 w-full rounded-xl border border-gray-200 bg-gray-50 p-4 font-mono text-sm outline-none focus:border-purple-500"
          />

          <label className="mt-5 flex items-center gap-3">
            <input
              type="checkbox"
              checked={compacto}
              onChange={(e) => setCompacto(e.target.checked)}
              className="accent-purple-600"
            />
            Compactar JSON (remover espaços)
          </label>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              onClick={formatar}
              className="rounded-xl bg-purple-600 py-3 font-semibold text-white hover:bg-purple-700"
            >
              Formatar JSON
            </button>

            <button
              onClick={limpar}
              className="rounded-xl border border-gray-200 py-3 font-semibold hover:bg-gray-50"
            >
              Limpar
            </button>
          </div>

          {erro && (
            <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              {erro}
            </div>
          )}

          {saida && (
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="font-semibold">Resultado</h2>

                <button
                  onClick={copiar}
                  className="text-sm font-semibold text-purple-600 hover:underline"
                >
                  {copiado ? "Copiado!" : "Copiar"}
                </button>
              </div>

              <pre className="overflow-x-auto rounded-xl bg-gray-900 p-5 text-sm text-green-300">
                {saida}
              </pre>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}