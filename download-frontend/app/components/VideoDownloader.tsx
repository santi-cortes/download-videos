'use client';

import React, { useState } from 'react';
import {
  HiDownload,
  HiMusicNote,
  HiVideoCamera,
  HiLink,
  HiClock,
  HiUser,
  HiCheckCircle,
  HiXCircle,
} from 'react-icons/hi';

/* ──────────────────────────────── */
/* Types */
/* ──────────────────────────────── */

interface VideoInfo {
  title: string;
  duration: string;
  author: string;
  thumbnail: string;
}

/* 🔧 cambia esto en producción */
const API_URL = 'https://proudly-rice-petite-remain.trycloudflare.com';

export default function VideoDownloader() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [format, setFormat] = useState<'mp3' | 'mp4'>('mp3');

  /* ──────────────────────────────── */
  /* Extract info (mock) */
  /* ──────────────────────────────── */

  const extractVideoInfo = async () => {
    if (!url.trim()) {
      setError('Ingresa una URL válida');
      return;
    }

    const urlPattern =
      /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be|vimeo\.com|soundcloud\.com)\//;

    if (!urlPattern.test(url)) {
      setError('Solo YouTube, Vimeo y SoundCloud');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');
    setVideoInfo(null);

    try {
      // 🔧 mock visual (luego puedes conectarlo a /info)
      await new Promise((r) => setTimeout(r, 800));

      setVideoInfo({
        title: 'Video detectado',
        duration: '—',
        author: 'yt-dlp',
        thumbnail:
          'https://images.unsplash.com/photo-1611605698335-8b1569810432?w=800',
      });

      setSuccess('Video detectado correctamente');
    } catch {
      setError('Error al obtener información');
    } finally {
      setLoading(false);
    }
  };

  /* ──────────────────────────────── */
  /* Download */
  /* ──────────────────────────────── */

  const handleDownload = () => {
    if (!videoInfo || !url) return;

    setDownloading(true);
    setError('');
    setSuccess('');

    const downloadUrl = `${API_URL}/download?url=${encodeURIComponent(
      url
    )}&format=${format}`;

    // 🔥 descarga nativa
    window.location.href = downloadUrl;

    setTimeout(() => {
      setDownloading(false);
      setSuccess(`Descarga ${format.toUpperCase()} iniciada`);
    }, 500);
  };

  return (
    <div className="space-y-6">
      {/* URL input */}
      <div className="p-6 bg-white/5 rounded-xl">
        <div className="flex items-center gap-2 mb-4">
          <HiLink className="h-5 w-5 text-purple-400" />
          <h2 className="font-semibold">Pega la URL</h2>
        </div>

        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://youtube.com/watch?v=..."
            className="flex-1 px-4 py-3 bg-black border border-white/10 rounded-lg text-sm focus:outline-none"
          />

          <button
            onClick={extractVideoInfo}
            disabled={loading}
            className="px-6 py-3 bg-purple-600 rounded-lg font-medium disabled:opacity-50"
          >
            {loading ? 'Procesando…' : 'Obtener'}
          </button>
        </div>
      </div>

      {/* Messages */}
      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-300">
          <HiXCircle className="h-4 w-4" />
          {error}
        </div>
      )}

      {success && (
        <div className="flex items-center gap-2 p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-sm text-green-300">
          <HiCheckCircle className="h-4 w-4" />
          {success}
        </div>
      )}

      {/* Video info */}
      {videoInfo && (
        <div className="p-6 bg-white/5 rounded-xl space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <img
              src={videoInfo.thumbnail}
              alt={videoInfo.title}
              className="rounded-lg aspect-video object-cover"
            />

            <div className="md:col-span-2 space-y-4">
              <div>
                <h3 className="font-semibold text-lg">
                  {videoInfo.title}
                </h3>

                <div className="flex gap-4 text-sm text-gray-400 mt-1">
                  <span className="flex items-center gap-1">
                    <HiUser className="h-4 w-4" />
                    {videoInfo.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <HiClock className="h-4 w-4" />
                    {videoInfo.duration}
                  </span>
                </div>
              </div>

              {/* Format */}
              <div className="flex gap-2">
                {(['mp3', 'mp4'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFormat(f)}
                    className={`px-4 py-2 rounded-lg border text-sm ${
                      format === f
                        ? 'border-purple-500 text-purple-300'
                        : 'border-white/10 text-gray-300'
                    }`}
                  >
                    {f === 'mp3' ? (
                      <HiMusicNote className="inline h-4 w-4 mr-1" />
                    ) : (
                      <HiVideoCamera className="inline h-4 w-4 mr-1" />
                    )}
                    {f.toUpperCase()}
                  </button>
                ))}
              </div>

              <button
                onClick={handleDownload}
                disabled={downloading}
                className="w-full py-3 bg-purple-600 rounded-lg font-semibold disabled:opacity-50"
              >
                {downloading ? (
                  'Descargando…'
                ) : (
                  <>
                    <HiDownload className="inline h-5 w-5 mr-2" />
                    Descargar {format.toUpperCase()}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
