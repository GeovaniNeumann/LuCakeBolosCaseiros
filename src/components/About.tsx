export default function About() {
  return (
    <section id="sobre" className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-20 md:px-14 md:py-28">
      <div className="relative mx-auto w-full max-w-[480px]">
        <div className="aspect-[4/5] overflow-hidden rounded-t-[48%] bg-[#e4d6c7]">
          <img className="h-full w-full object-cover" src="/hero-1.webp" alt="Bolo decorado à mão para uma ocasião especial" />
        </div>
        <div className="absolute -bottom-5 -right-2 rounded-full border border-[#cbb9a6] bg-[#f8f5ef] px-5 py-4 text-center sm:-right-5">
          <span className="serif text-[22px] italic text-[#a4775e]">com carinho,</span>
          <br />
          <span className="text-[10px] font-semibold uppercase tracking-[.17em] text-[#68584a]">Lu</span>
        </div>
      </div>
      <div className="max-w-[480px] md:py-8">
        <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.22em] text-[#a4775e]">Uma história que começa em casa</p>
        <h2 className="serif text-[clamp(2.6rem,5vw,4.5rem)] leading-[1.04] tracking-[-.04em] text-[#3b3028]">
          Da minha cozinha<br />para a <em className="text-[#a4775e]">sua mesa.</em>
        </h2>
        <p className="mt-7 text-[14px] leading-7 text-[#75695e]">
          A Lu Cake nasceu da vontade de transformar a cozinha de casa em um lugar de encomendas especiais. Aqui, cada bolo é preparado um a um — com calma, ingredientes escolhidos e aquele cuidado gostoso de fazer para quem a gente ama.
        </p>
        <blockquote className="serif mt-7 border-l border-[#b38d73] pl-5 text-[20px] italic leading-8 text-[#665044]">
          “Cada bolo sai da minha cozinha como se fosse para a minha própria festa.”
        </blockquote>
        <p className="mt-4 text-[10px] font-semibold uppercase tracking-[.18em] text-[#a4775e]">— Lu, confeiteira</p>
      </div>
    </section>
  )
}
