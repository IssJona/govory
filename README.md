<p align="center"><img src="img/logo.svg" width="120" alt="Говори!"></p>

# Говори! · Aprender ucraniano em 12 meses (e até ao B2)

App web para falantes de português (de Portugal) aprenderem a **ler, escrever e falar** ucraniano, do zero até ao nível B1 em 12 meses, e depois até ao B2 com os níveis extra.

## O que tem

| Secção | Para quê |
|---|---|
| 🔤 **Letras** | As 33 letras do cirílico, agrupadas em «amigas», «falsas amigas» e «novas». Som explicado em português, palavra de exemplo com áudio, forma manuscrita, treino de leitura e de audição. |
| ✍️ **Escrever à mão** | Desenha as letras por cima de uma guia (impressa ou manuscrita) e copia palavras para o caderno. |
| 🎓 **Lições** | 30 lições em 7 níveis (A1 → B2). Começam com pronomes, «ser», perguntas, verbos e casos e acabam em reflexivos, comparativos, horas e datas, discurso indireto, plurais, gerúndios e particípios, expressões idiomáticas, registo formal e argumentação. Cada nível tem um **exame** de 25 perguntas. |
| 📚 **Palavras** | 20 temas. São cerca de 720 palavras ao todo. |
| 🧩 **Completar** | Quase 100 exercícios de completar frases, para treinar casos, conjugações e conectores. |
| 📖 **Ler** | 8 textos graduados com áudio, perguntas de compreensão, leitura em voz alta e ditado. |
| ⚡ **Desafio** | 15 perguntas difíceis (escrita e ditado) tiradas de tudo o que já fizeste. |
| 💬 **Frases** | Cerca de 235 frases com 5 modos: ordenar palavras, traduzir, ditado, falar e misto. |
| 🔁 **Revisão** | Repetição espaçada: cada palavra volta pouco antes de a esqueceres. |
| 🎤 **Falar** | Reconhecimento de voz em ucraniano (Chrome/Edge), com uma pontuação da pronúncia. Noutros navegadores podes gravar-te e comparar com o modelo. |
| 🗓️ **Plano** | Plano de 12 meses + 6 meses extra até ao B2, com tarefas na app e fora dela (tutor, podcasts, séries, diário). |

Inclui ainda um teclado cirílico no ecrã, transliteração que podes desligar, sequência de dias 🔥, XP, um mapa de atividade e exportação/importação do progresso. O progresso fica guardado no navegador (localStorage).

## Publicar no GitHub Pages

1. Cria um repositório novo no GitHub (por exemplo `ucraniano`).
2. Envia estes ficheiros para a raiz do repositório:
   ```bash
   cd ucraniano
   git init
   git add .
   git commit -m "Говори! — app para aprender ucraniano"
   git branch -M main
   git remote add origin https://github.com/O-TEU-UTILIZADOR/ucraniano.git
   git push -u origin main
   ```
   Também podes usar **Add file → Upload files** na página do repositório e arrastar tudo para lá.
3. No repositório, vai a **Settings → Pages**. Em *Source* escolhe **Deploy from a branch**, depois **main** e **/ (root)**, e carrega em **Save**.
4. Ao fim de um ou dois minutos a app fica em `https://O-TEU-UTILIZADOR.github.io/ucraniano/`.

No telemóvel, abre o link e escolhe **«Adicionar ao ecrã principal»**. A app passa a ter ícone próprio, como uma app normal.

## Testar no computador

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

## Voz

O áudio usa a voz do sistema. Se a pronúncia soar estranha, instala a voz ucraniana:
- **Windows:** Definições → Hora e idioma → Idioma → adicionar «Українська» (com voz).
- **Android:** Definições → Texto para voz → Motor da Google → instalar ucraniano.
- **macOS/iOS:** Definições → Acessibilidade → Conteúdo falado → Vozes → Ucraniano.

O reconhecimento de voz (🎤) funciona no **Chrome** e no **Edge**.

## Acrescentar conteúdo

O conteúdo está em `js/data.js` (níveis 1–5) e `js/data2.js` (níveis 6–7, exercícios de completar, leituras e temas extra). Para acrescentar palavras, frases, temas ou lições, basta editar esse ficheiro. Os exercícios são gerados automaticamente a partir dele.

## Dificuldade progressiva

Os testes das lições mudam com o nível. Nos níveis 1–2 há mais escolha múltipla e frases para ordenar. A partir do nível 3 aparecem mais ditados e frases para traduzir. Nos níveis 5–7 quase tudo é escrito. Os exames de nível dão prioridade às perguntas de escrita.
