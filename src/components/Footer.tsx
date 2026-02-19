import { Zap, Github, Twitter, MessageCircle } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Produto: [
      { label: 'Recursos', href: '#features' },
      { label: 'Preços', href: '#' },
      { label: 'Documentação', href: '#' },
      { label: 'Changelog', href: '#' },
    ],
    Empresa: [
      { label: 'Sobre', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Carreiras', href: '#' },
      { label: 'Contato', href: '#' },
    ],
    Recursos: [
      { label: 'Templates', href: '#' },
      { label: 'Integrações', href: '#integrations' },
      { label: 'API Reference', href: '#' },
      { label: 'Status', href: '#' },
    ],
    Legal: [
      { label: 'Privacidade', href: '#' },
      { label: 'Termos', href: '#' },
      { label: 'Cookies', href: '#' },
    ],
  }

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: MessageCircle, href: '#', label: 'Discord' },
  ]

  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="container-page py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Invoke</span>
            </a>
            <p className="text-sm text-gray-400 mb-4 max-w-xs">
              Crie capacidades inteligentes, componha fluxos e execute via chat ou API.
              A plataforma low-code para automação inteligente.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-white mb-3">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {currentYear} Invoke. Todos os direitos reservados.
          </p>
          <p className="text-sm text-gray-500">
            Desenvolvido com ❤️ por{' '}
            <a href="#" className="text-gray-400 hover:text-white">
              maquinadesites
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
