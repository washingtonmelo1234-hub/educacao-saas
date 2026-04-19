import type { Guide } from './types'

export const guides: Guide[] = [
  {
    slug: 'github',
    titulo: 'GitHub',
    categoriaSlug: 'versionamento',
    resumo: 'Onde o código do seu app fica guardado online, com histórico e backup.',
    status: 'completo',
    oQueE:
      'GitHub é um serviço gratuito onde você guarda o código do seu app na nuvem. Pense nele como um "Google Drive para código" — só que muito mais poderoso, porque salva cada alteração que você faz e permite voltar no tempo se algo quebrar.',
    porQuePrecisa:
      'Sem GitHub, seu código fica só no seu computador. Se o HD der pau, você perde tudo. Além disso, praticamente todos os serviços de hospedagem (como a Vercel) se conectam direto ao GitHub para publicar seu app automaticamente toda vez que você salva uma mudança.',
    contasNecessarias: [
      {
        nome: 'Conta no GitHub',
        obrigatoria: true,
        observacao: 'Gratuita. Use o mesmo email que vai usar no resto das ferramentas.',
      },
    ],
    servicoRecomendado: {
      nome: 'GitHub',
      link: 'https://github.com',
      descricao:
        'É o padrão de mercado. Gratuito para repositórios públicos e privados, integra com TUDO.',
      precoInicial: 'Grátis',
      prosCons: {
        pros: [
          'Gratuito mesmo pra projetos privados',
          'Integra com Vercel, Cursor, Claude Code e todo o resto',
          'Tem IA embutida (Copilot) para ajudar a escrever código',
          'Comunidade gigante — qualquer problema já foi resolvido antes',
        ],
        contras: [
          'Interface pode intimidar no começo',
          'Alguns termos em inglês (repo, commit, branch)',
        ],
      },
    },
    alternativas: [
      {
        nome: 'GitLab',
        link: 'https://gitlab.com',
        descricao: 'Concorrente direto do GitHub, com mais ferramentas de CI/CD nativas.',
        precoInicial: 'Grátis',
      },
    ],
    passoAPasso: [
      {
        titulo: 'Crie sua conta',
        descricao:
          'Use um email que você acessa de verdade — vai receber notificações importantes aí. Escolha um nome de usuário profissional (aparece em links do seu app).',
        link: {
          titulo: 'Abrir página de cadastro',
          url: 'https://github.com/signup',
        },
      },
      {
        titulo: 'Confirme o email',
        descricao:
          'O GitHub manda um email de confirmação. Abra e clique no link — sem isso você não consegue criar repositórios.',
      },
      {
        titulo: 'Ative a autenticação em 2 fatores (2FA)',
        descricao:
          'Nas configurações de segurança, ative 2FA. Isso protege seu código contra invasão. Use um app como Google Authenticator ou 1Password.',
        link: {
          titulo: 'Abrir configurações de segurança',
          url: 'https://github.com/settings/security',
        },
        dica: 'Não pule esse passo. Desde 2023 o GitHub exige 2FA para várias ações.',
      },
      {
        titulo: 'Crie seu primeiro repositório',
        descricao:
          'Dê um nome com o nome do seu app. Deixe privado por enquanto — você pode tornar público depois.',
        link: {
          titulo: 'Criar novo repositório',
          url: 'https://github.com/new',
        },
      },
      {
        titulo: 'Conecte com seu editor (SEM precisar criar token)',
        descricao:
          'Aqui está o pulo do gato pra iniciante: você NÃO precisa criar Personal Access Token, nem chave SSH, nem copiar nada do GitHub. É só abrir o Claude Code (ou Cursor / VS Code), pedir pra ele fazer o commit, e na primeira vez ele vai abrir o navegador pedindo pra você autorizar o GitHub. Você clica em "Authorize" e pronto — a partir daí, todo commit e push acontece com 1 comando.',
        dica: 'Se você for pesquisar por conta própria, vai achar tutoriais falando em PAT, SSH, chaves etc. Ignore — esses eram caminhos antigos. Com editor moderno + OAuth, tudo isso é automático.',
      },
      {
        titulo: 'Se der erro de "git not found"',
        descricao:
          'Alguns computadores não têm o Git instalado. Se aparecer esse erro, no Mac abra o terminal e rode: xcode-select --install (vai abrir um instalador). No Windows: baixe em git-scm.com e instale com as opções padrão. Depois é só continuar — o editor detecta automaticamente.',
      },
    ],
    linksUteis: [
      { titulo: 'Criar conta no GitHub', url: 'https://github.com/signup' },
      { titulo: 'GitHub Docs (português)', url: 'https://docs.github.com/pt' },
      { titulo: 'Instalar Git (Windows)', url: 'https://git-scm.com/download/win' },
      { titulo: 'Glossário de termos', url: 'https://docs.github.com/pt/get-started/learning-about-github/github-glossary' },
    ],
  },

  {
    slug: 'supabase',
    titulo: 'Supabase',
    categoriaSlug: 'banco-de-dados',
    resumo: 'Banco de dados + autenticação + armazenamento, tudo em um só lugar. Tem plano grátis generoso.',
    status: 'completo',
    oQueE:
      'Supabase é um "backend completo" pronto pra usar. Ele dá pra você: um banco de dados (PostgreSQL), sistema de login, armazenamento de arquivos (tipo fotos), e mais — tudo conectado e funcionando sem você precisar configurar servidor.',
    porQuePrecisa:
      'Todo app que guarda informações precisa de um banco de dados. Sem ele, você não consegue salvar cadastros, pedidos, mensagens, nada. O Supabase é a escolha mais fácil para quem está começando porque resolve vários problemas ao mesmo tempo (banco + login + arquivos).',
    contasNecessarias: [
      {
        nome: 'Conta no Supabase',
        obrigatoria: true,
        observacao: 'Pode criar usando sua conta do GitHub — 1 clique.',
      },
    ],
    servicoRecomendado: {
      nome: 'Supabase',
      link: 'https://supabase.com',
      descricao:
        'Open source, banco PostgreSQL de verdade (padrão da indústria), plano grátis permite app real em produção.',
      precoInicial: 'Grátis (até 500MB de banco, 1GB de arquivos, 50k usuários ativos/mês)',
      prosCons: {
        pros: [
          'Plano grátis atende a maioria dos projetos iniciais',
          'Login com Google, GitHub, etc. já vem pronto',
          'Banco de dados é PostgreSQL — padrão da indústria, nunca vai ficar "preso"',
          'Interface amigável com editor visual de tabelas',
          'Documentação boa e em português em várias partes',
        ],
        contras: [
          'Precisa de cartão para sair do plano grátis',
          'Alguns recursos avançados (como Edge Functions) têm curva de aprendizado',
        ],
      },
    },
    passoAPasso: [
      {
        titulo: 'Crie a conta',
        descricao:
          'Vá em supabase.com e clique em "Start your project". Use sua conta do GitHub para criar em 1 clique — já deixa tudo conectado.',
      },
      {
        titulo: 'Crie um projeto',
        descricao:
          'Dê um nome (pode ser o mesmo do seu app), escolha uma senha forte para o banco e selecione a região mais próxima (South America - São Paulo para Brasil).',
        dica: 'Guarde a senha do banco em um gerenciador de senhas. Você vai precisar dela mais tarde.',
      },
      {
        titulo: 'Aguarde a criação',
        descricao:
          'O Supabase demora 1-2 minutos para montar seu banco. Enquanto isso, ele mostra uma tela com as chaves de API — você vai copiar essas chaves depois.',
      },
      {
        titulo: 'Copie as chaves pro Claude Code',
        descricao:
          'Abra a página de API Settings, copie a "Project URL" e a "anon public" key, e cola na conversa com o Claude Code dizendo "essas são minhas chaves do Supabase". Ele já coloca no arquivo .env pra você.',
        link: {
          titulo: 'Abrir API Settings',
          url: 'https://supabase.com/dashboard/project/_/settings/api',
        },
        dica: 'NUNCA compartilhe a "service_role" key — ela dá acesso total ao banco. A "anon" é segura para o frontend.',
      },
      {
        titulo: 'Pronto — daqui quem cria as tabelas é o Claude Code',
        descricao:
          'Não precisa aprender a criar tabela, coluna, ou política de segurança na mão. Você pede pro Claude Code ("faz uma tabela de posts com título, conteúdo e autor") e ele gera o SQL completo — com colunas, índices e Row Level Security já configurados. Você só vai voltar no Supabase em uma hora: quando ele pedir pra você rodar o SQL que ele gerou.',
      },
      {
        titulo: 'Rodar o SQL que o Claude Code te passar',
        descricao:
          'Quando o Claude Code gerar um SQL, abre o SQL Editor do Supabase, cola o código, clica em "Run". É só isso. Ele pode pedir isso várias vezes ao longo do projeto — cada nova feature costuma ter um SQL novo.',
        link: {
          titulo: 'Abrir SQL Editor',
          url: 'https://supabase.com/dashboard/project/_/sql/new',
        },
        dica: 'Se der erro no SQL, copia a mensagem de erro e cola de volta pro Claude Code. Ele ajusta e te devolve um novo SQL pronto.',
      },
    ],
    linksUteis: [
      { titulo: 'Criar conta no Supabase', url: 'https://supabase.com/dashboard/sign-up' },
      { titulo: 'Documentação oficial', url: 'https://supabase.com/docs' },
      { titulo: 'Quickstart React', url: 'https://supabase.com/docs/guides/getting-started/quickstarts/reactjs' },
    ],
  },

  {
    slug: 'vercel',
    titulo: 'Vercel',
    categoriaSlug: 'hospedagem',
    resumo: 'Onde seu app vai "morar" na internet. Conecta com GitHub e publica sozinho.',
    status: 'completo',
    oQueE:
      'Vercel é uma plataforma de hospedagem feita para apps web modernos. Você conecta seu repositório do GitHub e a Vercel publica seu app na internet automaticamente — toda vez que você salva uma mudança no GitHub, o site é atualizado em segundos.',
    porQuePrecisa:
      'Seu código no computador ou no GitHub não vira um site acessível sozinho. Alguém precisa executar ele e servir pra quem acessa. A Vercel faz isso de forma automática, rápida e — o melhor — tem plano grátis generoso.',
    contasNecessarias: [
      {
        nome: 'Conta na Vercel',
        obrigatoria: true,
        observacao: 'Login via GitHub — reutiliza a mesma conta.',
      },
      {
        nome: 'Conta no GitHub',
        obrigatoria: true,
        observacao: 'Seu código precisa estar num repositório GitHub para conectar com a Vercel.',
      },
    ],
    servicoRecomendado: {
      nome: 'Vercel',
      link: 'https://vercel.com',
      descricao:
        'Plataforma padrão para hospedar apps web modernos. Zero configuração, domínio grátis, HTTPS automático.',
      precoInicial: 'Grátis (plano Hobby permite projetos pessoais ilimitados)',
      prosCons: {
        pros: [
          'Deploy automático: salvou no GitHub, publicou',
          'Domínio grátis .vercel.app com HTTPS',
          'Preview de cada mudança antes de ir para produção',
          'Rápida no mundo todo (CDN global)',
          'Suporta praticamente todos os frameworks (React, Next.js, Vite, etc.)',
        ],
        contras: [
          'Plano grátis tem limites — apps muito acessados precisam upgrade',
          'Para uso comercial (empresa), precisa plano Pro ($20/mês)',
        ],
      },
    },
    alternativas: [
      {
        nome: 'Netlify',
        link: 'https://netlify.com',
        descricao: 'Muito parecida com Vercel, com foco um pouco maior em sites estáticos.',
        precoInicial: 'Grátis',
      },
      {
        nome: 'Cloudflare Pages',
        link: 'https://pages.cloudflare.com',
        descricao: 'Hospedagem gratuita da Cloudflare. Boa se você já usa Cloudflare para domínio/DNS.',
        precoInicial: 'Grátis',
      },
    ],
    passoAPasso: [
      {
        titulo: 'Crie a conta',
        descricao:
          'Vá em vercel.com e clique em "Sign Up". Escolha "Continue with GitHub" — isso já conecta sua conta do GitHub e da Vercel de uma vez.',
      },
      {
        titulo: 'Autorize o acesso ao GitHub',
        descricao:
          'A Vercel vai pedir permissão para ver seus repositórios. Aceite — sem isso ela não consegue publicar seu código.',
        dica: 'Você pode dar acesso a repositórios específicos, não precisa dar acesso a todos.',
      },
      {
        titulo: 'Importe seu projeto',
        descricao:
          'No dashboard da Vercel, clique em "Add New..." → "Project". Escolha o repositório do seu app no GitHub e clique em "Import".',
      },
      {
        titulo: 'Configure as variáveis de ambiente',
        descricao:
          'Se seu app usa Supabase, Stripe, etc., cole as chaves de API no campo "Environment Variables". São os segredos que o app precisa para funcionar.',
        dica: 'Nomes de variáveis em apps Vite começam com VITE_ para ficarem disponíveis no navegador.',
      },
      {
        titulo: 'Clique em Deploy',
        descricao:
          'A Vercel vai construir e publicar seu app em 1-2 minutos. Ao terminar, você recebe um link tipo seu-app.vercel.app já acessível.',
      },
      {
        titulo: 'Conecte um domínio próprio (opcional)',
        descricao:
          'Em Project Settings → Domains, você pode adicionar seu domínio próprio (ex.: meusaas.com.br). A Vercel te dá instruções de DNS para apontar.',
      },
    ],
    linksUteis: [
      { titulo: 'Criar conta na Vercel', url: 'https://vercel.com/signup' },
      { titulo: 'Documentação', url: 'https://vercel.com/docs' },
      { titulo: 'Importar projeto', url: 'https://vercel.com/new' },
    ],
  },

  {
    slug: 'stripe',
    titulo: 'Stripe',
    categoriaSlug: 'pagamentos',
    resumo: 'Plataforma padrão mundial para receber pagamentos em apps.',
    status: 'completo',
    oQueE:
      'Stripe é o serviço que processa pagamentos do seu app. Cartão de crédito, assinaturas recorrentes, boleto, Pix — a Stripe cuida da parte técnica e da segurança. Você só precisa mandar "quanto cobrar" e ela devolve um botão de pagamento pronto.',
    porQuePrecisa:
      'Receber dinheiro com cartão exige integração com bancos, certificação de segurança (PCI), sistema antifraude, etc. Fazer isso do zero é inviável. Com Stripe, você tem tudo isso em minutos.',
    contasNecessarias: [
      {
        nome: 'Conta Stripe',
        obrigatoria: true,
        observacao: 'No Brasil, Stripe suporta cartões internacionais e Pix (desde 2024). Para CNPJ brasileiro, o onboarding pede alguns documentos.',
      },
      {
        nome: 'CNPJ ou CPF',
        obrigatoria: true,
        observacao: 'Stripe aceita CPF para começar, mas CNPJ é recomendado para vendas recorrentes.',
      },
      {
        nome: 'Conta bancária',
        obrigatoria: true,
        observacao: 'Para receber os valores. Stripe transfere para sua conta em D+7 em média.',
      },
    ],
    servicoRecomendado: {
      nome: 'Stripe',
      link: 'https://stripe.com/br',
      descricao:
        'Padrão mundial de pagamentos online. Documentação excelente, integração direta com todo framework moderno.',
      precoInicial: 'Sem mensalidade. 3,99% + R$0,39 por transação aprovada (cartão doméstico).',
      prosCons: {
        pros: [
          'Modo "test" completo para você testar sem usar dinheiro real',
          'Assinaturas recorrentes prontas (Stripe Billing)',
          'Checkout pronto em 1 linha de código (Stripe Checkout)',
          'Suporta Pix, cartão, boleto',
          'Dashboard excelente com métricas',
        ],
        contras: [
          'Taxa um pouco mais alta que concorrentes brasileiros',
          'Alguns produtos não disponíveis no Brasil (ex.: Stripe Tax)',
          'Interface principal em inglês (embora tenha traduções)',
        ],
      },
    },
    alternativas: [
      {
        nome: 'Asaas',
        link: 'https://asaas.com',
        descricao: 'Brasileira, taxas menores para Pix e boleto, foco em pequenas empresas.',
        precoInicial: 'Taxa por transação, sem mensalidade no plano grátis',
      },
      {
        nome: 'Mercado Pago',
        link: 'https://mercadopago.com.br/developers',
        descricao: 'Do Mercado Livre. Boa se seu público já confia na marca. Integração razoável.',
        precoInicial: 'Sem mensalidade, taxa por transação',
      },
    ],
    passoAPasso: [
      {
        titulo: 'Crie a conta',
        descricao:
          'Vá em stripe.com/br e clique em "Comece agora". Preencha email, senha forte, confirme o email.',
      },
      {
        titulo: 'Comece no modo teste',
        descricao:
          'Assim que entra no dashboard, por padrão você está em "Test mode". Pode criar produtos e integrar o app sem medo — tudo com cartões de teste.',
        dica: 'Número de cartão de teste: 4242 4242 4242 4242, qualquer data futura, qualquer CVC.',
      },
      {
        titulo: 'Copie as chaves de API',
        descricao:
          'Em Developers → API keys, copie a "Publishable key" (vai no frontend) e a "Secret key" (vai no backend, no arquivo .env).',
        dica: 'NUNCA coloque a Secret key no frontend ou commite ela no GitHub.',
      },
      {
        titulo: 'Crie seu primeiro produto',
        descricao:
          'Em Products → Add product, cadastre seu produto (nome, preço, se é recorrente ou avulso).',
      },
      {
        titulo: 'Use o Stripe Checkout (caminho mais rápido)',
        descricao:
          'Em vez de construir tela de pagamento do zero, use o Checkout da própria Stripe. É uma página hospedada pela Stripe que você só precisa redirecionar o usuário para ela.',
      },
      {
        titulo: 'Ative o modo ao vivo',
        descricao:
          'Quando estiver tudo testado, preencha os dados da empresa, conta bancária, e ative o "Live mode". A partir daí, pagamentos reais começam a ser processados.',
      },
    ],
    linksUteis: [
      { titulo: 'Criar conta na Stripe', url: 'https://dashboard.stripe.com/register' },
      { titulo: 'Documentação', url: 'https://docs.stripe.com/' },
      { titulo: 'Cartões de teste', url: 'https://docs.stripe.com/testing' },
    ],
  },

  {
    slug: 'hostinger-vps',
    titulo: 'Hostinger VPS',
    categoriaSlug: 'hospedagem',
    resumo: 'Servidor próprio com controle total, preço fixo em reais e painel em português.',
    status: 'completo',
    oQueE:
      'Hostinger VPS é um servidor virtual que você aluga por mês. Diferente da Vercel (onde você só dá o código e eles cuidam de tudo), aqui você "aluga um computador na nuvem" inteiro e instala o que quiser nele: seu app, banco de dados, bots, o que for. É como ter um computador ligado 24h na internet, só seu.',
    porQuePrecisa:
      'Você vai preferir VPS em vez de Vercel quando: (1) seu app precisa rodar processos que ficam sempre ligados (bots, workers, filas, WebSocket), (2) quer custo fixo previsível em reais mesmo com tráfego alto, (3) quer rodar coisas que a Vercel não permite no plano grátis, ou (4) quer hospedar WordPress/n8n/outras ferramentas prontas. Para um SaaS típico em React, Vercel costuma ser mais simples — use VPS só se precisar do controle extra.',
    contasNecessarias: [
      {
        nome: 'Conta na Hostinger',
        obrigatoria: true,
        observacao: 'Gratuita pra criar, pagamento só no momento de contratar o plano.',
      },
      {
        nome: 'Cartão de crédito ou Pix',
        obrigatoria: true,
        observacao: 'Hostinger aceita cartão, Pix e boleto. Pagamento mensal, trimestral ou anual (mais barato no anual).',
      },
      {
        nome: 'Conhecimento básico de terminal (Linux)',
        obrigatoria: false,
        observacao: 'O painel ajuda bastante, mas em algum momento você vai mexer no terminal via SSH. IA (Cursor/Claude) ajuda muito nessa parte.',
      },
    ],
    servicoRecomendado: {
      nome: 'Hostinger VPS',
      link: 'https://www.hostinger.com.br/vps',
      descricao:
        'VPS em reais, painel em português, templates prontos (Docker, Node.js, WordPress, n8n) e suporte em PT-BR.',
      precoInicial: 'A partir de ~R$9/mês no plano anual (KVM 1). Plano mensal é mais caro.',
      prosCons: {
        pros: [
          'Preço fixo em reais — sem surpresa de conversão de dólar',
          'Painel (hPanel) em português, intuitivo',
          'Templates de 1 clique: Docker, Node.js, WordPress, n8n, CyberPanel',
          'Suporte 24/7 em português via chat',
          'Snapshots e backups automáticos',
          'SSH direto pelo navegador (não precisa instalar cliente)',
        ],
        contras: [
          'Você é responsável por atualizações de segurança do servidor',
          'Não escala automático — se o app bombar, você precisa aumentar o plano manualmente',
          'Sem CDN global embutido (apps com público mundial ficam mais lentos em outros continentes)',
          'Preço anunciado é do plano anual; mensal chega a ser 2-3x mais caro',
        ],
      },
    },
    alternativas: [
      {
        nome: 'DigitalOcean',
        link: 'https://www.digitalocean.com',
        descricao: 'VPS popular no mundo todo, muita documentação em inglês. Cobrança em dólar.',
        precoInicial: 'A partir de US$4/mês',
      },
      {
        nome: 'Contabo',
        link: 'https://contabo.com',
        descricao: 'VPS com muita CPU/RAM pelo preço. Alemã, cobra em euro.',
        precoInicial: 'A partir de €4,50/mês',
      },
      {
        nome: 'Hetzner',
        link: 'https://www.hetzner.com/cloud',
        descricao: 'Excelente custo-benefício, especialmente para projetos maiores. Servidores na Europa/EUA.',
        precoInicial: 'A partir de €4,15/mês',
      },
    ],
    passoAPasso: [
      {
        titulo: 'Escolha um plano VPS',
        descricao:
          'No site da Hostinger, entre em "VPS" e escolha um plano. Para começar, o KVM 1 (1 CPU, 4GB RAM) dá pra rodar a maioria dos apps. Se for só testar, pegue o plano de 1 mês para não ficar preso.',
        dica: 'Plano anual reduz muito o preço, mas só contrate anual depois que já testou e confirmou que funciona pro seu caso.',
      },
      {
        titulo: 'Escolha a localização do servidor',
        descricao:
          'No checkout, escolha o data center. Para público brasileiro, escolha São Paulo (Brasil) — menor latência, melhor velocidade.',
      },
      {
        titulo: 'Escolha o sistema operacional ou template',
        descricao:
          'Se você não sabe o que escolher, use o template "Ubuntu 22.04 com Docker" ou "Ubuntu 22.04 com Node.js" — ambos já vêm prontos pra rodar apps modernos sem configuração.',
        dica: 'Para apps simples (API Node, site estático), o template Docker + Coolify é excelente. Coolify é um "Vercel self-hosted" no seu próprio VPS.',
      },
      {
        titulo: 'Defina senha root e SSH',
        descricao:
          'Durante o setup, crie uma senha forte para o usuário root e (ideal) adicione sua chave SSH. Guarde a senha em um gerenciador.',
      },
      {
        titulo: 'Conecte via SSH',
        descricao:
          'No painel (hPanel), vá em VPS → seu servidor → "Browser Terminal". Você cai direto no servidor sem instalar nada. Ou use o terminal do seu computador: ssh root@seu-ip.',
      },
      {
        titulo: 'Suba seu app',
        descricao:
          'Se instalou Docker: clone seu repo do GitHub, rode docker compose up -d. Se instalou Node.js: clone o repo, npm install, npm run build, e use pm2 para manter o app rodando sempre.',
        dica: 'Para deploy com 1 comando parecido com Vercel, instale o Coolify no VPS. Ele conecta com GitHub e faz deploy automático a cada push.',
      },
      {
        titulo: 'Aponte seu domínio',
        descricao:
          'No painel do seu domínio (Cloudflare, Registro.br), crie um registro A apontando para o IP do VPS. Em até 1 hora o domínio resolve para seu servidor.',
      },
      {
        titulo: 'Configure HTTPS',
        descricao:
          'Use Caddy ou Nginx + Certbot para ativar HTTPS grátis via Let\'s Encrypt. Se instalou Coolify ou CyberPanel, HTTPS é automático.',
      },
    ],
    linksUteis: [
      { titulo: 'Planos VPS da Hostinger', url: 'https://www.hostinger.com.br/vps' },
      { titulo: 'Coolify (Vercel self-hosted)', url: 'https://coolify.io' },
      { titulo: 'Documentação Hostinger VPS', url: 'https://support.hostinger.com/pt/articles/1583302-central-de-ajuda-vps' },
    ],
  },

  {
    slug: 'claude-code',
    titulo: 'Claude Code',
    categoriaSlug: 'editor-com-ia',
    resumo: 'A IA da Anthropic como parceira de programação — entende o projeto inteiro, edita arquivos e roda comandos por você.',
    status: 'completo',
    oQueE:
      'Claude Code é uma ferramenta da Anthropic que coloca o Claude (a IA que está respondendo aqui, por exemplo) dentro do seu computador para escrever código com você. Você digita o que quer em português, e o Claude lê seus arquivos, faz as alterações, roda testes, tira dúvidas, tudo sem você precisar copiar e colar de outro lugar. Ele funciona no terminal, dentro do VS Code, ou em outros editores.',
    porQuePrecisa:
      'Pra quem está começando, o maior obstáculo não é a falta de ideia — é traduzir a ideia em código. Claude Code resolve isso: você descreve o que quer ("cria uma tela de login com email e senha"), e ele escreve, lê o que já existe no projeto, segue os padrões, e explica cada passo. É como ter um desenvolvedor sênior sentado do lado, só que 24/7.',
    contasNecessarias: [
      {
        nome: 'Conta na Anthropic (Claude.ai)',
        obrigatoria: true,
        observacao: 'Gratuita pra criar. Cadastro em claude.ai com email ou Google.',
      },
      {
        nome: 'Assinatura Claude Pro (ou Max) — recomendado',
        obrigatoria: false,
        observacao: 'US$ 20/mês no Pro. Inclui uso do Claude Code com limites generosos. Se estourar o limite, você espera algumas horas ou faz upgrade.',
      },
      {
        nome: 'Créditos de API — alternativa ao Pro',
        obrigatoria: false,
        observacao: 'Pague por uso via console.anthropic.com. Bom para quem usa muito ocasionalmente, mas pode sair caro no dia a dia.',
      },
      {
        nome: 'Node.js 18+ instalado',
        obrigatoria: true,
        observacao: 'Para instalar via npm. Baixe em nodejs.org — versão "LTS".',
      },
    ],
    servicoRecomendado: {
      nome: 'Claude Code',
      link: 'https://claude.com/claude-code',
      descricao:
        'CLI oficial da Anthropic. Funciona no terminal, como extensão no VS Code/JetBrains, e tem app web em claude.ai/code.',
      precoInicial: 'US$ 20/mês (plano Pro) — inclui uso do Claude Code e do chat em claude.ai.',
      prosCons: {
        pros: [
          'Entende o projeto inteiro — não precisa colar código pra ele',
          'Edita arquivos direto, cria novos, deleta antigos — com sua permissão',
          'Roda comandos no terminal (git, npm, testes) quando você autoriza',
          'Funciona em qualquer editor — não te prende a um IDE específico',
          'Tem "skills", "hooks", "agents" — dá pra personalizar bastante',
          'Custo fixo mensal no Pro, sem surpresa',
        ],
        contras: [
          'Precisa se acostumar com o terminal (mas ele mesmo te ensina)',
          'Plano Pro tem limite — pode travar em sessões muito longas',
          'Alguns recursos exigem plano Max (US$ 100-200/mês) para uso pesado',
        ],
      },
    },
    alternativas: [
      {
        nome: 'Cursor',
        link: 'https://cursor.com',
        descricao: 'IDE completo com IA embutida (fork do VS Code). Mais visual, menos terminal.',
        precoInicial: 'US$ 20/mês',
      },
      {
        nome: 'GitHub Copilot CLI',
        link: 'https://docs.github.com/copilot/github-copilot-in-the-cli',
        descricao: 'Similar ao Claude Code, mas usando os modelos da OpenAI/GitHub. Boa integração com GitHub.',
        precoInicial: 'US$ 10/mês (Copilot individual)',
      },
      {
        nome: 'Aider',
        link: 'https://aider.chat',
        descricao: 'Open source, gratuito. Você conecta sua própria chave de API (Anthropic, OpenAI, Google). Menos polido, mais flexível.',
        precoInicial: 'Grátis (paga só pelo uso da API)',
      },
    ],
    passoAPasso: [
      {
        titulo: 'Crie a conta na Anthropic',
        descricao:
          'Vá em claude.ai e crie conta com seu email ou Google. Use o mesmo email que vai usar no resto das ferramentas (GitHub, Vercel, etc.).',
        dica: 'A conta no claude.ai é a mesma usada no Claude Code — não crie duas.',
      },
      {
        titulo: 'Assine o Claude Pro',
        descricao:
          'Em claude.ai/settings/billing, clique em "Upgrade to Pro" (US$ 20/mês). Isso libera uso generoso no Claude Code e no chat web.',
        dica: 'Se quiser testar antes, pule esse passo e use créditos de API — mas pro uso diário, o Pro compensa MUITO mais.',
      },
      {
        titulo: 'Instale o Node.js',
        descricao:
          'Se não tem Node, baixe em nodejs.org e instale a versão "LTS". Depois, confira abrindo o terminal e digitando: node --version. Deve aparecer algo como v20.x.',
      },
      {
        titulo: 'Instale o Claude Code',
        descricao:
          'No terminal, rode: npm install -g @anthropic-ai/claude-code. Isso instala o comando "claude" no sistema todo. Pode levar 1-2 minutos.',
        dica: 'Se der erro de permissão no Mac/Linux, tente: sudo npm install -g @anthropic-ai/claude-code.',
      },
      {
        titulo: 'Faça login',
        descricao:
          'Entre na pasta do seu projeto (cd /caminho/do/projeto) e rode: claude. Na primeira vez, ele abre o navegador pra você logar com sua conta Anthropic. Confirme e pronto.',
      },
      {
        titulo: 'Peça a primeira tarefa',
        descricao:
          'Com o claude aberto no terminal, digite em português o que quer: "cria um arquivo README.md explicando esse projeto" ou "arruma o bug no login". Ele vai analisar, propor mudanças e pedir autorização antes de mexer em arquivos.',
        dica: 'Quando ele pedir autorização pra rodar comandos ou mudar arquivos, leia antes de aprovar. Você está no controle — ele só executa o que você libera.',
      },
      {
        titulo: 'Aprenda os comandos básicos',
        descricao:
          'Digite /help dentro do claude pra ver tudo que dá pra fazer. Os principais: /clear (limpa a conversa), /review (revisa código), /init (cria um arquivo CLAUDE.md que explica o projeto pra ele), /status (mostra o modelo em uso).',
      },
      {
        titulo: '(Opcional) Instale a extensão do VS Code',
        descricao:
          'Se você prefere mexer no VS Code, instale a extensão "Claude Code" no marketplace. Ela abre o Claude dentro do editor em vez do terminal.',
      },
    ],
    linksUteis: [
      { titulo: 'Site oficial — Claude Code', url: 'https://claude.com/claude-code' },
      { titulo: 'Documentação', url: 'https://docs.claude.com/pt/docs/claude-code/overview' },
      { titulo: 'Preços e planos', url: 'https://claude.ai/upgrade' },
      { titulo: 'Instalação (guia oficial)', url: 'https://docs.claude.com/pt/docs/claude-code/quickstart' },
    ],
  },

  {
    slug: 'chaves-e-segredos',
    titulo: 'Chaves e segredos',
    categoriaSlug: 'api-e-seguranca',
    resumo: 'As "senhas" que conectam seu app aos serviços. Trate como se fosse a senha do seu banco.',
    status: 'completo',
    oQueE:
      'Chave (ou "key") é basicamente uma senha que o serviço te dá pra autorizar o seu app a conversar com ele. Toda vez que você abre uma conta no Supabase, Stripe, Vercel, GitHub, qualquer coisa, o serviço te entrega uma ou mais chaves. Sem elas, o seu app não consegue salvar dados, cobrar cliente, mandar email nem fazer commit.\n\nOs serviços usam NOMES DIFERENTES pra praticamente a mesma coisa. Então quando você ouvir "API key", "token", "secret", "PAT"... é tudo da mesma família. Muda o nome, o tamanho, o formato — mas a natureza é a mesma: credencial secreta que autoriza algo.\n\nOs principais nomes que você vai encontrar:\n\n• API Key — termo mais genérico. Ex.: chave do Google Maps, chave do Resend pra mandar email.\n\n• Publishable Key / anon key (começa com pk_) — a versão PÚBLICA da API key. Pode aparecer no navegador. Ex.: Supabase anon, Stripe pk_test_....\n\n• Secret Key / service_role (começa com sk_) — a versão SECRETA. NUNCA aparece no navegador. Ex.: Stripe sk_test_..., Supabase service_role.\n\n• Personal Access Token (PAT) — credencial pessoal atrelada a um usuário, não a um app. O GitHub usa PAT em casos específicos. Funciona igual a uma secret key.\n\n• OAuth Token / Access Token — gerado automaticamente quando você faz "login com Google" ou "login com GitHub" em algum serviço. Normalmente você nem vê, fica escondido.\n\n• Webhook Secret — pequena senha que garante que um aviso (webhook) veio mesmo do serviço certo. Ex.: Stripe, GitHub Actions.\n\n"Mas então preciso criar um PAT pra usar o GitHub?" — Resposta curta: na imensa maioria dos casos, NÃO. Quando você usa Claude Code, Cursor ou VS Code, eles fazem "login com GitHub" via navegador (OAuth) e cuidam de tudo. PAT é pra cenários avançados: automação, scripts, CI. Se alguém te mandar criar PAT e você não tá entendendo pra quê, desconfia — provavelmente tem jeito mais fácil.',
    porQuePrecisa:
      'Entender isso aqui evita o pior erro de quem está começando: subir uma chave secreta pro GitHub por engano.\n\nAcontece o tempo todo — o arquivo errado vai pro repositório, a chave fica pública, e em minutos alguém encontra e começa a usar em nome da sua conta. Já teve gente que acordou com milhares de reais cobrados no serviço de IA por causa disso.\n\nA boa notícia: você não precisa saber nada técnico. Quem vai guardar, usar e trocar essas chaves é o Claude Code — ele já sabe exatamente onde cada uma vai. Você só precisa saber o que NÃO fazer com elas.',
    passoAPasso: [
      {
        titulo: 'Nunca compartilhe uma chave em chat, print ou vídeo',
        descricao:
          'Se você quiser mostrar o app pra um amigo, cliente ou num vídeo do YouTube, esconde o arquivo .env. Quando pedir ajuda pro Claude Code sobre algum erro, ele já sabe ocultar essas partes — mas se você for copiar pro ChatGPT ou mandar pra outra pessoa, confira antes se não tem nenhuma chave ali.',
      },
      {
        titulo: 'Chaves moram no .env — e o .env não vai pro GitHub',
        descricao:
          'Todo projeto tem um arquivo chamado .env (ou .env.local) que guarda as chaves. Esse arquivo já está listado no .gitignore por padrão — isso significa que o Git ignora ele e nunca sobe pro GitHub. Se o Claude Code configurou o projeto, isso já está feito automaticamente. Você só precisa saber que existe.',
        dica: 'Se você abrir a pasta do projeto no Finder/Explorer e não ver o .env, é porque ele está oculto (nome começa com ponto). Isso é normal.',
      },
      {
        titulo: 'Em produção, as chaves vão nas Environment Variables da Vercel',
        descricao:
          'Quando você publica o app, a Vercel tem uma tela chamada "Environment Variables" onde você cola as mesmas chaves do .env. Assim o app funciona em produção sem as chaves nunca aparecerem no código. Não tem perigo — esse campo na Vercel é privado, ninguém de fora enxerga.',
      },
      {
        titulo: 'Chave pública ≠ chave secreta — não confunda',
        descricao:
          'Se o nome tem "anon", "public", "publishable" ou começa com pk_ → pode usar no frontend (navegador). Se tem "service_role", "secret" ou começa com sk_ → NUNCA aparece no frontend, só no servidor. O Claude Code sabe diferenciar e te avisa se algo estiver no lugar errado — mas é bom você saber também.',
      },
      {
        titulo: 'Se vazou, revoga na hora (não entra em pânico)',
        descricao:
          'Chave vazou por engano? Subiu no GitHub, mandou num print, colocou numa issue pública? Tranquilo: entra no painel do serviço (Supabase, Stripe, etc.), clica em "Rotate" ou "Gerar nova chave", e a antiga para de funcionar na hora. Depois, fala pro Claude Code trocar a chave no .env e nas Environment Variables da Vercel. Em 5 minutos o estrago está contido.',
        dica: 'O GitHub escaneia automaticamente commits atrás de chaves vazadas e avisa os serviços. Muitas vezes a chave já é revogada antes de alguém conseguir usar.',
      },
    ],
    linksUteis: [
      {
        titulo: 'Secret scanning do GitHub (detecção automática)',
        url: 'https://docs.github.com/pt/code-security/secret-scanning/about-secret-scanning',
      },
      {
        titulo: 'Gerenciar Environment Variables na Vercel',
        url: 'https://vercel.com/docs/projects/environment-variables',
      },
    ],
  },

  // Stubs — em breve
  { slug: 'cursor', titulo: 'Cursor', categoriaSlug: 'editor-com-ia', resumo: 'Editor de código com IA integrada (baseado no VS Code).', status: 'em-breve' },
  { slug: 'antigravity', titulo: 'Google Antigravity', categoriaSlug: 'editor-com-ia', resumo: 'IDE agêntica da Google — a IA executa tarefas ponta a ponta controlando editor, terminal e navegador.', status: 'em-breve' },
  { slug: 'vscode', titulo: 'VS Code', categoriaSlug: 'editor-com-ia', resumo: 'Editor clássico da Microsoft — grátis, rápido, maior comunidade.', status: 'em-breve' },
  { slug: 'shadcn-ui', titulo: 'shadcn/ui', categoriaSlug: 'design-ui', resumo: 'Coleção de componentes prontos e bonitos para copiar no seu projeto.', status: 'em-breve' },
  { slug: 'v0', titulo: 'v0 (by Vercel)', categoriaSlug: 'design-ui', resumo: 'Geração de interfaces por IA — descreve, vira código React.', status: 'em-breve' },
  { slug: 'figma', titulo: 'Figma', categoriaSlug: 'design-ui', resumo: 'Ferramenta de design colaborativa. Bom pra desenhar antes de codar.', status: 'em-breve' },
  { slug: 'supabase-auth', titulo: 'Supabase Auth', categoriaSlug: 'autenticacao', resumo: 'Sistema de login já embutido no Supabase — mais simples se já usa.', status: 'em-breve' },
  { slug: 'clerk', titulo: 'Clerk', categoriaSlug: 'autenticacao', resumo: 'Autenticação pronta como componente React, UI bonita.', status: 'em-breve' },
  { slug: 'cloudflare-registrar', titulo: 'Cloudflare Registrar', categoriaSlug: 'dominio', resumo: 'Registre domínios pelo preço de custo, sem remarcação.', status: 'em-breve' },
  { slug: 'registro-br', titulo: 'Registro.br', categoriaSlug: 'dominio', resumo: 'Obrigatório para domínios .com.br. Pago anualmente.', status: 'em-breve' },
  { slug: 'asaas', titulo: 'Asaas', categoriaSlug: 'pagamentos', resumo: 'Pagamentos brasileiros com foco em Pix e boleto.', status: 'em-breve' },
  { slug: 'mercado-pago', titulo: 'Mercado Pago', categoriaSlug: 'pagamentos', resumo: 'Gateway do Mercado Livre. Boa penetração no Brasil.', status: 'em-breve' },
  { slug: 'resend', titulo: 'Resend', categoriaSlug: 'email', resumo: 'API moderna para envio de emails transacionais. Plano grátis decente.', status: 'em-breve' },
  { slug: 'vercel-analytics', titulo: 'Vercel Analytics', categoriaSlug: 'analytics', resumo: 'Analytics nativos da Vercel — Web Vitals e visitas.', status: 'em-breve' },
  { slug: 'posthog', titulo: 'PostHog', categoriaSlug: 'analytics', resumo: 'Produto completo: analytics, session replay, feature flags. Grátis até 1M eventos.', status: 'em-breve' },
]

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug)
}

export function getGuidesByCategory(categoriaSlug: string) {
  return guides.filter((g) => g.categoriaSlug === categoriaSlug)
}
