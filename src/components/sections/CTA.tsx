import { ArrowRight, Sparkles } from 'lucide-react'

const CTA = () => {
  return (
    <section id="cta" className="section-y relative">
      <div className="container-page">
        <div className="relative rounded-3xl overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600" />
          <div className="absolute inset-0 bg-black/20" />
          
          {/* Glow Effects */}
          <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-white/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-white/10 rounded-full blur-[80px]" />

          {/* Content */}
          <div className="relative z-10 px-6 py-16 md:py-24 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-4 py-1.5 text-sm text-white mb-6">
              <Sparkles className="w-4 h-4" />
              Comece gratuitamente
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 max-w-2xl mx-auto">
              Pronto para automatizar suas tarefas?
            </h2>
            
            <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
              Crie sua conta gratuita e comece a construir capacidades inteligentes hoje mesmo.
              Sem cartão de crédito, sem compromisso.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-gray-100"
              >
                Criar conta grátis
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white bg-transparent px-8 py-4 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10"
              >
                Agendar demo
              </a>
            </div>

            <p className="mt-6 text-sm text-white/60">
              Grátis para até 100 execuções/mês.{' '}
              <a href="#" className="underline hover:text-white">
                Ver planos
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
