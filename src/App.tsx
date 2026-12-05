import {
  ArrowDown,
  ArrowRight,
  CakeSlice,
  Heart,
  MessageCircle,
  Sparkles,
} from 'lucide-react'

import About from './components/About'
import ChristmasOrders from './components/ChristmasOrders'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Header from './components/Header'

const whatsapp =
  'https://wa.me/554199893979?text=Ol%C3%A1%2C%20Lu!%20Vi%20o%20site%20e%20gostaria%20de%20fazer%20uma%20encomenda%20de%20bolo.%20%F0%9F%8E%82'

function App() {
  return (
    <main className="overflow-hidden">
      <Header whatsapp={whatsapp} />

      <section
        id="inicio"
        className="relative mx-auto grid max-w-[1440px] items-center gap-9 px-6 pb-16 pt-7 md:grid-cols-[.9fr_1.1fr] md:px-14 md:pb-24 md:pt-8 lg:gap-16"
      >
        <div className="relative z-10 order-2 pb-2 md:order-1 md:py-12 lg:pl-10">
          <div className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.23em] text-[#a4775e]">
            <span className="h-px w-8 bg-[#a4775e]" />
            Bolos caseiros, feitos com tempo
          </div>

          <h1 className="serif max-w-[610px] text-[clamp(3.25rem,7.4vw,6.8rem)] leading-[.99] tracking-[-.055em] text-[#3b3028]">
            Um pedacinho
            <br />
            de <em className="font-medium text-[#a4775e]">carinho</em> em
            <br />
            cada fatia.
          </h1>

          <p className="mt-7 max-w-[410px] text-[14px] leading-7 text-[#75695e] md:text-[15px]">
            Bolos caseiros e mini bolos feitos à mão, sob encomenda, para deixar
            os momentos simples com gosto de especiais.
          </p>

          <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-full bg-[#41352d] px-6 py-4 text-[12px] font-semibold text-white transition hover:bg-[#725849]"
            >
              Vamos combinar seu bolo
              <ArrowRight
                size={15}
                className="transition group-hover:translate-x-1"
              />
            </a>

            <a
              href="#sobre"
              className="flex items-center gap-2 text-[11px] font-medium text-[#766b61]"
            >
              Conheça a Lu <ArrowDown size={13} />
            </a>
          </div>

          <div className="mt-12 flex items-center gap-3 border-t border-[#e4dbcf] pt-5">
            <div className="flex -space-x-2">
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#f8f5ef] bg-[#e4d6c7] text-[#725849]">
                <Heart size={13} fill="currentColor" />
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#f8f5ef] bg-[#d4c2b0] text-[#725849]">
                <CakeSlice size={13} />
              </span>
            </div>

            <span className="text-[10px] leading-4 text-[#887b70]">
              Cada pedido é feito especialmente
              <br />
              para você e para a sua ocasião.
            </span>
          </div>
        </div>

        <div className="relative order-1 min-h-[360px] md:order-2 md:min-h-[590px]">
          <div className="absolute inset-0 overflow-hidden rounded-[46%_46%_5px_5px] bg-[#e5dbce]">
            <img
              className="h-full w-full object-cover"
              src="/hero-4.webp"
              alt="Bolo caseiro feito à mão pela Lu Cake"
            />
          </div>

          <div className="grain absolute -bottom-5 -left-5 grid h-[112px] w-[112px] place-items-center rounded-full bg-[#f0e8dc] text-center shadow-sm sm:h-[132px] sm:w-[132px] md:bottom-2 md:-left-12">
            <div className="serif text-[16px] leading-[1.15] text-[#665044]">
              feito à mão
              <br />
              <em className="text-[#a4775e]">fatia por</em>
              <br />
              fatia <span className="text-xs">✳</span>
            </div>
          </div>

          <div className="absolute right-3 top-5 rounded-full bg-[#f8f5ef]/90 px-4 py-2 text-[9px] font-semibold uppercase tracking-[.16em] text-[#665044] backdrop-blur-sm sm:right-7 sm:top-8">
            Com amor, Lu
          </div>
        </div>
      </section>

      <section className="border-y border-[#e9e1d7] bg-[#f2ede5] px-6 py-5">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-y-3 text-center text-[9px] font-semibold uppercase tracking-[.2em] text-[#76675a] sm:grid-cols-2 sm:gap-y-4 lg:grid-cols-4 lg:gap-x-6">
          {[
            'feito na cozinha de casa',
            'ingredientes escolhidos',
            'preparado sob encomenda',
            'feito para compartilhar',
          ].map((item) => (
            <span
              key={item}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap sm:text-[10px]"
            >
              {item}
              <span className="text-[#b38d73]" aria-hidden="true">
                ✳
              </span>
            </span>
          ))}
        </div>
      </section>

      <About />
      <Gallery />
      <ChristmasOrders whatsapp={whatsapp} />

      <section
        id="feito-com-carinho"
        className="bg-[#eae3d9] px-6 py-20 md:px-14 md:py-24"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[.22em] text-[#a4775e]">
                O simples feito com intenção
              </p>

              <h2 className="serif text-[clamp(2.7rem,5vw,4.5rem)] leading-none tracking-[-.04em] text-[#3b3028]">
                Poucas coisas.
                <br />
                <em className="text-[#a4775e]">Muito carinho.</em>
              </h2>
            </div>

            <p className="max-w-[300px] text-[13px] leading-6 text-[#75695e]">
              Um cuidado de cada vez, do primeiro ingrediente à última fatia.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <article className="min-h-[245px] bg-[#f8f5ef] p-7 sm:p-9">
              <span className="mb-8 grid h-11 w-11 place-items-center rounded-full bg-[#eee5da] text-[#a4775e]">
                <CakeSlice size={19} />
              </span>
              <h3 className="serif text-[25px] text-[#42362e]">
                Só bolos e mini bolos
              </h3>
              <p className="mt-3 max-w-[280px] text-[12px] leading-6 text-[#81746a]">
                Nosso foco é fazer bem feito o que sabemos fazer melhor: bolos
                caseiros cheios de afeto.
              </p>
            </article>

            <article className="min-h-[245px] bg-[#f8f5ef] p-7 sm:p-9">
              <span className="mb-8 grid h-11 w-11 place-items-center rounded-full bg-[#eee5da] text-[#a4775e]">
                <Sparkles size={18} />
              </span>
              <h3 className="serif text-[25px] text-[#42362e]">
                Sempre fresquinho
              </h3>
              <p className="mt-3 max-w-[280px] text-[12px] leading-6 text-[#81746a]">
                Cada pedido é preparado depois da sua encomenda, no tempo certo
                para a sua data.
              </p>
            </article>

            <article className="min-h-[245px] bg-[#f8f5ef] p-7 sm:p-9">
              <span className="mb-8 grid h-11 w-11 place-items-center rounded-full bg-[#eee5da] text-[#a4775e]">
                <Heart size={18} />
              </span>
              <h3 className="serif text-[25px] text-[#42362e]">
                Receita de casa
              </h3>
              <p className="mt-3 max-w-[280px] text-[12px] leading-6 text-[#81746a]">
                Massa, recheio e cobertura com ingredientes escolhidos e cuidado
                em cada etapa.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        id="encomenda"
        className="relative overflow-hidden bg-[#57453a] px-6 py-20 text-center text-[#f8f5ef] md:py-28"
      >
        <div className="grain pointer-events-none absolute inset-0 opacity-20" />

        <div className="relative mx-auto max-w-[700px]">
          <span className="mx-auto mb-6 grid h-12 w-12 place-items-center rounded-full border border-white/20 text-[#e1c6ad]">
            <MessageCircle size={20} />
          </span>

          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[.24em] text-[#ddbea3]">
            Um bolo especial começa com uma conversa
          </p>

          <h2 className="serif text-[clamp(2.8rem,6.3vw,5.5rem)] leading-[1.03] tracking-[-.04em]">
            Vamos combinar
            <br />
            <em className="text-[#e1c6ad]">o seu bolo?</em>
          </h2>

          <p className="mx-auto mt-6 max-w-[410px] text-[13px] leading-6 text-[#ded2c7]">
            Me conte a data, o tamanho e o sabor que você tem em mente. A gente
            acerta cada detalhe juntinhas.
          </p>

          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f8f5ef] px-7 py-4 text-[12px] font-semibold text-[#41352d] transition hover:bg-[#e9ded1]"
          >
            <MessageCircle size={16} />
            Chamar a Lu no WhatsApp
          </a>

          <p className="mt-5 text-[11px] text-[#d4c3b5]">+55 41 9989-3979</p>
        </div>
      </section>

      <Footer whatsapp={whatsapp} />
    </main>
  )
}

export default App