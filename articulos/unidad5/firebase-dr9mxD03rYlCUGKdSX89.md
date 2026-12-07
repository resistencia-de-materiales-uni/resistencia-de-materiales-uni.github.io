## Enunciado

Una viga simplemente apoyada de longitud $L=4\,\text{m}$ está sometida a una carga puntual de $P=10\,\text{kN}$ aplicada en el centro de la luz.

Determine las reacciones en los apoyos y el momento flector máximo.

<script type="text/tikz">
\begin{tikzpicture}[scale=1.1,>=stealth]
    % Viga
    \draw[very thick] (0,0)--(6,0);

    % Apoyo articulado
    \draw (0,0)--(-0.3,-0.45)--(0.3,-0.45)--cycle;
    \draw (-0.45,-0.45)--(0.45,-0.45);

    % Apoyo móvil
    \draw (6,0)--(5.7,-0.35)--(6.3,-0.35)--cycle;
    \draw (5.85,-0.45) circle (0.1);
    \draw (6.15,-0.45) circle (0.1);
    \draw (5.55,-0.55)--(6.45,-0.55);

    % Carga puntual
    \draw[very thick,->] (3,1.3)--(3,0.08);
    \node[above] at (3,1.3) {$P=10\,\mathrm{kN}$};

    % Identificación de puntos
    \node[above left] at (0,0) {$A$};
    \node[above right] at (6,0) {$B$};
    \node[below] at (3,0) {$C$};

    % Dimensiones
    \draw[thin] (0,-0.65)--(0,-1.4);
    \draw[thin] (3,-0.65)--(3,-1.4);
    \draw[thin] (6,-0.65)--(6,-1.4);

    \draw[<->] (0,-1.1)--(3,-1.1)
        node[midway,above] {$2\,\mathrm{m}$};

    \draw[<->] (3,-1.1)--(6,-1.1)
        node[midway,above] {$2\,\mathrm{m}$};
\end{tikzpicture}
</script>

*Figura 1. Viga simplemente apoyada sometida a una carga puntual central.*

## Solución

### 1. Reacciones en los apoyos

Por equilibrio de momentos respecto al apoyo A:

$$
\sum M_A=0
$$

$$
R_B(4)-10(2)=0
$$

Por lo tanto:

$$
\boxed{R_B=5\,\text{kN}}
$$

Del equilibrio de fuerzas verticales:

$$
R_A+R_B-P=0
$$

$$
\boxed{R_A=5\,\text{kN}}
$$

### 2. Momento flector máximo

El momento flector máximo se presenta en el centro de la viga.

$$
M_{\max}=\frac{PL}{4}
$$

Reemplazando los valores:

$$
M_{\max}=\frac{10(4)}{4}
$$

$$
\boxed{M_{\max}=10\,\text{kN}\cdot\text{m}}
$$

<script type="text/tikz">
\begin{tikzpicture}[scale=1.1,>=stealth]
    % Ejes
    \draw[->] (-0.5,0)--(6.6,0) node[right] {$x$};
    \draw[->] (0,-0.4)--(0,2.7)
        node[above] {$M$};

    % Diagrama de momento flector
    \draw[very thick,blue]
        (0,0)--(3,2)--(6,0);

    % Línea auxiliar
    \draw[dashed] (3,0)--(3,2);

    % Valores
    \node[above] at (3,2) {$10\,\mathrm{kN}\cdot\mathrm{m}$};
    \node[below] at (0,0) {$A$};
    \node[below] at (3,0) {$C$};
    \node[below] at (6,0) {$B$};
\end{tikzpicture}
</script>

*Figura 2. Diagrama de momento flector.*

## Resultados

| Magnitud | Valor |
|---|---:|
| Reacción en A | 5 kN |
| Reacción en B | 5 kN |
| Momento flector máximo | 10 kN·m |