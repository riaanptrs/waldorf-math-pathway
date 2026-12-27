import {
  PRIVACY_VERSION,
  SITE_ROOT,
  TERMS_VERSION,
  connectSupabase,
  ensureGuardianSetup,
  schoolYearLabel,
  supabase,
  translateAuthError,
} from "../assets/supabase-client.js?v=20261227-security";

const lessons = window.lessons;
const lessonTranslations = window.lessonTranslations || {};
const lessonWorkedSteps = window.lessonWorkedSteps || {};
const extraPracticeBank = window.extraPracticeBank || {};
const arithmeticReviewSheets = window.arithmeticReviewSheets || [];
const mentalTrickGuides = window.mentalTrickGuides || { grade6: [], grade7: [] };
const sharedDbShape = window.sharedDbShape;
const list = document.querySelector(".lesson-list");
const reviewSheetList = document.querySelector(".review-sheet-list");
const reviewSheetNumber = document.querySelector(".review-sheet__number");
const reviewSheetTitle = document.querySelector(".review-sheet__title");
const reviewSheetFocus = document.querySelector(".review-sheet__focus");
const reviewProblemList = document.querySelector(".review-problem-list");
const trickGradeTabs = document.querySelector(".trick-grade-tabs");
const trickList = document.querySelector(".trick-list");
const trickDetail = document.querySelector(".trick-detail");
const grade = document.querySelector(".exercise__grade");
const title = document.querySelector(".exercise__title");
const time = document.querySelector(".exercise__time");
const prompt = document.querySelector(".exercise__prompt");
const body = document.querySelector(".exercise__body");
const form = document.querySelector(".answer-form");
const answerQuestion = document.querySelector(".answer-form__question");
const answer = document.querySelector("#answer");
const answerLabel = document.querySelector('label[for="answer"]');
const feedback = document.querySelector(".feedback");
const authForm = document.querySelector(".auth-form");
const authMode = document.querySelector("#auth-mode");
const emailInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const registrationFields = document.querySelector(".registration-fields");
const learnerGradeInput = document.querySelector("#student-grade");
const guardianConfirmation = document.querySelector("#guardian-confirmation");
const learnerNicknameInput = document.querySelector("#student-link");
const languageInput = document.querySelector("#language");
const accountStatus = document.querySelector(".account-status");
const learnerName = document.querySelector(".learner-name");
const parentDashboard = document.querySelector(".parent-dashboard");
const progressList = document.querySelector(".progress-list");
const correction = document.querySelector(".correction");
const attemptTools = document.querySelector(".attempt-tools");
const dbBadge = document.querySelector(".db-badge");
const signOutButton = document.querySelector(".sign-out");
const lessonCount = document.querySelector(".lesson-count");
const previousButton = document.querySelector(".lesson-prev");
const nextButton = document.querySelector(".lesson-next");
const gradeFilter = document.querySelector(".grade-filter");
const learningPath = document.querySelector(".learning-path");
const reflectionCard = document.querySelector(".reflection-card");

const ACTIVE_LEARNER_KEY = "wep:active-learner";
const LOCAL_PROGRESS_KEY = "waldorf-math:local-progress:v2";
const LANGUAGE_KEY = "waldorf-math:language";

const copy = {
  pt: {
    brand: "Trilha de Matemática Waldorf",
    navAccount: "Conta",
    navPractice: "Praticar",
    navArithmeticReview: "Revisão",
    navMentalTricks: "Dicas",
    navRhythm: "Ritmo",
    navParent: "Notas para os pais",
    heroEyebrow: "Prática online de matemática do 1º ao 9º ano",
    heroTitle: "Descubra a matemática, passo a passo.",
    heroCopy: "Explore números, formas e ideias em atividades do 1º ao 9º ano. Escolha seu ano e comece: não é preciso criar uma conta.",
    heroButton: "Escolher meu ano",
    sampleLesson: "Experimentar uma atividade",
    skipLink: "Ir para as atividades", searchLabel: "Buscar uma atividade", noResults: "Nenhuma atividade encontrada. Tente outra palavra ou outro ano.",
    introEyebrow: "Primeiro passo",
    introTitle: "Uma trilha do 1º ao 9º ano",
    introCopy:
      "Esta trilha adapta blocos Waldorf em atividades originais. No 1º ano, a criança começa pelo todo, move objetos, descobre partes, encontra as quatro operações como relações e conta com ritmo. Os anos seguintes avançam por aritmética, medida, geometria, frações, matemática financeira, razões e álgebra.",
    accountEyebrow: "Cadastro compartilhado",
    accountTitle: "Entrar ou cadastrar",
    modeLabel: "Modo",
    modeLogin: "Entrar",
    modeRegister: "Cadastrar",
    emailLabel: "Email do responsável",
    passwordLabel: "Senha",
    passwordMinimum: "Use pelo menos 12 caracteres para criar uma conta.",
    learnerLabel: "Apelido do estudante",
    learnerGradeLabel: "Ano do estudante",
    selectLearnerGrade: "Escolha um ano",
    otherLearnerGrade: "1º ao 5º ano ou outro",
    guardianConfirmation: "Sou responsável pelo estudante, li o aviso de privacidade e os termos de uso e autorizo o registro do progresso.",
    privacyLink: "Privacidade e termos de uso",
    guestPrivacy: "Você pode praticar como visitante. O progresso de visitante fica neste navegador e pode ser apagado ao limpar os dados deste site no navegador.",
    accountPrivacy: "Uma conta de responsável usa o email para acesso e confirmação. O apelido, o ano, o idioma, as respostas e o progresso são usados para acompanhar a aprendizagem. A conta e os registros são armazenados no Supabase e compartilhados com a Waldorf English Pathway quando você usa a mesma conta.",
    privacyRequests: "Para solicitar acesso, correção ou exclusão dos dados, escreva para",
    termsCopy: "O cadastro deve ser feito por um responsável. Use um apelido em vez do nome completo do estudante e mantenha a senha da conta em sigilo. As atividades são destinadas à prática de matemática.",
    languageLabel: "Idioma do estudante",
    continueButton: "Continuar",
    currentLearnerEyebrow: "Estudante atual",
    signOut: "Sair",
    practiceEyebrow: "Sala de prática",
    practiceTitle: "Escolha a atividade de hoje",
    geometryCourseLink: "Curso de Geometria · 52 aulas",
    geometryPlansLink: "Planos de Geometria · 1º ao 8º ano",
    mathBlocksLink: "Blocos de Matemática · 1º ao 8º ano",
    gradeFilterLabel: "Escolha o ano",
    allGrades: "Todos os anos",
    pathWarmup: "Aquecer",
    pathDiscover: "Descobrir",
    pathPractice: "Praticar",
    pathCheck: "Conferir",
    pathReflect: "Refletir",
    discoveryTitle: "Experimente do seu jeito",
    discoveryCopy: "Leia a situação, faça uma estimativa e experimente um caminho próprio. Você pode abrir apoio se ficar preso.",
    spiralTitle: "Lembre antes de começar",
    spiralIntro: "Faça estas perguntas oralmente ou no caderno. Elas não bloqueiam a nova descoberta.",
    spiralReveal: "Conferir depois de tentar",
    guideCardTitle: "Para o adulto que acompanha",
    guidePurpose: "Propósito de desenvolvimento",
    guideObserve: "O que observar",
    guidePause: "Quando fazer uma pausa",
    guidePauseCopy: "Pare quando o objetivo da atividade estiver claro. Volte em outro dia se o apoio estiver substituindo o pensamento da criança.",
    supportSummary: "Preciso de uma lembrança ou exemplo",
    guidedSupportSummary: "Passos guiados da atividade principal",
    hintTitle: (attempt) => `Apoio ${attempt} de 3`,
    hintNotice: "Primeiro, observe isto:",
    hintMethod: "Agora experimente este caminho:",
    hintGuide: "Use os passos guiados e tente uma conta parecida antes de ver a resposta.",
    reflectionTitle: "Feche a aula com suas palavras",
    reflectionPrompt: "O que ajudou você a saber que a resposta fazia sentido? Diga em voz alta ou escreva no caderno.",
    reflectionPending: "Conclua a conferência para abrir a reflexão final.",
    subtractionRecoveryLink: "Revisar subtração passo a passo",
    divisionRecoveryLink: "Revisar divisão longa passo a passo",
    fractionRecoveryLink: "Revisar frações desde o significado",
    foundationRecoveryCopy: "Esqueceu uma etapa fundamental? Escolha um diagnóstico curto e retome apenas o nível necessário.",
    arithmeticReviewEyebrow: "Revisão aritmética",
    arithmeticReviewTitle: "Folhas de revisão com explicação guiada",
    arithmeticReviewIntro:
      "Pratique frações, decimais, divisão, conversões e cálculo mental. Cada resposta pode ser conferida com passos.",
    mentalTricksEyebrow: "Dicas de cálculo mental",
    mentalTricksTitle: "Truques guiados do 6º e 7º ano",
    mentalTricksIntro:
      "Escolha uma dica, veja o exemplo passo a passo, entenda por que funciona e tente uma conta parecida.",
    grade6Tricks: "6º ano",
    grade7Tricks: "7º ano",
    trickExample: "Exemplo",
    trickSteps: "Passo a passo",
    trickWhy: "Por que funciona",
    trickPractice: "Tente você",
    trickShowAnswer: "Ver resposta guiada",
    trickHideAnswer: "Esconder resposta",
    trickAnswer: "Resposta guiada",
    reviewSheetLabel: (number) => `Folha ${number}`,
    reviewProblemLabel: (number) => `Exercício ${number}`,
    reviewWorkedExample: "Exemplo resolvido — leia antes de começar",
    reviewWorkedExampleIntro: "Veja como resolver o primeiro exercício. Depois, use o mesmo cuidado nos exercícios restantes.",
    reviewCheck: "Verificar",
    reviewTryAgain: "Tentar de novo",
    reviewShowGuide: "Ver explicação guiada",
    reviewCorrect: "Correto.",
    reviewTry: "Ainda não. Tente de novo ou veja a explicação guiada.",
    previousButton: "Anterior",
    nextButton: "Próxima",
    checkButton: "Verificar",
    rhythmEyebrow: "Ritmo diário",
    rhythmTitle: "Aquecimento antes da tela",
    rhythmStep1: "Estime antes de calcular.",
    rhythmStep2: "Nomeie a operação com suas próprias palavras.",
    rhythmStep3: "Resolva um problema prático devagar.",
    rhythmStep4: "Explique como você conferiu a resposta.",
    parentEyebrow: "Notas para os pais",
    parentTitle: "Progresso e notas do plano de aulas",
    dashboardTitle: "Progresso em matemática dos estudantes vinculados",
    note1Title: "Extração das lições",
    note1Copy:
      "Os tópicos do 1º ao 9º ano são organizados a partir de objetivos Waldorf de matemática, depois reescritos como lições online originais com passos verificáveis e gabaritos.",
    note2Title: "Ciclo de correção",
    note2Copy:
      "Respostas incorretas mostram uma dica de correção e ficam marcadas para revisão até que o estudante envie uma resposta correta.",
    note3Title: "Banco compartilhado",
    note3Copy:
      "Matemática usa a mesma conta Supabase do responsável, registros de estudantes, respostas objetivas e tabelas de progresso de atividades da Waldorf English Pathway.",
    footerCopy:
      "Trilha de Matemática Waldorf é um projeto independente de aprendizagem, com atividades originais adaptadas de referências curriculares próprias.",
    lessonCount: (count) => `${count} atividades de matemática disponíveis`,
    stateCorrect: "Feita",
    stateReview: "Revisar",
    stateOpen: "Abrir",
    questionLabel: "Pergunta",
    answerPromptLabel: "Responda à pergunta:",
    tutorTitle: "Tutor rápido",
    tutorIntro: "Leia em um minuto, depois resolva com passos visíveis.",
    tutorWarmMemory: "1. Lembre",
    tutorWorkedExample: "2. Veja",
    tutorGuidedTry: "3. Tente guiado",
    tutorQuickCheck: "4. Confira",
    tutorDeepDive: "Explicação curta, mas completa",
    tutorCommonMistake: "Erro comum",
    tutorCheckAnswer: "Como conferir",
    tutorRhythm: "Ritmo de trabalho",
    tutorNoGuidedSteps: "Use o ritmo abaixo como seus passos. Diga cada passo antes de calcular.",
    refresherTitle: "Precisa relembrar?",
    refresherMethod: "Método",
    workedTitle: "Como resolver esta conta, passo por passo",
    refresherExample: "Exemplo rápido",
    showSteps: "Resolva os passos da atividade principal",
    finalAnswer: "Sua resposta à atividade principal",
    yourAnswer: "Sua resposta",
    expressionPlaceholder: "Exemplo: 10k - 14",
    numberPlaceholder: "Digite um número",
    stepCorrect: "Correto.",
    stepCorrectImmediate: "Correto — continue para o próximo passo.",
    stepTryImmediate: "Ainda não — confira este passo e tente novamente.",
    stepReview: "Revise este passo antes de continuar.",
    stepReviewWithAnswer: "Revise. Resposta correta:",
    noLearner: "Nenhum estudante está vinculado a esta conta de responsável ainda.",
    guestLearner: "Estudante visitante",
    guardianAccount: "Conta do responsável",
    signInPrompt: "Entre com o mesmo e-mail e senha de responsável usados na Waldorf English Pathway.",
    cloudActive: (name) => `Sincronização em nuvem ativa para ${name}. Este é o mesmo registro de estudante usado pela Waldorf English Pathway.`,
    noLinkedLearner: "Conta do responsável encontrada, mas nenhum estudante está vinculado ainda. Cadastre com um apelido de estudante para adicionar um.",
    progressSuffix: (correct, total) => `${correct}/${total} atividades de matemática corretas`,
    emptyAnswer: "Digite uma resposta primeiro.",
    cloudCorrect: (name) => `Correto. Salvo no portfólio compartilhado de ${name}.`,
    localCorrect: "Correto. Salvo neste dispositivo. Entre na conta para salvar no portfólio compartilhado.",
    catalogPendingCorrect: "Correto. Salvo neste dispositivo; a sincronização em nuvem desta lição será ativada após atualizar o catálogo.",
    cloudTry: "Precisa de correção. Salvo para revisão no portfólio compartilhado. Você pode tentar de novo ou abrir a resposta guiada.",
    localTry: "Precisa de correção. Salvo neste dispositivo. Você pode tentar de novo ou abrir a resposta guiada.",
    catalogPendingTry: "Precisa de correção. Salvo neste dispositivo; a sincronização em nuvem desta lição será ativada após atualizar o catálogo.",
    tryAgainButton: "Tentar de novo",
    guidedAnswerButton: "Ver resposta guiada",
    guidedAnswerTitle: "Resposta guiada",
    parallelRetryButton: "Resolver um problema novo sem a solução",
    correctAnswerLabel: "Resposta correta",
    mathTipTitle: "Dica de cálculo mental",
    extraPracticeTitle: "Treino extra",
    extraPracticeIntro: "Tente mais algumas contas parecidas para firmar o caminho.",
    practiceEntry: "Entrada",
    practiceCore: "Prática central",
    practiceTransfer: "Mudança de olhar",
    practiceReview: "Retorno cumulativo",
    extraAnswerLabel: "Resposta do treino extra",
    checkExtraButton: "Verificar treino",
    extraCorrect: "Correto. Continue enquanto o caminho estiver vivo; pare quando o propósito estiver firme.",
    extraTry: "Ainda não.",
    extraNoticeFormat: "Observe a forma pedida para a resposta antes de calcular novamente.",
    extraNoticeSign: "Compare o sinal da resposta com a direção ou mudança descrita no problema.",
    extraNoticeScale: "Compare sua resposta com 1 e faça uma estimativa da ordem de grandeza.",
    extraNoticeGeneral: "Volte ao inteiro ou à relação original e confira o que cada número representa.",
    extraMethodLead: "Agora experimente este primeiro passo:",
    extraGuideLead: "Depois de estudar os passos, resolva o próximo item sem abrir a solução.",
    saveFailed: (message) => `A resposta foi verificada, mas o salvamento na nuvem falhou: ${message}`,
    enterCredentials: "Digite o e-mail do responsável e a senha.",
    signingIn: "Entrando pelo banco Waldorf compartilhado...",
    enterNickname: "Digite um apelido do estudante para o portfólio compartilhado.",
    creatingAccount: "Criando a conta compartilhada do responsável...",
    accountUnavailable: "O acesso à conta está indisponível. Você pode continuar praticando como visitante.",
    accountCreated: "Se for possível criar a conta, você receberá um e-mail de confirmação. Se já tiver uma conta Waldorf, entre com ela.",
  },
  en: {
    brand: "Waldorf Math Pathway",
    navAccount: "Accounts",
    navPractice: "Practice",
    navArithmeticReview: "Review",
    navMentalTricks: "Tips",
    navRhythm: "Rhythm",
    navParent: "Parent Notes",
    heroEyebrow: "Grade 1 through 9 online math practice",
    heroTitle: "Discover maths, one step at a time.",
    heroCopy: "Explore numbers, shapes and ideas in activities for Grades 1–9. Choose your grade and begin: no account needed.",
    heroButton: "Choose my grade",
    sampleLesson: "Try a sample lesson",
    skipLink: "Skip to activities", searchLabel: "Find an activity", noResults: "No activities found. Try another word or grade.",
    introEyebrow: "Step one",
    introTitle: "A pathway for Grades 1–9",
    introCopy:
      "This path adapts Waldorf math blocks into original activities. Grade 1 begins with the whole, movable objects, discovered parts, four related operations, and rhythmic counting. Later grades continue through arithmetic, measure, geometry, fractions, business math, ratios, and algebra.",
    accountEyebrow: "Shared registration",
    accountTitle: "Sign in or register",
    modeLabel: "Mode",
    modeLogin: "Sign in",
    modeRegister: "Register",
    emailLabel: "Guardian email",
    passwordLabel: "Password",
    passwordMinimum: "Use at least 12 characters to create an account.",
    learnerLabel: "Learner nickname",
    learnerGradeLabel: "Learner grade",
    selectLearnerGrade: "Choose a grade",
    otherLearnerGrade: "Grades 1–5 or other",
    guardianConfirmation: "I am the learner’s guardian. I have read the privacy notice and terms of use and agree to saving the learner’s progress.",
    privacyLink: "Privacy and terms of use",
    guestPrivacy: "You can practise as a guest. Guest progress stays in this browser and can be erased by clearing this site’s browser data.",
    accountPrivacy: "A guardian account uses an email address for sign-in and confirmation. The learner’s nickname, grade, language, answers and progress are used to track learning. Account records are stored in Supabase and shared with Waldorf English Pathway when you use the same account.",
    privacyRequests: "To request access, correction or deletion, email",
    termsCopy: "A guardian must create the account. Use a nickname instead of the learner’s full name and keep the account password private. The activities are for maths practice.",
    languageLabel: "Learner language",
    continueButton: "Continue",
    currentLearnerEyebrow: "Current learner",
    signOut: "Sign out",
    practiceEyebrow: "Lesson studio",
    practiceTitle: "Choose today's activity",
    geometryCourseLink: "Geometry Course · 52 lessons",
    geometryPlansLink: "Geometry Lesson Plans · Grades 1–8",
    mathBlocksLink: "Math Blocks · Grades 1–8",
    gradeFilterLabel: "Choose a grade",
    allGrades: "All grades",
    pathWarmup: "Warm up",
    pathDiscover: "Discover",
    pathPractice: "Practice",
    pathCheck: "Check",
    pathReflect: "Reflect",
    discoveryTitle: "Try it your way",
    discoveryCopy: "Read the situation, make an estimate, and try your own path. Open support if you become stuck.",
    spiralTitle: "Remember before beginning",
    spiralIntro: "Answer these aloud or in a notebook. They do not block the new discovery.",
    spiralReveal: "Check after trying",
    guideCardTitle: "For the accompanying adult",
    guidePurpose: "Developmental purpose",
    guideObserve: "What to observe",
    guidePause: "When to pause",
    guidePauseCopy: "Stop when the purpose of the activity is clear. Return another day if support is beginning to replace the learner's thinking.",
    supportSummary: "I need a reminder or example",
    guidedSupportSummary: "Guided steps for the main activity",
    hintTitle: (attempt) => `Support ${attempt} of 3`,
    hintNotice: "First, notice this:",
    hintMethod: "Now try this path:",
    hintGuide: "Use the guided steps and try a similar problem before seeing the answer.",
    reflectionTitle: "Close the lesson in your own words",
    reflectionPrompt: "What helped you know that your answer made sense? Say it aloud or write it in your notebook.",
    reflectionPending: "Complete the check to open the final reflection.",
    subtractionRecoveryLink: "Review subtraction step by step",
    divisionRecoveryLink: "Review long division step by step",
    fractionRecoveryLink: "Review fractions from their meaning",
    foundationRecoveryCopy: "Forgot a foundational step? Choose a short diagnostic and revisit only the level you need.",
    arithmeticReviewEyebrow: "Arithmetic review",
    arithmeticReviewTitle: "Review sheets with guided explanations",
    arithmeticReviewIntro:
      "Practice fractions, decimals, division, conversions, and mental arithmetic. Every answer can be checked with steps.",
    mentalTricksEyebrow: "Mental math tips",
    mentalTricksTitle: "Guided Grade 6 and 7 tricks",
    mentalTricksIntro:
      "Choose a tip, see the example step by step, understand why it works, and try a similar calculation.",
    grade6Tricks: "Grade 6",
    grade7Tricks: "Grade 7",
    trickExample: "Example",
    trickSteps: "Step by step",
    trickWhy: "Why it works",
    trickPractice: "Try it",
    trickShowAnswer: "See guided answer",
    trickHideAnswer: "Hide answer",
    trickAnswer: "Guided answer",
    reviewSheetLabel: (number) => `Sheet ${number}`,
    reviewProblemLabel: (number) => `Problem ${number}`,
    reviewWorkedExample: "Worked example — read this before you begin",
    reviewWorkedExampleIntro: "Study how the first problem is solved. Then use the same care on the remaining problems.",
    reviewCheck: "Check",
    reviewTryAgain: "Try again",
    reviewShowGuide: "See guided explanation",
    reviewCorrect: "Correct.",
    reviewTry: "Not yet. Try again or open the guided explanation.",
    previousButton: "Previous",
    nextButton: "Next",
    checkButton: "Check",
    rhythmEyebrow: "Daily rhythm",
    rhythmTitle: "Warm up before the screen",
    rhythmStep1: "Estimate before calculating.",
    rhythmStep2: "Name the operation in your own words.",
    rhythmStep3: "Solve one practical problem slowly.",
    rhythmStep4: "Explain how you checked your answer.",
    parentEyebrow: "Parent notes",
    parentTitle: "Progress and lesson plan notes",
    dashboardTitle: "Math progress for linked learners",
    note1Title: "Lesson extraction",
    note1Copy:
      "Grade 1 through 9 topics are sequenced from Waldorf math goals, then rewritten as original online lessons with checkable steps and answer keys.",
    note2Title: "Correction loop",
    note2Copy:
      "Incorrect answers reveal a correction hint and remain marked for review until the student submits a correct answer.",
    note3Title: "Shared database shape",
    note3Copy:
      "Math uses the same Supabase guardian account, learner records, objective responses, and activity progress tables as Waldorf English Pathway.",
    footerCopy:
      "Waldorf Math Pathway is an independent learning project with original activities adapted from owned curriculum references.",
    lessonCount: (count) => `${count} math activities available`,
    stateCorrect: "Done",
    stateReview: "Review",
    stateOpen: "Open",
    questionLabel: "Question",
    answerPromptLabel: "Answer this question:",
    tutorTitle: "Quick tutor",
    tutorIntro: "Read this in one minute, then solve with visible steps.",
    tutorWarmMemory: "1. Remember",
    tutorWorkedExample: "2. See it",
    tutorGuidedTry: "3. Guided try",
    tutorQuickCheck: "4. Check",
    tutorDeepDive: "Short but complete explanation",
    tutorCommonMistake: "Common mistake",
    tutorCheckAnswer: "How to check",
    tutorRhythm: "Work rhythm",
    tutorNoGuidedSteps: "Use the rhythm below as your steps. Say each step before calculating.",
    refresherTitle: "Need a refresher?",
    refresherMethod: "Method",
    workedTitle: "How to solve this, step by step",
    refresherExample: "Quick example",
    showSteps: "Solve the main activity steps",
    finalAnswer: "Your answer to the main activity",
    yourAnswer: "Your answer",
    expressionPlaceholder: "Example: 10k - 14",
    numberPlaceholder: "Enter a number",
    stepCorrect: "Correct.",
    stepCorrectImmediate: "Correct — continue to the next step.",
    stepTryImmediate: "Not yet — check this step and try again.",
    stepReview: "Review this step before continuing.",
    stepReviewWithAnswer: "Review. Correct answer:",
    noLearner: "No learner is linked to this guardian account yet.",
    guestLearner: "Guest learner",
    guardianAccount: "Guardian account",
    signInPrompt: "Sign in with the same guardian email and password used for Waldorf English Pathway.",
    cloudActive: (name) => `Cloud sync active for ${name}. This is the same learner record used by Waldorf English Pathway.`,
    noLinkedLearner: "Guardian account found, but no learner is linked yet. Register with a learner nickname to add one.",
    progressSuffix: (correct, total) => `${correct}/${total} math activities correct`,
    emptyAnswer: "Try entering an answer first.",
    cloudCorrect: (name) => `Correct. Saved to ${name}'s shared portfolio.`,
    localCorrect: "Correct. Saved on this device. Sign in to save it to the shared portfolio.",
    catalogPendingCorrect: "Correct. Saved on this device; cloud sync for this lesson will turn on after the catalogue is updated.",
    cloudTry: "Needs correction. Saved for review in the shared portfolio. You can try again or open the guided answer.",
    localTry: "Needs correction. Saved on this device. You can try again or open the guided answer.",
    catalogPendingTry: "Needs correction. Saved on this device; cloud sync for this lesson will turn on after the catalogue is updated.",
    tryAgainButton: "Try again",
    guidedAnswerButton: "See guided answer",
    guidedAnswerTitle: "Guided answer",
    parallelRetryButton: "Solve a fresh problem without the solution",
    correctAnswerLabel: "Correct answer",
    mathTipTitle: "Mental math tip",
    extraPracticeTitle: "Extra practice",
    extraPracticeIntro: "Try a few more similar problems to make the method steady.",
    practiceEntry: "Entry",
    practiceCore: "Core practice",
    practiceTransfer: "Change of view",
    practiceReview: "Cumulative return",
    extraAnswerLabel: "Extra practice answer",
    checkExtraButton: "Check practice",
    extraCorrect: "Correct. Continue while the idea is alive; stop when the purpose is steady.",
    extraTry: "Not yet.",
    extraNoticeFormat: "Notice the requested answer form before calculating again.",
    extraNoticeSign: "Compare the sign of your answer with the direction or change described in the problem.",
    extraNoticeScale: "Compare your answer with 1 and estimate its order of magnitude.",
    extraNoticeGeneral: "Return to the whole or original relationship and check what each number represents.",
    extraMethodLead: "Now try this first step:",
    extraGuideLead: "After studying the steps, solve the next item without opening its solution.",
    saveFailed: (message) => `The answer was checked, but cloud saving failed: ${message}`,
    enterCredentials: "Enter the guardian email and password.",
    signingIn: "Signing in through the shared Waldorf database...",
    enterNickname: "Enter a learner nickname for the shared portfolio.",
    creatingAccount: "Creating the shared guardian account...",
    accountUnavailable: "Account access is unavailable. You can keep practising as a guest.",
    accountCreated: "If registration is available, you will receive a confirmation email. If you already have a Waldorf account, sign in with it.",
  },
};

let activeLesson = lessons[0];
let currentUser = null;
let learners = [];
let activeLearnerId = null;
let objectiveResponses = [];
let activityProgress = [];
let language = localStorage.getItem(LANGUAGE_KEY) || "pt";
let activeReviewSheetId = arithmeticReviewSheets[0]?.id || null;
let activeTrickGrade = "grade6";
let activeTrickId = mentalTrickGuides.grade6?.[0]?.id || null;
let selectedGrade = "all";
const lessonAttempts = new Map();
const guidedStepTimers = new WeakMap();

function t(key, ...args) {
  const value = copy[language][key];
  return typeof value === "function" ? value(...args) : value;
}

function lessonCopy(lesson) {
  const localizedLesson = language === "pt" ? { ...lesson, ...(lessonTranslations[lesson.id] || {}) } : lesson;
  const workedSteps = lessonWorkedSteps[language]?.[lesson.id] || localizedLesson.memoryRefresh?.workedSteps;
  const mathTip = window.lessonMathTips?.[language]?.[lesson.id] || window.lessonMathTips?.en?.[lesson.id] || null;
  return {
    ...localizedLesson,
    mathTip,
    memoryRefresh: localizedLesson.memoryRefresh
      ? {
          ...localizedLesson.memoryRefresh,
          workedSteps,
        }
      : null,
  };
}

function extraPracticeFor(lesson) {
  const canonical = lessons.find((candidate) => candidate.id === lesson.id) || lesson;
  const bank = extraPracticeBank[language] || extraPracticeBank.en || {};
  const items = [];
  const addPractice = (candidate) => {
    const practice = bank[candidate.id] || extraPracticeBank.en?.[candidate.id] || null;
    if (!practice) return;
    const entries = Array.isArray(practice) ? practice : [practice];
    entries.forEach((entry) => {
      if (items.length < 5 && !items.some((item) => item.prompt === entry.prompt)) items.push(entry);
    });
  };

  addPractice(lesson);
  if (lesson.curatedPracticeOnly) return items;
  const lessonIndex = lessons.findIndex((candidate) => candidate.id === lesson.id);
  lessons
    .slice(0, Math.max(0, lessonIndex))
    .filter((candidate) => candidate.id !== lesson.id && candidate.grade === canonical.grade && candidate.block === canonical.block)
    .forEach(addPractice);
  return items;
}

function availableGrades() {
  return [...new Set(lessons.map((lesson) => lesson.grade))];
}

function filteredLessons() {
  return selectedGrade === "all" ? lessons : lessons.filter((lesson) => lesson.grade === selectedGrade);
}

function renderGradeFilter() {
  if (!gradeFilter) return;
  gradeFilter.innerHTML = [
    `<option value="all">${t("allGrades")}</option>`,
    ...availableGrades().map((item) => `<option value="${item}">${gradeLabel(item)}</option>`),
  ].join("");
  gradeFilter.value = selectedGrade;
}

function gradeLabel(grade) {
  const number = String(grade).match(/\d+/)?.[0];
  return language === "pt" && number ? `${number}º ano` : grade;
}

function applyLanguage() {
  document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  document.title = language === "pt" ? "Trilha de Matemática Waldorf" : "Waldorf Math Pathway";
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute(
      "content",
      language === "pt"
        ? "Um percurso de matemática Waldorf para o 1º ao 9º ano, começando com números vivos, movimento, todo e partes e avançando por aritmética, medida, geometria, frações, razões e álgebra."
        : "A Waldorf-inspired Grade 1 through 9 math path beginning with living numbers, movement, whole-to-parts thinking, and continuing through arithmetic, measurement, geometry, fractions, ratios, and algebra.",
    );
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  languageInput.value = language;
  document.querySelector("#site-language").value = language;
  authForm.dataset.language = language;
  const learnerGrade = learnerGradeInput.value;
  learnerGradeInput.replaceChildren(
    new Option(t("selectLearnerGrade"), ""),
    ...["6", "7", "8", "9"].map((grade) => new Option(gradeLabel(`Grade ${grade}`), grade)),
    new Option(t("otherLearnerGrade"), "outro"),
  );
  learnerGradeInput.value = learnerGrade;
  window.dispatchEvent(new CustomEvent("waldorf-language-change", { detail: language }));
}

function readLocalProgress() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_PROGRESS_KEY)) || [];
  } catch {
    return [];
  }
}

function writeLocalProgress(rows) {
  localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(rows));
}

function activeLearner() {
  return learners.find((learner) => learner.id === activeLearnerId) || null;
}

function setAccountStatus(message, type = "") {
  accountStatus.textContent = message;
  accountStatus.dataset.state = type;
}

function normalizeExpression(value) {
  return value.toLowerCase().replace(/,/g, ".").replace(/\s+/g, "").replace(/\*/g, "");
}

function checkValue(config, rawValue) {
  if (config.polynomial) return window.checkExpandedPolynomial(config, rawValue);
  if (config.answerType === "expression") {
    const normalized = normalizeExpression(rawValue);
    return config.acceptedAnswers.some((accepted) => normalizeExpression(accepted) === normalized);
  }

  const value = Number(rawValue.replace(",", "."));
  if (Number.isNaN(value)) return false;
  return Math.abs(value - config.answer) <= (config.tolerance ?? 0);
}

function checkAnswer(lesson, rawValue) {
  return checkValue(lesson, rawValue);
}

function correctAnswerText(config) {
  if (config.acceptedAnswers?.length) return config.acceptedAnswers[0];
  return String(config.answer);
}

function renderSteps(steps) {
  return steps?.length
    ? `<ol class="worked-steps">${steps.map((step) => `<li>${step}</li>`).join("")}</ol>`
    : "";
}

const tutorSupport = {
  pt: [
    {
      test: /percent|porcent|discount|desconto|interest|juros|growth|crescimento|profit|lucro|budget|orçamento|business|financeira/,
      mistake: "Não misture o valor original, a porcentagem e o resultado. Primeiro encontre a parte percentual, depois decida se deve somar ou subtrair.",
      check: "Compare com 10%, 50% ou 100%. Se a resposta ficar maior ou menor do que esses marcos permitem, revise.",
    },
    {
      test: /fraction|fração|frações|decimal|decim|repeating|dízima|radical|raiz/,
      mistake: "Não trate numerador, denominador e casas decimais como etiquetas soltas. Eles sempre dizem o tamanho das partes.",
      check: "Estime o tamanho: a resposta deve ser menor, maior ou próxima de 1? Depois confira reduzindo ou convertendo.",
    },
    {
      test: /ratio|razão|proportion|propor|rate|taxa|speed|velocidade|scale|escala|unit cost|custo unitário|dimensional/,
      mistake: "Não compare quantidades diferentes sem transformar para a mesma unidade ou para a mesma parte.",
      check: "Escreva as unidades ao lado dos números. Se as unidades finais não combinam com a pergunta, ajuste o caminho.",
    },
    {
      test: /geometry|geometr|measure|medida|metric|métrica|mensuration|mensuração|volume|circle|círculo|pythagorean|pitagoras|distance|distância/,
      mistake: "Não use uma fórmula antes de nomear o que cada medida representa. Raio, diâmetro, altura, área e volume não são a mesma coisa.",
      check: "Confira as unidades: comprimento usa unidade simples, área usa unidade quadrada, volume usa unidade cúbica.",
    },
    {
      test: /álgebra|equation|equac|expression|express|exponent|expoente|system|sistema|slope|inclinação|quadratic|quadrática|linear|function|func/,
      mistake: "Não faça uma operação em apenas um lado da equação. O equilíbrio só permanece se os dois lados recebem o mesmo tratamento.",
      check: "Substitua sua resposta no problema original. Se os dois lados combinam, o valor faz sentido.",
    },
    {
      test: /base|binary|binário|scientific|científica|power|potência/,
      mistake: "Não leia outro sistema de numeração como se fosse sempre base dez. Cada posição tem um valor próprio.",
      check: "Expanda o número em valores de posição ou potências. A soma deve reconstruir o valor pedido.",
    },
    {
      test: /.*/,
      mistake: "Não comece apenas pelo sinal da operação. Primeiro construa ou imagine o todo e identifique as partes que estão mudando.",
      check: "Reconstrua o todo com objetos, desenho ou uma operação inversa. As partes devem voltar à quantidade inicial.",
    },
  ],
  en: [
    {
      test: /percent|discount|interest|growth|profit|budget|business/,
      mistake: "Do not mix up the original amount, the percent part, and the final result. Find the percent part first, then decide whether to add or subtract.",
      check: "Compare with 10%, 50%, or 100%. If the answer is bigger or smaller than those landmarks allow, review it.",
    },
    {
      test: /fraction|decimal|repeating|radical|root/,
      mistake: "Do not treat numerators, denominators, and decimal places as loose labels. They always name the size of the parts.",
      check: "Estimate the size: should the answer be less than, greater than, or close to 1? Then check by reducing or converting.",
    },
    {
      test: /ratio|proportion|rate|speed|scale|unit cost|dimensional/,
      mistake: "Do not compare unlike quantities before turning them into the same unit or the same kind of part.",
      check: "Write the units beside the numbers. If the final units do not match the question, adjust the path.",
    },
    {
      test: /geometry|measure|metric|mensuration|volume|circle|pythagorean|distance/,
      mistake: "Do not use a formula before naming what each measure means. Radius, diameter, height, area, and volume are different things.",
      check: "Check the units: length uses plain units, area uses square units, and volume uses cubic units.",
    },
    {
      test: /algebra|equation|expression|exponent|system|slope|quadratic|linear|function/,
      mistake: "Do not do an operation on only one side of an equation. The balance stays true only when both sides receive the same treatment.",
      check: "Substitute your answer into the original problem. If both sides match, the value makes sense.",
    },
    {
      test: /base|binary|scientific|power/,
      mistake: "Do not read another number system as if it were always base ten. Each position has its own value.",
      check: "Expand the number into place values or powers. The sum should rebuild the value you need.",
    },
    {
      test: /.*/,
      mistake: "Do not begin with the operation sign alone. First build or imagine the whole and identify the parts that are changing.",
      check: "Rebuild the whole with objects, a drawing, or an inverse operation. The parts should return to the starting quantity.",
    },
  ],
};

function lessonSearchText(lesson) {
  return [lesson.id, lesson.grade, lesson.block, lesson.title, lesson.sourceFocus]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function warmupFor(lesson) {
  if (lesson.warmup?.length) return lesson.warmup;
  const year = Number(String(lesson.grade).match(/\d+/)?.[0]);
  if (year <= 2) return language === "pt"
    ? ["Leia a pergunta com alguém, se precisar.", "Conte com suas palavras o que a pergunta pede.", "Separe os objetos ou o material indicado na atividade."]
    : ["Read the question with someone if you need help.", "Say in your own words what the question asks.", "Gather the objects or materials named in the activity."];
  return language === "pt"
    ? ["Leia a pergunta e anote o que você precisa descobrir.", "Anote os números e as unidades que a pergunta fornece.", "Lembre de uma conta, desenho ou ideia que possa ajudar. Registre no caderno ou diga em voz alta."]
    : ["Read the question and note what you need to find.", "Note the numbers and units the question gives you.", "Recall a calculation, drawing or idea that might help. Write it in your notebook or say it aloud."];
}

function discoveryPromptFor(lesson) {
  if (lesson.discoveryPrompt) return lesson.discoveryPrompt;
  const year = Number(String(lesson.grade).match(/\d+/)?.[0]);
  if (year <= 2) return language === "pt"
    ? "Experimente a atividade usando os objetos, movimentos ou desenhos pedidos. Conte o que percebeu e digite sua resposta abaixo. Peça ajuda para ler ou digitar, se precisar."
    : "Try the activity with the objects, movements or drawings it asks for. Say what you noticed and enter your answer below. Ask for help reading or typing if needed.";
  return language === "pt"
    ? "Tente resolver a pergunta no caderno, com um desenho ou uma conta. Depois digite sua resposta abaixo. Se não souber como começar, abra o apoio ou os passos guiados."
    : "Try solving the question in your notebook with a drawing or calculation. Then enter your answer below. If you do not know where to start, open the support or guided steps.";
}

function reflectionPromptFor(lesson) {
  if (lesson.reflectionPrompt) return lesson.reflectionPrompt;
  const year = Number(String(lesson.grade).match(/\d+/)?.[0]);
  if (year <= 2) return language === "pt"
    ? "Mostre com objetos ou um desenho como encontrou a resposta. Conte para alguém o que descobriu."
    : "Show with objects or a drawing how you found the answer. Tell someone what you discovered.";
  return language === "pt"
    ? "Explique no caderno como chegou à resposta e como sabe que ela responde à pergunta. Use suas contas ou um desenho para mostrar."
    : "Explain in your notebook how you found the answer and how you know it answers the question. Use your calculations or a drawing to show this.";
}

function previousLessonsFor(lesson) {
  const index = lessons.findIndex((candidate) => candidate.id === lesson.id);
  if (index <= 0) return [];
  if (lesson.recallIds?.length) {
    return lesson.recallIds.map((id) => lessons.slice(0, index).find((candidate) => candidate.id === id)).filter(Boolean).map(lessonCopy);
  }
  return lessons.slice(0, index).filter((candidate) => candidate.grade === lesson.grade).slice(-3).map(lessonCopy);
}

function renderSpiralRecall(lesson) {
  const previous = previousLessonsFor(lesson);
  if (!previous.length) return "";
  return `<section class="spiral-recall" aria-labelledby="spiral-recall-title">
    <h4 id="spiral-recall-title">${t("spiralTitle")}</h4>
    <p>${t("spiralIntro")}</p>
    <ol>${previous.map((item) => `<li><p>${item.prompt}</p><details><summary>${t("spiralReveal")}</summary><p>${item.correction}</p></details></li>`).join("")}</ol>
  </section>`;
}

function renderFacilitatorCard(lesson) {
  const support = tutorSupportFor(lesson);
  return `<details class="facilitator-card">
    <summary>${t("guideCardTitle")}</summary>
    <div class="facilitator-card__content">
      <p><strong>${t("guidePurpose")}:</strong> ${lesson.memoryRefresh?.idea || lesson.teacherAim}</p>
      <p><strong>${t("guideObserve")}:</strong> ${lesson.teacherObservation || support.check}</p>
      ${lesson.teachingRhythm ? `<p>${lesson.teachingRhythm}</p>` : ""}
      ${Number.parseInt(lesson.grade.replace(/\D/g, ""), 10) <= 8 ? `<p><a href="math-blocks/index.html#grade-${Number.parseInt(lesson.grade.replace(/\D/g, ""), 10)}">${t("mathBlocksLink")}</a></p>` : ""}
      <p><strong>${t("guidePause")}:</strong> ${t("guidePauseCopy")}</p>
    </div>
  </details>`;
}

function tutorSupportFor(lesson) {
  const text = lessonSearchText(lesson);
  const support = tutorSupport[language].find((item) => item.test.test(text)) || tutorSupport[language].at(-1);
  return {
    mistake: lesson.tutorMistake || support.mistake,
    check: lesson.tutorCheck || support.check,
  };
}

function renderQuickTutor(lesson) {
  if (!lesson.memoryRefresh) return "";
  const support = tutorSupportFor(lesson);
  const guidedPreview = lesson.guidedSteps?.length
    ? lesson.guidedSteps.slice(0, 2).map((step) => step.label)
    : [t("tutorNoGuidedSteps")];
  return `
    <section class="quick-tutor" aria-labelledby="quick-tutor-title">
      <div class="quick-tutor__header">
        <div>
          <h4 id="quick-tutor-title">${t("tutorTitle")}</h4>
          <p>${t("tutorIntro")}</p>
        </div>
      </div>
      <div class="quick-tutor__grid">
        <article>
          <span>${t("tutorWarmMemory")}</span>
          <p>${lesson.memoryRefresh.idea}</p>
        </article>
        <article>
          <span>${t("tutorWorkedExample")}</span>
          <p>${lesson.memoryRefresh.example}</p>
        </article>
        <article>
          <span>${t("tutorGuidedTry")}</span>
          <ul>${guidedPreview.map((step) => `<li>${step}</li>`).join("")}</ul>
        </article>
        <article>
          <span>${t("tutorQuickCheck")}</span>
          <p>${support.check}</p>
        </article>
      </div>
    </section>
  `;
}

function renderDeepTutor(lesson) {
  if (!lesson.memoryRefresh) return "";
  const support = tutorSupportFor(lesson);
  return `
    <details class="memory-refresh">
      <summary>${t("tutorDeepDive")}</summary>
      <div class="memory-refresh__content">
        <strong>${t("refresherMethod")}</strong>
        <ol>
          ${lesson.memoryRefresh.method.map((step) => `<li>${step}</li>`).join("")}
        </ol>
        <strong>${t("tutorCommonMistake")}</strong>
        <p>${support.mistake}</p>
        <strong>${t("tutorCheckAnswer")}</strong>
        <p>${support.check}</p>
        <strong>${t("tutorRhythm")}</strong>
        <ol>
          ${lesson.rhythm.map((step) => `<li>${step}</li>`).join("")}
        </ol>
      </div>
    </details>
  `;
}

function localText(value) {
  if (!value || typeof value !== "object") return value || "";
  return value[language] || value.en || value.pt || "";
}

function localList(value) {
  const localized = localText(value);
  return Array.isArray(localized) ? localized : [];
}

function reviewPrompt(problem) {
  return localText(problem.prompt);
}

function reviewSteps(problem) {
  return localText(problem.steps) || [];
}

function reviewAcceptedAnswers(problem) {
  if (problem.acceptedAnswers) return problem.acceptedAnswers;
  if (problem.answerType === "expression") return [String(problem.answer)];
  return null;
}

function reviewAnswerText(problem) {
  const accepted = reviewAcceptedAnswers(problem);
  if (accepted?.length) return accepted[0];
  return String(problem.answer);
}

function checkReviewProblem(problem, rawValue) {
  const config = {
    ...problem,
    acceptedAnswers: reviewAcceptedAnswers(problem),
  };
  return checkValue(config, rawValue);
}

function renderGuidedAnswer(lesson) {
  const displayLesson = lessonCopy(lesson);
  return `
    <section class="guided-answer" data-panel="guided-answer" hidden>
      <h4>${t("guidedAnswerTitle")}</h4>
      <p><strong>${t("correctAnswerLabel")}:</strong> ${correctAnswerText(lesson)}</p>
      ${renderSteps(displayLesson.memoryRefresh?.workedSteps)}
      <p>${displayLesson.correction}</p>
      <button class="button button--small parallel-retry-button" type="button">${t("parallelRetryButton")}</button>
    </section>
  `;
}

function practiceRoleKey(index, count) {
  if (index === 0) return "practiceEntry";
  if (index <= Math.min(2, count - 1)) return "practiceCore";
  if (index === count - 1) return "practiceReview";
  return "practiceTransfer";
}

function practiceNoticeFor(practice, rawValue) {
  if (practice.answerType === "number" && /[%/]/.test(rawValue)) return t("extraNoticeFormat");
  const submitted = Number(rawValue.replace(",", "."));
  const expected = Number(practice.answer);
  if (Number.isFinite(submitted) && Number.isFinite(expected)) {
    if (submitted !== 0 && expected !== 0 && Math.sign(submitted) !== Math.sign(expected)) return t("extraNoticeSign");
    if ((Math.abs(expected) < 1 && Math.abs(submitted) >= 1) || (Math.abs(expected) >= 1 && Math.abs(submitted) < 1)) return t("extraNoticeScale");
  }
  return t("extraNoticeGeneral");
}

function renderExtraPractice(lesson, context = "lesson") {
  const practiceItems = extraPracticeFor(lesson);
  if (!practiceItems.length) return "";
  return `
    <section class="extra-practice" data-panel="extra-practice">
      <h4>${t("extraPracticeTitle")}</h4>
      <p>${t("extraPracticeIntro")}</p>
      <div class="extra-practice__list">
        ${practiceItems
          .map((practice, index) => {
            const inputId = `extra-answer-${context}-${index}`;
            return `
              <article class="extra-practice__item" data-practice-index="${index}" data-attempts="0">
                <p class="practice-role">${t(practice.role || practiceRoleKey(index, practiceItems.length))}</p>
                <p class="extra-practice__prompt">${practice.prompt}</p>
                <label for="${inputId}">${t("extraAnswerLabel")}</label>
                <div class="answer-form__row">
                  <input id="${inputId}" class="extra-answer" autocomplete="off" inputmode="${practice.answerType === "expression" ? "text" : "decimal"}" />
                  <button class="button button--small check-extra" type="button">${t("checkExtraButton")}</button>
                </div>
                <p class="extra-feedback" role="status"></p>
                <div class="extra-solution" hidden>
                  <p><strong>${t("correctAnswerLabel")}:</strong> ${correctAnswerText(practice)}</p>
                  ${renderSteps(practice.steps)}
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function showAttemptTools() {
  const attempt = lessonAttempts.get(activeLesson.id) || 1;
  const displayLesson = lessonCopy(activeLesson);
  const support = tutorSupportFor(displayLesson);
  const methodStep = displayLesson.memoryRefresh?.method?.[0] || displayLesson.rhythm?.[0] || support.check;
  const hint = attempt === 1 ? `${t("hintNotice")} ${support.check}` : attempt === 2 ? `${t("hintMethod")} ${methodStep}` : t("hintGuide");
  attemptTools.hidden = false;
  attemptTools.innerHTML = `
    <section class="attempt-hint" aria-live="polite">
      <strong>${t("hintTitle", Math.min(attempt, 3))}</strong>
      <p>${hint}</p>
    </section>
    <div class="attempt-actions">
      <button class="button button--small try-again" type="button">${t("tryAgainButton")}</button>
      ${attempt >= 3 ? `<button class="button button--small button--ghost show-guided-answer" type="button">${t("guidedAnswerButton")}</button>` : ""}
    </div>
    ${attempt >= 3 ? renderGuidedAnswer(activeLesson) : ""}
  `;
}

function renderDivisionLayout(problem) {
  return problem.divisionLayout
    ? `<pre class="division-layout" aria-label="${language === "pt" ? "Esquema da divisão" : "Division layout"}">${problem.divisionLayout}</pre>`
    : "";
}

function renderFractionVisual(rows) {
  if (!rows?.length) return "";
  return `<section class="fraction-lab" aria-label="Fraction model">
    <p class="eyebrow">${language === "pt" ? "Laboratório visual" : "Visual laboratory"}</p>
    ${rows.map((row) => `<div class="fraction-model"><div class="fraction-bar" style="--parts:${row.parts}">${Array.from({ length: row.parts }, (_, index) => `<span class="${index < row.shaded ? "is-shaded" : ""}"></span>`).join("")}</div><strong>${row.label}</strong></div>`).join("")}
  </section>`;
}

function renderRatioVisual(groups) {
  if (!groups?.length) return "";
  return `<section class="ratio-lab" aria-label="Ratio model">
    <p class="eyebrow">${language === "pt" ? "Relação visível" : "Visible relationship"}</p>
    <div class="ratio-model">${groups.map((group, groupIndex) => `<div class="ratio-group"><div class="ratio-dots">${Array.from({ length: group.count }, () => `<span style="--group:${groupIndex}"></span>`).join("")}</div><strong>${group.label}</strong></div>`).join("")}</div>
  </section>`;
}

function renderGraphVisual(model) {
  if (!model?.points?.length) return "";
  const allPoints = [...model.points, ...(model.secondPoints || [])];
  const maxX = Math.max(1, ...allPoints.map(([x]) => x));
  const maxY = Math.max(1, ...allPoints.map(([, y]) => y));
  const plot = (points, className) => {
    const coordinates = points.map(([x, y]) => `${42 + (x / maxX) * 238},${170 - (y / maxY) * 138}`).join(" ");
    return `${model.line ? `<polyline class="graph-line ${className}" points="${coordinates}" />` : ""}${points.map(([x, y]) => `<circle class="graph-point ${className}" cx="${42 + (x / maxX) * 238}" cy="${170 - (y / maxY) * 138}" r="4"><title>(${x}, ${y})</title></circle>`).join("")}`;
  };
  const rows = model.points.map(([x, y]) => `<tr><td>${x}</td><td>${y}</td></tr>`).join("");
  return `<section class="graph-lab" aria-label="${language === "pt" ? "Tabela e gráfico da relação" : "Relationship table and graph"}">
    <p class="eyebrow">${language === "pt" ? "Da tabela ao gráfico" : "From table to graph"}</p>
    <div class="graph-lab__content">
      <table><thead><tr><th>${model.xLabel}</th><th>${model.yLabel}</th></tr></thead><tbody>${rows}</tbody></table>
      <svg class="coordinate-graph" viewBox="0 0 320 205" role="img" aria-label="${model.yLabel} versus ${model.xLabel}">
        <g class="graph-grid">${[0,1,2,3,4].map((n) => `<line x1="42" y1="${170 - n * 34.5}" x2="280" y2="${170 - n * 34.5}" />`).join("")}${[0,1,2,3,4,5,6].map((n) => `<line x1="${42 + n * 39.67}" y1="32" x2="${42 + n * 39.67}" y2="170" />`).join("")}</g>
        <line class="graph-axis" x1="42" y1="170" x2="292" y2="170" /><line class="graph-axis" x1="42" y1="182" x2="42" y2="22" />
        ${plot(model.points, "graph-series-a")}${model.secondPoints?.length ? plot(model.secondPoints, "graph-series-b") : ""}
        <text x="280" y="194">${model.xLabel}</text><text x="8" y="27">${model.yLabel}</text><text x="29" y="187">0</text>
      </svg>
    </div>
  </section>`;
}

function renderGeometryStory(model) {
  if (!model) return "";
  return `<section class="geometry-story" aria-labelledby="geometry-story-title">
    <p class="eyebrow">${language === "pt" ? "História que vira construção" : "A story that becomes a construction"}</p>
    <h4 id="geometry-story-title">${model.hook}</h4>
    <p class="geometry-story__materials"><strong>${language === "pt" ? "Materiais" : "Materials"}:</strong> ${model.materials}</p>
    <ol>${model.actions.map((action) => `<li>${action}</li>`).join("")}</ol>
    <aside><strong>${language === "pt" ? "Observe antes de calcular" : "Observe before calculating"}:</strong> ${model.observe}</aside>
  </section>`;
}

function renderAlgebraArea(model) {
  if (!model) return "";
  return `<table class="algebra-area"><caption>${model.caption}</caption>
    <thead><tr><th scope="col">×</th>${model.columns.map(term => `<th scope="col">${term}</th>`).join("")}</tr></thead>
    <tbody>${model.rows.map(row => `<tr><th scope="row">${row}</th>${model.columns.map(column => `<td>(${row}) × (${column})</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}

function hideAttemptTools() {
  attemptTools.hidden = true;
  attemptTools.innerHTML = "";
}

function checkExtraPracticeButton(button) {
  const item = button.closest(".extra-practice__item");
  const practiceIndex = Number(item?.dataset.practiceIndex || 0);
  const practice = extraPracticeFor(activeLesson)[practiceIndex];
  const input = item?.querySelector(".extra-answer");
  const extraFeedback = item?.querySelector(".extra-feedback");
  const extraSolution = item?.querySelector(".extra-solution");
  const value = input?.value.trim() || "";

  if (!practice || !extraFeedback) return;

  if (!value) {
    extraFeedback.textContent = t("emptyAnswer");
    extraFeedback.dataset.state = "neutral";
    return;
  }

  const isCorrect = checkValue(practice, value);
  if (isCorrect) {
    item.dataset.attempts = "0";
    extraFeedback.textContent = t("extraCorrect");
    extraFeedback.dataset.state = "correct";
    if (extraSolution) extraSolution.hidden = true;
    const nextInput = item.nextElementSibling?.querySelector(".extra-answer");
    (nextInput || answer).focus();
    return;
  }

  const attempts = Number(item.dataset.attempts || 0) + 1;
  item.dataset.attempts = String(attempts);
  extraFeedback.dataset.state = "try";
  if (attempts === 1) {
    extraFeedback.textContent = `${t("extraTry")} ${practiceNoticeFor(practice, value)}`;
    if (extraSolution) extraSolution.hidden = true;
    return;
  }
  if (attempts === 2) {
    const firstStep = practice.hint || practice.steps?.[0] || lessonCopy(activeLesson).memoryRefresh?.method?.[0] || tutorSupportFor(lessonCopy(activeLesson)).check;
    extraFeedback.textContent = `${t("extraTry")} ${t("extraMethodLead")} ${firstStep}`;
    if (extraSolution) extraSolution.hidden = true;
    return;
  }
  extraFeedback.textContent = `${t("extraTry")} ${t("extraGuideLead")}`;
  if (extraSolution) extraSolution.hidden = false;
}

function evaluateGuidedStepInput(input, showIncorrect = false) {
  const index = Number(input.dataset.stepIndex);
  const step = activeLesson.guidedSteps?.[index];
  const row = input.closest(".guided-step");
  const status = row?.querySelector(".step-feedback");
  if (!step || !row || !status) return false;

  const rawValue = input.value.trim();
  if (!rawValue) {
    delete row.dataset.state;
    input.removeAttribute("aria-invalid");
    status.textContent = "";
    return false;
  }

  const isCorrect = checkValue(step, rawValue);
  if (isCorrect) {
    row.dataset.state = "correct";
    input.setAttribute("aria-invalid", "false");
    status.textContent = t("stepCorrectImmediate");
    return true;
  }

  delete row.dataset.state;
  input.removeAttribute("aria-invalid");
  status.textContent = "";
  if (showIncorrect) {
    row.dataset.state = "try";
    input.setAttribute("aria-invalid", "true");
    status.textContent = t("stepTryImmediate");
  }
  return false;
}

function evaluateGuidedSteps(lesson) {
  if (!lesson.guidedSteps?.length) return { allCorrect: true, used: false, answers: [] };

  const answers = lesson.guidedSteps.map((step, index) => {
    const input = document.querySelector(`[data-step-index="${index}"]`);
    const rawValue = input?.value.trim() || "";
    const isCorrect = rawValue !== "" && checkValue(step, rawValue);
    return { input, rawValue, isCorrect, correct: correctAnswerText(step) };
  });

  const mayRevealStepAnswers = (lessonAttempts.get(lesson.id) || 0) >= 2;
  answers.forEach((result, index) => {
    const row = result.input?.closest(".guided-step");
    const status = row?.querySelector(".step-feedback");
    if (!row || !status) return;
    row.dataset.state = result.isCorrect ? "correct" : "try";
    status.textContent = result.isCorrect
      ? t("stepCorrect")
      : mayRevealStepAnswers
        ? `${t("stepReviewWithAnswer")} ${answers[index].correct}`
        : t("stepReview");
  });

  return {
    allCorrect: answers.every((result) => result.isCorrect),
    used: answers.some((result) => result.rawValue !== ""),
    answers,
  };
}

function getLessonProgress(lesson) {
  const response = objectiveResponses.find((entry) => entry.activity_key === lesson.activityKey);
  if (response) return response.is_correct ? "correct" : "needs-correction";

  const completed = activityProgress.find((entry) => entry.activity_key === lesson.activityKey && entry.completed);
  if (completed) return "correct";

  if (!currentUser) {
    const local = readLocalProgress().find((entry) => entry.lessonId === lesson.id);
    return local?.status || null;
  }

  return null;
}

async function loadCloudProgress() {
  const learner = activeLearner();
  objectiveResponses = [];
  activityProgress = [];
  if (!learner) return;

  const activityKeys = lessons.map((lesson) => lesson.activityKey);
  const [responsesResult, progressResult] = await Promise.all([
    supabase
      .from("objective_responses")
      .select("activity_key, question_key, selected_answer, is_correct, updated_at")
      .eq("learner_id", learner.id)
      .in("activity_key", activityKeys),
    supabase
      .from("activity_progress")
      .select("activity_key, completed, confidence, updated_at")
      .eq("learner_id", learner.id)
      .in("activity_key", activityKeys),
  ]);

  if (responsesResult.error) throw responsesResult.error;
  if (progressResult.error) throw progressResult.error;
  objectiveResponses = responsesResult.data || [];
  activityProgress = progressResult.data || [];
}

async function saveLessonProgress(lesson, value, isCorrect) {
  const now = new Date().toISOString();
  const learner = activeLearner();

  function saveLocal() {
    const progress = readLocalProgress();
    const existingIndex = progress.findIndex((entry) => entry.lessonId === lesson.id);
    const next = {
      siteSlug: sharedDbShape.siteSlug,
      subjectSlug: sharedDbShape.subjectSlug,
      lessonId: lesson.id,
      activityKey: lesson.activityKey,
      status: isCorrect ? "correct" : "needs-correction",
      lastAnswer: value,
      updatedAt: now,
    };
    if (existingIndex >= 0) progress[existingIndex] = next;
    else progress.push(next);
    writeLocalProgress(progress);
  }

  if (!learner) {
    saveLocal();
    return "local";
  }

  const responsePayload = {
    learner_id: learner.id,
    activity_key: lesson.activityKey,
    question_key: "answer",
    selected_answer: value,
    is_correct: isCorrect,
    updated_at: now,
  };
  const progressPayload = {
    learner_id: learner.id,
    activity_key: lesson.activityKey,
    completed: isCorrect,
    confidence: isCorrect ? "independent" : "needs_practice",
    last_opened_at: now,
    completed_at: isCorrect ? now : null,
    updated_at: now,
  };

  const [responseResult, progressResult] = await Promise.all([
    supabase.from("objective_responses").upsert(responsePayload, {
      onConflict: "learner_id,activity_key,question_key",
    }),
    supabase.from("activity_progress").upsert(progressPayload, {
      onConflict: "learner_id,activity_key",
    }),
  ]);

  const saveError = responseResult.error || progressResult.error;
  if (saveError) {
    const message = String(saveError.message || "");
    if (saveError.code === "23503" && message.includes("course_activities")) {
      saveLocal();
      return "catalog-pending";
    }
    throw saveError;
  }
  await loadCloudProgress();
  return "cloud";
}

function renderList() {
  const query = document.querySelector("#lesson-search").value;
  const fold = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const visibleLessons = filteredLessons().filter(lesson => {
    const display = lessonCopy(lesson);
    return fold([display.title, display.block, lesson.id].join(" ")).includes(fold(query));
  });
  lessonCount.textContent = t("lessonCount", visibleLessons.length);
  list.innerHTML = visibleLessons
    .map((lesson) => {
      const displayLesson = lessonCopy(lesson);
      const state = getLessonProgress(lesson);
      const stateLabel = state === "correct" ? t("stateCorrect") : state ? t("stateReview") : t("stateOpen");
      return `
        <button class="lesson-card" data-id="${lesson.id}" type="button" aria-current="${lesson.id === activeLesson.id ? "true" : "false"}">
          <span>${gradeLabel(displayLesson.grade)} - ${displayLesson.block}</span>
          <strong>${displayLesson.title}</strong>
          <small>${[displayLesson.time, displayLesson.learningStage].filter(Boolean).join(" · ")}</small>
          <em data-state="${state ?? "open"}">${stateLabel}</em>
        </button>
      `;
    })
    .join("") || `<p role="status">${t("noResults")}</p>`;
}

function renderReviewSheets() {
  if (!reviewSheetList || !reviewProblemList || !arithmeticReviewSheets.length) return;
  const activeSheet = arithmeticReviewSheets.find((sheet) => sheet.id === activeReviewSheetId) || arithmeticReviewSheets[0];
  activeReviewSheetId = activeSheet.id;

  reviewSheetList.innerHTML = arithmeticReviewSheets
    .map(
      (sheet) => `
        <button class="review-sheet-card${sheet.id === activeSheet.id ? " is-active" : ""}" data-id="${sheet.id}" type="button">
          <span>${t("reviewSheetLabel", sheet.number)}</span>
          <strong>${localText(sheet.title)}</strong>
          <small>${localText(sheet.focus)}</small>
        </button>
      `,
    )
    .join("");

  reviewSheetNumber.textContent = t("reviewSheetLabel", activeSheet.number);
  reviewSheetTitle.textContent = localText(activeSheet.title);
  reviewSheetFocus.textContent = localText(activeSheet.focus);
  const [workedExample, ...studentProblems] = activeSheet.problems;
  const workedExampleMarkup = workedExample
    ? `<article class="review-worked-example" aria-labelledby="review-worked-example-title">
        <p class="eyebrow" id="review-worked-example-title">${t("reviewWorkedExample")}</p>
        <p>${t("reviewWorkedExampleIntro")}</p>
        <div class="review-problem__top">
          <span>${t("reviewProblemLabel", 1)}</span>
          <strong>${reviewPrompt(workedExample)}</strong>
        </div>
        <p><strong>${t("correctAnswerLabel")}:</strong> ${reviewAnswerText(workedExample)}</p>
        ${renderSteps(reviewSteps(workedExample))}
        ${renderDivisionLayout(workedExample)}
      </article>`
    : "";
  reviewProblemList.innerHTML = workedExampleMarkup + studentProblems
    .map(
      (problem, index) => `
        <article class="review-problem" data-problem-id="${problem.id}">
          <div class="review-problem__top">
            <span>${t("reviewProblemLabel", index + 2)}</span>
            <strong>${reviewPrompt(problem)}</strong>
          </div>
          <div class="review-problem__controls">
            <input class="review-answer" autocomplete="off" inputmode="${problem.answerType === "expression" ? "text" : "decimal"}" />
            <button class="button button--small review-check" type="button">${t("reviewCheck")}</button>
            <button class="button button--small button--ghost review-retry" type="button" hidden>${t("reviewTryAgain")}</button>
            <button class="button button--small button--ghost review-guide-toggle" type="button" hidden>${t("reviewShowGuide")}</button>
          </div>
          <p class="review-feedback" role="status"></p>
          <div class="review-guide" hidden>
            <p><strong>${t("correctAnswerLabel")}:</strong> ${reviewAnswerText(problem)}</p>
            ${renderSteps(reviewSteps(problem))}
            ${renderDivisionLayout(problem)}
          </div>
        </article>
      `,
    )
    .join("");
}

function activeTricks() {
  return mentalTrickGuides[activeTrickGrade] || [];
}

function activeTrick() {
  const tricks = activeTricks();
  return tricks.find((trick) => trick.id === activeTrickId) || tricks[0] || null;
}

function renderMentalTricks() {
  if (!trickList || !trickDetail) return;
  const tricks = activeTricks();
  const trick = activeTrick();
  activeTrickId = trick?.id || null;

  document.querySelectorAll(".trick-grade-tab").forEach((button) => {
    const isActive = button.dataset.grade === activeTrickGrade;
    button.classList.toggle("is-active", isActive);
    button.classList.toggle("button--ghost", !isActive);
  });

  trickList.innerHTML = tricks
    .map(
      (item, index) => `
        <button class="trick-card${item.id === activeTrickId ? " is-active" : ""}" data-id="${item.id}" type="button">
          <span>${index + 1}</span>
          <strong>${localText(item.title)}</strong>
        </button>
      `,
    )
    .join("");

  if (!trick) {
    trickDetail.innerHTML = "";
    return;
  }

  trickDetail.innerHTML = `
    <div class="trick-detail__header">
      <p class="eyebrow">${activeTrickGrade === "grade6" ? t("grade6Tricks") : t("grade7Tricks")}</p>
      <h3>${localText(trick.title)}</h3>
      <p>${localText(trick.idea)}</p>
    </div>
    <div class="trick-example">
      <span>${t("trickExample")}</span>
      <strong>${trick.example}</strong>
    </div>
    <section class="trick-panel">
      <h4>${t("trickSteps")}</h4>
      <ol class="worked-steps">
        ${localList(trick.steps).map((step) => `<li>${step}</li>`).join("")}
      </ol>
    </section>
    <section class="trick-panel trick-panel--why">
      <h4>${t("trickWhy")}</h4>
      <p>${localText(trick.why)}</p>
    </section>
    <section class="trick-panel trick-panel--practice">
      <h4>${t("trickPractice")}</h4>
      <p class="trick-practice__prompt">${trick.practice}</p>
      <button class="button button--small button--ghost trick-answer-toggle" type="button">${t("trickShowAnswer")}</button>
      <div class="trick-answer" hidden>
        <strong>${t("trickAnswer")}</strong>
        <p>${localText(trick.answer)}</p>
      </div>
    </section>
  `;
}

function setCurrentPhase(phase) {
  learningPath?.querySelectorAll("li").forEach((item) => {
    const button = item.querySelector("button[data-phase]");
    const isCurrent = button?.dataset.phase === phase;
    item.classList.toggle("is-current", isCurrent);
    if (isCurrent) button.setAttribute("aria-current", "step");
    else button?.removeAttribute("aria-current");
  });
}

function navigateToPhase(phase) {
  const target = document.querySelector(`[data-phase-section="${phase}"]`);
  if (!target) return;
  if (target.matches("details")) target.open = true;
  setCurrentPhase(phase);
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  target.focus({ preventScroll: true });
}

function renderExercise(lesson) {
  activeLesson = lesson;
  const displayLesson = lessonCopy(lesson);
  grade.textContent = `${gradeLabel(displayLesson.grade)} - ${displayLesson.block}`;
  title.textContent = displayLesson.title;
  time.textContent = [displayLesson.time, displayLesson.learningStage].filter(Boolean).join(" · ");
  prompt.textContent = displayLesson.prompt;
  const answerQuestionLabel = document.createElement("strong");
  answerQuestionLabel.textContent = t("answerPromptLabel");
  answerQuestion.replaceChildren(answerQuestionLabel, document.createTextNode(` ${displayLesson.prompt}`));
  feedback.textContent = "";
  feedback.dataset.state = "neutral";
  correction.hidden = true;
  correction.textContent = displayLesson.correction;
  hideAttemptTools();
  lessonAttempts.set(lesson.id, 0);
  answerLabel.textContent = displayLesson.guidedSteps?.length ? t("finalAnswer") : t("yourAnswer");
  answer.value = "";
  answer.placeholder = lesson.answerType === "expression" ? t("expressionPlaceholder") : t("numberPlaceholder");
  answer.inputMode = lesson.answerType === "expression" ? "text" : "decimal";
  setCurrentPhase("discover");
  reflectionCard.classList.add("is-pending");
  reflectionCard.innerHTML = `<h4>${t("reflectionTitle")}</h4><p>${t("reflectionPending")}</p>`;
  body.innerHTML = `
    <section class="warmup-card" data-phase-section="warmup" tabindex="-1">
      <h4>${t("pathWarmup")}</h4>
      <ol>${warmupFor(displayLesson).map((step) => `<li>${step}</li>`).join("")}</ol>
    </section>
    ${renderSpiralRecall(lesson)}
    ${renderFractionVisual(displayLesson.visualModel)}
    ${renderRatioVisual(displayLesson.ratioModel)}
    ${renderGraphVisual(displayLesson.graphModel)}
    ${renderGeometryStory(displayLesson.storyModel)}
    ${renderAlgebraArea(displayLesson.algebraAreaModel)}
    ${window.renderGeometryDiscovery?.(lesson, language) || ""}
    <section class="discovery-card">
      <span>1</span>
      <div><h4>${displayLesson.discoveryTitle || t("discoveryTitle")}</h4><p>${discoveryPromptFor(displayLesson)}</p></div>
    </section>
    <details class="lesson-support">
      <summary>${t("supportSummary")}</summary>
      <div class="lesson-support__content">
        ${renderQuickTutor(displayLesson)}
        ${
          displayLesson.memoryRefresh?.workedSteps?.length
            ? `<section class="worked-solution" aria-labelledby="worked-solution-title">
            <h4 id="worked-solution-title">${t("workedTitle")}</h4>
            <ol class="worked-steps">
              ${displayLesson.memoryRefresh.workedSteps.map((step) => `<li>${step}</li>`).join("")}
            </ol>
          </section>`
            : ""
        }
        ${renderDeepTutor(displayLesson)}
      </div>
    </details>
    ${
      Number(displayLesson.grade.match(/\d+/)?.[0] || 0) >= 5
        ? `<aside class="subtraction-recovery-callout">
            <p>${t("foundationRecoveryCopy")}</p>
            <div class="recovery-actions">
              <a class="button button--small button--ghost subtraction-recovery-link" href="#arithmetic-review">${t("subtractionRecoveryLink")}</a>
              <a class="button button--small button--ghost division-recovery-link" href="#arithmetic-review">${t("divisionRecoveryLink")}</a>
              <a class="button button--small button--ghost fraction-recovery-link" href="#arithmetic-review">${t("fractionRecoveryLink")}</a>
            </div>
          </aside>`
        : ""
    }
    ${
      displayLesson.mathTip
        ? `<aside class="math-tip">
            <strong>${t("mathTipTitle")}</strong>
            <p><span>${displayLesson.mathTip.source}:</span> ${displayLesson.mathTip.text}</p>
          </aside>`
        : ""
    }
    ${
      displayLesson.guidedSteps?.length
        ? `<details class="guided-support"><summary>${t("guidedSupportSummary")}</summary><div class="guided-steps">
            <h4>${t("showSteps")}</h4>
            ${displayLesson.guidedSteps
              .map(
                (step, index) => `
                  <label class="guided-step">
                    <span>${step.label}</span>
                    <input data-step-index="${index}" autocomplete="off" inputmode="${step.answerType === "expression" ? "text" : "decimal"}" aria-describedby="step-feedback-${index}" />
                    <small id="step-feedback-${index}" class="step-feedback" aria-live="polite"></small>
                  </label>
                `,
              )
              .join("")}
          </div></details>`
        : ""
    }
    <details class="practice-set" data-phase-section="practice" tabindex="-1">
      <summary>${t("extraPracticeTitle")}</summary>
      ${renderExtraPractice(displayLesson)}
    </details>
    ${renderFacilitatorCard(displayLesson)}
    ${lesson.grade === "Grade 7" ? `<p class="compound-proportion-link"><a href="compound-proportion/index.html">${language === "pt" ? "Após variação direta/inversa e equações simples: Regra de Três Composta · 3 exemplos guiados e 15 problemas" : "After direct/inverse change and simple equations: Compound Proportion · 3 guided examples and 15 problems"}</a></p>` : ""}
  `;

  window.bindGeometryDiscovery?.(body);

  document.querySelectorAll(".lesson-card").forEach((card) => {
    card.classList.toggle("is-active", card.dataset.id === lesson.id);
    card.setAttribute("aria-current", String(card.dataset.id === lesson.id));
  });
  const visibleLessons = filteredLessons();
  const visibleIndex = visibleLessons.findIndex((item) => item.id === lesson.id);
  previousButton.disabled = visibleIndex <= 0;
  nextButton.disabled = visibleIndex < 0 || visibleIndex >= visibleLessons.length - 1;
}

function renderParentDashboard() {
  if (!currentUser) return;
  progressList.replaceChildren();
  if (!learners.length) {
    const item = document.createElement("li");
    item.textContent = t("noLearner");
    progressList.append(item);
    return;
  }

  for (const learner of learners) {
    const isActive = learner.id === activeLearnerId;
    const correct = isActive
      ? lessons.filter((lesson) => getLessonProgress(lesson) === "correct").length
      : 0;
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.className = "learner-choice" + (isActive ? " is-active" : "");
    button.dataset.learnerId = learner.id;
    button.type = "button";
    // Learner nicknames and grade labels are data, never HTML.
    button.textContent = `${learner.nickname} (${schoolYearLabel(learner.school_year)})`;
    item.append(button);
    if (isActive) item.append(document.createTextNode(" " + t("progressSuffix", correct, lessons.length)));
    progressList.append(item);
  }
}

function renderAccount() {
  dbBadge.textContent = `Supabase ${sharedDbShape.accountNamespace} / ${sharedDbShape.siteSlug}`;

  if (!currentUser) {
    learnerName.textContent = t("guestLearner");
    setAccountStatus(t(accountUnavailable ? "accountUnavailable" : "signInPrompt"));
    parentDashboard.hidden = true;
    signOutButton.hidden = true;
    renderList();
    return;
  }

  const learner = activeLearner();
  learnerName.textContent = learner ? learner.nickname : currentUser.email || t("guardianAccount");
  parentDashboard.hidden = false;
  signOutButton.hidden = false;
  setAccountStatus(
    learner
      ? t("cloudActive", learner.nickname)
      : t("noLinkedLearner"),
    learner ? "success" : "error",
  );
  renderParentDashboard();
  renderList();
}

function moveLesson(step) {
  const visibleLessons = filteredLessons();
  const lessonIndex = visibleLessons.findIndex((lesson) => lesson.id === activeLesson.id);
  const nextLesson = visibleLessons[lessonIndex + step];
  if (!nextLesson) return;
  renderExercise(nextLesson);
}

async function chooseLearner(learnerId) {
  activeLearnerId = learnerId;
  localStorage.setItem(ACTIVE_LEARNER_KEY, learnerId);
  try {
    await loadCloudProgress();
  } catch (error) {
    setAccountStatus(translateAuthError(error), "error");
  }
  renderAccount();
}

async function finishSignIn(user) {
  currentUser = user;
  const savedLanguage = user.user_metadata?.preferred_language || user.user_metadata?.learner_language;
  if (savedLanguage === "pt" || savedLanguage === "en") {
    language = savedLanguage;
    localStorage.setItem(LANGUAGE_KEY, language);
    applyLanguage();
    renderReviewSheets();
    renderMentalTricks();
  }
  learners = await ensureGuardianSetup(user);
  const remembered = localStorage.getItem(ACTIVE_LEARNER_KEY);
  activeLearnerId = learners.some((learner) => learner.id === remembered)
    ? remembered
    : learners[0]?.id || null;
  await loadCloudProgress();
  renderAccount();
}

list.addEventListener("click", (event) => {
  const card = event.target.closest(".lesson-card");
  if (!card) return;
  const nextLesson = lessons.find((lesson) => lesson.id === card.dataset.id);
  renderExercise(nextLesson);
  renderList();
  const title = document.querySelector(".exercise__title");
  title.tabIndex = -1;
  title.focus();
});

gradeFilter?.addEventListener("change", () => {
  selectedGrade = gradeFilter.value;
  const nextLesson = filteredLessons()[0];
  renderList();
  if (nextLesson) renderExercise(nextLesson);
});

reviewSheetList?.addEventListener("click", (event) => {
  const card = event.target.closest(".review-sheet-card");
  if (!card) return;
  activeReviewSheetId = card.dataset.id;
  renderReviewSheets();
});

trickGradeTabs?.addEventListener("click", (event) => {
  const button = event.target.closest(".trick-grade-tab");
  if (!button) return;
  activeTrickGrade = button.dataset.grade;
  activeTrickId = mentalTrickGuides[activeTrickGrade]?.[0]?.id || null;
  renderMentalTricks();
});

trickList?.addEventListener("click", (event) => {
  const card = event.target.closest(".trick-card");
  if (!card) return;
  activeTrickId = card.dataset.id;
  renderMentalTricks();
});

trickDetail?.addEventListener("click", (event) => {
  const button = event.target.closest(".trick-answer-toggle");
  if (!button) return;
  const answerPanel = trickDetail.querySelector(".trick-answer");
  const nextHidden = !answerPanel.hidden;
  answerPanel.hidden = nextHidden;
  button.textContent = nextHidden ? t("trickShowAnswer") : t("trickHideAnswer");
});

reviewProblemList?.addEventListener("click", (event) => {
  const problemCard = event.target.closest(".review-problem");
  if (!problemCard) return;
  const activeSheet = arithmeticReviewSheets.find((sheet) => sheet.id === activeReviewSheetId);
  const problem = activeSheet?.problems.find((item) => item.id === problemCard.dataset.problemId);
  if (!problem) return;

  const input = problemCard.querySelector(".review-answer");
  const feedbackEl = problemCard.querySelector(".review-feedback");
  const guide = problemCard.querySelector(".review-guide");
  const retryButton = problemCard.querySelector(".review-retry");
  const guideButton = problemCard.querySelector(".review-guide-toggle");

  if (event.target.closest(".review-check")) {
    const value = input.value.trim();
    if (!value) {
      feedbackEl.textContent = t("emptyAnswer");
      feedbackEl.dataset.state = "neutral";
      return;
    }
    const isCorrect = checkReviewProblem(problem, value);
    feedbackEl.textContent = isCorrect ? t("reviewCorrect") : t("reviewTry");
    feedbackEl.dataset.state = isCorrect ? "correct" : "try";
    retryButton.hidden = false;
    guideButton.hidden = false;
    guide.hidden = true;
    return;
  }

  if (event.target.closest(".review-retry")) {
    input.value = "";
    feedbackEl.textContent = "";
    feedbackEl.dataset.state = "neutral";
    guide.hidden = true;
    retryButton.hidden = true;
    guideButton.hidden = true;
    input.focus();
    return;
  }

  if (event.target.closest(".review-guide-toggle")) {
    guide.hidden = false;
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  setCurrentPhase("check");
  const value = answer.value.trim();

  if (value === "") {
    feedback.textContent = t("emptyAnswer");
    feedback.dataset.state = "neutral";
    return;
  }

  const isCorrect = checkAnswer(activeLesson, value);
  const stepResult = evaluateGuidedSteps(activeLesson);
  const fullAttemptIsCorrect = isCorrect && (!stepResult.used || stepResult.allCorrect);
  const submittedValue = activeLesson.guidedSteps?.length
    ? JSON.stringify({
        final: value,
        steps: stepResult.answers.map((result) => result.rawValue),
      })
    : value;

  try {
    const savedTo = await saveLessonProgress(activeLesson, submittedValue, fullAttemptIsCorrect);
    if (fullAttemptIsCorrect) {
      feedback.textContent =
        savedTo === "cloud"
          ? t("cloudCorrect", activeLearner()?.nickname)
          : savedTo === "catalog-pending"
            ? t("catalogPendingCorrect")
          : t("localCorrect");
      feedback.dataset.state = "correct";
      correction.hidden = true;
      hideAttemptTools();
      reflectionCard.classList.remove("is-pending");
      reflectionCard.innerHTML = `<h4>${t("reflectionTitle")}</h4><p>${reflectionPromptFor(lessonCopy(activeLesson))}</p>`;
      setCurrentPhase("reflect");
    } else {
      lessonAttempts.set(activeLesson.id, (lessonAttempts.get(activeLesson.id) || 0) + 1);
      feedback.textContent =
        savedTo === "cloud"
          ? t("cloudTry")
          : savedTo === "catalog-pending"
            ? t("catalogPendingTry")
          : t("localTry");
      feedback.dataset.state = "try";
      correction.hidden = true;
      showAttemptTools();
    }
    renderAccount();
  } catch (error) {
    feedback.textContent = t("saveFailed", translateAuthError(error));
    feedback.dataset.state = "try";
    correction.hidden = fullAttemptIsCorrect;
  }
});

attemptTools.addEventListener("click", (event) => {
  const tryAgain = event.target.closest(".try-again");
  if (tryAgain) {
    feedback.textContent = "";
    feedback.dataset.state = "neutral";
    correction.hidden = true;
    hideAttemptTools();
    answer.value = "";
    answer.focus();
    return;
  }

  const showGuided = event.target.closest(".show-guided-answer");
  if (showGuided) {
    const panel = attemptTools.querySelector('[data-panel="guided-answer"]');
    if (panel) panel.hidden = false;
    return;
  }

  const parallelRetry = event.target.closest(".parallel-retry-button");
  if (parallelRetry) {
    const practiceSet = body.querySelector(".practice-set");
    if (practiceSet) {
      practiceSet.open = true;
      setCurrentPhase("practice");
      practiceSet.scrollIntoView({ behavior: "smooth", block: "start" });
      practiceSet.querySelector(".extra-answer")?.focus({ preventScroll: true });
    }
    return;
  }

  const checkExtra = event.target.closest(".check-extra");
  if (checkExtra) checkExtraPracticeButton(checkExtra);
});

body.addEventListener("input", (event) => {
  const input = event.target.closest("[data-step-index]");
  if (!input) return;
  const existingTimer = guidedStepTimers.get(input);
  if (existingTimer) clearTimeout(existingTimer);
  const isCorrect = evaluateGuidedStepInput(input, false);
  if (!isCorrect && input.value.trim()) {
    const timer = setTimeout(() => evaluateGuidedStepInput(input, true), 650);
    guidedStepTimers.set(input, timer);
  }
});

body.addEventListener("focusout", (event) => {
  const input = event.target.closest("[data-step-index]");
  if (!input) return;
  const existingTimer = guidedStepTimers.get(input);
  if (existingTimer) clearTimeout(existingTimer);
  evaluateGuidedStepInput(input, true);
});

body.addEventListener("click", (event) => {
  const subtractionRecovery = event.target.closest(".subtraction-recovery-link");
  if (subtractionRecovery) {
    activeReviewSheetId = "review-sheet-subtraction-recovery";
    renderReviewSheets();
  }
  const divisionRecovery = event.target.closest(".division-recovery-link");
  if (divisionRecovery) {
    activeReviewSheetId = "review-sheet-division-recovery";
    renderReviewSheets();
  }
  const fractionRecovery = event.target.closest(".fraction-recovery-link");
  if (fractionRecovery) {
    activeReviewSheetId = "review-sheet-fraction-recovery";
    renderReviewSheets();
  }
  const checkExtra = event.target.closest(".check-extra");
  if (checkExtra) checkExtraPracticeButton(checkExtra);
});

previousButton.addEventListener("click", () => moveLesson(-1));
nextButton.addEventListener("click", () => moveLesson(1));

progressList.addEventListener("click", (event) => {
  const button = event.target.closest(".learner-choice");
  if (!button) return;
  chooseLearner(button.dataset.learnerId);
});

function syncRegistrationFields() {
  const registering = authMode.value === "register";
  registrationFields.hidden = !registering;
  registrationFields.querySelectorAll("input, select").forEach((control) => {
    control.disabled = !registering;
  });
  passwordInput.autocomplete = registering ? "new-password" : "current-password";
  if (registering) passwordInput.minLength = 12;
  else passwordInput.removeAttribute("minlength");
  document.querySelector("#password-minimum").hidden = !registering;
}

authMode.addEventListener("change", syncRegistrationFields);

document.querySelector('[data-i18n="heroButton"]').addEventListener("click", (event) => {
  event.preventDefault();
  if (window.location.hash !== "#practice") history.pushState(null, "", "#practice");
  document.querySelector("#practice").scrollIntoView();
  gradeFilter.focus({ preventScroll: true });
});

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const nickname = learnerNicknameInput.value.trim();
  const learnerGrade = learnerGradeInput.value;

  if (!email || !password) {
    setAccountStatus(t("enterCredentials"), "error");
    return;
  }

  if (authMode.value === "register" && Array.from(password).length < 12) {
    setAccountStatus(t("passwordMinimum"), "error");
    return;
  }

  authForm.querySelectorAll("button, input, select").forEach((control) => {
    control.disabled = true;
  });

  try {
    if (!await accountReady) {
      setAccountStatus(t("accountUnavailable"), "error");
      return;
    }
    if (authMode.value === "login") {
      setAccountStatus(t("signingIn"));
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await finishSignIn(data.user);
    } else {
      if (!nickname) {
        setAccountStatus(t("enterNickname"), "error");
        return;
      }

      if (!learnerGrade || !guardianConfirmation.checked) return;

      setAccountStatus(t("creatingAccount"));
      const consentedAt = new Date().toISOString();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: SITE_ROOT,
          data: {
            learner_nickname: nickname,
            learner_school_year: learnerGrade,
            learner_language: language,
            preferred_language: language,
            guardian_confirmed: guardianConfirmation.checked,
            privacy_version: PRIVACY_VERSION,
            terms_version: TERMS_VERSION,
            consented_at: consentedAt,
          },
        },
      });
      if (error) throw error;

      if (data.user && data.session) {
        await finishSignIn(data.user);
      } else {
        authForm.reset();
        languageInput.value = language;
        setAccountStatus(t("accountCreated"), "success");
      }
    }
  } catch (error) {
    setAccountStatus(translateAuthError(error), "error");
  } finally {
    authForm.querySelectorAll("button, input, select").forEach((control) => {
      control.disabled = false;
    });
    syncRegistrationFields();
  }
});

languageInput.addEventListener("change", async () => {
  language = languageInput.value === "en" ? "en" : "pt";
  localStorage.setItem(LANGUAGE_KEY, language);
  applyLanguage();
  renderGradeFilter();
  renderList();
  renderExercise(activeLesson);
  renderReviewSheets();
  renderMentalTricks();
  renderAccount();
  if (currentUser) {
    const { data, error } = await supabase.auth.updateUser({
      data: {
        preferred_language: language,
        learner_language: language,
      },
    });
    if (error) {
      setAccountStatus(t("saveFailed", translateAuthError(error)), "error");
    } else if (data.user) {
      currentUser = data.user;
    }
  }
});

learningPath?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-phase]");
  if (button) navigateToPhase(button.dataset.phase);
});

signOutButton.addEventListener("click", async () => {
  await supabase.auth.signOut();
  currentUser = null;
  learners = [];
  activeLearnerId = null;
  objectiveResponses = [];
  activityProgress = [];
  renderAccount();
});

function initialise() {
  syncRegistrationFields();
  const linkedLesson = lessonFromHash(window.location.hash);
  if (linkedLesson) { activeLesson = linkedLesson; selectedGrade = linkedLesson.grade; }
  applyLanguage();
  renderGradeFilter();
  renderList();
  renderExercise(activeLesson);
  renderReviewSheets();
  renderMentalTricks();
  renderAccount();

  if (linkedLesson) title.scrollIntoView({ block: "start" });
}

function lessonFromHash(hash) {
  const match = /^#practice:(g\d+-[a-z0-9-]+)$/.exec(hash);
  return match ? lessons.find(lesson => lesson.id === match[1]) : null;
}

window.addEventListener("hashchange", () => {
  const lesson = lessonFromHash(window.location.hash);
  if (!lesson) return;
  selectedGrade = lesson.grade;
  renderGradeFilter();
  renderList();
  renderExercise(lesson);
  title.scrollIntoView({ block: "start" });
});

let accountUnavailable = false;
initialise();

const accountReady = connectSupabase().then(async () => {
  supabase.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_IN" && session?.user) {
      window.setTimeout(() => finishSignIn(session.user).catch((error) => {
        setAccountStatus(translateAuthError(error), "error");
      }), 0);
    }
  });
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error) throw error;
  if (session?.user) await finishSignIn(session.user);
  return true;
}).catch(() => {
  accountUnavailable = true;
  setAccountStatus(t("accountUnavailable"), "error");
  return false;
});

// Keep the prominent language control connected to the existing preference handler.
document.querySelector("#site-language").addEventListener("change", event => {
  languageInput.value = event.target.value;
  languageInput.dispatchEvent(new Event("change"));
});
document.querySelector("#lesson-search").addEventListener("input", renderList);
