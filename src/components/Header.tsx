import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

type HeaderProps = {
  whatsapp: string
}

export default function Header({ whatsapp }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div className="bg-[#665044] px-4 py-2.5 text-center text-[10px] font-semibold uppercase tracking-[.2em] text-[#f8f5ef] sm:text-[11px]">
        Feito com carinho, fresquinho para a sua data <span className="mx-2 text-[#d9bfa9]">✳</span> Curitiba e região
      </div>
      <header className="relative z-20 mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-14">
        <a href="#inicio" aria-label="Lu Cake — voltar ao início" className="block w-[74px] sm:w-[86px]">
          <img src="/headerlogo.webp" alt="Lu Cake — bolos caseiros" className="h-auto w-full object-contain" />
        </a>
        <nav className="hidden items-center gap-9 text-[12px] font-medium text-[#665b52] md:flex">
          <a className="transition hover:text-[#a4775e]" href="#sobre">A Lu Cake</a>
          <a className="transition hover:text-[#a4775e]" href="#galeria">Galeria</a>
          <a className="transition hover:text-[#a4775e]" href="#feito-com-carinho">Nosso jeito</a>
          <a className="transition hover:text-[#a4775e]" href="#encomenda">Encomendas</a>
        </nav>
        <a href={whatsapp} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full bg-[#41352d] px-5 py-3 text-[11px] font-semibold text-white transition hover:bg-[#725849] sm:flex">
          Encomendar pelo WhatsApp <ArrowUpRight size={14} />
        </a>
        <button aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen(!menuOpen)} className="rounded-full p-2 text-[#41352d] sm:hidden">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        {menuOpen && (
          <nav className="absolute left-0 right-0 top-full flex flex-col gap-5 border-t border-[#e7dfd4] bg-[#f8f5ef] px-7 py-6 text-sm md:hidden">
            <a href="#sobre" onClick={closeMenu}>A Lu Cake</a>
            <a href="#galeria" onClick={closeMenu}>Galeria</a>
            <a href="#feito-com-carinho" onClick={closeMenu}>Nosso jeito</a>
            <a href="#encomenda" onClick={closeMenu}>Encomendas</a>
            <a href={whatsapp} target="_blank" rel="noreferrer" onClick={closeMenu}>Chamar no WhatsApp ↗</a>
          </nav>
        )}
      </header>
    </>
  )
}
