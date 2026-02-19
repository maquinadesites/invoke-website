import { 
  MessageCircle, 
  Cloud, 
  Database, 
  FileSpreadsheet,
  Send,
  Calendar,
  CreditCard,
  Lock
} from 'lucide-react'

const integrations = [
  { icon: MessageCircle, name: 'Telegram', category: 'Chat' },
  { icon: Cloud, name: 'AWS', category: 'Cloud' },
  { icon: Database, name: 'PostgreSQL', category: 'Database' },
  { icon: FileSpreadsheet, name: 'Google Sheets', category: 'Planilhas' },
  { icon: Send, name: 'SendGrid', category: 'Email' },
  { icon: Calendar, name: 'Google Calendar', category: 'Agenda' },
  { icon: CreditCard, name: 'Stripe', category: 'Pagamentos' },
  { icon: Lock, name: 'Auth0', category: 'Autenticação' },
]

const Integrations = () => {
  return (
    <section id="integrations" className="section-y relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950/50 to-black" />

      <div className="container-page relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400 mb-4">
            Integrações
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Conecte com suas{' '}
            <span className="gradient-text">ferramentas</span>
          </h2>
          <p className="text-gray-400">
            Integre nativamente com as ferramentas que você já usa. 
            APIs, bancos de dados, serviços de mensageria e muito mais.
          </p>
        </div>

        {/* Integrations Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {integrations.map((integration, index) => (
            <div
              key={index}
              className="group glass-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-white/5 to-white/10 flex items-center justify-center mb-3 group-hover:from-blue-500/20 group-hover:to-purple-500/20 transition-all">
                <integration.icon className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-sm font-medium text-white mb-1">
                {integration.name}
              </h3>
              <p className="text-xs text-gray-500">
                {integration.category}
              </p>
            </div>
          ))}
        </div>

        {/* More coming */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            E muito mais em breve...{' '}
            <a href="#" className="text-blue-400 hover:text-blue-300">
              Sugira uma integração
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Integrations
