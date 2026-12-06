## 1. Elementos curvos en la ingeniería

Un **elemento curvo** es una pieza estructural cuyo eje no es recto, sino que sigue una curva. Estos elementos aparecen tanto en obras civiles como en máquinas, y en todos los casos soportan y transmiten **cargas transversales** a lo largo de su forma curva.

### 1.1. Acueductos de arcos de piedra

Los acueductos antiguos se construían con **arcos de piedra superpuestos en varios niveles**. Cada arco recibe el peso de la estructura que tiene encima y lo transmite hacia las pilas que lo sostienen. La mampostería trabaja principalmente a compresión, por eso el arco fue durante siglos la forma más eficaz para salvar vanos con piedra.

![Dos niveles de arcos de piedra](1795987813957-acueducto.png)

Figura 1.1: Acueducto de mampostería con dos niveles de arcos apoyados sobre pilas.

### 1.2. Cubiertas de arcos de acero

En edificaciones como un **polideportivo**, la cubierta se resuelve con una serie de **arcos de acero** colocados uno tras otro. Los arcos cubren todo el ancho del recinto sin apoyos intermedios, lo que deja libre el espacio interior.

![Vista oblicua de la estructura de cubierta](1795987813957-cubierta_01.png)

Figura 1.2a: Vista oblicua del montaje de la cubierta de un polideportivo, con arcos de acero dispuestos en serie.

![Vista aérea de los arcos de acero](1795987813957-cubierta_02.png)

Figura 1.2b: Vista aérea del entramado de cubierta, con elementos longitudinales que enlazan los arcos transversales.

![Interior de la cancha bajo la cubierta curva](1795987813957-cubierta_03.png)

Figura 1.2c: Interior del polideportivo con la cubierta terminada y la cancha libre de apoyos intermedios.

### 1.3. Puentes en arco

En un **puente en arco**, el arco recibe las cargas del tablero y las lleva hasta los apoyos. Aquí el elemento curvo es el que permite cubrir la luz entre ambos extremos. Estos puentes se construyen por tramos, y durante el montaje el arco debe resistir su propio peso y el de los equipos.

![Puente en arco en construcción](1795987813957-puente_arco.png)

Figura 1.3: Puente en construcción con un arco que salva el valle y montantes verticales que lo conectan con el tablero.

### 1.4. Vigas curvas metálicas

Las vigas de eje curvo también se fabrican en taller como piezas de acero de gran tamaño, curvadas según el radio que pide el diseño, para luego montarse en cubiertas, marcos y otras estructuras.

![Vigas metálicas curvadas en taller](1795987813957-vigas_curvas.png)

Figura 1.4: Vigas metálicas de eje curvo preparadas en taller para su montaje.

### 1.5. Tipos de arco

La forma del arco se elige según el uso de la obra. Los cuatro tipos más comunes son:

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\sffamily\small, scale=0.8]

  \draw[thick] (0,0) -- (0,0.01) arc (180:0:2) -- (4,0);
  \draw[dashed] (0,0) -- (4,0);
  \draw[dashed] (2,0) -- (2,2);
  \node at (2,-1.1) {DE MEDIO PUNTO};

  \begin{scope}[shift={(5.5,1.2)}]
    \draw[thick] (0,0) arc (143.13:36.87:2.5);
    \draw[dashed] (0,0) -- (4,0);
    \draw[dashed] (0,0) -- (2,-1.5) -- (4,0);
    \draw[dashed] (2,-1.5) -- (2,1.0);
    \fill (2,-1.5) circle (1.5pt);
    \node at (2,-2.3) {REBAJADO};
  \end{scope}

  \begin{scope}[shift={(11,0.2)}]
    \draw[thick] (0,-1) -- (0,0.01) arc (180:0:2) -- (4,-1);
    \draw[dashed] (0,0) -- (4,0);
    \draw[dashed] (0,-0.7) -- (4,-0.7);
    \draw[dashed] (2,0) -- (2,2);
    \node at (2,-1.31) {PERALTADO};
  \end{scope}

  \begin{scope}[shift={(16.5,1.8)}]
    \draw[thick] (0,0) arc (120:60:4);
    \draw[dashed] (0,0) -- (2,-3.464) -- (4,0);
    \draw[dashed] (0,0) -- (4,0);
    \begin{scope}[shift={(2,-3.464)}]
      \draw[->] (120:1.2) arc (120:60:1.2);
    \end{scope}
    \node at (2,-2.0) {$60^\circ$};
    \node at (2,-4.2) {ESCARZANO};
  \end{scope}

\end{tikzpicture}
</script>

- **De medio punto:** su directriz es una semicircunferencia.
- **Rebajado:** su directriz es un arco menor que una semicircunferencia.
- **Peraltado:** una semicircunferencia que se prolonga con tramos verticales en sus arranques.
- **Escarzano:** un arco muy poco curvado, con un ángulo central de 60.

En un arco de piedra, las cargas se transmiten a lo largo del propio arco hasta los apoyos, y en los apoyos aparecen fuerzas verticales y horizontales.

### 1.6. Ganchos de grúa

Los **ganchos de grúa** son elementos curvos de máquinas. Su tramo curvo soporta una carga concentrada P que no pasa por el centro de la sección, así que en esa sección aparecen una fuerza axial y un momento flector al mismo tiempo. Más adelante, en los problemas del capítulo, estudiaremos un gancho de izaje de fierro fundido con un tramo curvo de 150.



![Tres configuraciones de ganchos de izaje](1795987813957-ganchos_grua.png)

Figura 1.6: Ganchos de izaje de distintas configuraciones, con un tramo curvo que recibe la carga suspendida.

## 2. Elementos curvos

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\Large, scale=0.95]

  \def\R{5}
  \def\thO{20}
  \def\thC{84}
  \def\thB{160}
  \colorlet{gr}{green!50!black}

  \draw[dotted, thick, gray!70!black] (-5.1,0) -- (5.9,0);
  \draw[dotted, thick, gray!70!black] (0,0) -- (160.1:6.07);
  \draw[dotted, thick, gray!70!black] (0,0) -- (\thO:5.9);
  \draw[dotted, thick, gray!70!black] (0,0) -- (84.24:6.53);

  \draw[gr, thick] plot[smooth] coordinates {(160:5.45)(155:5.75)(150:6.05)(145:6.3)(140:6.55)(135:6.7)(130:6.75)(125:6.65)(120:6.45)(115:6.25)(110:6.05)(105:5.95)(100:5.9)(95:5.95)(90:6.1)(85:6.35)};

  \draw[gr, thick] (160:5.15) -- (160:5.45);
  \draw[gr, thick] (85:5.15) -- (85:6.35);

  \foreach \a/\rad in {160/5.45,155/5.75,150/6.05,145/6.30,140/6.55,135/6.70,130/6.75,125/6.65,120/6.45,115/6.25,110/6.05,105/5.95,100/5.90,95/5.95,90/6.10,85/6.35}{
    \draw[gr, ->, thick] (\a:\rad) -- (\a:5.17);
  }

  \node[gr!40!black] at (118:7.0) {$q$};

  \draw[black, line width=9pt, line cap=butt] (\thO:\R) arc (\thO:180:\R);
  \draw[magenta!60, line width=7pt, line cap=butt] (\thO:\R) arc (\thO:180:\R);
  \draw[dotted, thick, black] (\thO:\R) arc (\thO:180:\R);

  \draw[thick, fill=white] (-5,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
  \draw[thick] (-5.5,-0.5) -- (-4.5,-0.5);

  \foreach \x in {-5.45,-5.25,...,-4.55}{
    \draw[yellow!60!orange, thin] (\x,-0.5) -- ++(-0.1,-0.15);
  }

  \fill[yellow!30] (-5.5,-0.5) rectangle (-4.5,-0.65);

  \node[text=black] at (-6,-0.71) {$A_x$};
  \draw[red, ->, thick] (-5,-1.1) -- (-5,-0.55);
  \node at (-4.54,-1.16) {$A_y$};
  \draw[red, ->, thick] (-5.12,-0.57) -- (-5.78,-0.57);

  \begin{scope}[shift={(\thO:\R)}]
    \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
    \foreach \dx in {-0.2,0,0.2}{
      \draw[thick, fill=white] (\dx,-0.6) circle (0.1);
    }
    \draw[thick] (-0.5,-0.72) -- ++(1,0);
    \fill[yellow!30] (-0.5,-0.72) rectangle ++(1,-0.15);
    \draw[red, ->, thick] (0,-1.8) -- ++(0,0.95);
    \node at (0.45,-1.38) {$B_y$};
    \node at (0.51,-0.17) {$D$};
  \end{scope}

  \begin{scope}[shift={(68:\R)}]
    \fill[blue] (0,0) circle (1.5pt);
    \draw[blue, ->, thick] (0,0) -- ++(-65:1.0);
    \node[blue] at (-0.4,-0.9) {$P$};
  \end{scope}

  \fill[blue] (36:\R) circle (1.5pt);
  \begin{scope}[shift={(3.9,2.9)}]
    \draw[blue, <-, thick] (135:0.6) arc (135:-70:0.6);
  \end{scope}
  \node[blue] at (4.59,3.67) {$P$};

  \draw[gr, ->, thick] (1.1,0) arc (0:\thO:1.1);
  \node[gr!40!black] at (1.55,0.3) {$\Theta_o$};

  \draw[gr, ->, thick] (0.9,0) arc (0:\thC:0.9);
  \node[gr!40!black] at (0.95,0.85) {$\Theta_1$};

  \draw[gr, ->, thick] (0.6,0) arc (0:\thB:0.6);
  \node[gr!40!black] at (-0.55,0.75) {$\Theta_2$};

  \node at (-2.6,0.25) {$R$};
  \node at (-5.45,0.15) {$A$};
  \node at (153:4.55) {$B$};
  \node[xshift=8pt, yshift=2pt] at (\thC:5.45) {$C$};

\end{tikzpicture}
</script>

Figura 1: Diagrama de carga libre de arco con carga gravitacional distribuida.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\Large, scale=0.95]

  \def\R{5}
  \colorlet{gr}{green!50!black}

  \fill[yellow!50] plot[smooth] coordinates {(-3.45,6.35)(-2.76,6.42)(-2.07,6.32)(-1.38,6.3)(-0.69,6.48)(0,6.65)(0.69,6.9)(1.38,7.15)(2.07,7.35)(2.71,7.5)} -- (2.71,5.3) -- (-3.45,5.3) -- cycle;

  \draw[dotted, thick, gray!70!black] (-5.6,0) -- (5.9,0);
  \draw[dotted, thick, gray!70!black] (0,0) -- (168:5.8);
  \draw[dotted, thick, gray!70!black] (0,0) -- (25:5.9);
  \draw[dotted, thick, gray!70!black] (0,0) -- (133.6:5);
  \draw[dotted, thick, gray!70!black] (0,0) -- (57:5);
  \draw[dotted, thick, gray!70!black] (0,0) -- (0,5);
  \draw[dotted, thick, gray!70!black] (-3.45,0) -- (-3.45,6.35);
  \draw[dotted, thick, gray!70!black] (2.71,0) -- (2.71,7.5);

  \draw[gr, thick] plot[smooth] coordinates {(-3.45,6.35)(-2.76,6.42)(-2.07,6.32)(-1.38,6.3)(-0.69,6.48)(0,6.65)(0.69,6.9)(1.38,7.15)(2.07,7.35)(2.71,7.5)};
  \draw[gr, thin] (-3.45,5.3) -- (2.71,5.3);

  \foreach \x/\y in {-3.45/6.35,-2.76/6.42,-2.07/6.32,-1.38/6.3,-0.69/6.48,0/6.65,0.69/6.9,1.38/7.15,2.07/7.35,2.71/7.5}{
    \draw[gr, ->, thick] (\x,\y) -- (\x,5.3);
  }

  \node[gr, font=\itshape\fontsize{22}{26}\selectfont] at (-0.11,7.37) {$P$};

  \draw[black, line width=9pt, line cap=butt] (25:\R) arc (25:168:\R);
  \draw[magenta!60, line width=7pt, line cap=butt] (25:\R) arc (25:168:\R);
  \draw[dotted, thick, black] (25:\R) arc (25:168:\R);

  \begin{scope}[shift={(168:\R)}]
    \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
    \draw[thick] (-0.5,-0.5) -- (0.5,-0.5);
    \fill[yellow!30] (-0.5,-0.5) rectangle (0.5,-0.65);
    \foreach \x in {-0.45,-0.3,-0.15,0,0.15,0.3,0.45}{
      \draw[yellow!60!orange, thin] (\x,-0.5) -- ++(-0.1,-0.15);
    }
    \node at (-0.57,0.05) {$A$};
  \end{scope}

  \begin{scope}[shift={(25:\R)}]
    \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
    \foreach \dx in {-0.2,0,0.2}{
      \draw[thick, fill=white] (\dx,-0.6) circle (0.1);
    }
    \draw[thick] (-0.5,-0.72) -- ++(1,0);
    \fill[yellow!30] (-0.5,-0.72) rectangle ++(1,-0.15);
    \foreach \x in {-0.45,-0.3,-0.15,0,0.15,0.3,0.45}{
      \draw[yellow!60!orange, thin] (\x,-0.72) -- ++(-0.1,-0.15);
    }
    \node at (-0.62,-0.01) {$C$};
  \end{scope}

  \begin{scope}[shift={(148:\R)}]
    \fill[blue] (0,0) circle (1.5pt);
    \draw[blue, ->, thick] (0,0) -- ++(-65:1.2);
    \node at (0.56,-0.23) {\Large $P$};
  \end{scope}

  \fill[blue] (43:\R) circle (1.5pt);
  \begin{scope}[shift={(3.51,3.27)}]
    \draw[blue, <-, thick] (135:0.7) arc (135:-70:0.7);
  \end{scope}
  \node at (4.31,4.14) {\Large $M$};

  \draw[gr, ->, thick] (1.5,0) arc (0:25:1.5);
  \node[gr!40!black] at (1.88,0.32) {$\Theta_o$};

  \draw[gr, ->, thick] (1.25,0) arc (0:57:1.25);
  \node[gr!40!black] at (1.27,1.05) {$\Theta_1$};

  \draw[gr, ->, thick] (1.0,0) arc (0:133.6:1.0);
  \node[gr!40!black] at (-0.1,1.35) {$\Theta_2$};

  \draw[gr, ->, thick] (0.75,0) arc (0:168:0.75);
  \node[gr!40!black] at (-1.05,0.61) {$\Theta_3$};

  \node[gray!70!black] at (-0.3,4.5) {$B$};
  \node[gray!70!black] at (-0.3,2.3) {$R$};

\end{tikzpicture}
</script>

Figura 2: Diagrama de carga libre de arco con carga gravitacional distribuida.