"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, Copy, Check, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/charcoal-data";
import { trackGaEvent } from "@/components/GoogleAnalytics";

interface RfqFormState {
  fullNameAndTitle: string;
  companyName: string;
  email: string;
  commodity: "Arang Batok Kelapa" | "Kelapa" | "Kopra" | "Kombinasi";
  monthlyVolume: string;
  factoryLocation: string;
  notes: string;
}

const INITIAL_FORM: RfqFormState = {
  fullNameAndTitle: "",
  companyName: "",
  email: "",
  commodity: "Arang Batok Kelapa",
  monthlyVolume: "",
  factoryLocation: "",
  notes: "",
};

export function KontakFormClient() {
  const [form, setForm] = useState<RfqFormState>(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (
      !form.fullNameAndTitle.trim() ||
      !form.companyName.trim() ||
      !form.email.trim() ||
      !form.monthlyVolume.trim() ||
      !form.factoryLocation.trim()
    ) {
      setErrorMsg(
        "Mohon lengkapi nama PIC, nama pabrik/perusahaan, email, estimasi tonase, dan lokasi pabrik."
      );
      return;
    }

    const lines = [
      `PERMINTAAN PENAWARAN (RFQ) — ${COMPANY_INFO.name}`,
      `----------------------------------------`,
      `Nama & Jabatan   : ${form.fullNameAndTitle}`,
      `Pabrik/Perusahaan: ${form.companyName}`,
      `Email Perusahaan : ${form.email}`,
      `Komoditas        : ${form.commodity}`,
      `Estimasi / Bulan : ${form.monthlyVolume} Ton`,
      `Lokasi Pabrik    : ${form.factoryLocation}`,
      `Catatan / Sampel : ${form.notes || "-"}`,
    ];

    const summary = lines.join("\n");
    setSubmittedSummary(summary);
    trackGaEvent("rfq_submit", {
      commodity: form.commodity,
      monthly_volume: form.monthlyVolume,
    });

    const mailtoUrl = `${COMPANY_INFO.emailHref}?subject=${encodeURIComponent(
      `[RFQ ${form.commodity}] ${form.companyName} — ${form.monthlyVolume} Ton/Bln`
    )}&body=${encodeURIComponent(summary)}`;

    const link = document.createElement("a");
    link.href = mailtoUrl;
    link.click();
  };

  const handleCopy = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const mailtoFallback = submittedSummary
    ? `${COMPANY_INFO.emailHref}?subject=${encodeURIComponent(
        `[RFQ ${form.commodity}] ${form.companyName}`
      )}&body=${encodeURIComponent(submittedSummary)}`
    : COMPANY_INFO.emailHref;

  return (
    <div className="bg-white rounded-xl p-6 sm:p-8 shadow-sm border border-neutral-200/80">
      <div className="pb-5 border-b border-[#E5E7EB] flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight text-[#111518]">
          Formulir Permintaan Penawaran (RFQ)
        </h2>
        <span className="inline-flex items-center rounded-lg bg-[#F0F7F0] px-2.5 py-1 text-xs font-medium text-[#005E00]">
          Respon Pengadaan B2B
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {errorMsg && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="rfq-name"
              className="block text-sm font-medium text-[#111518]"
            >
              Nama Lengkap &amp; Jabatan{" "}
              <span className="text-[#007A00]">*</span>
            </label>
            <input
              id="rfq-name"
              type="text"
              required
              placeholder="Contoh: Hendra / Purchasing"
              value={form.fullNameAndTitle}
              onChange={(e) =>
                setForm({ ...form, fullNameAndTitle: e.target.value })
              }
              className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-[#F6F7F6]/60 px-3.5 py-2.5 text-sm text-[#111518] placeholder:text-neutral-400 focus:border-[#007A00] focus:ring-2 focus:ring-[#007A00]/20 focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="rfq-company"
              className="block text-sm font-medium text-[#111518]"
            >
              Nama Pabrik / Perusahaan{" "}
              <span className="text-[#007A00]">*</span>
            </label>
            <input
              id="rfq-company"
              type="text"
              required
              placeholder="PT / CV Nama Perusahaan"
              value={form.companyName}
              onChange={(e) =>
                setForm({ ...form, companyName: e.target.value })
              }
              className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-[#F6F7F6]/60 px-3.5 py-2.5 text-sm text-[#111518] placeholder:text-neutral-400 focus:border-[#007A00] focus:ring-2 focus:ring-[#007A00]/20 focus:bg-white focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="rfq-email"
              className="block text-sm font-medium text-[#111518]"
            >
              Email Perusahaan <span className="text-[#007A00]">*</span>
            </label>
            <input
              id="rfq-email"
              type="email"
              required
              placeholder="procurement@pabrik.co.id"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-[#F6F7F6]/60 px-3.5 py-2.5 text-sm text-[#111518] placeholder:text-neutral-400 focus:border-[#007A00] focus:ring-2 focus:ring-[#007A00]/20 focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="rfq-commodity"
              className="block text-sm font-medium text-[#111518]"
            >
              Komoditas Dibutuhkan <span className="text-[#007A00]">*</span>
            </label>
            <select
              id="rfq-commodity"
              value={form.commodity}
              onChange={(e) =>
                setForm({
                  ...form,
                  commodity: e.target.value as RfqFormState["commodity"],
                })
              }
              className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-[#F6F7F6]/60 px-3.5 py-2.5 text-sm text-[#111518] focus:border-[#007A00] focus:ring-2 focus:ring-[#007A00]/20 focus:bg-white focus:outline-none transition-colors"
            >
              <option value="Arang Batok Kelapa">Arang Batok Kelapa</option>
              <option value="Kelapa">Kelapa</option>
              <option value="Kopra">Kopra</option>
              <option value="Kombinasi">Kombinasi Komoditas</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="rfq-volume"
              className="block text-sm font-medium text-[#111518]"
            >
              Estimasi Kebutuhan (Ton / Bulan){" "}
              <span className="text-[#007A00]">*</span>
            </label>
            <input
              id="rfq-volume"
              type="number"
              min={1}
              required
              placeholder="Contoh: 50"
              value={form.monthlyVolume}
              onChange={(e) =>
                setForm({ ...form, monthlyVolume: e.target.value })
              }
              className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-[#F6F7F6]/60 px-3.5 py-2.5 text-sm text-[#111518] placeholder:text-neutral-400 focus:border-[#007A00] focus:ring-2 focus:ring-[#007A00]/20 focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="rfq-location"
              className="block text-sm font-medium text-[#111518]"
            >
              Lokasi Pabrik <span className="text-[#007A00]">*</span>
            </label>
            <input
              id="rfq-location"
              type="text"
              required
              placeholder="Contoh: KIMA Makassar / Maros / Sulawesi Selatan"
              value={form.factoryLocation}
              onChange={(e) =>
                setForm({ ...form, factoryLocation: e.target.value })
              }
              className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-[#F6F7F6]/60 px-3.5 py-2.5 text-sm text-[#111518] placeholder:text-neutral-400 focus:border-[#007A00] focus:ring-2 focus:ring-[#007A00]/20 focus:bg-white focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="rfq-notes"
            className="block text-sm font-medium text-[#111518]"
          >
            Catatan Spesifikasi / Permintaan Sampel
          </label>
          <textarea
            id="rfq-notes"
            rows={3}
            placeholder="Contoh: Kadar air maks. 8%, ukuran mesh 4x8, kemasan jumbo bag, perlu sampel fisik 2 kg."
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-[#F6F7F6]/60 px-3.5 py-2.5 text-sm text-[#111518] placeholder:text-neutral-400 focus:border-[#007A00] focus:ring-2 focus:ring-[#007A00]/20 focus:bg-white focus:outline-none transition-colors"
          />
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-[#007A00] hover:bg-[#005E00] text-white px-6 py-3 text-sm font-semibold transition-colors shadow-sm cursor-pointer"
          >
            <Send className="h-4 w-4" strokeWidth={1.75} />
            Kirim ke {COMPANY_INFO.emailDisplay}
          </button>
          <span className="text-xs text-[#4B5563]">
            Membuka aplikasi email Anda menuju {COMPANY_INFO.emailDisplay}.
          </span>
        </div>
      </form>

      {submittedSummary && (
        <div
          role="status"
          className="mt-8 rounded-xl border border-[#E5E7EB] bg-[#F0F7F0]/70 p-6"
        >
          <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E5E7EB]">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#005E00]">
              <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span>Ringkasan RFQ Siap Dikirim</span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] hover:text-[#007A00] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#007A00]" />
                  Tersalin
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Salin Teks
                </>
              )}
            </button>
          </div>

          <pre className="mt-4 whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#111518]">
            {submittedSummary}
          </pre>

          <div className="mt-5 flex flex-wrap gap-3 pt-4 border-t border-[#E5E7EB]">
            <a
              href={mailtoFallback}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#007A00] hover:bg-[#005E00] text-white px-4 py-2.5 text-xs font-semibold transition-colors"
            >
              Buka Email ({COMPANY_INFO.emailDisplay})
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
