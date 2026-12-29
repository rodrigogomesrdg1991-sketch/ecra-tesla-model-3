# Tesla Model 3 HUD • Interface Central

Protótipo interativo em **HTML5, CSS3 e JavaScript puro** inspirado no ecrã central do **Tesla Model 3 (Highland)**, com estética minimalista, temas escuro/claro e foco em telemetria e navegação.

> **Nota:** Este projeto utiliza apenas dados simulados para demonstração de interface (sem ligação a um veículo real ou API externa).

## Funcionalidades

- **Telemetria em tempo real (simulada):** velocidade em destaque, indicador de marcha (`P`, `R`, `N`, `D`), autonomia restante e barra de bateria.
- **Visualização em perspectiva:** linhas de faixa com modo *Autopilot*, entidades próximas (veículo à frente e ciclista) e estado visual de faróis e portas.
- **Controlos rápidos:** barra inferior fixa com ajuste de clima, multimédia, volume e atalhos, além de alternância entre modo **Dark** e **Light**.
- **Mapa vetorial simplificado:** grelha limpa com rota e cartões translúcidos de navegação e reprodução de áudio.

## Estrutura do Projeto

- `index.html` — estrutura do cockpit, painéis e dock inferior.
- `tesla-hud.css` — variáveis de tema (Dark/Light), layout responsivo e animações.
- `tesla-hud.js` — lógica interativa de marchas, velocidade simulada, faróis, portas, Autopilot, clima e volume.

## Como Executar ou Publicar

- **Localmente:** basta abrir o ficheiro `index.html` em qualquer navegador moderno.
- **GitHub Pages:** aceda a **Settings > Pages**, selecione a branch `main` e a pasta `/ (root)` e guarde.
- **Vercel:** importe o repositório `ecra-tesla-model-3` diretamente (não requer build nem variáveis de ambiente).
