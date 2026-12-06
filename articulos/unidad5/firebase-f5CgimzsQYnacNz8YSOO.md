## Esfuerzo normal promedio

Para una barra sometida a una fuerza axial $P$, con área transversal $A$:

$$
\sigma=\frac{P}{A}
$$

### Figura raster

![Barra axial](/articulos/adjuntos/firebase-f5CgimzsQYnacNz8YSOO/ff0e9a02bb21e2d751704966c9d9f9b59c15db87ec827d801e51ef5f8025c47a.png)

*Figura 1. Diagrama PNG de una barra.*

### Figura vectorial

![Esquema vectorial](/articulos/adjuntos/firebase-f5CgimzsQYnacNz8YSOO/91631418bf5da550bfe5dfa6ca470a7f081dee470f760bd695023330ccfc5c47.svg)

*Figura 2. Diagrama SVG con texto y marcador.*

### Figura TikZ

<script type="text/tikz">
\begin{tikzpicture}
\draw[thick] (0,0) rectangle (5,1);
\draw[->,thick,red] (0,0.5)--(-1.5,0.5) node[left] {$P$};
\draw[->,thick,red] (5,0.5)--(6.5,0.5) node[right] {$P$};
\node at (2.5,0.5) {$A$};
\end{tikzpicture}
</script>

*Figura 3. Esquema TikZ.*
