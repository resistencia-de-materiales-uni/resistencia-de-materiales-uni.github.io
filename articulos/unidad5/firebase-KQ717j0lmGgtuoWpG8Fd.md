## Esfuerzos normales

El esfuerzo normal promedio se determina mediante:

$$
\sigma = \frac{P}{A}
$$

### Tracción

<script type="text/tikz">
\begin{tikzpicture}
\draw[thick] (0,0) rectangle (5,1);
\draw[->,thick,red] (0,0.5)--(-1.5,0.5)
node[left] {$P$};
\draw[->,thick,red] (5,0.5)--(6.5,0.5)
node[right] {$P$};
\node at (2.5,0.5) {$A$};
\end{tikzpicture}
</script>

*Figura 1. Barra sometida a tracción.*

### Compresión

<script type="text/tikz">
\begin{tikzpicture}
\draw[thick] (0,0) rectangle (5,1);
\draw[->,thick,blue] (-1.5,0.5)--(0,0.5);
\draw[->,thick,blue] (6.5,0.5)--(5,0.5);
\node[left] at (-1.5,0.5) {$P$};
\node[right] at (6.5,0.5) {$P$};
\node at (2.5,0.5) {$A$};
\end{tikzpicture}
</script>

*Figura 2. Barra sometida a compresión.*

### Verificación editorial (piloto)

<script type="text/tikz">
\begin{tikzpicture}
\draw[thick] (0,0) rectangle (4,1);
\draw[->,thick,red] (2,1)--(2,2) node[above] {$F$};
\end{tikzpicture}
</script>

*Figura 3. Prueba de actualización vectorial.*
