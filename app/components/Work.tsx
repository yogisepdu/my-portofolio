"use client";

import { useState } from "react";
import Image from "next/image";

export default function Work() {
  const projects = [
    {
      img: "./work-1.jpg",
      title: "Sistem Deteksi Penyakit Pada Daun Kelapa Sawit",
      cat: "Membangun antarmuka web responsif dengan fitur unggah gambar, menampilkan hasil prediksi berbasis AI, serta membuat RESTful API Laravel yang berkomunikasi dengan model Machine Learning pada HuggingFace. Sistem ini memungkinkan pengguna mendapatkan diagnosa penyakit pada daun kelapa sawit secara cepat dan akurat. Integrasi dilakukan end-to-end, mulai dari frontend, backend, hingga model AI.",
      github:
        "https://github.com/wahyureinaldyxo/Sistem-Deteksi-Penyakit-dan-kelainan-pada-Daun-Pohon-Kelapa-Sawit",
    },
    {
      img: "./work-2.jpg",
      title:
        "Sistem Informasi Rekognisi Pembelajaran Lampau Berbasis Website Politeknik Kampar",
      cat: "Pembuatan sistem pendaftaran mahasiswa baru jalur RPL menggunakan Laravel dengan fitur pemrosesan dokumen, validasi berkas, panel admin, dan sistem informasi peserta. Sistem ini mempermudah proses rekognisi pembelajaran lampau sesuai standar Politeknik Kampar.",
      github: "https://github.com/yogisepdu/SI-RPL",
    },
    {
      img: "./work-3.jpg",
      title: "Pembuatan Ular Tangga Sehat",
      cat: "Game edukasi interaktif berbasis Android menggunakan Unity. Dikembangkan dengan asset custom, board system, dan sistem dadu digital. Fokus pada edukasi kesehatan dengan mekanik permainan yang mudah dipahami.",
      github:
        "https://github.com/your-repo-3https://github.com/yogisepdu/Ular-Tangga-Sehat",
    },
    {
      img: "./work-4.jpg",
      title: "Game Tetris Polkam",
      cat: "Game Tetris dengan tema Politeknik Kampar yang dibangun menggunakan Unity Engine. Menggunakan sistem grid, collision detection custom, serta efek visual sederhana agar permainan terasa menarik.",
      github: "https://www.youtube.com/watch?v=kLiqdXGYYfk",
    },
    {
      img: "./work-6.jpg",
      title: "E-Learning Kampus API",
      cat: "REST API menggunakan Laravel 12 + Sanctum untuk sistem e-learning kampus, menyediakan endpoint mahasiswa, dosen, mata kuliah, forum diskusi, pengumpulan tugas, dan laporan akademik. Dirancang modular, aman, dan scalable.",
      github: "https://github.com/yogisepdu/e-learning-api",
    },
    {
      img: "./work-6.jpg",
      title: "HTTP API Go - Classes & Tasks",
      cat: "REST API sederhana berbasis Golang menggunakan net/http untuk mengelola data kelas dan tugas. Menggunakan in-memory storage dan struktur CRUD yang clean & optimal. Cocok sebagai fondasi microservice berbasis Go.",
      github: "https://github.com/yogisepdu/go-api",
    },
    {
      img: "./work-7.png",
      title: "MAP-PERSONIL PTPN 4",
      cat: "Aplikasi full-stack berbasis Laravel 12 untuk mengelola data seluruh karyawan PTPN 4 Regional 3. Menggunakan Filament sebagai admin panel dan Tailwind CSS untuk antarmuka yang responsif dan modern. Fitur CRUD lengkap memudahkan pencatatan, pembaruan, dan pengelolaan data personil. Cocok dijadikan fondasi sistem manajemen karyawan berbasis web.",
      github: "https://github.com/yogisepdu/map-personil",
    },
    {
      img: "./work-8.png",
      title: "Platform My-Course",
      cat: "Platform e-learning berbasis Laravel 12 ini memberikan solusi lengkap untuk pengelolaan kursus online. Pengguna dapat membuat materi pembelajaran, mengatur jadwal kursus, menambahkan kuis dan penilaian, serta memantau kemajuan peserta. Website ini dirancang responsif dan mudah digunakan, memberikan pengalaman belajar yang interaktif dan efisien bagi pengajar maupun siswa.",
      github: "https://github.com/yogisepdu/my-course",
    },
  ];

  // TRACK READMORE PER CARD
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  // STATE UNTUK SHOW MORE
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  const toggleExpand = (index: number) => {
    setExpanded((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section id="project" className="py-24 max-w-6xl mx-auto px-4">
      <h2 className="text-center text-lg text-gray-600 dark:text-gray-300">
        My portfolio
      </h2>

      <h1 className="text-center text-3xl md:text-4xl font-bold mb-14">
        My Latest Projects
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {visibleProjects.map((p, i) => {
          const isOpen = expanded[i];
          const shortText = p.cat.slice(0, 120) + "...";

          return (
            <div
              key={`${p.title}-${i}`}
              className="group relative rounded-2xl overflow-hidden bg-white/10 dark:bg-white/5 backdrop-blur-lg border border-white/20 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-pink-500/40 via-purple-500/40 to-blue-500/40 blur-xl pointer-events-none" />

              <div className="overflow-hidden">
                <Image
                  src={p.img}
                  width={500}
                  height={350}
                  alt={p.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* CONTENT */}
              <div className="p-5 relative z-10">
                <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm text-justify leading-relaxed">
                  {isOpen ? p.cat : shortText}
                </p>

                {/* EXPANDED AREA */}
                {isOpen && (
                  <div className="mt-4">
                    <a
                      href={p.github}
                      target="_blank"
                      className="
                        inline-flex items-center gap-2 px-4 py-2 
                        rounded-full border border-gray-300 dark:border-gray-600
                        text-sm font-medium
                        transition-all duration-300
                        hover:bg-black hover:text-white 
                        dark:hover:bg-white dark:hover:text-black
                      "
                    >
                      {/* GitHub SVG */}
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-5 h-5"
                      >
                        <path
                          fillRule="evenodd"
                          d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.68.5.1.68-.22.68-.48
                      0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.12-1.5-1.12-1.5-.91-.64.07-.63.07-.63
                      1 .07 1.53 1.05 1.53 1.05.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07
                      0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 
                      1.71.12 2.51.36 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.21 2.45.1 2.71.64.72 1.02 1.63 1.02 2.75 
                      0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .26.18.58.69.48A10.06 
                      10.06 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"
                        />
                      </svg>
                      View on GitHub
                    </a>
                  </div>
                )}

                {/* TOGGLE BUTTON */}
                <button
                  onClick={() => toggleExpand(i)}
                  className="group mt-4 text-sm font-medium text-blue-600 dark:text-blue-400 relative inline-flex items-center gap-1 transition-all duration-300"
                >
                  {isOpen ? "Show less" : "Read more"}
                  <span
                    className={`inline-block transition-transform duration-300 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  >
                    ▼
                  </span>
                  <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-blue-500 dark:bg-blue-400 transition-all duration-300 group-hover:w-full rounded-full"></span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Show more button */}
      <div className="text-center mt-14">
        <button
          onClick={() => setShowAll(!showAll)}
          className="relative px-10 py-3 rounded-full text-sm font-medium backdrop-blur-xl bg-white/5 dark:bg-white/5 border border-white/20 dark:border-white/10 shadow-lg shadow-black/5 transition-all duration-500 group hover:-translate-y-1 hover:shadow-2xl hover:shadow-pink-500/20"
        >
          {/* AURORA GRADIENT FLOW */}
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500/30 via-purple-500/30 to-blue-500/30 opacity-0 group-hover:opacity-100 blur-2xl transition-all duration-700 group-hover:scale-110"></span>

          {/* INNER SHINE PULSE */}
          <span className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-20 transition-all duration-700"></span>

          {/* TEXT */}
          <span className="relative z-10 flex items-center gap-2 font-medium">
            {showAll ? "Show less" : "Show more"}

            {/* ARROW ANIMATION */}
            <span
              className={`inline-block transition-all duration-500 transform ${
                showAll ? "rotate-180 translate-y-0.5" : "rotate-0"
              }`}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                className="transition-all duration-500"
              >
                <path
                  d="M6 9l6 6 6-6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </span>
        </button>
      </div>
    </section>
  );
}
