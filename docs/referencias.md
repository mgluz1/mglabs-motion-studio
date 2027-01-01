# Referências estudadas

Vídeos que o Miguel mandou como referência. Aqui fica o que aprendemos com eles: princípio, ritmo e técnica. Nenhum quadro, personagem, marca ou roteiro é copiado, e os arquivos não entram no repositório. As receitas prontas para usar estão em `catalog/planos.json` (campo `origem: "referencias"`).

Todos são 1920×1080 a 60 qps. Tempos medidos no arquivo; andamento musical é estimativa.

## 1. Manifesto sobre o tempo (42,5 s, sem assinatura visível)

- **Ideia:** uma frase só, dita em pedaços, que termina em pergunta ("Então, cadê o tempo que você ganhou?"). Não vende nada até o fim: faz pensar.
- **Ritmo:** começa quase vazio (um objeto no preto), acelera para um corte a cada 0,4 s entre 7 e 10 s, respira em cenas de 2 a 3 s e acaba em silêncio no preto. O contraste entre rajada e pausa é o que prende.
- **Fio condutor:** a caixa de texto branca fica parada no mesmo ponto enquanto o mundo atrás dela muda a cada corte. O olho não se perde.
- **Passagens:** sempre nascem de algo que já está na tela. O quadrado desenhado em volta de "tempo" vira a janela da próxima cena; a borda da caixa acende, alarga e engole o quadro; blocos coloridos varrem em grade; um círculo cresce sobre o painel e vira botão.
- **Tipografia:** uma família, peso médio, entreletra apertada. A hierarquia vem do tamanho e da posição, não de muitos pesos.
- **Cor:** neutros (quase preto e cinza claro) com uma cor forte por cena.

## 2. Lançamento de app com personagem (37,6 s, @gobbi.studio)

- **Estrutura:** nome → personagem → onde ele vive → três usos reais → promessa → personalização → benefícios → resumo → nome outra vez.
- **Abertura:** o nome é digitado enquanto o céu muda de cor e objetos da época entram flutuando. Em 2 s já há marca, mundo e humor.
- **Personagem:** pisca, olha, segue o cursor e traz uma cauda com atraso. Continua em cena, pequeno, em cima da janela de cada demonstração.
- **Demonstração:** pedido em balão de um lado, janela fazendo do outro. Três exemplos de áreas bem diferentes, cerca de 2 s cada, com o lado alternado.
- **Virada do texto:** uma página inteira de texto cinza, um marca-texto passa só na frase que importa e a câmera recua até a página virar uma janela.
- **Respiro:** depois das cenas cheias, fundo quase branco com poucos pontos e uma frase pequena.
- **Fecho:** rima com a abertura, agora sem cenário.

## 3. Comercial de produto físico em 3D (23,6 s, @gobbi.studio)

- **Um take só:** nenhum corte seco detectado. Tudo é continuação do movimento anterior.
- **Objeto vira letra, letra vira objeto:** o anel se encaixa como o "o" do nome e depois sai dele. Do anel grande saem os cinco tamanhos, que voltam para dentro.
- **O ponto que viaja:** o ponto final da frase salta para o produto, vira o botão, acende, volta e escreve a resposta, e termina como ponto final de novo. Um elemento mínimo liga quatro cenas.
- **Demonstração:** a onda de voz se transforma em palavras da esquerda para a direita, e a luz do produto reage junto. A pergunta encolhe e vira legenda da resposta.
- **Texto:** entra letra a letra saindo do desfoque e sai do mesmo jeito, começando pelo lado em que entrou.
- **Cor:** tudo branco e cinza frio. O laranja só aparece quando o produto responde.
- **Honestidade:** traz uma linha miúda avisando que o produto é conceito, no fim. Prefira o nosso aviso legível.

## 4. Demonstração de interação em app (15 s, sem assinatura visível)

- **Uma função, nada mais:** sem título, sem chamada, sem troca de cenário.
- **Continuidade do toque:** a miniatura cresce até virar a tela inteira e volta exatamente para o lugar de onde saiu.
- **Dedo visível:** um círculo translúcido mostra toque, arrasto e pinça. Arrastar controla o movimento do boneco e girar mostra outro ângulo.
- **Câmera:** aproxima devagar durante a interação e recua no fim, fechando no quadro em que começou. Pode repetir em laço.
- **Som:** base marcada perto de 129 batidas por minuto, estável, sem virada.

## O que as quatro têm em comum

1. **Nada aparece do nada.** Cada cena nasce de um elemento da anterior.
2. **Um elemento guia o olhar** do começo ao fim: caixa de texto, personagem, ponto ou dedo.
3. **Muito espaço vazio.** Uma ideia por quadro; o resto é fundo limpo.
4. **Cor forte com função.** Marca a resposta, a ação ou a virada, não enfeita.
5. **Contraste de ritmo.** Rajada curta, depois pausa. Nunca a mesma duração em todas as cenas.
6. **Saída tão cuidada quanto a entrada.** O texto sai com o mesmo desenho com que entrou.
7. **O fim conversa com o começo.**

## O que já temos e o que falta

| Técnica | Situação no estúdio |
|---|---|
| Rima entre abertura e fecho, janela que nasce de uma pílula | pronto (`TourSite`, `AnuncioAdesivo`) |
| Cursor, clique e câmera sobre interface real | pronto (`TourSite`, `SaasDemo`) |
| Digitação, contador, marca-texto | pronto (`animations/text.tsx`) |
| Texto que entra e sai por desfoque, letra a letra | falta a versão com desfoque e saída espelhada em `SplitChars` |
| Passagem em que um elemento vira a próxima cena | falta um componente genérico; no `TourSite` é específico |
| Varredura em blocos coloridos | falta em `transitions.tsx` |
| Ponto ou objeto que viaja entre cenas | falta |
| Onda de voz que vira texto | falta |
| Miniatura que cresce até a tela inteira, com dedo e pinça | falta (`Cursor` só mostra seta e clique) |
