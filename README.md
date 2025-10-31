# 💼 Portfólio - Rhuan Marcel vieira da silva 

> Portfólio profissional focado em manutenção de computadores e serviços técnicos

## 📋 Sobre o Projeto

Este é um portfólio web completo e responsivo desenvolvido para apresentar os serviços, projetos e habilidades de Rhuan Marcel, especialista em manutenção de computadores. O site foi construído seguindo as melhores práticas de desenvolvimento web, com foco em organização, acessibilidade e experiência do usuário.

## ✨ Funcionalidades

### 🎨 Interface
- **Design Moderno e Profissional**: Layout limpo e organizado
- **Tema Claro/Escuro**: Alternância entre temas com preferências salvas
- **Totalmente Responsivo**: Adaptável para desktop, tablet e mobile
- **Animações Suaves**: Transições e efeitos visuais agradáveis

### 📱 Navegação
- **Menu Responsivo**: Menu hamburger para dispositivos móveis
- **Navegação Intuitiva**: Links claros e organizados
- **Scroll Suave**: Navegação fluida entre seções

### 📄 Páginas

#### Página Inicial (index.html)
- Apresentação pessoal com foto/avatar
- Breve biografia profissional
- Seção "Sobre Mim"
- Habilidades técnicas detalhadas
- Serviços oferecidos
- Menu de navegação completo

#### Página de Projetos (projetos.html)
- 6 projetos profissionais detalhados
- Descrição completa de cada projeto
- Tecnologias e ferramentas utilizadas
- Estatísticas (duração, status)
- Tags organizadas por categoria
- Call-to-action para contato

#### Página de Contato (contato.html)
- Formulário funcional com validação
- Campos: Nome, E-mail, Telefone, Assunto, Mensagem
- Máscara automática para telefone
- Validação em tempo real
- Informações de contato completas
- Horário de atendimento
- Links para redes sociais

### 🔧 Funcionalidades Técnicas

#### JavaScript
- **Tema Claro/Escuro**: Alternância com localStorage
- **Validação de Formulário**: Validação completa com feedback visual
- **Máscara de Telefone**: Formatação automática
- **Prevenção de Spam**: Cooldown entre envios
- **Animações de Scroll**: Elementos aparecem ao rolar a página
- **Menu Mobile**: Funcionalidade completa para dispositivos móveis
- **Copiar para Clipboard**: Copiar e-mail e telefone com um clique
- **Contador de Visitas**: Rastreamento local de acessos
- **Salvamento de Preferências**: Tema e dados salvos no navegador

#### LocalStorage
- Tema selecionado pelo usuário
- Contador de visitas à página
- Dados enviados pelo formulário
- Preferências gerais do usuário

## 📁 Estrutura de Diretórios

```
curriculo/
│
├── index.html              # Página principal
├── README.md              # Documentação do projeto
│
├── css/
│   └── style.css          # Estilos CSS completos
│
├── js/
│   └── script.js          # JavaScript funcional
│
├── assets/               # Pasta para imagens e recursos
│   └── (adicione suas imagens aqui)
│
└── pages/                # Páginas adicionais
    ├── projetos.html     # Página de projetos
    └── contato.html      # Página de contato
```

## 🚀 Como Usar

### Instalação

1. **Clone ou baixe o projeto**
   ```bash
   # Não é necessário instalar dependências
   # Todos os recursos estão incluídos ou são CDN
   ```

2. **Abra o arquivo `index.html`** no seu navegador
   - Duplo clique no arquivo
   - Ou arraste para o navegador
   - Ou use a extensão Live Server no VS Code

### Personalização

#### Adicionar Foto de Perfil
1. Coloque sua foto na pasta `/assets`
2. No arquivo `index.html`, substitua:
   ```html
   <div class="profile-image">
       <i class="fas fa-user-tie"></i>
   </div>
   ```
   Por:
   ```html
   <div class="profile-image">
       <img src="assets/sua-foto.jpg" alt="Rhuan Marcel">
   </div>
   ```

#### Atualizar Informações de Contato
Edite o arquivo `pages/contato.html`:
- Substitua o e-mail de exemplo
- Substitua o número de telefone
- Atualize a localização
- Adicione links das redes sociais

#### Modificar Cores
No arquivo `css/style.css`, altere as variáveis CSS:
```css
:root {
    --primary-color: #2563eb;      /* Cor principal */
    --secondary-color: #7c3aed;    /* Cor secundária */
    --accent-color: #f59e0b;       /* Cor de destaque */
}
```

## 🎯 Recursos Utilizados

### Tecnologias
- **HTML5**: Estrutura semântica
- **CSS3**: Estilização moderna com variáveis CSS e Grid/Flexbox
- **JavaScript (Vanilla)**: Interatividade sem frameworks

### Bibliotecas Externas
- **Font Awesome 6.4.0**: Ícones profissionais
  - CDN: https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css

### Recursos CSS
- CSS Grid e Flexbox para layouts
- CSS Custom Properties (Variáveis)
- Media Queries para responsividade
- Animações e transições CSS
- Pseudo-elementos e pseudo-classes

## 📱 Responsividade

O site é totalmente responsivo com breakpoints para:

- **Desktop**: > 768px
- **Tablet**: 768px - 481px
- **Mobile**: < 480px

### Testes de Responsividade
Testado em:
- ✅ Desktop (1920x1080)
- ✅ Laptop (1366x768)
- ✅ Tablet (768x1024)
- ✅ Mobile (375x667)
- ✅ Mobile Large (414x896)

## ♿ Acessibilidade

- Semântica HTML adequada
- Atributos ARIA quando necessário
- Contraste de cores adequado
- Navegação por teclado
- Labels em todos os campos de formulário
- Suporte para prefers-reduced-motion

## 🎨 Paleta de Cores

### Tema Claro
- **Primária**: #2563eb (Azul)
- **Secundária**: #7c3aed (Roxo)
- **Fundo**: #ffffff (Branco)
- **Texto**: #1e293b (Cinza escuro)

### Tema Escuro
- **Primária**: #2563eb (Azul)
- **Secundária**: #7c3aed (Roxo)
- **Fundo**: #0f172a (Azul escuro)
- **Texto**: #f1f5f9 (Cinza claro)

## 🔍 SEO

O projeto inclui:
- Meta tags de descrição
- Títulos descritivos
- Estrutura semântica HTML5
- Alt text em imagens (quando adicionadas)

## 📊 Performance

- **Otimizações Implementadas**:
  - CSS minificado em produção (recomendado)
  - Imagens otimizadas (quando adicionadas)
  - Lazy loading para animações
  - Uso de CDN para bibliotecas externas

## 🌐 Navegadores Suportados

- ✅ Chrome (90+)
- ✅ Firefox (88+)
- ✅ Safari (14+)
- ✅ Edge (90+)
- ✅ Opera (76+)

## 📝 Licença

Este projeto foi desenvolvido para uso pessoal e profissional de Rhuan Marcel.

## 📧 Contato

**Rhuan Marcel**
- 💼 Especialista em Manutenção de Computadores
- 📧 E-mail: rhuan.marcel@email.com
- 📱 WhatsApp: (11) 99999-9999
- 📍 São Paulo, SP - Brasil

---

## 🔄 Próximas Melhorias

- [ ] Adicionar galeria de fotos dos projetos
- [ ] Implementar blog/artigos técnicos
- [ ] Adicionar certificações e cursos
- [ ] Integrar com API de e-mail real
- [ ] Adicionar depoimentos de clientes
- [ ] Criar versão em inglês
- [ ] Adicionar chat online

## 🛠️ Desenvolvimento

Desenvolvido com ❤️ usando as melhores práticas de desenvolvimento web.

### Boas Práticas Implementadas

✅ Código limpo e comentado
✅ Estrutura organizada de pastas
✅ CSS modular e reutilizável
✅ JavaScript sem dependências externas
✅ Responsivo e acessível
✅ Otimizado para performance
✅ Compatível com navegadores modernos

---

**Versão**: 1.0.0  
**Última Atualização**: Outubro 2025
