# 🏛️ Formulário de Planejamento de Visita - Igreja ADFAV

Sistema web para planejamento e agendamento de visitas à Igreja ADFAV, com notificação automática por e-mail ao pastor.

## ✨ Funcionalidades

- 📝 Formulário intuitivo de planejamento de visita
- 📧 Envio automático de e-mail para o pastor com detalhes da visita
- 🔔 Notificações elegantes com Sonner
- 📱 Design responsivo (mobile-first)
- 🎨 Interface moderna com Tailwind CSS v4
- ⚡ Performance otimizada com Next.js 16

## 🎯 Campos do Formulário

- Nome completo do visitante
- E-mail de contato
- Telefone
- Data pretendida para a visita
- Número de pessoas que virão
- Opção para receber atualizações da igreja

## 🚀 Tecnologias

- **Framework:** Next.js 16 (React 19.2)
- **Estilização:** Tailwind CSS v4
- **Tipagem:** TypeScript
- **Notificações:** Sonner
- **Fontes:** Poppins (títulos) + Open Sans (corpo)
- **Gerenciador:** pnpm
- **Analytics:** Vercel Analytics

## 📦 Instalação

```bash
# Clone o repositório
git clone [url-do-repositório]

# Entre no diretório
cd adfav-church-visit-form

# Instale as dependências com pnpm
pnpm install
```

## ⚙️ Configuração

### Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
# E-mail do pastor que receberá as confirmações
PASTOR_EMAIL=pastor@adfav.com.br

# Configuração do serviço de e-mail (exemplo com Resend)
RESEND_API_KEY=sua_chave_api_aqui
```

### Integração de E-mail

Para ativar o envio de e-mails:

1. Crie uma conta no [Resend](https://resend.com) ou outro serviço de e-mail
2. Obtenha sua API Key
3. Configure as variáveis de ambiente acima
4. O sistema enviará automaticamente e-mails com o assunto "Seja bem-vindo a ADFAV"

## 🏃 Executando o Projeto

```bash
# Modo desenvolvimento
pnpm dev

# Build para produção
pnpm build

# Executar versão de produção
pnpm start

# Lint
pnpm lint
```

O projeto estará disponível em `http://localhost:3000`

## 📁 Estrutura do Projeto

```
adfav-church-visit-form/
├── app/
│   ├── api/
│   │   └── send-visit-email/
│   │       └── route.ts          # API de envio de e-mail
│   ├── globals.css               # Estilos globais + tokens de design
│   ├── layout.tsx                # Layout principal com fontes
│   └── page.tsx                  # Página inicial
├── components/
│   ├── ui/                       # Componentes base (shadcn/ui)
│   └── visit-form.tsx            # Formulário principal
├── public/
│   └── images/
│       └── fav-20.png            # Logo da igreja
├── package.json
├── pnpm-workspace.yaml
├── .npmrc
└── README.md
```

## 🎨 Personalização

### Cores e Tema

Edite os tokens de design em `app/globals.css`:

```css
:root {
  --primary: ...;
  --background: ...;
  /* etc */
}
```

### Fontes

Altere as fontes em `app/layout.tsx`:

```tsx
import { Poppins, Open_Sans } from 'next/font/google'
```

## 📧 Como Funciona o E-mail

1. Usuário preenche o formulário de visita
2. Ao clicar em "Confirmar visita", os dados são enviados para `/api/send-visit-email`
3. A API formata e envia um e-mail para o pastor com todos os detalhes
4. Usuário recebe notificação de sucesso: "Seja bem-vindo a ADFAV"
5. O formulário é limpo e fica pronto para nova visita

## 🌐 Deploy

### Vercel (Recomendado)

```bash
# Via v0
Clique em "Publish" no topo da interface v0

# Via CLI
pnpm vercel
```

### Outras Plataformas

O projeto é compatível com qualquer plataforma que suporte Next.js 16:
- Netlify
- Railway
- Digital Ocean
- AWS Amplify

## 📝 Licença

Este projeto foi desenvolvido para a Igreja ADFAV.

## 🤝 Suporte

Para dúvidas ou suporte:
- E-mail: contato@adfav.com.br
- Website: [link do site da igreja]

---

Desenvolvido com ❤️ para a comunidade ADFAV
