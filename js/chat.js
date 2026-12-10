/* ==========================================
   ARQUIVO DE LÓGICA DO CHAT (chat.js)
   Motor Inteligente de Pontuação + Perfil Product Builder
   ========================================== */

// 1. BASE DE CONHECIMENTO ESTRUTURADA DA IA DO TITO
const baseDeConhecimento = [
    // --- POSICIONAMENTO & CARREIRA (FDE / PRODUCT BUILDER) ---
    {
        id: "posicionamento",
        peso: 3,
        palavrasChave: [
            "product builder", "forward deployed", "fde", "solutions engineer",
            "product engineer", "perfil", "quem e voce", "sobre voce", "resumo",
            "diferencial", "hibrido", "multidisciplinar"
        ],
        resposta: "Sou um **Product Builder** e **AI & Full-Stack Product Engineer** (com perfil alinhado a **Forward Deployed Engineer**). Uno Engenharia de Software Full-Stack orquestrada com IA, Gestão de Produtos (PO/PM), UX/UI Design e experiência comercial/CX para diagnosticar dores reais, prototipar e lançar produtos digitais completos (0-to-1) em ciclos curtos."
    },
    {
        id: "ia_orquestracao",
        peso: 3,
        palavrasChave: [
            "ia", "inteligencia artificial", "llm", "agentes", "prompt", "vibe coding",
            "orquestracao", "contexto", "automacao", "n8n", "groq", "chatbot"
        ],
        resposta: "Trabalho com **Engenharia de Contexto e Orquestração de IA** aplicada a produtos reais. Uso LLMs, agentes e automações (como n8n e APIs neurais) para acelerar o desenvolvimento Full-Stack e criar funcionalidades inteligentes — como fiz no **xrles.ia** — mantendo sempre rigor arquitetural para evitar dívidas técnicas."
    },

    // --- PROJETOS EM PRODUÇÃO ---
    {
        id: "projetos_geral",
        peso: 2,
        palavrasChave: [
            "projeto", "projetos", "portfolio", "aplicativo", "aplicativos",
            "construiu", "criou", "desenvolveu", "sistemas", "cases", "producao"
        ],
        resposta: "Tenho vários produtos vivos em produção! Os principais são: **StartUUP** (incubadora de Lean Startups), **xrles.ia** (SaaS de leitura de PDFs e síntese neural de voz), **Indagas Ltda.** (plataforma de conteúdo e podcast 24h), **Over Power** (produtividade gamificada), o jogo **Magman** e os portais comerciais da **UUP Software Solutions**. Quer detalhes sobre algum deles?"
    },
    {
        id: "startuup",
        peso: 4,
        palavrasChave: ["startuup", "startup", "incubadora", "mvp", "lean"],
        resposta: "O **StartUUP** é uma plataforma incubadora de Lean Startups que idealizei, arquitetei e desenvolvi com **Next.js, TypeScript, Prisma e PostgreSQL (Supabase)**. Ela ajuda empreendedores a validar MVPs, estruturar roadmaps compartilhados e acompanhar prazos com mecânicas visuais de engajamento."
    },
    {
        id: "xrles",
        peso: 4,
        palavrasChave: ["xrles", "pdf", "voz", "audio", "tts", "leitura", "sintese"],
        resposta: "O **xrles.ia** é um SaaS que construí com **Next.js 16, TypeScript e Tailwind CSS** focado em acessibilidade e produtividade: ele extrai texto de documentos PDF e converte em áudio neural natural de forma *stateless* (sem exigir cadastro ou fricção para o usuário)."
    },
    {
        id: "indagas",
        peso: 4,
        palavrasChave: ["indagas", "podcast", "blog", "artigos", "conteudo"],
        resposta: "A **Indagas Ltda.** é uma plataforma completa de publicação de artigos técnicos e transmissão de podcast 24h (*Indagas Cast*) que desenvolvi com Next.js, banco de dados em nuvem, notificações transacionais e fluxo automatizado de atendimento."
    },
    {
        id: "uup_comercial",
        peso: 4,
        palavrasChave: [
            "uup", "clientes", "livia modas", "lc produtos", "ma construcoes",
            "tito impermeabilizacoes", "ecommerce", "comercial", "vendas"
        ],
        resposta: "Pela **UUP Software Solutions**, atuo de ponta a ponta — da captação comercial e negociação de escopo ao UX Writing, SEO e código. Desenvolvi catálogos digitais e portais orientados à conversão para clientes reais como **Lívia Modas**, **LC Produtos e Serviços**, **MA Construções** e **Tito Impermeabilizações**."
    },
    {
        id: "jogos_overpower",
        peso: 3,
        palavrasChave: [
            "jogo", "jogos", "game", "games", "magman", "over power",
            "overpower", "gamificacao", "claquette", "simulador", "simuladores"
        ],
        resposta: "Adoro unir engenharia e gamificação! Criei o **Magman** (jogo de ação espacial com física e polaridade magnética em JS/web), o **Over Power** (app gamificado de gestão de tarefas), o **Claquette** (UX para descoberta de mídia) e simuladores educacionais em Python."
    },

    // --- EXPERIÊNCIA, LIDERANÇA & SOFT SKILLS ---
    {
        id: "experiencia_unopar",
        peso: 3,
        palavrasChave: [
            "experiencia", "trabalho", "unopar", "suporte", "cx", "cs",
            "atendimento", "prisma", "sla", "brachile", "cliente"
        ],
        resposta: "Além de liderar a **UUP Software Solutions**, atuo na linha de frente comercial, CX e Suporte Técnico na **UNOPAR** (gestão de SLAs no sistema Prisma, escuta ativa e retenção) e liderei o Product Discovery e rituais Scrum como PO & UX Lead na **Brachile**. Isso me dá visão real do usuário antes mesmo de escrever a primeira linha de código."
    },
    {
        id: "lideranca_persuasao",
        peso: 3,
        palavrasChave: [
            "lideranca", "lider", "equipe", "equipes", "comandar", "gestao",
            "po", "pm", "product owner", "product manager", "scrum", "kanban",
            "persuasao", "negociacao", "vender", "imprevistos", "dificuldades"
        ],
        resposta: "Tenho perfil de liderança colaborativa e alta adaptabilidade sob pressão. Minha bagagem em **Gerenciamento de Projetos (Google)**, vendas consultivas e atendimento me permite comandar equipes multidisciplinares, negociar escopo com clareza, contornar imprevistos técnicos e manter o foco rigoroso no MVP."
    },
    {
        id: "pontos_negativos",
        peso: 3,
        palavrasChave: ["negativo", "negativos", "defeito", "defeitos", "fraqueza", "melhorar"],
        resposta: "Como tenho perfil muito inventivo de Product Builder, minha mente às vezes gera ideias demais de uma vez. Contorno isso aplicando disciplina rígida de priorização (**MoSCoW e RICE**), Kanban e definição clara de critérios de aceite para entregar o essencial primeiro."
    },

    // --- STACK TÉCNICA, UX, DADOS & ARTIGO ---
    {
        id: "stack_tecnica",
        peso: 2,
        palavrasChave: [
            "skill", "skills", "habilidade", "habilidades", "tecnologia", "tecnologias",
            "stack", "linguagem", "linguagens", "programacao", "codigo", "front", "back", "full stack"
        ],
        resposta: "Minha stack combina produto, design e código: **Next.js, React.js, TypeScript, JavaScript, Node.js, Python, Dart, PHP, Java e SQL (PostgreSQL, MySQL, Supabase, Firebase)**, além de **Docker, Git/GitHub, n8n, Figma, Jira** e análise de dados com **R**."
    },
    {
        id: "ux_design",
        peso: 3,
        palavrasChave: [
            "ux", "ui", "design", "figma", "acessibilidade", "wcag",
            "ux writing", "microcopy", "seo", "usabilidade", "prototipo"
        ],
        resposta: "Sou certificado em **Google UX Design**. Projeto interfaces centradas no usuário no **Figma**, aplico **Design Thinking, Arquitetura da Informação, UX Writing orientado à conversão, SEO** e diretrizes de acessibilidade (**WCAG**), eliminando fricções e *dark patterns*."
    },
    {
        id: "arquitetura_artigo",
        peso: 3,
        palavrasChave: [
            "arquitetura", "artigo", "pesquisa", "low-code", "low code",
            "iso", "25010", "qualidade", "publicacao", "cientifico"
        ],
        resposta: "Sou autor do estudo científico *'A Importância da Visão Arquitetural na Programação Low-Code'*, onde analiso qualidade sistêmica pela norma **ISO/IEC 25010**, o **Modelo 4+1 de Kruchten**, **Complexidade Ciclomática de McCabe** e os riscos de dívida técnica gerada sem governança em plataformas visuais e IA."
    },

    // --- FORMAÇÃO, CERTIFICAÇÕES & PLANOS ---
    {
        id: "formacao",
        peso: 3,
        palavrasChave: [
            "formacao", "faculdade", "graduacao", "engenharia", "estudo",
            "estudos", "unopar", "periodo", "certificacao", "certificacoes", "google", "coursera"
        ],
        resposta: "Estou no **6º período de Engenharia de Software na UNOPAR** (conclusão em 2027) e possuo três certificações profissionais oficiais do **Google**: **UX Design**, **Project Management** e **Data Analytics**, além de especialização em Python pela University of Michigan."
    },
    {
        id: "futuro_pos",
        peso: 3,
        palavrasChave: ["futuro", "planos", "ambicao", "pos", "pos-graduacao", "especializacao"],
        resposta: "Assim que concluir a graduação em Engenharia de Software, meu próximo passo acadêmico é iniciar a **Pós-Graduação em Arquitetura de Software com Inteligência Artificial**, aprofundando System Design, nuvem e sistemas distribuídos de alta escala."
    },
    {
        id: "extensao",
        peso: 3,
        palavrasChave: ["extensao", "workshop", "ciep", "mentor", "ensino", "voluntario", "palestra"],
        resposta: "Tenho forte atuação em educação tecnológica: planejei e ministrei oficinas práticas de **UX Design, Wireframing, Front-End e Letramento Digital com IA** para estudantes do ensino médio no **CIEP 271 José Bonifácio Tassara**."
    },

    // --- CONTRATAÇÃO, SALÁRIO, INFRA & CONTATO ---
    {
        id: "salario_pj",
        peso: 4,
        palavrasChave: [
            "salario", "pretensao", "remuneracao", "valor", "quanto cobra",
            "pj", "clt", "contrato", "negociacao", "vaga", "oportunidade"
        ],
        resposta: "Estou aberto a oportunidades **CLT ou PJ** (remoto ou híbrido). Para modelos PJ, considero o valor base equivalente ao escopo da posição acrescido de uma margem para cobertura de impostos e encargos. Gosto de avaliar o desafio técnico e o impacto do projeto para chegarmos a um acordo justo para ambos os lados."
    },
    {
        id: "infraestrutura",
        peso: 3,
        palavrasChave: ["material", "equipamento", "equipamentos", "computador", "pc", "internet", "remoto", "home office"],
        resposta: "Tenho estrutura completa e estável para trabalho remoto: ambiente de desenvolvimento configurado (Windows e Linux), conexão de internet de alta velocidade e total autonomia para reuniões e entregas ágeis."
    },
    {
        id: "contato",
        peso: 3,
        palavrasChave: [
            "contato", "email", "e-mail", "telefone", "whatsapp", "linkedin",
            "github", "falar", "chamar", "entrevista", "reuniao"
        ],
        resposta: "Você pode falar diretamente comigo pelo e-mail **magnetotito@gmail.com** (ou **titojneto@gmail.com**), WhatsApp **(+55) 22 99229-6380**, ou acessar meu **LinkedIn** (`/in/juraci-tito-neto`) e **GitHub** (`@Magneto1000`) nos links da página!"
    },

    // --- IDENTIDADE PESSOAL & INTERESSES ---
    {
        id: "identidade",
        peso: 2,
        palavrasChave: ["nome", "sobrenome", "apelido", "tito", "neto", "juraci", "idade", "nascimento", "anos"],
        resposta: "Meu nome completo é **Juraci Nunes Tito Neto**, mas no mercado e entre amigos sou conhecido como **Tito** ou **Tito Neto**. Tenho 34 anos (nascido em 27 de julho de 1992)."
    },
    {
        id: "localizacao",
        peso: 2,
        palavrasChave: ["cidade", "onde mora", "localidade", "localizacao", "estado", "rio", "macabu"],
        resposta: "Moro em **Conceição de Macabu – RJ**, de onde conduzo minhas operações remotas para clientes e projetos em qualquer lugar do Brasil ou do mundo."
    },
    {
        id: "idiomas",
        peso: 3,
        palavrasChave: ["ingles", "idioma", "idiomas", "espanhol", "japones", "lingua"],
        resposta: "Tenho **Inglês Avançado (técnico)** para leitura de documentações, escrita e comunicação em projetos, **Espanhol Intermediário** e conhecimentos básicos de **Japonês**."
    },
    {
        id: "familia",
        peso: 3,
        palavrasChave: ["familia", "casado", "esposa", "filha", "thayna", "julia"],
        resposta: "Sou casado com a **Thayná Martins Ribeiro** e pai orgulhoso da **Julia**. Minha família é a grande motivação por trás da minha dedicação e busca constante por evolução."
    },
    {
        id: "hobbies",
        peso: 2,
        palavrasChave: [
            "hobby", "hobbies", "interesse", "interesses", "xadrez", "futebol",
            "manchester", "anime", "animes", "livro", "terraser", "ficcao", "lazer"
        ],
        resposta: "Fora do código, sou entusiasta de **xadrez competitivo** (Chess.com), torcedor do **Manchester United**, fã de animes com boas tramas (como *Re:Zero* e *A Couple of Cuckoos*) e autor do livro de ficção científica **TERRASER**."
    },

    // --- SAUDAÇÃO & AJUDA (PESO MENOR PARA NÃO ATROPELAR PERGUNTAS REAIS) ---
    {
        id: "saudacao",
        peso: 1,
        palavrasChave: ["oi", "ola", "bom dia", "boa tarde", "boa noite", "e ai", "tudo bem", "opa"],
        resposta: "Olá! Tudo ótimo por aqui. Eu sou a IA do **Tito Neto** (Product Builder & AI Full-Stack Engineer). Você pode me perguntar sobre os **produtos em produção** (como *StartUUP* e *xrles.ia*), **stack técnica**, **liderança e negócios**, **formação** ou **contato**!"
    },
    {
        id: "ajuda",
        peso: 1,
        palavrasChave: ["ajuda", "opcoes", "menu", "o que perguntar", "comandos"],
        resposta: "Experimente perguntar sobre: **'produtos em produção'**, **'stack técnica e IA'**, **'experiência comercial e liderança'**, **'formação e certificações Google'**, **'pretensão PJ/CLT'** ou **'contato'**!"
    }
];

const RESPOSTA_FALLBACK = "Boa pergunta! Ainda não tenho uma resposta específica cadastrada para esse ponto exato, mas posso te contar sobre o perfil **Product Builder** do Tito, seus sistemas em produção (**StartUUP**, **xrles.ia**, **Indagas Ltda.**), sua stack com **Next.js, TypeScript e IA**, ou formas de **contato**. O que gostaria de explorar?";

// 2. UTILITÁRIOS DE NORMALIZAÇÃO E SEGURANÇA
function normalizarTexto(str) {
    return str
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // Remove acentos
        .replace(/[^\w\s-]/g, " ")        // Remove pontuação
        .replace(/\s+/g, " ")
        .trim();
}

function escaparHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

function formatarMarkdownSimples(texto) {
    return texto
        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
        .replace(/\*(.*?)\*/g, '<em class="text-zinc-300">$1</em>');
}

// 3. MECANISMO DE BUSCA POR PONTUAÇÃO DE RELEVÂNCIA
function buscarRespostaIA(textoUsuario) {
    const textoLimpo = normalizarTexto(textoUsuario);
    if (!textoLimpo) return RESPOSTA_FALLBACK;

    const palavrasUsuario = textoLimpo.split(" ");
    let melhorIntent = null;
    let maiorPontuacao = 0;

    for (const item of baseDeConhecimento) {
        let pontuacaoAtual = 0;

        for (const termo of item.palavrasChave) {
            const termoLimpo = normalizarTexto(termo);

            // Verifica correspondência exata de palavra ou expressão composta
            if (termoLimpo.includes(" ")) {
                if (textoLimpo.includes(termoLimpo)) {
                    pontuacaoAtual += item.peso * 2.5; // Bônus para expressão exata
                }
            } else {
                // Match exato de token (evita que "ia" dê falso positivo dentro de "dia" ou "criativa")
                if (palavrasUsuario.includes(termoLimpo)) {
                    pontuacaoAtual += item.peso * 1.5;
                } else if (termoLimpo.length >= 5 && textoLimpo.includes(termoLimpo)) {
                    pontuacaoAtual += item.peso; // Match parcial seguro para palavras maiores
                }
            }
        }

        if (pontuacaoAtual > maiorPontuacao) {
            maiorPontuacao = pontuacaoAtual;
            melhorIntent = item;
        }
    }

    return melhorIntent ? melhorIntent.resposta : RESPOSTA_FALLBACK;
}

// 4. CONTROLADOR VISUAL E EVENTOS
window.toggleChat = function() {
    const win = document.getElementById('chat-window');
    if (!win) return;

    const estaFechado = win.classList.contains('opacity-0');
    if (estaFechado) {
        win.classList.remove('opacity-0', 'pointer-events-none', 'scale-95', 'scale-90');
        win.classList.add('opacity-100', 'pointer-events-auto', 'scale-100');
        setTimeout(() => {
            const input = document.getElementById('chat-input');
            if (input) input.focus();
        }, 150);
    } else {
        win.classList.add('opacity-0', 'pointer-events-none', 'scale-95');
        win.classList.remove('opacity-100', 'pointer-events-auto', 'scale-100');
    }
};
window.enviarPromptRapido = function(texto) {
    const input = document.getElementById('chat-input');
    if (input) {
        input.value = texto;
        window.enviarMensagem(new Event('submit'));
    }
};

window.enviarMensagem = function(e) {
    if (e) e.preventDefault();
    const input = document.getElementById('chat-input');
    const container = document.getElementById('chat-messages');
    if (!input || !container) return;

    const texto = input.value.trim();
    if (!texto) return;

    // 1. Mensagem do Usuário (sanitizada contra XSS)
    const userMsg = document.createElement('div');
    userMsg.className = "flex justify-end";
    userMsg.innerHTML = `
        <div class="bg-zinc-800 text-white border border-white/10 px-3.5 py-2.5 rounded-2xl rounded-tr-sm max-w-[85%] leading-relaxed shadow-sm">
            ${escaparHTML(texto)}
        </div>
    `;
    container.appendChild(userMsg);
    input.value = '';
    container.scrollTop = container.scrollHeight;

    // 2. Indicador temporário de "digitando"
    const digitando = document.createElement('div');
    digitando.className = "flex items-start gap-2.5";
    digitando.innerHTML = `
        <div class="w-7 h-7 rounded-lg bg-zinc-800 border border-white/10 flex items-center justify-center shrink-0">
            <i class="fa-solid fa-robot text-[11px] text-zinc-300"></i>
        </div>
        <div class="bg-white/5 border border-white/10 px-3 py-2 rounded-2xl rounded-tl-sm text-zinc-400 italic">
            Analisando...
        </div>
    `;
    container.appendChild(digitando);
    container.scrollTop = container.scrollHeight;

    // 3. Resposta da IA com formatação rica
    setTimeout(() => {
        container.removeChild(digitando);
        const respostaBruta = buscarRespostaIA(texto);
        const respostaFormatada = formatarMarkdownSimples(respostaBruta);

        const aiMsg = document.createElement('div');
        aiMsg.className = "flex items-start gap-2.5";
        aiMsg.innerHTML = `
            <div class="w-7 h-7 rounded-lg bg-zinc-800 border border-white/10 flex items-center justify-center shrink-0">
                <i class="fa-solid fa-robot text-[11px] text-zinc-300"></i>
            </div>
            <div class="bg-white/5 border border-white/10 p-3 rounded-2xl rounded-tl-sm text-zinc-200 leading-relaxed max-w-[85%]">
                ${respostaFormatada}
            </div>
        `;
        container.appendChild(aiMsg);
        container.scrollTop = container.scrollHeight;
    }, 420);
};