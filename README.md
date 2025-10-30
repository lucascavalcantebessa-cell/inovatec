# INOVA TEC - Site simples

Este é um site simples (HTML/CSS/JavaScript) criado para apresentar a marca INOVA TEC com abas de Contatos, Serviços e Avaliações.

Funcionalidades:
- Cabeçalho cinza com marca `INOVA TEC` e botões `Contatos`, `Serviços`, `Avaliações`.
- Contatos: botões grandes e arredondados para abrir WhatsApp, Instagram e YouTube.
- Serviços: lista de serviços com botão que abre WhatsApp com mensagem pré-preenchida.
- Avaliações: formulário para enviar avaliações; as avaliações são salvas no `localStorage` do navegador e listadas na página.

Como usar
1. Abra o arquivo `index.html` no navegador (duplo clique) ou use uma extensão como Live Server do VS Code.
2. Substitua os valores das constantes no `script.js` por seus links e número de WhatsApp:
   - `WHATSAPP_NUMBER` (ex: `5511999998888` sem sinais)
   - `INSTAGRAM_URL` (ex: `https://instagram.com/seu_usuario`)
   - `YOUTUBE_URL` (ex: `https://youtube.com/seu_canal`)

Observações importantes
- As avaliações são armazenadas apenas localmente no navegador do usuário usando `localStorage`. Se precisar que as avaliações sejam armazenadas em um servidor (para centralizar e consultar), posso adicionar um backend em Node.js, PHP, ou uma API simples — me diga qual prefere.
- O link do WhatsApp usa `https://wa.me/` e inclui mensagem pré-formada quando necessário.

Se quiser, eu posso:
- Adicionar validação e feedback visual ao envio.
- Implementar backend para salvar as avaliações em um banco de dados.
- Adaptar o layout para sua identidade visual (cores, logo, tipografia).

Personalização visual
---------------------

O projeto já inclui uma paleta "saudável" (tons de verde) e a fonte `Inter` carregada via Google Fonts. Para personalizar:

- Substituir o logo: troque o arquivo `assets/logo.svg` pelo seu logo (mesmo nome e caminho mantém o HTML funcionando).
 - Substituir o logo: prefira um PNG chamado `assets/logo.png`. O HTML carrega `assets/logo.png` e usa `assets/logo.svg` como fallback caso o PNG não exista.
 - Substituir o logo: prefira um PNG chamado `assets/logo.png`. O HTML carrega `assets/logo.png` e usa `assets/logo.svg` como fallback caso o PNG não exista.
 - Botões de Contato: agora têm ícones (WhatsApp, Instagram, YouTube) embutidos e são maiores. Edite o texto das labels em `index.html` se quiser nomes diferentes.

Tema escuro (preto/cinza)
------------------------

Também implementei um tema escuro em preto e cinza para visual confortável à noite ou em ambientes com pouca luz. As cores principais podem ser editadas no topo de `styles.css` (variáveis CSS). Os ícones dos botões usam `currentColor` para seguir automaticamente a cor definida nos botões.

Alternar tema
--------------

Agora o site tem um botão de alternância de tema no cabeçalho ("Tema"). A preferência do usuário é salva no `localStorage` para que o site lembre a escolha entre visitas. Você pode alterar os valores do tema claro editando as variáveis dentro de `html[data-theme="light"]` em `styles.css`.

Seletor de paleta
------------------

Adicionei um seletor de paleta no cabeçalho com as opções: Escuro, Claro, Azul, Verde e Monocromático. Ele salva a escolha em `localStorage` e aplica a paleta imediatamente. Para ajustar as cores de cada paleta, edite os blocos `html[data-palette="..."]` em `styles.css`.
- Trocar cores: abra `styles.css` e altere as variáveis no topo (`--green-dark`, `--green`, `--green-light`, `--bg`).
- Fonte: em `index.html` há um link para Google Fonts que carrega `Inter`; substitua-o por outra família se preferir.

Testes visuais
--------------

Após mudar o logo ou as cores, abra `index.html` no navegador (ou use Live Server) para verificar o resultado. Se quiser que eu aplique as suas cores e logo diretamente, envie os valores (hex) e o arquivo do logo.
 
Sobre (nova aba)
-----------------

Adicionei uma aba "Sobre" ao site para descrever a missão e o foco da INOVA TEC — ajudar iniciantes a avançarem no ramo de T.I. O conteúdo da aba está em `index.html`, na seção com id `sobre`. Edite esse texto diretamente no HTML se quiser ajustar a redação ou fornecer mais informações (horários, preços, formatos de aula, etc.).

Se quiser, posso:
- Reformular o texto com linguagem mais formal ou mais direta para redes sociais;
- Adicionar um pequeno vídeo ou imagem institucional na seção `sobre` (envie o arquivo ou link);
- Ligar automaticamente o CTA para abrir o WhatsApp com uma mensagem específica.

