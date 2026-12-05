type FooterProps = {
  whatsapp: string
}

export default function Footer({ whatsapp }: FooterProps) {
  return (
    <footer className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-6 py-7 text-center sm:flex-row sm:px-14 sm:text-left">
      <a href="#inicio" aria-label="Lu Cake — voltar ao início" className="block w-[74px]">
        <img src="/headerlogo.webp" alt="Lu Cake" className="h-auto w-full object-contain" />
      </a>
      <p className="text-[10px] text-[#8b7d71]">
        Bolos caseiros feitos à mão, fatia por fatia. <span className="mx-1">©</span> 2026 Lu Cake
      </p>
      <a className="text-[10px] font-medium text-[#76675a] hover:text-[#a4775e]" href={whatsapp} target="_blank" rel="noreferrer">
        Curitiba e região ↗
      </a>
    </footer>
  )
}
