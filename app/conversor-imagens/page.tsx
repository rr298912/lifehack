"use client";

import { useState } from "react";

export default function ConversorImagens() {
  const [imagem, setImagem] = useState<string | null>(null);
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [formato, setFormato] = useState("image/png");
  const [resultado, setResultado] = useState<string | null>(null);
  const [processando, setProcessando] = useState(false);

  function selecionarImagem(file?: File) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Selecione um arquivo de imagem.");
      return;
    }

    if (imagem) URL.revokeObjectURL(imagem);
    if (resultado) URL.revokeObjectURL(resultado);

    setArquivo(file);
    setImagem(URL.createObjectURL(file));
    setResultado(null);
  }

  async function converter() {
    if (!imagem || !arquivo) return;

    setProcessando(true);

    try {
      const img = new Image();
      img.src = imagem;

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });

      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      const contexto = canvas.getContext("2d");
      if (!contexto) throw new Error("Erro ao processar imagem.");

      contexto.drawImage(img, 0, 0);

      const blob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob(resolve, formato, 0.92);
      });

      if (!blob) throw new Error("Não foi possível converter.");

      if (resultado) URL.revokeObjectURL(resultado);
      setResultado(URL.createObjectURL(blob));
    } catch {
      alert("Não foi possível converter essa imagem.");
    } finally {
      setProcessando(false);
    }
  }

  function baixar() {
    if (!resultado) return;

    const extensao = formato.split("/")[1].replace("jpeg", "jpg");
    const link = document.createElement("a");

    link.href = resultado;
    link.download = `imagem-convertida.${extensao}`;
    link.click();
  }

  return (
    <main className="min-h-screen bg-[#f8f7fc] px-6 py-12 text-gray-900">
      <div className="mx-auto max-w-2xl">
        <a href="/" className="text-purple-600 hover:underline">
          ← Voltar ao início
        </a>

        <div className="mt-8 rounded-3xl border border-purple-100 bg-white p-8 shadow-sm">
          <div className="mb-6 text-center">
            <div className="mb-3 text-4xl">🔄</div>
            <h1 className="text-3xl font-bold">Conversor de Imagens</h1>
            <p className="mt-2 text-gray-500">
              Converta suas imagens para outros formatos.
            </p>
          </div>

          <label className="flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-purple-300 bg-purple-50 p-8 text-center hover:bg-purple-100">
            <span className="text-4xl">📁</span>
            <span className="mt-3 font-semibold text-purple-700">
              Escolher imagem
            </span>
            <span className="mt-1 text-sm text-gray-500">
              Selecione uma imagem do seu dispositivo
            </span>

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => selecionarImagem(e.target.files?.[0])}
            />
          </label>

          {imagem && (
            <div className="mt-6">
              <p className="mb-2 font-semibold">Imagem selecionada</p>

              <img
                src={imagem}
                alt="Imagem original"
                className="max-h-64 w-full rounded-xl object-contain"
              />

              <label className="mb-2 mt-6 block font-semibold">
                Formato de saída
              </label>

              <select
                value={formato}
                onChange={(e) => {
                  setFormato(e.target.value);
                  setResultado(null);
                }}
                className="w-full rounded-xl border border-gray-200 bg-white p-3"
              >
                <option value="image/png">PNG</option>
                <option value="image/jpeg">JPG / JPEG</option>
                <option value="image/webp">WEBP</option>
              </select>

              <button
                onClick={converter}
                disabled={processando}
                className="mt-6 w-full rounded-xl bg-purple-600 py-3 font-semibold text-white hover:bg-purple-700 disabled:opacity-50"
              >
                {processando ? "Convertendo..." : "Converter imagem"}
              </button>
            </div>
          )}

          {resultado && (
            <div className="mt-6 rounded-xl bg-purple-50 p-5 text-center">
              <h2 className="font-bold text-purple-800">
                Conversão concluída!
              </h2>

              <img
                src={resultado}
                alt="Imagem convertida"
                className="mt-3 max-h-64 w-full rounded-xl object-contain"
              />

              <button
                onClick={baixar}
                className="mt-4 w-full rounded-xl bg-purple-600 py-3 font-semibold text-white hover:bg-purple-700"
              >
                Baixar imagem
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}