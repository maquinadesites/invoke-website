import { Code2, GitBranch, Send, ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Code2,
    title: 'Crie uma Capability',
    description: 'Defina uma skill com schema de entrada e saída. Pode ser HTTP, pipeline ou função customizada.',
    code: `{
  "name": "fetch-weather",
  "runtime": "http",
  "inputSchema": {
    "city": "string"
  },
  "config": {
    "url": "https://api.weather.com/v1/current"
  }
}`,
  },
  {
    number: '02',
    icon: GitBranch,
    title: 'Componha um Flow',
    description: 'Encadeie múltiplas capabilities em um workflow. Mapeie dados entre etapas automaticamente.',
    code: `{
  "name": "daily-report",
  "steps": [
    { "skillId": "fetch-weather", "inputMapping": { "city": "$.input.city" } },
    { "skillId": "generate-pdf", "inputMapping": { "data": "$.step1.output" } },
    { "skillId": "send-email", "inputMapping": { "attachment": "$.step2.output" } }
  ]
}`,
  },
  {
    number: '03',
    icon: Send,
    title: 'Execute via Entry',
    description: 'Exponha seu flow como um comando. Execute via Telegram, API ou webhook.',
    code: `// Telegram
/daily-report city=São Paulo

// API
POST /api/execute
{
  "entryName": "daily-report",
  "input": { "city": "São Paulo" }
}`,
  },
]

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="section-y relative bg-gradient-to-b from-black via-gray-950 to-black">
      <div className="container-page">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-400 mb-4">
            Como funciona
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Três passos para{' '}
            <span className="gradient-text">automação</span>
          </h2>
          <p className="text-gray-400">
            Comece simples e escale conforme necessário. Crie capabilities reutilizáveis 
            e componha workflows complexos.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-12 md:space-y-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-16 items-center`}
            >
              {/* Content */}
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-5xl md:text-6xl font-bold text-white/10">
                    {step.number}
                  </span>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center`}>
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-base md:text-lg">
                  {step.description}
                </p>
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex items-center gap-2 text-blue-400">
                    <ArrowRight className="w-5 h-5" />
                    <span className="text-sm">Próximo passo</span>
                  </div>
                )}
              </div>

              {/* Code */}
              <div className="flex-1 w-full">
                <div className="glass-card overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                    <span className="ml-2 text-xs text-gray-500">config.json</span>
                  </div>
                  <pre className="p-4 text-xs md:text-sm text-gray-300 font-mono overflow-x-auto">
                    <code>{step.code}</code>
                  </pre>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
