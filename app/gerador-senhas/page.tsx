"use client";

import { useState } from "react";

export default function GeradorSenhas() {
  const [tamanho, setTamanho] = useState(16);
  const [maiusculas, setMaiusculas] = useState(true);
  const [minusculas, setMinusculas] = useState(true);
  const [numeros, setNumeros] = useState(true);
  const [simbolos, setSimbolos] = useState(true);
  const [senha, setSenha] = useState("");
  const [copiado, setCopiado] = useState(false);

  function gerarSenha() {
    let caracteres = "";

    if (maiusculas) caracteres += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (minusculas) caracteres += "abcdefghijklmnopqrstuvwxyz";
    if (numeros) caracteres += "0123456789";
    if (simbolos) caracteres += "!@#$%&*()-_=+[]{}?";

    if (!caracteres) {
      alert("Selecione pelo menos um tipo de caractere.");
      return;
    }

    const valores = new Uint32Array(tamanho);
    crypto.getRandomValues(valores);

    const novaSenha = Array.from(
      valores,
      (valor) => caracteres[valor % caracteres.length]
    ).join("");

    setSenha(novaSenha);
    setCopiado(false);
  }

  async function copiarSenha() {
    if (!senha) return;

    await navigator.clipboard.writeText(senha);
    setCopiado(true);
  }

  return (
    <main className="min-h-screen bg-[#f8f7fc] px-6 py-12 text-gray-900">
      <div className="mx-auto max-w-2xl">
        <a href="/" className="text-purple-600 hover:underline">
          ← Voltar ao início
        </a>

        <div className="mt-8 rounded-3xl border border-purple-100 bg-white p-8 shadow-sm">
          <div className="mb-6 text-center">
            <div className="mb-3 text-4xl">🔐</div>
            <h1 className="text-3xl font-bold">Gerador de Senhas</h1>
            <p className="mt-2 text-gray-500">
              Crie senhas aleatórias para proteger suas contas.
            </p>
          </div>

          <label className="mb-3 block font-semibold">
            Tamanho da senha: {tamanho} caracteres
          </label>

          <input
            type="range"
            min="8"
            max="64"
            value={tamanho}
            onChange={(e) => setTamanho(Number(e.target.value))}
            className="mb-6 w-full accent-purple-600"
          />

          <div className="space-y-4">
            <label className="flex items-center gap-3">
              <input type="checkbox" checked={maiusculas} onChange={(e) => setMaiusculas(e.target.checked)} className="accent-purple-600" />
              Letras maiúsculas (A-Z)
            </label>

            <label className="flex items-center gap-3">
              <input type="checkbox" checked={minusculas} onChange={(e) => setMinusculas(e.target.checked)} className="accent-purple-600" />
              Letras minúsculas (a-z)
            </label>

            <label className="flex items-center gap-3">
              <input type="checkbox" checked={numeros} onChange={(e) => setNumeros(e.target.checked)} className="accent-purple-600" />
              Números (0-9)
            </label>

            <label className="flex items-center gap-3">
              <input type="checkbox" checked={simbolos} onChange={(e) => setSimbolos(e.target.checked)} className="accent-purple-600" />
              Símbolos (!@#$...)
            </label>
          </div>

          <button
            onClick={gerarSenha}
            className="mt-8 w-full rounded-xl bg-purple-600 py-3 font-semibold text-white transition hover:bg-purple-700"
          >
            Gerar senha
          </button>

          {senha && (
            <div className="mt-6 rounded-xl bg-purple-50 p-4">
              <p className="mb-2 text-sm font-semibold text-purple-800">
                Sua senha:
              </p>

              <p className="break-all font-mono text-lg">{senha}</p>

              <button
                onClick={copiarSenha}
                className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-purple-700 shadow-sm"
              >
                {copiado ? "Copiada!" : "Copiar senha"}
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}