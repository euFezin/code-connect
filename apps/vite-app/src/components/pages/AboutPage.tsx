import { FeedLayout } from '../templates/FeedLayout'

export function AboutPage() {
  return (
    <FeedLayout>
      <article className="mx-auto max-w-5xl space-y-10 pb-10">
        <header className="relative overflow-hidden rounded-2xl border border-[#75f98a]/20 bg-gradient-to-br from-[#132422] via-[#10191a] to-[#171c1d] px-6 py-10 text-center sm:px-12 sm:py-14">
          <div aria-hidden="true" className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[#75f98a]/10 blur-3xl" />
          <p className="relative mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#75f98a]">Code Connect</p>
          <h1 className="relative text-3xl font-bold text-[#75f98a] sm:text-5xl">Bem-vindo ao CodeConnect!</h1>
          <p className="relative mt-4 text-xl font-semibold text-zinc-300 sm:text-3xl">Onde a comunidade e o código se unem!</p>
        </header>

        <section aria-labelledby="about-introduction" className="space-y-4">
          <h2 id="about-introduction" className="sr-only">Sobre a comunidade</h2>
          <p className="text-justify text-base leading-8 text-zinc-300 sm:text-lg">
            No coração da revolução digital está a colaboração. CodeConnect nasceu da visão de criar um espaço onde desenvolvedores, programadores e entusiastas da tecnologia podem se conectar, aprender e colaborar de maneira inigualável. Somos uma comunidade global apaixonada por código e estamos comprometidos em oferecer um ambiente inclusivo e inspirador para todos os níveis de habilidade.
          </p>
        </section>

        <section aria-labelledby="about-mission" className="grid items-center gap-6 rounded-2xl border border-white/10 bg-[#171c1d] p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="space-y-4">
            <h2 id="about-mission" className="text-2xl font-bold text-zinc-200">Nossa Missão</h2>
            <p className="text-justify leading-8 text-zinc-300">
              Na CodeConnect, acreditamos que a colaboração é a essência da inovação. Nossa missão é fornecer uma plataforma onde as mentes criativas podem se unir, compartilhar conhecimento e desenvolver projetos extraordinários. Quer você seja um novato ansioso para aprender ou um veterano experiente, você encontrará aqui um lar para suas aspirações tecnológicas.
            </p>
          </div>
          <div aria-hidden="true" className="hidden h-48 w-48 place-items-center rounded-full border border-[#75f98a]/30 bg-[radial-gradient(circle_at_50%_45%,rgba(117,249,138,0.25),rgba(3,13,16,0.1)_65%)] md:grid">
            <span className="text-8xl font-light text-[#75f98a]">&lt;/&gt;</span>
          </div>
        </section>

        <section aria-labelledby="about-join" className="space-y-4">
          <h2 id="about-join" className="text-2xl font-bold text-zinc-200">Junte-se a Nós!</h2>
          <p className="text-justify leading-8 text-zinc-300">
            Estamos animados para ter você conosco nesta jornada empolgante. Junte-se à nossa comunidade vibrante e descubra o poder da colaboração no mundo do código.
          </p>
        </section>

        <p className="flex items-center gap-5 border-t border-white/10 pt-7 text-xl leading-relaxed text-zinc-400 sm:text-2xl">
          <span aria-hidden="true" className="text-5xl text-[#75f98a]">∞</span>
          <span className="text-justify">Juntos, vamos transformar ideias em inovações e moldar o futuro digital.</span>
        </p>
      </article>
    </FeedLayout>
  )
}
