import { GithubIcon, LinkedinIcon, FacebookIcon, TwitterIcon } from "./icons"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-[#0a0f2c] border-t border-white/10 py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6 md:mb-8">
          <div className="text-xl md:text-2xl font-bold text-white text-center md:text-left">
            TECHHAILEY <span className="text-[#00ffff]">SOFTWARE</span>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-[#00ffff] transition-colors"
            >
              <LinkedinIcon className="w-5 md:w-6 h-5 md:h-6" />
            </Link>
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-[#00ffff] transition-colors"
            >
              <GithubIcon className="w-5 md:w-6 h-5 md:h-6" />
            </Link>
            <Link
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-[#00ffff] transition-colors"
            >
              <TwitterIcon className="w-5 md:w-6 h-5 md:h-6" />
            </Link>
            <Link
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-[#00ffff] transition-colors"
            >
              <FacebookIcon className="w-5 md:w-6 h-5 md:h-6" />
            </Link>
          </div>
        </div>

        <div className="pt-6 md:pt-8 border-t border-white/10 text-center text-white/60 text-xs md:text-sm">
          <p>© 2025 TECHHAILEY SOFTWARE. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
