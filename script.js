// Controle de Tema Claro / Escuro
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-bs-theme", theme);
  localStorage.setItem("nutriday-theme", theme);
  if (theme === "dark") {
    themeIcon.className = "bi bi-sun-fill text-warning";
    themeLabel.textContent = "Modo Claro";
  } else {
    themeIcon.className = "bi bi-moon-stars-fill";
    themeLabel.textContent = "Modo Escuro";
  }
}

const savedTheme = localStorage.getItem("nutriday-theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-bs-theme");
  applyTheme(current === "light" ? "dark" : "light");
});

// Controles de Acessibilidade (Tamanho da Fonte e Alto Contraste)
let currentFontScale = parseInt(localStorage.getItem("nutriday-font-scale") || "100", 10);
const fontScaleLabel = document.getElementById("fontScaleLabel");
const fontIncreaseBtn = document.getElementById("fontIncreaseBtn");
const fontDecreaseBtn = document.getElementById("fontDecreaseBtn");
const fontResetBtn = document.getElementById("fontResetBtn");
const a11yThemeBtn = document.getElementById("a11yThemeBtn");
const highContrastBtn = document.getElementById("highContrastBtn");

function applyFontScale(scale) {
  currentFontScale = Math.min(130, Math.max(85, scale));
  document.documentElement.style.fontSize = `${currentFontScale}%`;
  localStorage.setItem("nutriday-font-scale", String(currentFontScale));
  if (fontScaleLabel) fontScaleLabel.textContent = `${currentFontScale}%`;
}

applyFontScale(currentFontScale);

if (fontIncreaseBtn) fontIncreaseBtn.addEventListener("click", () => applyFontScale(currentFontScale + 10));
if (fontDecreaseBtn) fontDecreaseBtn.addEventListener("click", () => applyFontScale(currentFontScale - 10));
if (fontResetBtn) fontResetBtn.addEventListener("click", () => applyFontScale(100));
if (a11yThemeBtn) a11yThemeBtn.addEventListener("click", () => themeToggle.click());

if (highContrastBtn) {
  highContrastBtn.addEventListener("click", () => {
    const active = document.documentElement.classList.toggle("high-contrast");
    highContrastBtn.textContent = active ? "Alto Contraste: Ativado" : "Alto Contraste: Desativado";
  });
}

// Simulação de Login Local
const loginForm = document.getElementById("loginForm");
const loggedInPanel = document.getElementById("loggedInPanel");
const loggedUserEmail = document.getElementById("loggedUserEmail");
const navUserText = document.getElementById("navUserText");
const logoutBtn = document.getElementById("logoutBtn");
const togglePasswordBtn = document.getElementById("togglePasswordBtn");
const togglePasswordIcon = document.getElementById("togglePasswordIcon");
const loginPassword = document.getElementById("loginPassword");

function updateLoginState(email) {
  if (email) {
    loginForm.classList.add("d-none");
    loggedInPanel.classList.remove("d-none");
    loggedUserEmail.textContent = email;
    navUserText.textContent = email.split("@")[0];
  } else {
    loginForm.classList.remove("d-none");
    loggedInPanel.classList.add("d-none");
    navUserText.textContent = "Login & Acessibilidade";
  }
}

const savedUser = localStorage.getItem("nutriday-user");
if (savedUser) updateLoginState(savedUser);

if (togglePasswordBtn) {
  togglePasswordBtn.addEventListener("click", () => {
    const isPassword = loginPassword.type === "password";
    loginPassword.type = isPassword ? "text" : "password";
    togglePasswordIcon.className = isPassword ? "bi bi-eye-slash" : "bi bi-eye";
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!loginForm.checkValidity()) {
      e.stopPropagation();
      loginForm.classList.add("was-validated");
      return;
    }
    const emailVal = document.getElementById("loginEmail").value.trim();
    if (document.getElementById("rememberLogin").checked) {
      localStorage.setItem("nutriday-user", emailVal);
    }
    loginForm.reset();
    loginForm.classList.remove("was-validated");
    updateLoginState(emailVal);
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("nutriday-user");
    updateLoginState(null);
  });
}

// Catálogo de 30 Receitas Saudáveis
const recipes = [
  { id: 1, name: "Ovos mexidos com torrada integral", category: "cafe", categoryLabel: "Café da Manhã", kcal: "320 kcal", time: "10 min", image: "https://images.unsplash.com/photo-1525351484163-7529414342d8?auto=format&fit=crop&w=700&q=80", ingredients: ["2 ovos", "2 fatias de pão integral", "Tomate picado a gosto"], steps: ["Bata levemente os ovos e prepare em frigideira antiaderente em fogo baixo.", "Toste as 2 fatias de pão integral e sirva com tomate fatiado."] },
  { id: 2, name: "Panqueca de banana com aveia", category: "cafe", categoryLabel: "Café da Manhã", kcal: "350 kcal", time: "12 min", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=700&q=80", ingredients: ["1 banana madura", "2 ovos", "30 g de aveia em flocos"], steps: ["Amasse bem a banana e misture com os 2 ovos e a aveia.", "Doure dos dois lados em frigideira antiaderente em fogo baixo."] },
  { id: 3, name: "Iogurte com aveia e morango", category: "cafe", categoryLabel: "Café da Manhã", kcal: "250 kcal", time: "5 min", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=80", ingredients: ["170 g de iogurte natural", "30 g de aveia", "Morangos higienizados e picados"], steps: ["Coloque o iogurte natural em uma tigela.", "Adicione a aveia e finalize com os morangos picados."] },
  { id: 4, name: "Tapioca com ovos e queijo", category: "cafe", categoryLabel: "Café da Manhã", kcal: "340 kcal", time: "10 min", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=700&q=80", ingredients: ["50 g de goma de tapioca", "2 ovos", "20 g de queijo"], steps: ["Peneire a goma na frigideira aquecida até formar o disco.", "Recheie com os ovos mexidos e o queijo, dobre e aguarde derreter."] },
  { id: 5, name: "Sanduíche integral de frango", category: "cafe", categoryLabel: "Café da Manhã", kcal: "310 kcal", time: "8 min", image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=700&q=80", ingredients: ["2 fatias de pão integral", "80 g de frango desfiado", "Requeijão light"], steps: ["Misture o frango desfiado cozido com o requeijão light.", "Recheie as 2 fatias de pão integral e sirva."] },
  { id: 6, name: "Vitamina de banana com aveia", category: "cafe", categoryLabel: "Café da Manhã", kcal: "260 kcal", time: "5 min", image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=700&q=80", ingredients: ["1 banana", "200 ml de leite desnatado", "20 g de aveia"], steps: ["Bata todos os ingredientes no liquidificador até ficar homogêneo.", "Sirva imediatamente."] },
  { id: 7, name: "Crepioca de frango", category: "cafe", categoryLabel: "Café da Manhã", kcal: "330 kcal", time: "12 min", image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=700&q=80", ingredients: ["2 ovos", "30 g de goma de tapioca", "60 g de frango desfiado"], steps: ["Bata os ovos com a tapioca até obter massa lisa.", "Grelhe na frigideira, recheie com frango desfiado e dobre."] },
  { id: 8, name: "Omelete com espinafre", category: "cafe", categoryLabel: "Café da Manhã", kcal: "290 kcal", time: "10 min", image: "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=700&q=80", ingredients: ["3 ovos", "Folhas de espinafre", "30 g de queijo cottage"], steps: ["Bata os 3 ovos e despeje na frigideira aquecida.", "Adicione espinafre e queijo cottage, dobre e deixe firmar."] },
  { id: 9, name: "Overnight oats", category: "cafe", categoryLabel: "Café da Manhã", kcal: "300 kcal", time: "5 min (+geladeira)", image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=700&q=80", ingredients: ["40 g de aveia", "150 ml de leite desnatado", "1 banana fatiada"], steps: ["Misture aveia e leite em um pote fechado e leve à geladeira durante a noite.", "Finalize com banana fatiada pela manhã."] },
  { id: 10, name: "Panqueca integral de frango", category: "cafe", categoryLabel: "Café da Manhã", kcal: "320 kcal", time: "15 min", image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=700&q=80", ingredients: ["Massa com 1 ovo e farinha integral", "80 g de frango desfiado temperado"], steps: ["Prepare o disco fino da panqueca integral na frigideira.", "Recheie com o frango desfiado e enrole."] },
  { id: 11, name: "Frango grelhado com arroz e brócolis", category: "almoco", categoryLabel: "Almoço", kcal: "480 kcal", time: "20 min", image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=80", ingredients: ["150 g de filé de frango", "120 g de arroz cozido", "100 g de brócolis"], steps: ["Grelhe o frango temperado até dourar.", "Cozinhe o brócolis no vapor e sirva com o arroz."] },
  { id: 12, name: "Patinho moído com batata-doce", category: "almoco", categoryLabel: "Almoço", kcal: "450 kcal", time: "25 min", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80", ingredients: ["150 g de patinho moído", "200 g de batata-doce cozida ou assada"], steps: ["Refogue o patinho moído com temperos naturais.", "Sirva acompanhado da batata-doce."] },
  { id: 13, name: "Salmão com arroz integral", category: "almoco", categoryLabel: "Almoço", kcal: "510 kcal", time: "25 min", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=700&q=80", ingredients: ["130 g de filé de salmão", "100 g de arroz integral cozido", "Legumes variados"], steps: ["Grelhe ou asse o salmão com limão e ervas.", "Monte o prato com arroz integral e legumes."] },
  { id: 14, name: "Macarrão integral com frango", category: "almoco", categoryLabel: "Almoço", kcal: "460 kcal", time: "20 min", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=80", ingredients: ["100 g de macarrão integral cozido", "120 g de frango", "Molho de tomate natural"], steps: ["Cozinhe o macarrão integral al dente.", "Envolva com o frango e o molho de tomate aquecido."] },
  { id: 15, name: "Frango com purê de batata", category: "almoco", categoryLabel: "Almoço", kcal: "440 kcal", time: "25 min", image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=700&q=80", ingredients: ["150 g de frango grelhado", "180 g de purê de batata", "Legumes variados"], steps: ["Grelhe o filé de frango temperado.", "Sirva com o purê de batata e legumes no vapor."] },
  { id: 16, name: "Carne magra com arroz e legumes", category: "almoco", categoryLabel: "Almoço", kcal: "490 kcal", time: "25 min", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80", ingredients: ["150 g de carne magra grelhada", "120 g de arroz cozido", "Legumes salteados"], steps: ["Grelhe a carne magra no ponto desejado.", "Sirva com arroz e legumes."] },
  { id: 17, name: "Bowl de frango", category: "almoco", categoryLabel: "Almoço", kcal: "470 kcal", time: "18 min", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80", ingredients: ["130 g de frango grelhado", "120 g de arroz", "Milho verde e cenoura ralada"], steps: ["Disponha o arroz na base de uma tigela.", "Organize o frango, milho e cenoura por cima."] },
  { id: 18, name: "Tilápia assada com arroz", category: "almoco", categoryLabel: "Almoço", kcal: "420 kcal", time: "25 min", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=80", ingredients: ["180 g de filé de tilápia", "120 g de arroz cozido", "Legumes assados"], steps: ["Asse a tilápia temperada com limão e ervas.", "Sirva com arroz e legumes."] },
  { id: 19, name: "Almôndegas de patinho com arroz", category: "almoco", categoryLabel: "Almoço", kcal: "460 kcal", time: "30 min", image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=700&q=80", ingredients: ["150 g de patinho moldado em almôndegas", "Molho de tomate natural", "100 g de arroz cozido"], steps: ["Doure as almôndegas de patinho e finalize no molho de tomate.", "Sirva com 100 g de arroz."] },
  { id: 20, name: "Batata-doce recheada com frango", category: "almoco", categoryLabel: "Almoço", kcal: "430 kcal", time: "30 min", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=700&q=80", ingredients: ["250 g de batata-doce", "120 g de frango desfiado", "Queijo light"], steps: ["Cozinhe ou asse a batata-doce, abra ao meio e recheie com frango.", "Cubra com queijo light e gratine."] },
  { id: 21, name: "Sopa de frango com legumes", category: "jantar", categoryLabel: "Jantar", kcal: "300 kcal", time: "25 min", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=700&q=80", ingredients: ["120 g de frango", "Cenoura, abobrinha e batata"], steps: ["Refogue o frango, adicione os legumes e cubra com água.", "Cozinhe até os legumes ficarem macios."] },
  { id: 22, name: "Omelete de frango", category: "jantar", categoryLabel: "Jantar", kcal: "310 kcal", time: "12 min", image: "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=700&q=80", ingredients: ["2 ovos", "80 g de frango desfiado", "Tomate picado"], steps: ["Bata os 2 ovos e despeje na frigideira.", "Recheie com frango e tomate, dobre e sirva."] },
  { id: 23, name: "Salada com frango grelhado", category: "jantar", categoryLabel: "Jantar", kcal: "350 kcal", time: "15 min", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80", ingredients: ["120 g de frango grelhado", "Folhas, tomate e pepino", "50 g de abacate"], steps: ["Monte a base com folhas, tomate e pepino.", "Finalize com o frango em tiras e cubos de abacate."] },
  { id: 24, name: "Abobrinha recheada com patinho", category: "jantar", categoryLabel: "Jantar", kcal: "320 kcal", time: "30 min", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80", ingredients: ["150 g de patinho moído", "1 abobrinha", "Molho de tomate"], steps: ["Recheie a abobrinha com patinho refogado no molho de tomate.", "Leve ao forno por cerca de 20 minutos."] },
  { id: 25, name: "Tilápia com legumes", category: "jantar", categoryLabel: "Jantar", kcal: "300 kcal", time: "22 min", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=700&q=80", ingredients: ["180 g de filé de tilápia", "200 g de legumes assados"], steps: ["Asse ou grelhe a tilápia temperada.", "Sirva com os legumes assados."] },
  { id: 26, name: "Wrap integral de frango", category: "jantar", categoryLabel: "Jantar", kcal: "340 kcal", time: "10 min", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=700&q=80", ingredients: ["1 tortilha integral", "100 g de frango", "Salada de folhas e tomate"], steps: ["Aqueça a tortilha integral na frigideira.", "Recheie com frango e salada e enrole."] },
  { id: 27, name: "Gratinado de couve-flor com frango", category: "jantar", categoryLabel: "Jantar", kcal: "330 kcal", time: "25 min", image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=700&q=80", ingredients: ["120 g de frango desfiado", "Couve-flor cozida", "Queijo light"], steps: ["Misture a couve-flor com o frango em um refratário.", "Cubra com queijo light e leve ao forno para gratinar."] },
  { id: 28, name: "Refogado de patinho com legumes", category: "jantar", categoryLabel: "Jantar", kcal: "350 kcal", time: "20 min", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80", ingredients: ["130 g de patinho", "Abobrinha, cenoura e brócolis"], steps: ["Salteie o patinho em fogo alto.", "Acrescente os legumes picados e refogue até ficarem al dente."] },
  { id: 29, name: "Salada de atum com ovos", category: "jantar", categoryLabel: "Jantar", kcal: "320 kcal", time: "12 min", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80", ingredients: ["1 lata de atum em água", "2 ovos cozidos", "Vegetais variados"], steps: ["Cozinhe os ovos e corte em rodelas.", "Misture o atum escorrido aos vegetais e finalize com os ovos."] },
  { id: 30, name: "Hambúrguer caseiro de frango", category: "jantar", categoryLabel: "Jantar", kcal: "380 kcal", time: "20 min", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80", ingredients: ["120 g de frango moído", "1 pão integral", "Salada de alface e tomate"], steps: ["Modele o frango moído em hambúrguer e grelhe dos dois lados.", "Monte no pão integral com salada."] }
];

// Renderização, Busca e Filtro de Receitas
const recipesGrid = document.getElementById("recipesGrid");
const searchInput = document.getElementById("searchInput");
const recipeCount = document.getElementById("recipeCount");
const tabButtons = document.querySelectorAll("#categoryTabs .nav-link");
let activeCategory = "all";

function renderRecipes() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = recipes.filter((recipe) => {
    const matchCategory = activeCategory === "all" || recipe.category === activeCategory;
    const matchSearch =
      !term ||
      recipe.name.toLowerCase().includes(term) ||
      recipe.ingredients.some((item) => item.toLowerCase().includes(term));
    return matchCategory && matchSearch;
  });

  recipeCount.textContent = filtered.length === 1 ? "Exibindo 1 receita" : `Exibindo ${filtered.length} receitas`;

  if (filtered.length === 0) {
    recipesGrid.innerHTML = `<div class="col-12"><div class="alert alert-warning text-center rounded-4 py-4">Nenhuma receita encontrada para o filtro selecionado. Tente buscar outro ingrediente.</div></div>`;
    return;
  }

  recipesGrid.innerHTML = filtered
    .map(
      (recipe) => `
    <div class="col">
      <div class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden recipe-card">
        <img src="${recipe.image}" alt="${recipe.name}" class="card-img-top recipe-img" onerror="this.src='https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=700&q=80'" />
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="badge badge-nutri-green rounded-pill">${recipe.categoryLabel}</span>
            <span class="badge badge-nutri-orange rounded-pill">${recipe.kcal}</span>
          </div>
          <h5 class="card-title fw-bold mb-2">${recipe.id}. ${recipe.name}</h5>
          <p class="card-text text-body-secondary small mb-3"><strong>Ingredientes:</strong> ${recipe.ingredients.join(", ")}.</p>
          <div class="mt-auto d-flex justify-content-between align-items-center pt-2 border-top">
            <small class="text-body-secondary"><i class="bi bi-clock me-1"></i>${recipe.time}</small>
            <button type="button" class="btn btn-nutri btn-sm rounded-pill px-3" onclick="openRecipeModal(${recipe.id})">Ver receita</button>
          </div>
        </div>
      </div>
    </div>`
    )
    .join("");
}

function openRecipeModal(id) {
  const recipe = recipes.find((item) => item.id === id);
  if (!recipe) return;
  document.getElementById("modalCategoryBadge").textContent = recipe.categoryLabel;
  document.getElementById("recipeModalLabel").textContent = `${recipe.id}. ${recipe.name}`;
  document.getElementById("modalImage").src = recipe.image;
  document.getElementById("modalImage").alt = recipe.name;
  document.getElementById("modalKcal").textContent = recipe.kcal;
  document.getElementById("modalTime").textContent = recipe.time;
  document.getElementById("modalIngredients").innerHTML = recipe.ingredients.map((ing) => `<li>${ing}</li>`).join("");
  document.getElementById("modalSteps").innerHTML = recipe.steps.map((step) => `<li class="mb-1">${step}</li>`).join("");
  bootstrap.Modal.getOrCreateInstance(document.getElementById("recipeModal")).show();
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.getAttribute("data-category");
    renderRecipes();
  });
});

searchInput.addEventListener("input", renderRecipes);

// Validação do Formulário de Contato
const contactForm = document.getElementById("contactForm");
const formSuccessAlert = document.getElementById("formSuccessAlert");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    event.stopPropagation();
    contactForm.classList.add("was-validated");
    return;
  }
  contactForm.reset();
  contactForm.classList.remove("was-validated");
  formSuccessAlert.classList.remove("d-none");
});

// Inicialização
renderRecipes();
