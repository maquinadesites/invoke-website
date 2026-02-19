import { 
  Zap, 
  Workflow, 
  Terminal, 
  Code2, 
  Bot,
  Database
} from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Capacidades',
    description: 'Crie skills reutilizáveis com schemas de entrada e saída definidos. HTTP, pipelines ou funções customizadas.',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Workflow,
    title: 'Flows',
    description: 'Componha capacidades em workflows complexos. Passe dados entre etapas com mapeamento inteligente.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Terminal,
    title: 'Entries',
    description: 'Exponha capacidades e flows como comandos. Execute via Telegram, API HTTP ou webhooks.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Bot,
    title: 'Integração Telegram',
    description: 'Configure seu bot do Telegram em segundos. Execute comandos direto do chat, com histórico completo.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Code2,
    title: 'API REST',
    description: 'API completa para gerenciar capacidades, flows e execuções. Documentação automática e exemplos.',
    color: 'from-red-500 to-rose-500',
  },
  {
    icon: Database,
    title: 'PostgreSQL + Prisma',
    description: 'Dados persistentes com PostgreSQL. ORM Prisma para migrations e type-safety garantido.',
    color: 'from-indigo-500 to-violet-500',
  },
]

const Features = () => {
  return (
    <section id="features" className="section-y relative">
      <div className="container-page">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400 mb-4">
            Recursos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Tudo que você precisa para{' '}
            <span className="gradient-text">automatizar</span>
          </h2>
          <p className="text-gray-400">
            Uma plataforma completa para criar, compor e executar automações inteligentes 
            sem complexidade desnecessária.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group glass-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
