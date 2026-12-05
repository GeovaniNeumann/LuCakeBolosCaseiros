import { useState } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'

type CakePhoto = {
  src: string
  title: string
  category: 'Bolos caseiros' | 'Mini bolos' | 'Bolos especiais' | 'Natal' | 'Encomendas'
  description: string
}

const photos: CakePhoto[] = [
  
  { src: '/galeria/bolo-maracuja.webp', title: 'Maracujá', category: 'Bolos caseiros', description: 'Bolo caseiro com cobertura de maracujá.' },
  { src: '/galeria/bolo-farofa.webp', title: 'Farofinha crocante', category: 'Bolos caseiros', description: 'Bolo com cobertura cremosa e farofinha.' },
  { src: '/galeria/bolo-chocolate.webp', title: 'Chocolate', category: 'Bolos caseiros', description: 'Bolo de chocolate com cobertura e granulado.' },
  { src: '/galeria/mini-bolo-cremoso.webp', title: 'Mini bolo cremoso', category: 'Mini bolos', description: 'Uma versão pequena, feita para adoçar o seu dia.' },
  { src: '/galeria/bolo-chocolate-caseiro.webp', title: 'Chocolate feito em casa', category: 'Bolos caseiros', description: 'Massa fofinha com cobertura generosa de chocolate.' },
  { src: '/galeria/bolo-goiabada.webp', title: 'Goiabada', category: 'Bolos caseiros', description: 'Bolo caseiro com uma camada de goiabada.' },
  { src: '/galeria/bolo-decorado.webp', title: 'Um bolo para celebrar', category: 'Bolos especiais', description: 'Decoração artesanal para uma ocasião especial.' },
  { src: '/galeria/bolo-maracuja-caseiro.webp', title: 'Maracujá cremoso', category: 'Bolos caseiros', description: 'Cobertura cremosa com o azedinho do maracujá.' },
  { src: '/galeria/bolo-morango-caseiro.webp', title: 'Morango com creme', category: 'Bolos especiais', description: 'Bolo com creme e morangos frescos.' },
  { src: '/galeria/bolo-pacoca.webp', title: 'Paçoca', category: 'Bolos caseiros', description: 'Bolo com cobertura cremosa de paçoca.' },
]

const filters = ['Todos', 'Bolos caseiros', 'Mini bolos', 'Bolos especiais', 'Natal', 'Encomendas'] as const
type Filter = (typeof filters)[number]

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>('Todos')
  const [selected, setSelected] = useState<number | null>(null)
  const visiblePhotos = photos
    .map((photo, index) => ({ ...photo, originalIndex: index }))
    .filter((photo) => filter === 'Todos' || photo.category === filter)

  function movePhoto(direction: number) {
    if (selected === null) return
    setSelected((selected + direction + photos.length) % photos.length)
  }

  return (
    <section id="galeria" className="bg-[#f8f5ef] px-6 py-20 md:px-14 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-9 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[.22em] text-[#a4775e]">Um pouquinho do que sai da nossa cozinha</p>
            <h2 className="serif text-[clamp(2.7rem,5vw,4.5rem)] leading-none tracking-[-.04em] text-[#3b3028]">Feitos para olhar.<br /><em className="text-[#a4775e]">Difíceis de esquecer.</em></h2>
          </div>
          <p className="max-w-[300px] text-[13px] leading-6 text-[#75695e]">Cada bolo tem seu jeitinho. Encontre aqui uma ideia para a sua próxima encomenda.</p>
        </div>

        <div className="mb-7 flex flex-wrap gap-2" aria-label="Filtrar fotos da galeria">
          {filters.map((item) => (
            <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item}
              className={`rounded-full border px-4 py-2 text-[11px] transition ${filter === item ? 'border-[#57453a] bg-[#57453a] text-white' : 'border-[#ded4c8] text-[#716257] hover:border-[#a4775e]'}`}>
              {item}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {visiblePhotos.map((photo) => (
            <button key={photo.src} type="button" onClick={() => setSelected(photo.originalIndex)} aria-label={`Ampliar foto: ${photo.title}`} className="group text-left">
              <span className="relative block aspect-[4/4.5] overflow-hidden rounded-sm bg-[#e6ddd2]">
                <img src={photo.src} alt={photo.description} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70" />
                <span className="absolute bottom-3 left-3 right-3 text-white"><span className="block text-[8px] font-semibold uppercase tracking-[.18em] text-white/80">{photo.category}</span><span className="serif mt-1 block text-[16px] sm:text-[19px]">{photo.title}</span></span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {selected !== null && (
        <div role="dialog" aria-modal="true" aria-label={photos[selected].title} onClick={() => setSelected(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-[#231c18]/90 p-4 backdrop-blur-sm">
          <button type="button" aria-label="Fechar imagem" onClick={() => setSelected(null)} className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"><X size={21} /></button>
          <button type="button" aria-label="Foto anterior" onClick={(event) => { event.stopPropagation(); movePhoto(-1) }} className="absolute left-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:left-8"><ArrowLeft size={20} /></button>
          <figure onClick={(event) => event.stopPropagation()} className="max-h-[90vh] max-w-[min(80vw,900px)] text-center">
            <img src={photos[selected].src} alt={photos[selected].description} className="mx-auto max-h-[78vh] max-w-full object-contain" />
            <figcaption className="mt-4 text-white"><span className="serif text-xl">{photos[selected].title}</span><span className="ml-3 text-[10px] uppercase tracking-[.15em] text-white/65">{photos[selected].category}</span></figcaption>
          </figure>
          <button type="button" aria-label="Próxima foto" onClick={(event) => { event.stopPropagation(); movePhoto(1) }} className="absolute right-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:right-8"><ArrowRight size={20} /></button>
        </div>
      )}
    </section>
  )
}
