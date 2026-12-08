## Prueba temporal - compilación automática V2

Para la misma viga, el momento máximo es $M_{\max}=16\,\mathrm{kN}\cdot\mathrm{m}$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,scale=1]
\fill[blue!12] (0,0)--(2,2.4)--(6,0)--cycle;
\draw[->] (-.35,0)--(6.5,0) node[right] {$x$};
\draw[->] (0,-.3)--(0,3) node[above] {$M$};
\draw[blue!70!black,very thick] (0,0)--(2,2.4)--(6,0);
\draw[dashed] (0,2.4)--(2,2.4)--(2,0);
\fill[blue!70!black] (2,2.4) circle (2pt);
\node[above right] at (2,2.4) {$16\,\mathrm{kN}\cdot\mathrm{m}$};
\node[below] at (0,0) {$A$};
\node[below] at (2,0) {$C$};
\node[below] at (6,0) {$B$};
\node at (2.1,.7) {$+$};
\end{tikzpicture}
</script>

*Figura 1. Diagrama de momento flector.*
