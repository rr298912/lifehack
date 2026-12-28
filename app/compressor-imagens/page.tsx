"use client";

import { useState } from "react";

export default function CompressorImagens() {
  const [imagem, setImagem] = useState<string | null>(null);
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [qualidade, setQualidade] = useState(70);
  const [resultado, setResultado] = useState<string | null>(null);
  const [tamanhoOriginal, setTamanhoOriginal] = useState(0);
  const [tamanhoFinal, setTamanhoFinal] = useState(0);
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
    setTamanhoOriginal(file.size);
    setResultado(null);
    setTamanhoFinal(0);
  }

  function formatarTamanho(bytes: number) {
    return (bytes / 1024).toFixed(1) + " KB";
  }

  async function comprimir() {
    if (!arquivo || !imagem) return;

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

      if (!contexto) throw new Error("Não foi possível processar a imagem.");

      contexto.drawImage(img, 0, 0);

      const blob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob(resolve, "image/jpeg", qualidade / 100);
      });

      if (!blob) throw new Error("Falha ao comprimir a imagem.");

      const url = URL.createObjectURL(blob);

      if (resultado) URL.revokeObjectURL(resultado);

      setResultado(url);
      setTamanhoFinal(blob.size);
    } catch {
      alert("Não foi possível comprimir essa imagem.");
    } finally {
      setProcessando(false);
    }
  }

  function baixar() {
    if (!resultado) return;

    const link = document.createElement("a");
    link.href = resultado;
    link.download = "imagem-comprimida.jpg";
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
            <div className="mb-3 text-4xl">🖼️</div>
            <h1 className="text-3xl font-bold">Compressor de Imagens</h1>
            <p className="mt-2 text-gray-500">
              Reduza o tamanho das suas imagens de forma simples.
            </p>
          </div>

          <label className="flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-purple-300 bg-purple-50 p-8 text-center hover:bg-purple-100">
            <span className="text-4xl">📁</span>
            <span className="mt-3 font-semibold text-purple-700">
              Escolher imagem
            </span>
            <span className="mt-1 text-sm text-gray-500">
              JPG, PNG ou WEBP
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

              <p className="mt-3 text-sm text-gray-500">
                Tamanho original: {formatarTamanho(tamanhoOriginal)}
              </p>

              <label className="mt-6 block font-semibold">
                Qualidade: {qualidade}%
              </label>

              <input
                type="range"
                min="10"
                max="100"
                value={qualidade}
                onChange={(e) => setQualidade(Number(e.target.value))}
                className="mt-3 w-full accent-purple-600"
              />

              <button
                onClick={comprimir}
                disabled={processando}
                className="mt-6 w-full rounded-xl bg-purple-600 py-3 font-semibold text-white hover:bg-purple-700 disabled:opacity-50"
              >
                {processando ? "Comprimindo..." : "Comprimir imagem"}
              </button>
            </div>
          )}

          {resultado && (
            <div className="mt-6 rounded-xl bg-purple-50 p-5">
              <h2 className="font-bold text-purple-800">
                Imagem comprimida!
              </h2>

              <img
                src={resultado}
                alt="Imagem comprimida"
                className="mt-3 max-h-64 w-full rounded-xl object-contain"
              />

              <p className="mt-3 text-sm">
                Novo tamanho: {formatarTamanho(tamanhoFinal)}
              </p>

              <p className="mt-1 text-sm font-semibold text-purple-700">
                {tamanhoFinal < tamanhoOriginal
                  ? `Redução de ${(
                      (1 - tamanhoFinal / tamanhoOriginal) *
                      100
                    ).toFixed(1)}%`
                  : "A imagem não ficou menor com essa qualidade."}
              </p>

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