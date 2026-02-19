import { ArrowRight, Play, Sparkles, Bot, Workflow } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-20 md:pt-0 flex items-center">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px]" />
      </div>

      <div className="container-page relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-80px)] py-12">
          {/* Content */}
          <div className="flex flex-col items-start gap-6 md:gap-8">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
                <Sparkles className="w-3 h-3" />
                Low-code
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-400">
                <Bot className="w-3 h-3" />
                Automação IA
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 px-3 py-1 text-xs font-medium text-pink-400">
                <Workflow className="w-3 h-3" />
                Workflows
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white">
                Componha{' '}
                <span className="gradient-text">inteligência</span>,
                <br />
                execute via chat.
              </h1>
              <p className="text-base md:text-lg text-gray-400 max-w-xl leading-relaxed">
                Crie capacidades inteligentes, componha fluxos complexos e execute tudo 
                via Telegram ou API. A plataforma low-code para automação inteligente.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <a
                href="#cta"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-gray-100"
              >
                Começar grátis
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10"
              >
                <Play className="w-4 h-4" />
                Ver demo
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-8 pt-4">
              <div className="flex flex-col gap-1">
                <span className="text-2xl md:text-3xl font-bold text-white">10x</span>
                <span className="text-xs text-gray-500">Mais rápido</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-2xl md:text-3xl font-bold text-white">50+</span>
                <span className="text-xs text-gray-500">Integrações</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-2xl md:text-3xl font-bold text-white">99.9%</span>
                <span className="text-xs text-gray-500">Uptime</span>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative lg:pl-8">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-gray-900 to-black p-1 glow-blue">
              <div className="rounded-xl bg-black/50 backdrop-blur-sm p-6 space-y-4">
                {/* Code Preview */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    <span className="w-2 h-2 rounded-full bg-yellow-500" />
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="ml-2">capability.json</span>
                  </div>
                  <pre className="text-xs md:text-sm text-gray-300 font-mono overflow-x-auto">
                    <code>{`{
  "name": "send-email",
  "description": "Envia email via SendGrid",
  "runtime": "http",
  "inputSchema": {
    "to": "string",
    "subject": "string",
    "body": "string"
  },
  "config": {
    "url": "https://api.sendgrid.com/v3/mail/send",
    "method": "POST"
  }
}`}</code>
                  </pre>
                </div>

                {/* Chat Preview */}
                <div className="border-t border-white/10 pt-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="bg-white/10 rounded-2xl rounded-tl-none px-4 py-2 text-sm text-white">
                        /send-email to=cliente@empresa.com subject="Relatório" body="Segue o relatório..."
                      </div>
                      <div className="flex items-center gap-2 text-xs text-green-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                        Executando capability...
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 md:top-0 md:right-0 glass-card px-4 py-2 animate-pulse">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-xs text-gray-300">Executado com sucesso</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
