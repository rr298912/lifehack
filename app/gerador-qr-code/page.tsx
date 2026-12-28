
"use client";

import { useState } from "react";
import QRCode from "qrcode";

export default function GeradorQRCode() {
  const [texto, setTexto] = useState("");
  const [imagem, setImagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function gerarQRCode() {
    if (!texto.trim()) return;

    setCarregando(true);

    try {
      const resultado = await QRCode.toDataURL(texto.trim(), {
        width: 400,
        margin: 2,
        errorCorrectionLevel: "H",
        color: {
          dark: "#24164f",
          light: "#ffffff",
        },
      });

      setImagem(resultado);
    } catch {
      alert("Não foi possível gerar o QR Code.");
    } finally {
      setCarregando(false);
    }
  }

  function baixarQRCode() {
    if (!imagem) return;

    const link = document.createElement("a");
    link.href = imagem;
    link.download = "lifehack-qrcode.png";
    link.click();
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
            Ferramentas de geração
          </span>

          <h1 className="text-4xl md:text-5xl font-black mt-3">
            Gerador de QR Code
          </h1>

          <p className="text-gray-500 mt-4 text-lg">
            Transforme links e textos em códigos QR gratuitamente.
          </p>
        </div>

        <div className="bg-white border border-purple-100 rounded-3xl p-5 md:p-8 shadow-sm">
          <label className="block font-bold mb-4">
            Digite seu texto ou link
          </label>

          <textarea
            value={texto}
            onChange={(e) => {
              setTexto(e.target.value);
              setImagem("");
            }}
            placeholder="Cole um link ou escreva qualquer texto..."
            className="w-full h-36 resize-y rounded-2xl border border-purple-200 p-5 outline-none focus:ring-2 focus:ring-violet-400"
          />

          <button
            onClick={gerarQRCode}
            disabled={!texto.trim() || carregando}
            className="mt-5 w-full bg-violet-600 text-white px-6 py-4 rounded-xl font-bold hover:bg-violet-700 disabled:opacity-40"
          >
            {carregando ? "Gerando..." : "Gerar QR Code"}
          </button>

          {imagem && (
            <div className="mt-8 border border-purple-100 rounded-2xl p-6 text-center">
              <h2 className="font-bold text-xl mb-5">
                Seu QR Code está pronto!
              </h2>

              <img
                src={imagem}
                alt="QR Code gerado"
                className="w-64 h-64 mx-auto"
              />

              <button
                onClick={baixarQRCode}
                className="mt-6 bg-violet-600 text-white px-7 py-3 rounded-xl font-bold hover:bg-violet-700"
              >
                Baixar QR Code PNG
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
