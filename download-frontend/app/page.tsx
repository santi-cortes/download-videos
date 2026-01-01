'use client';

import React from 'react';
import {
  HiDownload,
  HiMusicNote,
  HiVideoCamera,
  HiLink,
  HiClock,
  HiUser,
  HiExclamationCircle,
} from 'react-icons/hi';

import VideoDownloader from './components/VideoDownloader';

/* ──────────────────────────────── */
/* Types */
/* ──────────────────────────────── */

type IconType = React.ComponentType<{ className?: string }>;

type StatItem = {
  icon: IconType;
  value: string;
  label: string;
};

type FeatureItem = {
  icon: IconType;
  title: string;
  text: string;
};

/* ──────────────────────────────── */
/* Data */
/* ──────────────────────────────── */

const STATS: StatItem[] = [
  { icon: HiMusicNote, value: '320kbps', label: 'Audio' },
  { icon: HiVideoCamera, value: '1080p', label: 'Video' },
  { icon: HiClock, value: 'Rápido', label: 'Proceso' },
  { icon: HiDownload, value: 'Gratis', label: 'Sin límites' },
];

const FEATURES: FeatureItem[] = [
  {
    icon: HiLink,
    title: 'Múltiples plataformas',
    text: 'YouTube, Vimeo, SoundCloud y más.',
  },
  {
    icon: HiMusicNote,
    title: 'Varios formatos',
    text: 'MP3, MP4, WEBM, M4A.',
  },
  {
    icon: HiUser,
    title: 'Sin registro',
    text: 'Uso anónimo, sin cuentas.',
  },
];

/* ──────────────────────────────── */
/* Component */
/* ──────────────────────────────── */

export default function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-600 rounded-md">
              <HiDownload className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">StreamDownload</h1>
              <p className="text-xs text-gray-400">Descarga multimedia</p>
            </div>
          </div>

          <span className="text-xs px-3 py-1 border border-white/10 rounded-full text-gray-300">
            Beta
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 py-10">
        {/* Hero */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-semibold mb-3">
            Convierte videos a audio
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Descarga MP3 y MP4 desde YouTube y otras plataformas
            sin registro ni límites.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {STATS.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 p-4 bg-white/5 rounded-lg"
            >
              <Icon className="h-6 w-6 text-purple-400" />
              <div>
                <p className="font-semibold">{value}</p>
                <p className="text-xs text-gray-400">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Downloader */}
        <div className="mb-12 p-6 bg-white/5 rounded-xl">
          <VideoDownloader />
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="p-6 bg-white/5 rounded-xl"
            >
              <Icon className="h-6 w-6 text-purple-400 mb-3" />
              <h3 className="font-semibold mb-1">{title}</h3>
              <p className="text-sm text-gray-400">{text}</p>
            </div>
          ))}
        </div>

        {/* Warning */}
        <div className="p-5 bg-yellow-500/5 border border-yellow-500/20 rounded-lg">
          <div className="flex gap-3">
            <HiExclamationCircle className="h-5 w-5 text-yellow-400 mt-0.5" />
            <p className="text-sm text-gray-400">
              Usa este servicio solo para contenido propio o con permisos.
              Respeta los derechos de autor y los términos de cada plataforma.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-16">
        <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-500 flex flex-col md:flex-row justify-between">
          <span>© {new Date().getFullYear()} StreamDownload</span>
          <span>Código abierto · Uso educativo</span>
        </div>
      </footer>
    </div>
  );
}
