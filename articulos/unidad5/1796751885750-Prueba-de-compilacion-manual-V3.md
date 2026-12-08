## Prueba temporal - compilación manual V3

Viga de 6 m con carga puntual de 12 kN a 2 m del apoyo A. Las reacciones son $R_A=8\,\mathrm{kN}$ y $R_B=4\,\mathrm{kN}$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,scale=1]
\draw[very thick] (0,0)--(6,0);
\draw[thick] (0,0)--(-.32,-.48)--(.32,-.48)--cycle;
\draw[thick] (-.45,-.48)--(.45,-.48);
\draw[thick] (6,0)--(5.7,-.35)--(6.3,-.35)--cycle;
\draw (5.85,-.45) circle (.1) (6.15,-.45) circle (.1);
\draw (5.5,-.55)--(6.5,-.55);
\draw[red!75!black,very thick,->] (2,1.35)--(2,.06);
\node[above] at (2,1.35) {$P=12\,\mathrm{kN}$};
\node[above left] at (0,0) {$A$};
\node[above right] at (6,0) {$B$};
\draw[<->] (0,-.95)--(2,-.95) node[midway,below] {$2\,\mathrm{m}$};
\draw[<->] (2,-.95)--(6,-.95) node[midway,below] {$4\,\mathrm{m}$};
\end{tikzpicture}
</script>

*Figura 1. Viga con carga excéntrica.*
