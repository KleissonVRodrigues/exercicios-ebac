const stripePaymentLink = "https://buy.stripe.com/test_5kQ4gz4Ej4fA5wY6oo";

const state = {
  plan: "free",
  free: null,
  pro: null,
};

const keywords = [
  "python", "javascript", "react", "node", "sql", "aws", "kubernetes", "cloud", "gestão",
  "liderança", "scrum", "dados", "api", "docker", "devops", "produto",
];

const strongVerbs = ["liderei", "entreguei", "otimizei", "implementei", "construí", "aumentei", "reduzi"];

const tabs = document.querySelectorAll(".tab");
const freeResult = document.getElementById("freeResult");
const proResult = document.getElementById("proResult");
const currentPlanEl = document.getElementById("currentPlan");

document.getElementById("upgradeBtn").addEventListener("click", () => {
  window.open(stripePaymentLink, "_blank", "noopener,noreferrer");
});

document.getElementById("proAnalysis").addEventListener("click", () => {
  if (state.plan !== "pro") {
    proResult.innerHTML = "<h4>Resultado da análise Pró</h4><p>Para desbloquear a análise Pró, ative sua assinatura via Stripe no botão \"Ativar versão Pró\".</p>";
    switchTab("pro");
    return;
  }
  runProAnalysis();
});

document.getElementById("analysisForm").addEventListener("submit", (e) => {
  e.preventDefault();
  runFreeAnalysis();
});

tabs.forEach((tab) => {
  tab.addEventListener("click", () => switchTab(tab.dataset.tab));
});

function switchTab(tab) {
  tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === tab));
  freeResult.classList.toggle("active", tab === "free");
  proResult.classList.toggle("active", tab === "pro");
}

function getSourceText() {
  const profileText = document.getElementById("profileText").value.trim();
  const url = document.getElementById("linkedinUrl").value.trim();
  const fileInput = document.getElementById("pdfFile");
  const fileName = fileInput.files?.[0]?.name || "";
  return `${profileText} ${url} ${fileName}`.toLowerCase();
}

function runFreeAnalysis() {
  const source = getSourceText();
  const keywordHits = keywords.filter((k) => source.includes(k));
  const verbHits = strongVerbs.filter((v) => source.includes(v));
  const hasUrl = source.includes("linkedin.com/in/");
  const score = Math.max(35, Math.min(98, 42 + keywordHits.length * 4 + verbHits.length * 3 + (hasUrl ? 6 : 0)));

  const strengths = [];
  const weaknesses = [];

  if (keywordHits.length >= 5) strengths.push("Boa cobertura de palavras-chave técnicas e de negócio.");
  else weaknesses.push("Adicione mais palavras-chave específicas da sua área (ferramentas, stack e senioridade).");

  if (verbHits.length >= 2) strengths.push("Experiências com verbos de ação aumentam relevância no ranqueamento.");
  else weaknesses.push("Use verbos de impacto (ex.: implementei, otimizei, aumentei) nas experiências.");

  if (hasUrl) strengths.push("Perfil com URL informado, facilitando consistência de marca pessoal.");
  else weaknesses.push("Inclua o link do seu LinkedIn para análise completa de posicionamento.");

  if (!document.getElementById("pdfFile").files?.length && !document.getElementById("profileText").value.trim()) {
    weaknesses.push("Envie texto do perfil ou PDF para receber uma análise mais precisa.");
  }

  const suggestedKeywords = ["resultados", "liderança", "impacto", "automação", "estratégia", "colaboração"]
    .filter((k) => !source.includes(k))
    .slice(0, 5);

  state.free = { score, strengths, weaknesses, suggestedKeywords };

  freeResult.innerHTML = `
    <h4>Resultado da análise gratuita</h4>
    <p><strong>Pontuação de encontrabilidade:</strong> ${score}/100</p>
    <h5>Pontos fortes</h5>
    <ul>${strengths.map((x) => `<li>${x}</li>`).join("") || "<li>Estrutura inicial do perfil identificada.</li>"}</ul>
    <h5>Pontos de melhoria</h5>
    <ul>${weaknesses.map((x) => `<li>${x}</li>`).join("") || "<li>Continue refinando headline e resumo com dados concretos.</li>"}</ul>
    <h5>Palavras-chave sugeridas</h5>
    <p>${suggestedKeywords.join(", ") || "perfil otimizado"}</p>
  `;

  switchTab("free");
}

function runProAnalysis() {
  if (!state.free) runFreeAnalysis();

  const proTips = [
    "Headline sugerida: 'Especialista em [área] | [stack principal] | foco em [resultado mensurável]'.",
    "Seção Sobre: inclua 3 resultados com números (ex.: +28% eficiência, -15% custo).",
    "Experiências: priorize últimas 3 posições com escopo, ação e impacto em bullets curtos.",
    "Skills: mantenha ao menos 25 competências e fixe as 3 mais buscadas para seu objetivo.",
    "Plano 30 dias: atualizar headline, resumo, 2 cases e solicitar 3 recomendações estratégicas.",
  ];

  state.pro = proTips;
  proResult.innerHTML = `
    <h4>Resultado da análise Pró</h4>
    <p>Análise aprofundada pronta para execução:</p>
    <ul>${proTips.map((tip) => `<li>${tip}</li>`).join("")}</ul>
  `;

  switchTab("pro");
}

// Atalho opcional para QA local: ?pro=1
if (new URLSearchParams(window.location.search).get("pro") === "1") {
  state.plan = "pro";
  currentPlanEl.textContent = "Pró — análise avançada";
}
