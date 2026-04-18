// Array com as perguntas e respostas sobre a Ordem DeMolay
const quizData = [
    {
        id: 1,
        question: "Em que ano e em qual cidade a Ordem DeMolay foi fundada oficialmente?",
        options: [
            { text: "1910, em Nova York.", correct: false },
            { text: "1919, em Kansas City.", correct: true },
            { text: "1923, em Washington, D.C.", correct: false },
            { text: "1914, em Chicago.", correct: false }
        ],
        explanation: "A Ordem nasceu em 18 de março de 1919, quando Frank S. Land se reuniu com nove jovens no Templo do Rito Escocês em Kansas City, Missouri."
    },
    {
        id: 2,
        question: "Quem é reconhecido mundialmente como o fundador e 'Pai' da Ordem DeMolay?",
        options: [
            { text: "Jacques DeMolay.", correct: false },
            { text: "Louis Lower.", correct: false },
            { text: "Frank Sherman Land.", correct: true },
            { text: "Albert Pike.", correct: false }
        ],
        explanation: 'Conhecido carinhosamente como "Dad Land", ele foi o mentor que idealizou a instituição para oferecer liderança e princípios a jovens que haviam perdido seus pais na 1ª Guerra Mundial.'
    },
    {
        id: 3,
        question: 'Sobre a virtude "Reverência pelas Coisas Sagradas", qual é o requisito básico para um jovem ingressar na Ordem?',
        options: [
            { text: "Ser obrigatoriamente católico.", correct: false },
            { text: "Ser ateu ou agnóstico.", correct: false },
            { text: "Acreditar em um Ser Supremo (Deus).", correct: true },
            { text: "Conhecer profundamente todas as religiões do mundo.", correct: false }
        ],
        explanation: "A Ordem é não-sectária (não exige uma religião específica), mas exige a crença em Deus, ensinando o respeito pela fé e pelas convicções religiosas de cada indivíduo."
    },
    {
        id: 4,
        question: "Jacques DeMolay, o patrono que dá nome à Ordem, foi o último Grão-Mestre de qual organização medieval?",
        options: [
            { text: "Ordem dos Cavaleiros Hospitalários.", correct: false },
            { text: "Ordem de Malta.", correct: false },
            { text: "Ordem dos Cavaleiros Templários.", correct: true },
            { text: "Ordem Teutônica.", correct: false }
        ],
        explanation: "Ele foi o 23º e último Grão-Mestre dos Templários, executado em 1314. Sua lealdade aos seus companheiros, mesmo sob tortura, serve de exemplo de fidelidade para os DeMolays."
    },
    {
        id: 5,
        question: "No emblema da Ordem DeMolay, existem 10 pérolas. O que elas representam historicamente?",
        options: [
            { text: "As 10 virtudes do código de cavalaria.", correct: false },
            { text: "Frank S. Land e os nove jovens fundadores originais.", correct: true },
            { text: "Os 10 mandamentos bíblicos.", correct: false },
            { text: "As 10 primeiras cidades a receberem um Capítulo.", correct: false }
        ],
        explanation: "As pérolas homenageiam o grupo inicial que deu origem à Ordem. Originalmente eram rubis, mas foram substituídas por pérolas conforme os fundadores faleceram (atualmente todas são pérolas)."
    },
    {
        id: 6,
        question: "Qual é a faixa etária permitida para que um jovem seja um membro ativo da Ordem DeMolay?",
        options: [
            { text: "Dos 10 aos 18 anos.", correct: false },
            { text: "Dos 12 aos 21 anos.", correct: true },
            { text: "Dos 15 aos 25 anos.", correct: false },
            { text: "A partir dos 18 anos.", correct: false }
        ],
        explanation: "A Ordem foca no desenvolvimento durante a transição da adolescência para a vida adulta. Aos 21 anos, o jovem atinge a maioridade DeMolay."
    },
    {
        id: 7,
        question: "Como se chama o cargo ocupado pelo jovem eleito para liderar um Capítulo DeMolay?",
        options: [
            { text: "Grande Mestre.", correct: false },
            { text: "Mestre Conselheiro.", correct: true },
            { text: "Presidente Juvenil.", correct: false },
            { text: "Consultor.", correct: false }
        ],
        explanation: "O Mestre Conselheiro é a autoridade máxima juvenil do Capítulo, eleito pelos seus pares para administrar e liderar os trabalhos durante o seu mandato."
    },
    {
        id: 8,
        question: "Ao completar 21 anos, o jovem encerra seu ciclo como membro ativo. Qual título ele passa a receber?",
        options: [
            { text: "Mestre Maçom.", correct: false },
            { text: "Cavaleiro Emérito.", correct: false },
            { text: "Sênior DeMolay.", correct: true },
            { text: "Membro Honorário.", correct: false }
        ],
        explanation: "O título de Sênior indica que o jovem concluiu sua jornada formativa na Ordem e agora deve aplicar os ensinamentos recebidos na vida adulta e na sociedade."
    },
    {
        id: 9,
        question: 'O que a virtude do "Patriotismo" ensina aos membros da Ordem?',
        options: [
            { text: "Que devem ser cidadãos exemplares e respeitar as leis e a bandeira de seu país.", correct: true },
            { text: "Que devem se isolar de questões políticas.", correct: false },
            { text: "Que a carreira militar é o único caminho para um DeMolay.", correct: false },
            { text: "Que o amor à pátria é superior ao amor à família.", correct: false }
        ],
        explanation: "O Patriotismo DeMolay não é fanatismo, mas sim a consciência do dever cívico, o respeito às instituições democráticas e o serviço à comunidade."
    },
    {
        id: 10,
        question: "Quem foi o primeiro jovem a ser iniciado na Ordem DeMolay?",
        options: [
            { text: "Louis Lower", correct: true },
            { text: "Frank Land", correct: false },
            { text: "Clyde Stream", correct: false },
            { text: "Gorman McBride", correct: false }
        ],
        explanation: "Louis Lower foi o primeiro dos nove jovens originais a pedir orientação a Frank Land, tornando-se o primeiro DeMolay do mundo."
    }
];

// Você pode adicionar mais perguntas facilmente expandindo este array
// Cada pergunta deve ter: id, question, options (array com text e correct), e explanation
