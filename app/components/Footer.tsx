export default function Footer() {
  return (
    <footer className="py-10 bg-white dark:bg-gray-900 border-t border-gray-300 dark:border-gray-700">
      <div className="max-w-5xl mx-auto px-4 text-center">
        {/* Name */}
        <h2 className="text-xl font-semibold text-black dark:text-white">
          Yogi Sepdu Dehiya
        </h2>

        {/* Subtitle */}
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Fullstack Web Developer • Next.js • Typescript
        </p>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-6">
          {/* GitHub */}
          <a
            href="https://github.com/yogisepdu"
            target="_blank"
            className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white text-2xl transition"
          >
            <i className="ri-github-fill"></i>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/yogisepdudehiya/"
            target="_blank"
            className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white text-2xl transition"
          >
            <i className="ri-linkedin-box-fill"></i>
          </a>

          {/* Facebook */}
          <a
            href="https://facebook.com/yogi.andeskab"
            target="_blank"
            className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white text-2xl transition"
          >
            <i className="ri-facebook-circle-fill"></i>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/yosepp.2709/?igsh=dXc4MW1hNjU3NTk0"
            target="_blank"
            className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white text-2xl transition"
          >
            <i className="ri-instagram-line"></i>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/6282252992668"
            target="_blank"
            className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white text-2xl transition"
          >
            <i className="ri-whatsapp-line"></i>
          </a>

          {/* Email */}
          <a
            href="mailto:yogisepdu@gmail.com"
            className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white text-2xl transition"
          >
            <i className="ri-mail-line"></i>
          </a>
        </div>

        {/* Copyright */}
        <p className="text-gray-600 dark:text-gray-400 text-sm mt-6">
          © {new Date().getFullYear()} Yogi Sepdu. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
