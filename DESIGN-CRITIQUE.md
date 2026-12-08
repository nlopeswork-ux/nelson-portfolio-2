# Design critique

## Hero reveal (2026-12)

**Sequência (≈1,3 s, em cada carregamento, o texto nunca bloqueia).**
1. 0–400 ms: as linhas do H1 sobem de dentro da própria máscara (60 ms entre linhas); o marcador do destaque desenha-se da esquerda para a direita; sobretítulo, subtítulo e botões entram com fade e 8px.
2. 150 ms: uma semente lilás de 18px surge no centro do showreel, cresce e desaparece até cerca dos 850 ms.
3. 300–950 ms: o showreel abre num círculo (`clip-path`) com um anel lilás de 2px na orla; o vídeo assenta de 1,06 para 1 e começa a tocar.
4. ≈980 ms: o ponto laranja do título chega por último.
5. Ao fazer scroll (a partir de 821px), o showreel recua para 0,9 e 0,65 de opacidade.

Com movimento reduzido há apenas fades de 400 ms e o vídeo fica no poster.

**Porquê.** O laranja fica reservado para um único momento: o ponto do título. O trabalho é aberto pela cor lilás do fio. Sem ecrã de carregamento, introdução de logótipo ou ocupação do ecrã inteiro.
