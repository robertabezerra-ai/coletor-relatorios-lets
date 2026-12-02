"use client";

import { useState, type InputHTMLAttributes } from "react";

// "2.031" e "2,031" (milhar) → 2031; "12,5" → 12.5; "1.234,56" e "1,234.56" → 1234.56.
// Um único separador seguido de exatamente 3 dígitos, com 1–3 dígitos antes
// (e sem começar com zero), é milhar: quem digita "2.031" quer dois mil e trinta e um.
export function lerNumeroDigitado(texto: string): number | null {
  const limpo = texto.trim().replace(/\s/g, "");
  if (limpo === "" || limpo === "-") return null;

  const negativo = limpo.startsWith("-");
  const corpo = limpo.replace(/[^0-9.,]/g, "");
  if (corpo === "") return null;

  const ultimaVirgula = corpo.lastIndexOf(",");
  const ultimoPonto = corpo.lastIndexOf(".");
  const ultimoSeparador = Math.max(ultimaVirgula, ultimoPonto);

  let normalizado: string;
  if (ultimoSeparador === -1) {
    normalizado = corpo;
  } else {
    const separador = corpo[ultimoSeparador];
    const quantidade = corpo.split(separador).length - 1;
    const depois = corpo.slice(ultimoSeparador + 1);
    const antes = corpo.slice(0, ultimoSeparador);
    const outroSeparador = separador === "," ? "." : ",";
    const temOutro = corpo.includes(outroSeparador);

    const ehMilhar =
      quantidade > 1 ||
      (!temOutro && depois.length === 3 && /^[1-9]\d{0,2}$/.test(antes));

    normalizado = ehMilhar
      ? corpo.replace(/[.,]/g, "")
      : `${antes.replace(/[.,]/g, "")}.${depois}`;
  }

  const numero = Number(normalizado);
  if (!Number.isFinite(numero)) return null;
  return negativo ? -numero : numero;
}

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "type"> & {
  valor: number | null | undefined;
  onChange: (valor: number | null) => void;
};

export function InputNumeroBR({ valor, onChange, ...resto }: Props) {
  const [texto, setTexto] = useState<string>(
    valor === null || valor === undefined ? "" : String(valor).replace(".", ","),
  );
  const [ultimoEmitido, setUltimoEmitido] = useState<number | null>(valor ?? null);

  // Valor mudou por fora (outro dispositivo, rascunho carregado): acompanha.
  if ((valor ?? null) !== ultimoEmitido) {
    setUltimoEmitido(valor ?? null);
    setTexto(valor === null || valor === undefined ? "" : String(valor).replace(".", ","));
  }

  return (
    <input
      {...resto}
      type="text"
      inputMode="decimal"
      value={texto}
      onChange={(event) => {
        const digitado = event.target.value;
        setTexto(digitado);
        const numero = lerNumeroDigitado(digitado);
        setUltimoEmitido(numero);
        onChange(numero);
      }}
    />
  );
}
