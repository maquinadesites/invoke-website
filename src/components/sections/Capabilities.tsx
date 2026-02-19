import { 
  Workflow, 
  FileText, 
  BarChart3, 
  Mail, 
  Database, 
  Cloud,
  MessageSquare,
  Calendar
} from 'lucide-react'

const capabilities = [
  {
    icon: Mail,
    title: 'Envio de Email',
    description: 'Integração com SendGrid, AWS SES, ou SMTP customizado. Templates dinâmicos com variáveis.',
    tags: ['Email', 'Comunicação'],
  },
  {
    icon: FileText,
    title: 'Geração de PDF',
    description: 'Crie documentos PDF a partir de templates HTML. Relatórios, contratos, notas fiscais.',
    tags: ['Documentos', 'Geração'],
  },
  {
    icon: BarChart3,
    title: 'Análise de Dados',
    description: 'Processe e analise dados de múltiplas fontes. Agregações, filtros e transformações.',
    tags: ['Dados', 'Analytics'],
  },
  {
    icon: Database,
    title: 'Operações SQL',
    description: 'Execute queries e manipule dados em PostgreSQL, MySQL ou qualquer banco SQL.',
    tags: ['Banco de Dados', 'SQL'],
  },
  {
    icon: Cloud,
    title: 'APIs Externas',
    description: 'Integre com qualquer API REST. Autenticação, retries e transformação de dados.',
    tags: ['Integração', 'HTTP'],
  },
  {
    icon: MessageSquare,
    title: 'Mensagens WhatsApp',
    description: 'Envie mensagens via API oficial do WhatsApp Business. Templates e mensagens interativas.',
    tags: ['WhatsApp', 'Comunicação'],
  },
  {
    icon: Calendar,
    title: 'Agendamentos',
    description: 'Crie eventos no Google Calendar, Outlook ou calendários customizados. Lembrete automáticos.',
    tags: ['Calendário', 'Agenda'],
  },
  {
    icon: Workflow,
    title: 'Webhooks',
    description: 'Receba e processe webhooks de qualquer serviço. Validação de assinatura e retries.',
    tags: ['Webhooks', 'Eventos'],
  },
]

const CapabilitiesSection = () => {
  return (
    <section id="capabilities" className="section-y relative">
      <div className="container-page">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 px-3 py-1 text-xs font-medium text-pink-400 mb-4">
            Capacidades
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Exemplos do que você pode{' '}
            <span className="gradient-text">criar</span>
          </h2>
          <p className="text-gray-400">
            Capacidades pré-construídas e templates para acelerar seu desenvolvimento. 
            Crie as suas próprias ou use as nossas.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {capabilities.map((cap, index) => (
            <div
              key={index}
              className="group glass-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0 group-hover:from-blue-500 group-hover:to-purple-600 transition-all">
                  <cap.icon className="w-5 h-5 text-blue-400 group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-white mb-1">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-3">
                    {cap.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CapabilitiesSection
