# nutriday
Trabalho de desenvolvimento de interfaces 
https://airam-096.github.io/nutriday/
nutriday - Nutrição & Saúde Diária

Plataforma web responsiva de receitas e hábitos alimentares saudáveis desenvolvida como Projeto Final da disciplina Desenvolvimento de Interfaces (2/2026) do curso de Engenharia de Software no Centro Universitário de Brasília (CEUB).

Sobre o Projeto

O nutriday reúne 30 receitas saudáveis práticas divididas igualmente entre café da manhã (10), almoço (10) e jantar (10), apresentando estimativas calóricas por porção individual, lista de ingredientes e modo de preparo passo a passo. A aplicação é 100% front-end, construída com foco em responsividade, usabilidade (Heurísticas de Nielsen) e acessibilidade (WCAG).

Funcionalidades

- Catálogo de 30 Receitas: filtragem dinâmica em tempo real por categoria (Todas, Café da Manhã, Almoço e Jantar) e busca por nome do prato ou ingrediente, com contador automático de resultados.
- Modal de Preparo: exibição detalhada de imagem, categoria, calorias estimadas, tempo de preparo, ingredientes e passo a passo sem sair da página.
- Modo Claro e Escuro: alternância via data-bs-theme (Bootstrap 5) com persistência no localStorage.
- Recursos de Acessibilidade (WCAG): controle de tamanho da fonte (A-, A e A+ entre 85% e 130%), modo de alto contraste, foco visível por teclado (:focus-visible), textos alternativos (alt) e atributos aria-*.
- Área do Usuário em Abas: reúne login demonstrativo (validação de e-mail e senha, botão de mostrar/ocultar senha e sessão local no navegador), painel centralizado de acessibilidade e galeria de pratos em carrossel.
- Carrossel Principal e Pilares Nutricionais: slides interativos na abertura e 4 cartões explicativos sobre alimentação equilibrada.
- Formulário de Contato: validação front-end com feedback visual do Bootstrap e alerta de envio sem recarregar a página.

Identidade Visual e Paleta de Cores

As cores foram definidas via variáveis CSS (:root) com base na psicologia das cores e critérios de legibilidade da WCAG:
- Verde Principal (#2e8537 / --nutri-green): botões principais, ícones e marca "nutri", remetendo a frescor e equilíbrio.
- Verde Escuro (#1f6326 / --nutri-green-dark): estados de hover e focus nos botões.
- Laranja Solar (#f28c18 / --nutri-orange): marca "day", abas ativas e badges de calorias, remetendo a energia e vitalidade.
- Cinza Escuro (#1f2937): texto sobre elementos laranja para garantir contraste adequado.
- Superfícies Neutras (#ffffff, #f8f9fa e modo escuro do Bootstrap 5): fundos e textos adaptados automaticamente aos modos claro e escuro.

Tecnologias Utilizadas

- HTML5 (estrutura semântica e logotipo em SVG inline)
- CSS3 (variáveis de cor, responsividade, object-fit, alto contraste e :focus-visible)
- JavaScript Nativo (manipulação do DOM, filtros em tempo real, modal dinâmico, validação e localStorage)
- Bootstrap 5.3.3 (via CDN)
- Bootstrap Icons 1.11.3 (via CDN)
- Unsplash (imagens dos pratos com fallback onerror)
- Apoio de IA: Gemini utilizados como suporte para ajustes de código e organização da documentação.

Estrutura de Arquivos

- index.html: estrutura semântica HTML5, componentes Bootstrap, seções, abas e modal.
- style.css: variáveis de cor, identidade visual, proporção de imagens e acessibilidade.
- script.js: base das 30 receitas, busca e filtros, tema, escala de fonte, login local e validações.
- README.md: documentação do projeto.

Como Executar

1. Clone ou baixe o repositório: https://github.com/Airam-096
2. Abra o arquivo index.html diretamente em qualquer navegador moderno.
3. Mantenha conexão com a internet para o carregamento via CDN do Bootstrap 5, Bootstrap Icons e imagens do Unsplash.

Aviso: As calorias exibidas nas 30 receitas são estimativas por porção individual com finalidade estritamente educativa e informativa, não substituindo acompanhamento nutricional individualizado.

