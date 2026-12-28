"use client";

import { useState } from "react";

const conversoes: Record<string, Record<string, number>> = {
  comprimento: {
    Metros: 1,
    Quilômetros: 1000,
    Centímetros: 0.01,
    Milímetros: 0.001,
    Polegadas: 0.0254,
    Pés: 0.3048,
  },
  peso: {
    Quilogramas: 1,
    Gramas: 0.001,
    Miligramas: 0.000001,
    Toneladas: 1000,
    Libras: 0.453592,
  },
  volume: {
    Litros: 1,
    Mililitros: 0.001,
    "Metros cúbicos": 1000,
    Galões: 3.78541,
  },
};

export default function ConversorUnidades() {
  const [categoria, setCategoria] = useState("comprimento");
  const [valor, setValor] = useState("1");
  const [origem, setOrigem] = useState("Metros");
  const [destino, setDestino] = useState("Quilômetros");
  const [resultado, setResultado] = useState<string | null>(null);

  const unidades =
    categoria === "temperatura"
      ? ["Celsius", "Fahrenheit", "Kelvin"]
      : Object.keys(conversoes[categoria]);

  function mudarCategoria(nova: string) {
    setCategoria(nova);
    setResultado(null);

    if (nova === "comprimento") {
      setOrigem("Metros");
      setDestino("Quilômetros");
    } else if (nova === "peso") {
      setOrigem("Quilogramas");
      setDestino("Gramas");
    } else if (nova === "volume") {
      setOrigem("Litros");
      setDestino("Mililitros");
    } else {
      setOrigem("Celsius");
      setDestino("Fahrenheit");
    }
  }

  function converterTemperatura(
    numero: number,
    de: string,
    para: string
  ) {
    let celsius = numero;

    if (de === "Fahrenheit") celsius = (numero - 32) * 5 / 9;
    if (de === "Kelvin") celsius = numero - 273.15;

    if (para === "Fahrenheit") return celsius * 9 / 5 + 32;
    if (para === "Kelvin") return celsius + 273.15;

    return celsius;
  }

  function converter() {
    const numero = Number(valor.replace(",", "."));

    if (!valor.trim() || !Number.isFinite(numero)) {
      setResultado("Digite um número válido.");
      return;
    }

    let calculado: number;

    if (categoria === "temperatura") {
      calculado = converterTemperatura(numero, origem, destino);
    } else {
      const tabela = conversoes[categoria];
      calculado =
        (numero * tabela[origem]) / tabela[destino];
    }

    setResultado(
      `${numero} ${origem} = ${Number(calculado.toFixed(8))} ${destino}`
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f7fc] px-6 py-12 text-gray-900">
      <div className="mx-auto max-w-2xl">
        <a href="/" className="text-purple-600 hover:underline">
          ← Voltar ao início
        </a>

        <div className="mt-8 rounded-3xl border border-purple-100 bg-white p-8 shadow-sm">
          <div className="mb-8 text-center">
            <div className="mb-3 text-4xl">📏</div>
            <h1 className="text-3xl font-bold">
              Conversor de Unidades
            </h1>
            <p className="mt-2 text-gray-500">
              Converta medidas de forma rápida e simples.
            </p>
          </div>

          <label className="mb-2 block font-semibold">
            Categoria
          </label>

          <select
            value={categoria}
            onChange={(e) => mudarCategoria(e.target.value)}
            className="mb-6 w-full rounded-xl border border-gray-200 bg-white p-3"
          >
            <option value="comprimento">Comprimento</option>
            <option value="peso">Peso</option>
            <option value="volume">Volume</option>
            <option value="temperatura">Temperatura</option>
          </select>

          <label className="mb-2 block font-semibold">
            Valor
          </label>

          <input
            type="text"
            inputMode="decimal"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            placeholder="Digite um valor"
            className="mb-6 w-full rounded-xl border border-gray-200 p-3"
          />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block font-semibold">
                De
              </label>
              <select
                value={origem}
                onChange={(e) => setOrigem(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white p-3"
              >
                {unidades.map((unidade) => (
                  <option key={unidade}>{unidade}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Para
              </label>
              <select
                value={destino}
                onChange={(e) => setDestino(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white p-3"
              >
                {unidades.map((unidade) => (
                  <option key={unidade}>{unidade}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={converter}
            className="mt-8 w-full rounded-xl bg-purple-600 py-3 font-semibold text-white hover:bg-purple-700"
          >
            Converter
          </button>

          {resultado && (
            <div className="mt-6 rounded-xl bg-purple-50 p-5 text-center">
              <p className="text-sm font-semibold text-purple-700">
                Resultado da conversão
              </p>
              <p className="mt-2 break-words text-xl font-bold text-purple-900">
                {resultado}
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}