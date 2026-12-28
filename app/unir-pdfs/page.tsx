"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";

export default function UnirPDFs() {
  const [arquivos, setArquivos] = useState<File[]>([]);
  const [processando, setProcessando] = useState(false);
  const [resultado, setResultado] = useState<string | null>(null);

  function selecionarArquivos(lista: FileList | null) {
    if (!lista) return;

    const pdfs = Array.from(lista).filter(
      (arquivo) => arquivo.type === "application/pdf"
    );

    if (pdfs.length !== lista.length) {
      alert("Selecione apenas arquivos PDF.");
    }

    setArquivos(pdfs);
    setResultado(null);
  }

  async function unirPDFs() {
    if (arquivos.length < 2) {
      alert("Selecione pelo menos dois arquivos PDF.");
      return;
    }

    setProcessando(true);

    try {
      const pdfFinal = await PDFDocument.create();

      for (const arquivo of arquivos) {
        const bytes = await arquivo.arrayBuffer();
        const pdf = await PDFDocument.load(bytes);
        const paginas = await pdfFinal.copyPages(
          pdf,
          pdf.getPageIndices()
        );

        paginas.forEach((pagina) => pdfFinal.addPage(pagina));
      }

    const pdfBytes = await pdfFinal.save();

const buffer = new ArrayBuffer(pdfBytes.byteLength);
new Uint8Array(buffer).set(pdfBytes);

const blob = new Blob([buffer], {
  type: "application/pdf",
});
      if (resultado) URL.revokeObjectURL(resultado);

      setResultado(URL.createObjectURL(blob));
    } catch {
      alert("Não foi possível unir os PDFs. Verifique os arquivos.");
    } finally {
      setProcessando(false);
    }
  }

  function baixarPDF() {
    if (!resultado) return;

    const link = document.createElement("a");
    link.href = resultado;
    link.download = "documento-unido.pdf";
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
            <div className="mb-3 text-4xl">📄</div>
            <h1 className="text-3xl font-bold">Unir PDFs</h1>
            <p className="mt-2 text-gray-500">
              Junte vários arquivos PDF em um único documento.
            </p>
          </div>

          <label className="flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-purple-300 bg-purple-50 p-8 text-center hover:bg-purple-100">
            <span className="text-4xl">📁</span>
            <span className="mt-3 font-semibold text-purple-700">
              Selecionar arquivos PDF
            </span>
            <span className="mt-1 text-sm text-gray-500">
              Escolha dois ou mais arquivos
            </span>

            <input
              type="file"
              accept="application/pdf,.pdf"
              multiple
              className="hidden"
              onChange={(e) => selecionarArquivos(e.target.files)}
            />
          </label>

          {arquivos.length > 0 && (
            <div className="mt-6">
              <h2 className="mb-3 font-semibold">
                Arquivos selecionados ({arquivos.length})
              </h2>

              <ul className="space-y-2">
                {arquivos.map((arquivo, indice) => (
                  <li
                    key={`${arquivo.name}-${indice}`}
                    className="rounded-lg bg-gray-50 p-3 text-sm"
                  >
                    📄 {arquivo.name}
                  </li>
                ))}
              </ul>

              <button
                onClick={unirPDFs}
                disabled={processando || arquivos.length < 2}
                className="mt-6 w-full rounded-xl bg-purple-600 py-3 font-semibold text-white hover:bg-purple-700 disabled:opacity-50"
              >
                {processando ? "Unindo PDFs..." : "Unir arquivos"}
              </button>
            </div>
          )}

          {resultado && (
            <div className="mt-6 rounded-xl bg-purple-50 p-5 text-center">
              <h2 className="font-bold text-purple-800">
                PDFs unidos com sucesso!
              </h2>

              <button
                onClick={baixarPDF}
                className="mt-4 w-full rounded-xl bg-purple-600 py-3 font-semibold text-white hover:bg-purple-700"
              >
                Baixar PDF unido
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}