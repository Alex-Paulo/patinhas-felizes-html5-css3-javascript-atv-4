// ======================================================
// 🐾 ONG PATINHAS FELIZES - main.js (SPA Version)
// Funções: SPA Router | Máscaras | Validação | LocalStorage
// ======================================================

// --- BLOCO 0: CONTROLE DE TEMA (MODO ESCURO) ---
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Função para aplicar o tema
const applyTheme = (theme) => {
  if (theme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
    themeToggle.setAttribute('aria-label', 'Ativar modo claro');
  } else {
    body.classList.remove('dark-mode');
    themeToggle.textContent = '🌙';
    themeToggle.setAttribute('aria-label', 'Ativar modo escuro');
  }
};

// Verifica se há um tema salvo no localStorage
const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

// Evento de clique no botão
themeToggle.addEventListener('click', () => {
  let newTheme = body.classList.contains('dark-mode') ? 'light' : 'dark';
  applyTheme(newTheme);
  localStorage.setItem('theme', newTheme);
});

// --- BLOCO 1: MENU HAMBÚRGUER (MOBILE) ---
const hamburgerBtn = document.getElementById('hamburger-btn');
const mainNav = document.getElementById('main-nav');
const navLinks = document.querySelectorAll('#main-nav a');

// Evento de clique no botão hambúrguer
hamburgerBtn.addEventListener('click', () => {
  mainNav.classList.toggle('active');
  hamburgerBtn.classList.toggle('active');

  // Atualiza o atributo de acessibilidade
  const isExpanded = mainNav.classList.contains('active');
  hamburgerBtn.setAttribute('aria-expanded', isExpanded);
});

// Fecha o menu ao clicar em um dos links (para a SPA funcionar bem)
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('active');
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  });
});

// --- BLOCO 2: ANIMAÇÃO AO ROLAR A PÁGINA ---

let observer;

function setupScrollAnimation() {
  const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
  if (elementsToAnimate.length === 0) return;

  const options = {
    root: null, // observa em relação à viewport
    rootMargin: '0px',
    threshold: 0.1 // aciona quando 10% do elemento está visível
  };

  observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Para a animação não repetir
      }
    });
  }, options);

  elementsToAnimate.forEach(el => {
    observer.observe(el);
  });
}

// Agora, precisamos garantir que a animação seja reiniciada toda vez que uma nova página é carregada
// Encontre sua função loadPage e adicione uma chamada a setupScrollAnimation no final
    
// --- BLOCO 3: LÓGICA DO SPA (ROTEAMENTO) ---

const mainContent = document.getElementById('app-content');

// Função para carregar o conteúdo da página via Fetch
async function loadPage(url) {
  try {
    const response = await fetch(url);  
    if (!response.ok) {
      throw new Error('Página não encontrada.');
    }
    const pageHtml = await response.text();
    mainContent.innerHTML = pageHtml;

    // Se a página de cadastro foi carregada, inicialize seus scripts
    if (url.includes('cadastro.html')) {
      initCadastroScripts();
      setupScrollAnimation();
    }
  } catch (error) {
    mainContent.innerHTML = `<p style="text-align: center; color: red;">Erro ao carregar a página. Tente novamente.</p>`;
    console.error('Erro no fetch:', error);
  }
}

// Adiciona o evento de clique a todos os links de navegação
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault(); // Impede a navegação padrão
    const url = e.target.getAttribute('href');
    loadPage(url);
  });
});

// Carrega a página inicial por padrão ao abrir o site
window.addEventListener('DOMContentLoaded', () => {
  loadPage('pages/inicio.html');
});

// --- BLOCO 4: SCRIPTS DA PÁGINA DE CADASTRO ---

// Esta função SÓ será chamada quando a página de cadastro for carregada
function initCadastroScripts() {
  const formCadastro = document.getElementById('formCadastro');
  if (!formCadastro) return; // Segurança extra

  const cepInput = document.getElementById('cep');

  const preencherEndereco = async (cep) => {
    // Limpa os campos antes de preencher
    document.getElementById('endereco').value = "";
    document.getElementById('cidade').value = "";
    document.getElementById('estado').value = "";

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();

      if (data.erro) {
        alert('CEP não encontrado. Por favor, verifique o número digitado.');
        return;
      }

      // Preenche os campos com os dados da API
      document.getElementById('endereco').value = data.logradouro;
      document.getElementById('cidade').value = data.localidade;
      document.getElementById('estado').value = data.uf;

    } catch (error) {
      console.error('Erro ao buscar o CEP:', error);
      alert('Não foi possível buscar o CEP. Verifique sua conexão.');
    }
  };

  cepInput.addEventListener('blur', () => { // 'blur' é acionado quando o usuário sai do campo
    const cep = cepInput.value.replace(/\D/g, ''); // Limpa o CEP (tira traços e pontos)
    if (cep.length === 8) { // Verifica se o CEP tem 8 dígitos
      preencherEndereco(cep);
    }
  });

  // --- Funções de Máscara ---
  const mascaraCPF = (input) => {
    input.value = input.value.replace(/\D/g, '').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  };
  const mascaraTelefone = (input) => {
    input.value = input.value.replace(/\D/g, '').replace(/^(\d{2})(\d)/g, '($1) $2').replace(/(\d{5})(\d{4})$/, '$1-$2');
  };
  const mascaraCEP = (input) => {
    input.value = input.value.replace(/\D/g, '').replace(/(\d{5})(\d)/, '$1-$2');
  };

  // --- Conectar máscaras e Flatpickr ---
  document.getElementById('cpf').addEventListener('input', e => mascaraCPF(e.target));
  document.getElementById('telefone').addEventListener('input', e => mascaraTelefone(e.target));
  document.getElementById('cep').addEventListener('input', e => mascaraCEP(e.target));
  
  flatpickr('#nascimento', {
    locale: 'pt',
    dateFormat: 'd/m/Y',
  });

  // --- Validação do Formulário e LocalStorage ---
  formCadastro.addEventListener('submit', function(e) {
    e.preventDefault();
    const erros = [];
    const getVal = (id) => formCadastro.querySelector(id).value.trim();
    
    if (getVal('#nome').length < 3) erros.push('Nome inválido.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(getVal('#email'))) erros.push('E-mail inválido.');
    if (getVal('#cpf').replace(/\D/g, '').length !== 11) erros.push('CPF inválido.');
    if (getVal('#telefone').replace(/\D/g, '').length < 10) erros.push('Telefone inválido.');
    if (getVal('#nascimento') === '') erros.push('Data de nascimento obrigatória.');
    if (getVal('#cep').replace(/\D/g, '').length !== 8) erros.push('CEP inválido.');
    if (getVal('#cidade') === '') erros.push('Cidade é obrigatória.');
    if (getVal('#estado') === '') erros.push('Estado é obrigatório.');

    if (erros.length > 0) {
      alert('Por favor, corrija os erros:\n\n' + erros.join('\n'));
      return;
    }

    // Salvar no localStorage
    try {
      const voluntarios = JSON.parse(localStorage.getItem('voluntarios') || '[]');
      voluntarios.push({
        nome: getVal('#nome'), email: getVal('#email'), cpf: getVal('#cpf'),
        telefone: getVal('#telefone'), nascimento: getVal('#nascimento'),
        cep: getVal('#cep'), cidade: getVal('#cidade'), estado: getVal('#estado'),
        criadoEm: new Date().toISOString()
      });
      localStorage.setItem('voluntarios', JSON.stringify(voluntarios));
      alert('Cadastro salvo com sucesso! Obrigado.');
      formCadastro.reset();
    } catch (err) {
      console.error("Erro ao salvar no LocalStorage:", err);
      alert('Ocorreu um erro ao salvar seu cadastro.');
    }
  });
}