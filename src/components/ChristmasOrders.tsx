import { ArrowUpRight, MessageCircle } from 'lucide-react'

type ChristmasOrdersProps = {
  whatsapp: string
}

const christmasImages = [
  {
    src: '/pedidos-natal/6.webp',
    alt: 'Capa do cardápio especial de Natal da Lu Cake',
    title: 'Cardápio especial de Natal',
  },
  {
    src: '/pedidos-natal/7.webp',
    alt: 'Chocotones especiais com cobertura e recheio',
    title: 'Chocotones especiais',
  },
  {
    src: '/pedidos-natal/8.webp',
    alt: 'Panetone e chocotone tradicionais com cobertura',
    title: 'Panetones e chocotones tradicionais',
  },
  {
    src: '/pedidos-natal/9.webp',
    alt: 'Mini panetones e mini chocotones gourmet trufados',
    title: 'Minis gourmet trufados',
  },
  {
    src: '/pedidos-natal/10.webp',
    alt: 'Mini panetone e mini chocotone tradicionais',
    title: 'Mini panetones e chocotones',
  },
  {
    src: '/pedidos-natal/11.webp',
    alt: 'Cardápio de chocotones Red Velvet',
    title: 'Red Velvet',
  },
  {
    src: '/pedidos-natal/12.webp',
    alt: 'Informações de encomenda para o Natal',
    title: 'Informações de encomenda',
  },
]

export default function ChristmasOrders({ whatsapp }: ChristmasOrdersProps) {
  return (
    <section
      id="pedidos-de-natal"
      className="bg-[#f5e9e3] px-6 py-20 md:px-14 md:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto mb-10 max-w-[650px] text-center">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[.22em] text-[#9a3d38]">
            Feito para deixar seu Natal mais doce
          </p>

          <h2 className="serif text-[clamp(2.8rem,5vw,4.8rem)] leading-none tracking-[-.04em] text-[#542c29]">
            Pedidos de <em className="text-[#a33e38]">Natal</em>
          </h2>

          <p className="mx-auto mt-5 max-w-[470px] text-[13px] leading-6 text-[#765e58]">
            Confira o cardápio especial da Lu Cake e escolha os sabores para
            celebrar com quem você ama.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {christmasImages.map((image) => (
            <figure
              key={image.src}
              className="overflow-hidden rounded-sm bg-[#fffaf6] p-3 shadow-sm"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="mx-auto h-auto max-h-[620px] w-full object-contain"
              />

              <figcaption className="px-2 pb-2 pt-4 text-center">
                <span className="serif text-[18px] text-[#542c29]">
                  {image.title}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-[#8f302d] px-6 py-4 text-[12px] font-semibold text-white transition hover:bg-[#702522]"
          >
            <MessageCircle size={16} />
            Fazer pedido pelo WhatsApp
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}