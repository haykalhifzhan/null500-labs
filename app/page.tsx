"use client";
import { useState } from "react";

type Platform = "instagram" | "tiktok" | "facebook";

export default function Home() {
  const [urls, setUrls] = useState({
    instagram: "",
    tiktok: "",
    facebook: "",
  });

  const [loading, setLoading] = useState<Platform | null>(null);
  const [results, setResults] = useState<any>({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<Platform | null>(null);

  const handleDownload = async (platform: Platform) => {
    const url = urls[platform];
    if (!url) return;

    setLoading(platform);
    setError("");
    setSuccess(null);

    try {
      const res = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, platform }),
      });

      const data = await res.json();
      setLoading(null);

      if (!data.success) {
        setError(data.message);
        return;
      }

      setResults((prev: any) => ({
        ...prev,
        [platform]: data.downloadUrl,
      }));

      setSuccess(platform);
      setTimeout(() => setSuccess(null), 2000);

    } catch {
      setLoading(null);
      setError("Terjadi kesalahan server");
    }
  };

  const Icon = ({ platform }: { platform: Platform }) => {
    const base = "w-5 h-5 text-white/70";
    if (platform === "instagram")
      return (
        <svg className={base} fill="currentColor" viewBox="0 0 24 24">
          <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3h10zm-5 3a5 5 0 100 10 5 5 0 000-10zm0 2.2A2.8 2.8 0 1112 14a2.8 2.8 0 010-5.6zM18 6.5a1 1 0 100 2 1 1 0 000-2z"/>
        </svg>
      );
    if (platform === "tiktok")
      return (
        <svg className={base} fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 2h2.5a4.5 4.5 0 004.5 4.5V9a7 7 0 01-4.5-1.6v7.4a6.5 6.5 0 11-6.5-6.5v2.5a4 4 0 104 4V2z"/>
        </svg>
      );
    return (
      <svg className={base} fill="currentColor" viewBox="0 0 24 24">
        <path d="M22 12a10 10 0 10-11.5 9.9v-7H8v-3h2.5V9.5a3.5 3.5 0 013.7-3.8h2.3v3h-1.7c-.9 0-1.3.6-1.3 1.3V12H17l-.5 3h-2.7v7A10 10 0 0022 12z"/>
      </svg>
    );
  };

  const Card = ({
    title,
    platform,
    accent,
  }: {
    title: string;
    platform: Platform;
    accent: string;
  }) => (
    <div
      className="
        relative
        bg-white/[0.04]
        backdrop-blur-xl
        border border-white/[0.08]
        rounded-[20px]
        p-8
        transition-all
        duration-500
        hover:-translate-y-2
        hover:shadow-[0_25px_80px_-20px_rgba(139,92,246,0.25)]
      "
    >
      <div className="flex items-center gap-3 mb-6">
        <Icon platform={platform} />
        <h3 className="text-white text-lg font-semibold tracking-wide">
          {title}
        </h3>
      </div>

      <input
        type="text"
        placeholder={`Paste link ${title}...`}
        value={urls[platform]}
        onChange={(e) =>
          setUrls({ ...urls, [platform]: e.target.value })
        }
        className="
          w-full
          px-4 py-4
          rounded-[14px]
          bg-white/[0.03]
          border border-white/[0.06]
          text-white
          placeholder:text-gray-400
          focus:outline-none
          focus:border-purple-500
          transition
        "
      />

      <button
        onClick={() => handleDownload(platform)}
        className={`
          w-full
          mt-5
          py-[14px]
          rounded-[14px]
          font-semibold
          text-white
          transition-all
          duration-300
          ${accent}
          ${loading === platform ? "opacity-70 animate-pulse" : ""}
        `}
      >
        {loading === platform
          ? "Processing..."
          : success === platform
          ? "✓ Ready"
          : "Download"}
      </button>

      {results[platform] && (
        <div className="mt-6">
          <video
            src={results[platform]}
            controls
            className="w-full rounded-[16px] shadow-md"
          />
          <a
            href={results[platform]}
            target="_blank"
            className="
              block
              mt-4
              text-center
              py-3
              rounded-[14px]
              bg-emerald-600
              hover:bg-emerald-500
              transition
              text-white
              font-medium
            "
          >
            Download File
          </a>
        </div>
      )}
    </div>
  );

  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* Deep Cinematic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1029] via-[#120f1d] to-[#190d2c]" />
      <div className="absolute -top-60 -left-60 w-[700px] h-[700px] bg-purple-600/20 blur-[160px] rounded-full" />
      <div className="absolute bottom-[-300px] right-[-200px] w-[800px] h-[800px] bg-pink-500/20 blur-[180px] rounded-full" />

      <div className="relative z-10 px-6 md:px-20 py-[120px]">

        {/* Hero */}
        <div className="text-center mb-28">
          <h1 className="
            text-[56px] md:text-[60px]
            font-bold
            tracking-tight
            leading-[1.1]
            bg-gradient-to-r
            from-white
            via-purple-300
            to-pink-400
            bg-clip-text
            text-transparent
          ">
            Null500 Lab
          </h1>

          <p className="mt-6 text-gray-400 max-w-xl mx-auto leading-relaxed text-lg">
            A premium multi-platform downloader designed with precision and elegance.
            Download media seamlessly from Instagram, TikTok, and Facebook.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <Card
            title="Instagram"
            platform="instagram"
            accent="bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90"
          />
          <Card
            title="TikTok"
            platform="tiktok"
            accent="bg-neutral-900 border border-white/10 hover:bg-neutral-800"
          />
          <Card
            title="Facebook"
            platform="facebook"
            accent="bg-blue-600 hover:bg-blue-500"
          />
        </div>

        {error && (
          <p className="text-red-400 text-center mt-10">{error}</p>
        )}

        <footer className="text-center text-gray-500 mt-32 text-sm">
          © 2026 null500.dev · All rights reserved.
        </footer>
      </div>
    </div>
  );
}