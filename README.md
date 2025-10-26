# ONG Patinhas Felizes - Projeto Web Front-End

Projeto web desenvolvido como avaliação para a disciplina de **Desenvolvimento Front-End Para Web Turma_002_AV** do curso de **ADS**. A aplicação é uma Single Page Application (SPA) para uma ONG fictícia de resgate de animais, demonstrando conceitos avançados de HTML5, CSS3 e JavaScript, além de práticas profissionais de desenvolvimento.

## ✨ Funcionalidades Principais

- **Single Page Application (SPA):** Navegação dinâmica entre as seções sem recarregar a página, utilizando a API `fetch()`.
- **Design Responsivo (Mobile-First):** Interface totalmente adaptável para desktops, tablets e smartphones, incluindo um menu hambúrguer funcional.
- **Acessibilidade (WCAG 2.1 AA):**
  - **Modo Escuro / Alto Contraste:** Com botão para alternar o tema e salvamento da preferência do usuário no `localStorage`.
  - **Navegação Completa via Teclado:** Com indicadores de foco (`:focus-visible`) claros.
  - **Estrutura Semântica:** Uso correto de tags HTML5 para compatibilidade com leitores de tela.
- **Formulário de Cadastro Interativo:**
  - **Integração com API Externa (ViaCEP):** Preenchimento automático de endereço ao digitar o CEP.
  - **Validação de Dados:** Verificação de campos antes do envio.
  - **Persistência de Dados:** O formulário salva os cadastros no `localStorage`.
- **UI/UX Moderno:**
  - Cabeçalho "Hero" com imagem de fundo e overlay para legibilidade.
  - Animações sutis de scroll com `IntersectionObserver`.

## 🚀 Tecnologias Utilizadas

- **HTML5**
- **CSS3** (Flexbox, Grid, Variáveis, Media Queries)
- **JavaScript (ES6+)** (DOM, `async/await`, `fetch()`, `localStorage`)
- **Flatpickr.js** (Biblioteca para o calendário)
- **Git & GitHub** (Versionamento com GitFlow)

## ⚙️ Como Executar o Projeto

Para executar este projeto, é necessário um servidor local para que a API `fetch()` funcione corretamente (devido à política de segurança CORS).

1.  Clone o repositório:
    ```bash
    git clone [https://github.com/](https://github.com/Alex-Paulo/patinhas-felizes-html5-css3-javascript-atv-4.git)
    ```
2.  Abra a pasta do projeto no **Visual Studio Code**.
3.  Instale a extensão **Live Server** (de Ritwick Dey).
4.  Clique com o botão direito no arquivo `index.html` na raiz do projeto e selecione **"Open with Live Server"**.

## 👤 Autor

**Alex Paulo Nascimento Moreira**

- GitHub: [@Alex-Paulo](https://github.com/Alex-Paulo)
- LinkedIn: (www.linkedin.com/in/alex-paulo-a9983137a)