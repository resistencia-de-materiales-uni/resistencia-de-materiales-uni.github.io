## 5. Problemas resueltos

### 5.1. Ejemplo: viga simplemente apoyada con carga triangular

Calcular la deflexión máxima de la viga de sección variablemente continua mostrada en la Figura 4, que está sometida a la acción de una carga que varía linealmente desde $q_1$ hasta $q_2$. Considere los siguientes valores: $q_1 = 0$, $q_2 = 20\text{ kN/m}$, $h_1 = 0,20\text{ m}$, $h_2 = 0,5\text{ m}$, $L = 5\text{ m}$, $E = 200\text{ GPa}$.

**Solución.** La viga se divide en $40$ tramos de $\Delta x = 0,125\text{ m}$ y se aplican las ecuaciones (13)–(16) y la corrección del giro inicial, con $q(x) = 4x\text{ kN/m}$, $h(x) = 0,20 + 0,06x\text{ m}$ e $I(x) = bh^3/12$. La tabla completa se muestra en la Tabla 8 del Apéndice A. Los diagramas de carga, cortante, momento flector, momento reducido, giro y deflexión se muestran en las Figuras 5, 6 y 7.

**Resultados obtenidos.** De la tabla: $V_0 = 16,6719\text{ kN}$; momento máximo $M = 32,0742\text{ kN}\cdot\text{m}$ en $x = 2,875\text{ m}$ (donde $V$ cambia de signo); giro en el apoyo izquierdo $\theta(0) = -4,058\text{E}-07$; giro en el apoyo derecho $\theta(L) = +2,697\text{E}-07$; deflexión máxima $|w| = 5,045\text{E}-07$ en $x = 2,25\text{ m}$, donde el giro se anula (interpolando, $x \approx 2,21\text{ m}$).

> **Nota. Sobre unidades.** $M/EI = 5,593\text{E}-08$ en $x = 0,125\text{ m}$ solo se obtiene con $M$ en $\text{kN}\cdot\text{m}$ y $EI$ en $\text{N}\cdot\text{m}^2$ ($E = 200\text{E}9\text{ Pa}$): las columnas $M/EI$, $\theta'$, $w'$, $\theta$ y $w$ de la tabla están en unidades mixtas y deben multiplicarse por $10^3$ para expresarse en $\text{rad}$ y $\text{m}$. Con unidades coherentes, la deflexión máxima es $5,045\text{E}-04\text{ m} = 0,505\text{ mm}$ (Tabla 3).

<script type="text/tikz">
\begin{tikzpicture}[>=latex, x=1cm, y=1cm]
  % ===== (a) Viga con carga triangular =====
  \begin{scope}
    % Cuerpo de la viga de seccion variable (h1 : h2 = 0.56 : 1.40 = 1 : 2.5)
    \fill[blue!25!white, fill opacity=0.38]
      (0,0) -- (8.40,0) -- (8.40,-1.40) -- (0,-0.56) -- cycle;
    \draw[line width=1.6pt]
      (0,0) -- (8.40,0) -- (8.40,-1.40) -- (0,-0.56) -- cycle;

    % Carga triangular distribuida q1 -> q2
    \draw[line width=1.0pt, red!75!black!75] (0,0) -- (8.40,2.00);
    \foreach \x/\y in {0.84/0.20, 1.68/0.40, 2.52/0.60, 3.36/0.80, 4.20/1.00, 5.04/1.20, 5.88/1.40, 6.72/1.60, 7.56/1.80, 8.40/2.00} {
      \draw[->, line width=0.85pt, red!75!black!75] (\x,\y) -- (\x,0.03);
    }
    \node[red!75!black!80] at (-0.42,0.36) {$q_1$};
    \node[red!75!black!80] at (8.78,2.24) {$q_2$};

    % Apoyo articulado izquierdo y apoyo movil derecho
    \fill[violet!55!black] (0,-0.56) -- (-0.25,-1.02) -- (0.25,-1.02) -- cycle;
    \fill[violet!55!black] (8.40,-1.59) ellipse (0.23 and 0.19);

    % Etiquetas de peraltes h1 y h2
    \node[left=6pt] at (0,-0.28) {$h_1$};
    \node[right=6pt] at (8.40,-0.70) {$h_2$};

    % Cota de longitud total L
    \draw[line width=0.75pt] (0,-2.22) -- (3.92,-2.22);
    \draw[line width=0.75pt] (4.48,-2.22) -- (8.40,-2.22);
    \node at (4.20,-2.22) {$L$};
  \end{scope}

  % ===== (b) Discretizacion en 10 tramos de longitud Delta x =====
  \begin{scope}[yshift=-4.65cm]
    % Divisiones verticales internas
    \foreach \x/\yb in {0.84/-0.644, 1.68/-0.728, 2.52/-0.812, 3.36/-0.896, 4.20/-0.980, 5.04/-1.064, 5.88/-1.148, 6.72/-1.232, 7.56/-1.316} {
      \draw[line width=0.75pt, gray!80] (\x,0) -- (\x,\yb);
    }

    % Contorno de la viga
    \draw[line width=1.6pt]
      (0,0) -- (8.40,0) -- (8.40,-1.40) -- (0,-0.56) -- cycle;

    % Apoyos
    \fill[violet!55!black] (0,-0.56) -- (-0.25,-1.02) -- (0.25,-1.02) -- cycle;
    \fill[violet!55!black] (8.40,-1.59) ellipse (0.23 and 0.19);

    % Etiquetas Delta x en los 10 intervalos
    \foreach \x/\y in {0.48/-0.90, 1.26/-0.99, 2.10/-1.07, 2.94/-1.16, 3.78/-1.24, 4.62/-1.33, 5.46/-1.41, 6.30/-1.50, 7.14/-1.58, 7.90/-1.66} {
      \node[font=\small] at (\x,\y) {$\Delta x$};
    }

    % Etiquetas de peraltes h1 y h2
    \node[left=6pt] at (0,-0.28) {$h_1$};
    \node[right=6pt] at (8.40,-0.70) {$h_2$};

    % Cota de longitud total L
    \draw[line width=0.75pt] (0,-2.35) -- (3.92,-2.35);
    \draw[line width=0.75pt] (4.48,-2.35) -- (8.40,-2.35);
    \node at (4.20,-2.35) {$L$};
  \end{scope}
\end{tikzpicture}
</script>

Figura 4: Viga del ejemplo: (a) viga con la carga triangular; (b) discretización en tramos de longitud $\Delta x$. El ancho $b = 0,25\text{ m}$ no figura en el enunciado; se dedujo de $I(0) = 1,667 \times 10^{-4}\text{ m}^4$ de la tabla.

<script type="text/tikz">
\begin{tikzpicture}[>=latex]
  % ===== Panel izquierdo: Carga =====
  \begin{scope}[yshift=0.17cm, x=1.0cm, y=0.17cm]
    \node[font=\small] at (2.50,23.4) {Carga};

    % Curva q(x) = 4x
    \draw[line width=1.6pt, blue!55!black] (0,0) -- (5,20);

    % Ejes izquierdo e inferior
    \draw[line width=0.8pt] (-0.25,-1.0) -- (-0.25,21.0);
    \draw[line width=0.8pt] (-0.25,-1.0) -- (5.25,-1.0);

    % Marcas de escala
    \foreach \x in {0,1,2,3,4,5} {
      \draw[line width=0.7pt] (\x,-1.0) -- (\x,-1.8) node[below, font=\small] {$\x$};
    }
    \foreach \y in {0,5,10,15,20} {
      \draw[line width=0.7pt] (-0.25,\y) -- (-0.39,\y) node[left, font=\small] {$\y$};
    }

    % Etiquetas de ejes
    \node[font=\small] at (2.50,-5.6) {$x$ (m)};
    \node[rotate=90, font=\small] at (-1.25,10.0) {Carga $q$ (kN/m)};
  \end{scope}

  % ===== Panel derecho: Cortante =====
  \begin{scope}[xshift=7.60cm, yshift=2.448cm, x=1.0cm, y=0.068cm]
    \node[font=\small] at (2.50,25.0) {Cortante};

    % Linea de referencia V = 0
    \draw[line width=0.7pt] (-0.25,0) -- (5.25,0);

    % Curva V(x) (datos de la Tabla 8)
    \draw[line width=1.6pt, blue!55!black] plot[smooth] coordinates {
      (0.00,16.67) (0.50,16.17) (1.00,14.67) (1.50,12.17) (2.00,8.67)
      (2.50,4.17) (2.875,0.14) (3.00,-1.33) (3.50,-7.83) (4.00,-15.33)
      (4.50,-23.83) (5.00,-33.33)
    };

    % Ejes izquierdo e inferior
    \draw[line width=0.8pt] (-0.25,-36.0) -- (-0.25,19.0);
    \draw[line width=0.8pt] (-0.25,-36.0) -- (5.25,-36.0);

    % Marcas de escala
    \foreach \x in {0,1,2,3,4,5} {
      \draw[line width=0.7pt] (\x,-36.0) -- (\x,-38.0) node[below, font=\small] {$\x$};
    }
    \foreach \y in {-30,-20,-10,0,10} {
      \draw[line width=0.7pt] (-0.25,\y) -- (-0.39,\y) node[left, font=\small] {$\y$};
    }

    % Etiquetas de ejes
    \node[font=\small] at (2.50,-47.5) {$x$ (m)};
    \node[rotate=90, font=\small] at (-1.42,-8.5) {Cortante $V$ (kN)};
  \end{scope}
\end{tikzpicture}
</script>

Figura 5: Diagrama de cargas y diagrama de fuerzas cortantes.

**Tabla 3:** Resultados del ejemplo.

| Magnitud | Valor de la tabla | Con unidades coherentes | Unidad |
| --- | ---: | ---: | --- |
| $V_0$ | $16,6719$ | $16,6719$ | $\text{kN}$ |
| $M_{\text{máx}}$ | $32,0742$ | $32,0742$ | $\text{kN}\cdot\text{m}$ |
| $\theta(0)$ | $-4,058\text{E}-07$ | $-4,058\text{E}-04$ | $\text{rad}$ |
| $\theta(L)$ | $+2,697\text{E}-07$ | $+2,697\text{E}-04$ | $\text{rad}$ |
| $|w|_{\text{máx}}\;(n = 40)$ | $5,045\text{E}-07$ | $5,045\text{E}-04\;(0,505\text{ mm})$ | $\text{m}$ |

<script type="text/tikz">
\begin{tikzpicture}[>=latex]
  % ===== Panel izquierdo: Momento flector =====
  \begin{scope}[yshift=0.170cm, x=1.0cm, y=0.106cm]
    \node[font=\small] at (2.50,37.5) {Momento flector};

    % Curva M(x) (datos de la Tabla 8)
    \draw[line width=1.6pt, blue!55!black] plot[smooth] coordinates {
      (0.00,0.00) (0.50,8.25) (1.00,16.00) (1.50,22.75) (2.00,28.00)
      (2.50,31.25) (2.875,32.07) (3.00,32.00) (3.50,29.75) (4.00,24.00)
      (4.50,14.25) (5.00,0.00)
    };

    % Ejes izquierdo e inferior
    \draw[line width=0.8pt] (-0.25,-1.6) -- (-0.25,33.8);
    \draw[line width=0.8pt] (-0.25,-1.6) -- (5.25,-1.6);

    % Marcas de escala
    \foreach \x in {0,1,2,3,4,5} {
      \draw[line width=0.7pt] (\x,-1.6) -- (\x,-2.9) node[below, font=\small] {$\x$};
    }
    \foreach \y in {0,10,20,30} {
      \draw[line width=0.7pt] (-0.25,\y) -- (-0.39,\y) node[left, font=\small] {$\y$};
    }

    % Etiquetas de ejes
    \node[font=\small] at (2.50,-9.0) {$x$ (m)};
    \node[rotate=90, font=\small] at (-1.28,16.1) {Momento $M$ (kN$\cdot$m)};
  \end{scope}

  % ===== Panel derecho: Momento reducido =====
  \begin{scope}[xshift=7.60cm, yshift=0.166cm, x=1.0cm, y=1.506cm]
    \node[font=\small] at (2.50,2.64) {Momento reducido};

    % Curva M/EI (datos de la Tabla 8, en unidades de 10^-7)
    \draw[line width=1.6pt, blue!55!black] plot[smooth] coordinates {
      (0.000,0.000) (0.125,0.559) (0.250,1.004) (0.375,1.354) (0.500,1.627)
      (0.750,1.994) (1.000,2.185) (1.250,2.254) (1.375,2.255) (1.500,2.239)
      (1.750,2.165) (2.000,2.051) (2.500,1.749) (3.000,1.400) (3.500,1.036)
      (4.000,0.676) (4.500,0.329) (5.000,0.000)
    };

    % Ejes izquierdo e inferior
    \draw[line width=0.8pt] (-0.25,-0.11) -- (-0.25,2.38);
    \draw[line width=0.8pt] (-0.25,-0.11) -- (5.25,-0.11);

    % Marcas de escala
    \foreach \x in {0,1,2,3,4,5} {
      \draw[line width=0.7pt] (\x,-0.11) -- (\x,-0.20) node[below, font=\small] {$\x$};
    }
    \foreach \y in {0.0,0.5,1.0,1.5,2.0} {
      \draw[line width=0.7pt] (-0.25,\y) -- (-0.39,\y) node[left, font=\small] {$\y$};
    }

    % Etiquetas de ejes
    \node[font=\small] at (2.50,-0.63) {$x$ (m)};
    \node[rotate=90, font=\small] at (-1.34,1.135) {$M/EI \; (\times 10^{-7})$};
  \end{scope}
\end{tikzpicture}
</script>

Figura 6: Diagrama de momentos flectores y de momentos reducidos (unidades de la tabla).

<script type="text/tikz">
\begin{tikzpicture}[>=latex]
  % ===== Panel izquierdo: Giro =====
  \begin{scope}[yshift=2.213cm, x=1.0cm, y=0.503cm]
    \node[font=\small] at (2.50,3.85) {Giro};

    % Linea de referencia theta = 0
    \draw[line width=0.7pt] (-0.25,0) -- (5.25,0);

    % Curva theta(x) (datos de la Tabla 8, en unidades de 10^-7)
    \draw[line width=1.6pt, blue!55!black] plot[smooth] coordinates {
      (0.00,-4.058) (0.25,-3.925) (0.50,-3.591) (0.75,-3.135) (1.00,-2.611)
      (1.25,-2.054) (1.50,-1.492) (1.75,-0.940) (2.00,-0.413) (2.25,0.082)
      (2.50,0.540) (2.75,0.956) (3.00,1.328) (3.25,1.655) (3.50,1.937)
      (3.75,2.174) (4.00,2.365) (4.25,2.512) (4.50,2.616) (4.75,2.677)
      (5.00,2.697)
    };

    % Ejes izquierdo e inferior
    \draw[line width=0.8pt] (-0.25,-4.40) -- (-0.25,3.05);
    \draw[line width=0.8pt] (-0.25,-4.40) -- (5.25,-4.40);

    % Marcas de escala
    \foreach \x in {0,1,2,3,4,5} {
      \draw[line width=0.7pt] (\x,-4.40) -- (\x,-4.67) node[below, font=\small] {$\x$};
    }
    \foreach \y in {-4,-2,0,2} {
      \draw[line width=0.7pt] (-0.25,\y) -- (-0.39,\y) node[left, font=\small] {$\y$};
    }

    % Etiquetas de ejes
    \node[font=\small] at (2.50,-5.95) {$x$ (m)};
    \node[rotate=90, font=\small] at (-1.32,-0.68) {Giro $\theta \; (\times 10^{-7})$};
  \end{scope}

  % ===== Panel derecho: Deflexion =====
  \begin{scope}[xshift=7.60cm, yshift=3.562cm, x=1.0cm, y=0.672cm]
    \node[font=\small] at (2.50,0.88) {Deflexi\'on};

    % Linea de referencia w = 0
    \draw[line width=0.7pt] (-0.25,0) -- (5.25,0);

    % Curva w(x) (datos de la Tabla 8, en unidades de 10^-7)
    \draw[line width=1.6pt, blue!55!black] plot[smooth] coordinates {
      (0.00,0.000) (0.25,-1.002) (0.50,-1.944) (0.75,-2.786) (1.00,-3.505)
      (1.25,-4.088) (1.50,-4.532) (1.75,-4.835) (2.00,-5.004) (2.25,-5.045)
      (2.50,-4.966) (2.75,-4.779) (3.00,-4.493) (3.25,-4.119) (3.50,-3.669)
      (3.75,-3.155) (4.00,-2.587) (4.25,-1.976) (4.50,-1.335) (4.75,-0.672)
      (5.00,0.000)
    };

    % Ejes izquierdo e inferior
    \draw[line width=0.8pt] (-0.25,-5.30) -- (-0.25,0.28);
    \draw[line width=0.8pt] (-0.25,-5.30) -- (5.25,-5.30);

    % Marcas de escala
    \foreach \x in {0,1,2,3,4,5} {
      \draw[line width=0.7pt] (\x,-5.30) -- (\x,-5.50) node[below, font=\small] {$\x$};
    }
    \foreach \y in {-5,-4,-3,-2,-1,0} {
      \draw[line width=0.7pt] (-0.25,\y) -- (-0.39,\y) node[left, font=\small] {$\y$};
    }

    % Etiquetas de ejes
    \node[font=\small] at (2.50,-6.46) {$x$ (m)};
    \node[rotate=90, font=\small] at (-1.32,-2.51) {Deflexi\'on $w \; (\times 10^{-7})$};
  \end{scope}
\end{tikzpicture}
</script>

Figura 7: Diagrama de giros y de deflexiones (unidades de la tabla).

#### Una fila calculada a mano

> **Nota.** Para comprobar el método se repite la fila $x = 0,125\text{ m}$ de la tabla ($\Delta x = 0,125\text{ m}$; $q = 0,5\text{ kN/m}$; $V_0 = 16,6719\text{ kN}$).

Primero el cortante y el momento, con (13) y (14):

$$\begin{aligned}
V_1 &= 16,6719 - 0,5\,(0,5 + 0)(0,125) = 16,6406\text{ kN} \\
M_1 &= 0 + 0,5\,(16,6406 + 16,6719)(0,125) = 2,0820\text{ kN}\cdot\text{m}
\end{aligned}$$

Luego la altura y la inercia en $x_1$:

$$h(x_1) = 0,20 + 0,06\,(0,125) = 0,2075\text{ m}; \qquad I(x_1) = \frac{0,25\,(0,2075)^3}{12} = 1,861 \times 10^{-4}\text{ m}^4$$

El momento reducido, con $EI = 200 \times 10^9 \times 1,861 \times 10^{-4} = 3,722 \times 10^7\text{ N}\cdot\text{m}^2$ (en las unidades de la tabla, con $M$ en $\text{kN}\cdot\text{m}$):

$$\left(\frac{M}{EI}\right)_1 = \frac{2,0820}{3,722 \times 10^7} = 5,593 \times 10^{-8}$$

Como en el punto $0$ el momento es nulo, $(M/EI)_0 = 0$ y los valores provisionales de giro y deflexión, con (15) y (16) y $\theta'_0 = w'_0 = 0$, son

$$\begin{aligned}
\theta'_1 &= 0 + 0,5\,(5,593 \times 10^{-8} + 0)(0,125) = 3,496 \times 10^{-9} \\
w'_1 &= 0 + 0,5\,(3,496 \times 10^{-9} + 0)(0,125) = 2,185 \times 10^{-10}
\end{aligned}$$

Para el giro inicial se necesita la deflexión provisional en el apoyo derecho, $w'(L) = 2,029 \times 10^{-6}$ (última fila de la tabla), de modo que $b = w'(L)/L = 2,029 \times 10^{-6}/5 = 4,058 \times 10^{-7}$ y $\theta_0 = -b$. Los valores corregidos son

$$\begin{aligned}
\theta_1 &= \theta'_1 - b = 3,496 \times 10^{-9} - 4,058 \times 10^{-7} = -4,023 \times 10^{-7} \\
w_1 &= w'_1 - b\,x_1 = 2,185 \times 10^{-10} - 4,058 \times 10^{-7}\,(0,125) = -5,050 \times 10^{-8}
\end{aligned}$$

Cada valor coincide con la fila correspondiente de la Tabla 8.

#### Observaciones

> **Nota.** El máximo de $M/EI$ no coincide con el máximo de $M$. En la tabla, $M/EI$ alcanza su mayor valor ($\approx 2,255\text{E}-07$) hacia $x \approx 1,375\text{ m}$, mientras que $M$ es máximo en $x = 2,875\text{ m}$: en esa zona la sección es más delgada y la curvatura crece. Ese es el efecto físico central de una sección variable. Por otra parte, el valor de $V_0$ de la tabla ($16,6719\text{ kN}$) difiere $0,03\,\%$ del analítico $q_2 L / 6 = 16,6667\text{ kN}$; la diferencia es error de discretización del trapecio, que decrece como $\Delta x^2$ [3].

### 5.2. Voladizos de sección variable: marco de cálculo (Problemas 35 y 36)

En los dos problemas que siguen se resuelven voladizos de sección variable: una viga troncocónica con carga concentrada en el extremo libre (Problema 35) y una viga rectangular de altura variable con carga uniforme y carga concentrada (Problema 36). En ambos se pide:

1. determinar en qué secciones transversales se desarrollan los esfuerzos normales máximos;
2. establecer cuántas veces son mayores $\sigma_{\text{máx}}$, $|f|_{\text{máx}}$ y $|\theta|_{\text{máx}}$ que en vigas similares de sección transversal constante (la máxima);
3. calcular la máxima deflexión de la viga y el giro en el extremo libre.

A diferencia del ejemplo anterior, aquí las integrales se resuelven en forma cerrada, con un cambio de variable adimensional.

#### Notación y convenciones

El eje $x$ se mide desde el empotramiento hacia el extremo libre; $L$ es la longitud de la viga (denotada $l$ en los enunciados). La coordenada adimensional es $\alpha = x/L$, con $0 \le \alpha \le 1$; en las integrales se usa la misma cantidad con el nombre $u = x/L$, de modo que $\mathrm{d}u = \mathrm{d}x/L$. Se trabaja con magnitudes (valores absolutos): como las cargas actúan hacia abajo, la deflexión y el giro del extremo libre tienen el sentido de la carga. Para no confundir la letra $d$ del diámetro (Problema 35) con el diferencial, este último se escribe $\mathrm{d}x$.

**Tabla 4:** Símbolos principales.

| Símbolo | Significado |
| --- | --- |
| $V_x,\; M_x$ | Fuerza cortante y momento flector en la sección $x$ |
| $d_x,\; h_x$ | Diámetro (P35) o altura (P36) de la sección en $x$ |
| $A_x,\; I_x$ | Área y momento de inercia de la sección en $x$ |
| $\sigma_x$ | Esfuerzo normal máximo (fibra extrema) en la sección $x$ |
| $\sigma'$ | Esfuerzo adimensional (normalizado con una constante) |
| $\theta,\; \delta$ | Giro y deflexión del extremo libre |
| $E$ | Módulo de elasticidad (constante) |

#### Fuerzas internas: método de las secciones

Se corta la viga en la sección $x$ y se estudia el tramo libre, el que contiene al extremo libre (longitud $L - x$). Ese tramo debe estar en equilibrio, de modo que en la cara cortada actúan una fuerza cortante $V_x$ y un momento $M_x$ que equilibran las cargas aplicadas sobre él:

$$V_x = \sum F_y, \qquad M_x = \sum M. \tag{30}$$

El momento de una carga respecto a la sección es la carga multiplicada por su brazo, que es la distancia de su punto de aplicación a la sección.

#### Esfuerzo normal por flexión

En una sección de inercia $I_x$, el esfuerzo normal en una fibra a la distancia $y$ del eje neutro es $\sigma = M_x y / I_x$. Es máximo en la fibra más alejada, $y = c$:

$$\sigma_x = \frac{M_x\,c}{I_x}. \tag{31}$$

Para una sección circular de diámetro $D$: $c = D/2$ e $I = \pi D^4/64$. Para una sección rectangular de ancho $b$ y altura $h$: $c = h/2$ e $I = bh^3/12$.

#### Giro y deflexión del extremo libre

Un elemento de viga de longitud $\mathrm{d}x$ gira un ángulo $\mathrm{d}\theta = \frac{M}{EI}\,\mathrm{d}x$. Como el giro en el empotramiento es nulo, el giro del extremo libre es la suma de todos los giros elementales:

$$\theta = \int_0^L \frac{M}{EI}\,\mathrm{d}x. \tag{32}$$

Cada giro elemental desplaza además el extremo libre en una cantidad igual a $\mathrm{d}\theta$ por la distancia que hay desde ese elemento hasta el extremo, que es $L - x$ (segundo teorema del área de momentos con la tangente horizontal en el empotramiento [2]):

$$\delta = \int_0^L (L - x)\frac{M}{EI}\,\mathrm{d}x. \tag{33}$$

El brazo es $L - x$ y no $x$. Una comprobación inmediata: en un voladizo prismático con carga $P$ en el extremo, $M = P(L - x)$ e $I$ constante, la ecuación (33) da $\int_0^L P(L - x)^2/(EI)\,\mathrm{d}x = PL^3/(3EI)$, que es el valor conocido; con $x$ como brazo se obtendría la mitad, $PL^3/(6EI)$.

Como $M$ tiene siempre el mismo signo, el giro crece sin cambiar de signo desde el empotramiento; por eso la deflexión máxima de un voladizo está en el extremo libre.

#### Viga de referencia

La comparación que piden los enunciados se hace con la viga similar de sección constante igual a la máxima, es decir, con la sección del empotramiento ($3d$ en el Problema 35, $3h$ en el Problema 36), con las mismas cargas y la misma longitud. Por construcción, el esfuerzo de la viga variable en el empotramiento coincide con el de la viga de referencia, lo cual sirve de comprobación (sección 5.5).

#### Secuencia de trabajo

En ambos problemas se sigue el mismo orden: (1) esquema de la viga, sistema de coordenadas y corte en la sección $x$; (2) fuerzas internas $V_x$ y $M_x$; (3) variación de la sección ($d_x$ o $h_x$) y cálculo de $A_x$ e $I_x$; (4) cálculo del esfuerzo $\sigma_x$ y normalización $\sigma'$ con $\alpha = x/L$; (5) derivada de $\sigma'$ para hallar la sección del esfuerzo máximo; (6) cálculo del giro $\theta$ con el cambio de variable $u = x/L$; (7) cálculo de la deflexión $\delta$; (8) comparación con la viga de sección constante.

### 5.3. Problema 35: viga troncocónica

*Enunciado.* Determine en cuáles secciones transversales de las vigas se desarrollan los esfuerzos normales máximos, y cuántas veces $\sigma_{\text{máx}}$, $|f|_{\text{máx}}$ y $|\theta|_{\text{máx}}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro en el extremo libre.

<script type="text/tikz">
\begin{tikzpicture}[>=latex, x=1cm, y=1cm]
  % Nota descriptiva superior alineada sobre el empotramiento
  \node[anchor=west, font=\footnotesize, gray!75!black] at (-0.62,1.94)
    {secci\'on circular: di\'ametro $3d$ en el empotramiento y $d$ en el extremo libre};

  % Lineas auxiliares de cota 3d (detras del contorno del empotramiento)
  \draw[line width=0.65pt, gray!75] (0,1.23) -- (-1.58,1.23);
  \draw[line width=0.65pt, gray!75] (0,-1.23) -- (-1.58,-1.23);

  % Empotramiento: banda lateral achurada con curvas de Bezier explicitas
  \begin{scope}
    \clip (-0.52,1.72)
      .. controls (-0.708,1.72) and (-0.86,0.950) .. (-0.86,0)
      .. controls (-0.86,-0.950) and (-0.708,-1.72) .. (-0.52,-1.72)
      -- (0,-1.72)
      .. controls (-0.188,-1.72) and (-0.34,-0.950) .. (-0.34,0)
      .. controls (-0.34,0.950) and (-0.188,1.72) .. (0,1.72)
      -- (-0.52,1.72) -- cycle;
    \fill[gray!18] (-0.95,-1.80) rectangle (0.10,1.80);
    \foreach \ya/\yb in {-2.60/-1.40, -2.26/-1.06, -1.92/-0.72, -1.58/-0.38,
      -1.24/-0.04, -0.90/0.30, -0.56/0.64, -0.22/0.98, 0.12/1.32,
      0.46/1.66, 0.80/2.00, 1.14/2.34, 1.48/2.68} {
      \draw[line width=0.85pt] (-0.98,\ya) -- (0.12,\yb);
    }
  \end{scope}

  % Contorno de la banda del empotramiento (cerrado arriba y abajo)
  \draw[line width=1.7pt, line join=round] (-0.52,1.72)
    .. controls (-0.708,1.72) and (-0.86,0.950) .. (-0.86,0)
    .. controls (-0.86,-0.950) and (-0.708,-1.72) .. (-0.52,-1.72)
    -- (0,-1.72)
    .. controls (-0.188,-1.72) and (-0.34,-0.950) .. (-0.34,0)
    .. controls (-0.34,0.950) and (-0.188,1.72) .. (0,1.72)
    -- (-0.52,1.72);

  % Borde frontal derecho visible del disco de empotramiento
  \draw[line width=1.7pt] (0,1.72)
    .. controls (0.091,1.72) and (0.178,1.534) .. (0.242,1.206);
  \draw[line width=1.7pt] (0.242,-1.206)
    .. controls (0.178,-1.534) and (0.091,-1.72) .. (0,-1.72);

  % Superficie lateral del tronco de cono (relacion 3d : d = 2.46 : 0.82 = 3 : 1)
  \fill[blue!35!cyan!16]
    (0,1.23) -- (8.40,0.41)
    .. controls (8.334,0.41) and (8.28,0.226) .. (8.28,0)
    .. controls (8.28,-0.226) and (8.334,-0.41) .. (8.40,-0.41)
    -- (0,-1.23)
    .. controls (0.133,-1.23) and (0.24,-0.679) .. (0.24,0)
    .. controls (0.24,0.679) and (0.133,1.23) .. (0,1.23) -- cycle;

  % Seccion en el empotramiento (diametro 3d)
  \fill[blue!45!cyan!24] (0,0) ellipse (0.24 and 1.23);
  \draw[line width=1.7pt] (0,0) ellipse (0.24 and 1.23);

  % Seccion en el extremo libre (diametro d)
  \fill[blue!45!cyan!24] (8.40,0) ellipse (0.12 and 0.41);
  \draw[line width=1.7pt] (8.40,0) ellipse (0.12 and 0.41);

  % Generatrices superior e inferior
  \draw[line width=1.7pt] (0,1.23) -- (8.40,0.41);
  \draw[line width=1.7pt] (0,-1.23) -- (8.40,-0.41);

  % Carga concentrada P en el extremo libre
  \draw[->, line width=2.4pt, red!65!black] (8.40,-0.41) -- (8.40,-1.40);
  \node[red!65!black, font=\large] at (8.78,-0.96) {$P$};

  % Cota diametro 3d
  \draw[<->, line width=1.1pt, blue!55!black] (-1.42,-1.20) -- (-1.42,1.20);
  \node[blue!55!black] at (-1.80,0) {$3d$};

  % Cota diametro d
  \draw[line width=0.65pt, gray!75] (8.40,0.41) -- (9.35,0.41);
  \draw[line width=0.65pt, gray!75] (8.40,-0.41) -- (9.35,-0.41);
  \draw[<->, line width=1.1pt, blue!55!black] (9.16,-0.39) -- (9.16,0.39);
  \node[blue!55!black] at (9.48,0) {$d$};

  % Cota longitud L
  \draw[line width=0.7pt, dotted, gray!80] (0,-1.23) -- (0,-2.16);
  \draw[line width=0.7pt, dotted, gray!80] (8.40,-1.42) -- (8.40,-2.16);
  \draw[<->, line width=1.1pt, blue!55!black] (0.04,-2.05) -- (8.36,-2.05);
  \node[blue!55!black] at (4.20,-1.76) {$L$};
\end{tikzpicture}
</script>

Figura 8: Enunciado del Problema 35: voladizo troncocónico de longitud $L$, con diámetro $3d$ en el empotramiento y $d$ en el extremo libre, y carga $P$ en el extremo libre.

**Datos.** Voladizo de sección circular, con diámetro $3d$ en $x = 0$ y $d$ en $x = L$, que varía de forma lineal. Carga concentrada $P$ en el extremo libre. El módulo $E$ es constante.

**Paso 1: esquema y fuerzas internas.** Se coloca el eje $x$ desde el empotramiento y se corta la viga en la sección $x$ (Figura 9a). El tramo libre tiene longitud $L - x$ y sobre él solo actúa $P$, aplicada en el extremo libre, a la distancia $L - x$ de la sección (Figura 9b). El equilibrio de fuerzas y de momentos da

$$V_x = P, \qquad M_x = P\,(L - x). \tag{34}$$

El momento es máximo en el empotramiento, $x = 0$:

$$M_{\text{máx}} = PL. \tag{35}$$

<script type="text/tikz">
\begin{tikzpicture}[>=latex, x=1cm, y=1cm]
  % ===== (a) Viga y sistema de coordenadas =====
  \begin{scope}
    \node[anchor=west, font=\small] at (-1.50,2.78) {\textbf{(a) Viga y sistema de coordenadas}};

    % Cotas superiores x y L - x
    \draw[<->, line width=1.0pt, green!45!black] (0.04,2.08) -- (3.30,2.08);
    \node[green!45!black] at (1.67,2.34) {$x$};
    \draw[<->, line width=1.0pt, blue!55!black] (3.42,2.08) -- (8.36,2.08);
    \node[blue!55!black] at (5.89,2.34) {$L - x$};

    % Cuerpo de la viga (relacion 3d : d = 1.92 : 0.64 = 3 : 1)
    \fill[blue!35!cyan!20, fill opacity=0.45]
      (0,0.96) -- (8.40,0.32) -- (8.40,-0.32) -- (0,-0.96) -- cycle;
    \draw[line width=1.6pt]
      (0,0.96) -- (8.40,0.32) -- (8.40,-0.32) -- (0,-0.96) -- cycle;

    % Eje longitudinal centroidal
    \draw[line width=0.8pt, magenta!70!blue] (-0.35,0) -- (9.22,0);

    % Empotramiento izquierdo con achurado
    \draw[line width=1.9pt] (0,-1.14) -- (0,1.14);
    \foreach \y/\yb in {-1.12/-1.28, -0.94/-1.10, -0.76/-0.92, -0.58/-0.74,
      -0.40/-0.56, -0.22/-0.38, -0.04/-0.20, 0.14/-0.02, 0.32/0.16,
      0.50/0.34, 0.68/0.52, 0.86/0.70, 1.04/0.88} {
      \draw[line width=0.8pt] (0,\y) -- (-0.34,\yb);
    }

    % Linea de corte seccion x-x (en x = 0.4L = 3.36)
    \draw[line width=1.4pt, dashed, green!45!black] (3.36,-0.704) -- (3.36,0.704);
    \node[anchor=west, green!45!black, font=\footnotesize] at (3.46,0.23) {secci\'on $x$-$x$};

    % Carga P en el extremo libre
    \draw[->, line width=2.2pt, red!70!black] (8.40,-0.32) -- (8.40,-1.32);
    \node[red!70!black] at (8.82,-0.92) {$P$};

    % Cota diametro 3d
    \draw[<->, line width=1.0pt, blue!55!black] (-0.60,-0.96) -- (-0.60,0.96);
    \node[blue!55!black] at (-0.96,0) {$3d$};

    % Cota diametro d
    \draw[line width=0.65pt, gray!75] (8.40,0.32) -- (9.32,0.32);
    \draw[line width=0.65pt, gray!75] (8.40,-0.32) -- (9.32,-0.32);
    \draw[<->, line width=1.0pt, blue!55!black] (9.34,-0.32) -- (9.34,0.32);
    \node[blue!55!black] at (9.62,0) {$d$};

    % Anotacion M_max y cota L
    \node[gray!80!black, font=\footnotesize] at (4.80,-1.02) {$M_{\mathrm{m\acute{a}x}} = PL$};
    \draw[line width=0.7pt, dotted, gray!80] (0,-1.14) -- (0,-1.84);
    \draw[line width=0.7pt, dotted, gray!80] (8.40,-1.34) -- (8.40,-1.84);
    \draw[<->, line width=1.0pt, blue!55!black] (0.04,-1.74) -- (8.36,-1.74);
    \node[blue!55!black] at (4.20,-1.48) {$L$};
  \end{scope}

  % ===== (b) Tramo libre en equilibrio =====
  \begin{scope}[yshift=-5.15cm]
    \node[anchor=west, font=\small] at (-1.50,1.95) {\textbf{(b) Tramo libre en equilibrio}};

    % Tramo libre de longitud L - x = 5.04
    \fill[blue!35!cyan!20, fill opacity=0.45]
      (0.20,0.704) -- (5.24,0.32) -- (5.24,-0.32) -- (0.20,-0.704) -- cycle;
    \draw[line width=1.6pt]
      (0.20,0.704) -- (5.24,0.32) -- (5.24,-0.32) -- (0.20,-0.704) -- cycle;

    % Linea verde discontinua del corte
    \draw[line width=1.4pt, dashed, green!45!black] (0.20,-0.96) -- (0.20,0.96);

    % Fuerza cortante Vx y momento flector Mx en la cara cortada
    \draw[->, line width=2.2pt, red!70!black] (0.20,-0.68) -- (0.20,0.22);
    \node[red!70!black] at (0.58,-0.08) {$V_x$};

    \draw[->, line width=2.0pt, red!70!black] (-0.08,0.44) arc (115:245:0.42);
    \node[red!70!black] at (-1.02,0.12) {$M_x$};

    % Carga P en el extremo libre
    \draw[->, line width=2.2pt, red!70!black] (5.24,-0.32) -- (5.24,-1.32);
    \node[red!70!black] at (5.60,-1.04) {$P$};

    % Ecuaciones de equilibrio y cota L - x
    \node[gray!80!black, font=\footnotesize] at (2.72,-0.92) {$V_x = P, \;\; M_x = P(L - x)$};
    \draw[<->, line width=1.0pt, blue!55!black] (0.24,-1.54) -- (5.20,-1.54);
    \node[blue!55!black] at (2.72,-1.28) {$L - x$};
  \end{scope}

  % ===== (c) Seccion x-x =====
  \begin{scope}[xshift=8.45cm, yshift=-5.15cm]
    \node[font=\small] at (0,1.95) {\textbf{(c) Secci\'on $x$-$x$}};

    % Seccion circular achurada
    \fill[blue!35!cyan!20, fill opacity=0.45] (0,0.05) circle (0.78);
    \begin{scope}
      \clip (0,0.05) circle (0.78);
      \foreach \ya/\yb in {-2.20/-0.40, -1.86/-0.06, -1.52/0.28, -1.18/0.62,
        -0.84/0.96, -0.50/1.30, -0.16/1.64, 0.18/1.98} {
        \draw[line width=0.8pt, green!45!black!70] (-0.90,\ya) -- (0.90,\yb);
      }
    \end{scope}
    \draw[line width=2.2pt, green!45!black] (0,0.05) circle (0.78);

    % Cota del diametro dx
    \draw[<->, line width=1.0pt, blue!55!black] (-0.74,0.05) -- (0.74,0.05);
    \node[blue!55!black] at (0,0.32) {$d_x$};

    % Expresion del diametro
    \node[gray!80!black, font=\footnotesize] at (0,-1.18) {$d_x = d\,(3 - 2x/L)$};
  \end{scope}
\end{tikzpicture}
</script>

Figura 9: Problema 35: (a) viga, coordenadas y corte en la sección $x$; (b) tramo libre en equilibrio con $V_x$ y $M_x$; (c) sección transversal $x$-$x$.

**Paso 2: variación de la sección.** El diámetro varía linealmente de $3d$ a $d$ a lo largo de $L$, es decir, disminuye $2d$ en la longitud $L$:

$$d_x = 3d - \frac{2d}{L}\,x = d\left(3 - \frac{2x}{L}\right). \tag{36}$$

Comprobación: en $x = 0$ da $3d$ y en $x = L$ da $d$. El área y el momento de inercia de la sección circular de diámetro $d_x$ son

$$A_x = \frac{\pi}{4}\,d_x^2 = \frac{\pi}{4}\,d^2\left(3 - \frac{2x}{L}\right)^2, \tag{37}$$

$$I_x = \frac{\pi}{64}\,d_x^4 = \frac{\pi}{64}\,d^4\left(3 - \frac{2x}{L}\right)^4. \tag{38}$$

Obsérvese el exponente $4$ de $I_x$: el momento de inercia depende de la cuarta potencia del diámetro.

**Paso 3: cálculo del esfuerzo.** La fibra extrema está a $y = d_x/2 = \frac{d}{2}\left(3 - \frac{2x}{L}\right)$. Entonces

$$\sigma = \frac{M\,y}{I} = \frac{M_x\,\dfrac{d}{2}\left(3 - \dfrac{2x}{L}\right)}{\dfrac{\pi}{64}\,d^4\left(3 - \dfrac{2x}{L}\right)^4}. \tag{39}$$

Se agrupan las constantes y las potencias de $\left(3 - 2x/L\right)$:

- constantes: $\dfrac{d}{2}\cdot\dfrac{64}{\pi d^4} = \dfrac{32}{\pi d^3}$;
- potencias: $\left(3 - \dfrac{2x}{L}\right)^{1-4} = \left(3 - \dfrac{2x}{L}\right)^{-3}$.

Por tanto

$$\sigma = \frac{32\,M_x}{\pi d^3\left(3 - \dfrac{2x}{L}\right)^3} = \frac{32\,P\,(L - x)}{\pi d^3\left(3 - \dfrac{2x}{L}\right)^3}. \tag{40}$$

Se extrae $L$ del numerador, $L - x = L(1 - x/L)$:

$$\sigma_x = \frac{32\,PL}{\pi d^3}\cdot\frac{1 - \dfrac{x}{L}}{\left(3 - \dfrac{2x}{L}\right)^3}. \tag{41}$$

Con $\alpha = x/L$ se define el esfuerzo adimensional, dividiendo entre la constante $32PL/(\pi d^3)$:

$$\sigma' = \frac{\sigma_x}{\dfrac{32PL}{\pi d^3}} = \frac{1 - \alpha}{(3 - 2\alpha)^3}, \qquad 0 \le \alpha \le 1. \tag{42}$$

La Tabla 5 y la Figura 10 muestran el perfil de esfuerzos. En el empotramiento ($\alpha = 0$) vale $1/27$, y en el extremo libre ($\alpha = 1$) vale $0$.

**Tabla 5:** Problema 35: perfil de esfuerzos $\sigma'(\alpha)$.

| $\alpha$ | $0$ | $0,25$ | $0,50$ | $0,75$ | $0,90$ | $1,00$ |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| $\sigma'$ | $0,0370$ | $0,0480$ | $0,0625$ | **$0,0741$** | $0,0579$ | $0$ |

<script type="text/tikz">
\begin{tikzpicture}[>=latex, x=9.2cm, y=0.56cm]
  % Lineas punteadas de referencia (empotramiento y maximo)
  \draw[line width=0.95pt, dotted, green!45!black] (0,3.704) -- (0.75,3.704);
  \draw[line width=0.95pt, dotted, red!70!black] (0.75,0) -- (0.75,7.407);

  % Curva sigma'(alpha) = (1 - alpha) / (3 - 2*alpha)^3 (escala y = 100 * sigma')
  \draw[line width=1.7pt, blue!55!black] plot[smooth] coordinates {
    (0.00,3.704) (0.10,4.100) (0.20,4.552) (0.30,5.064) (0.40,5.635)
    (0.50,6.250) (0.60,6.859) (0.65,7.124) (0.70,7.324) (0.75,7.407)
    (0.80,7.289) (0.85,6.827) (0.90,5.787) (0.94,4.271) (0.97,2.519)
    (1.00,0.000)
  };

  % Puntos destacados
  \fill[green!45!black] (0,3.704) circle (2.6pt);
  \fill[red!70!black] (0.75,7.407) circle (2.8pt);

  % Linea guia y anotaciones
  \draw[line width=0.75pt, red!70!black] (0.64,7.75) -- (0.742,7.42);
  \node[red!70!black, anchor=east, font=\footnotesize] at (0.635,8.18)
    {m\'aximo: $\alpha = \frac{3}{4}, \;\; \sigma' = \frac{2}{27}$};
  \node[green!45!black, anchor=west, font=\footnotesize] at (0.03,2.05)
    {empotramiento: $\sigma' = \frac{1}{27}$};

  % Ejes izquierdo e inferior
  \draw[line width=0.8pt] (0,0) -- (0,9.05);
  \draw[line width=0.8pt] (0,0) -- (1.03,0);

  % Marcas de escala en x e y
  \foreach \x in {0.0,0.2,0.4,0.6,0.8,1.0} {
    \draw[line width=0.7pt] (\x,0) -- (\x,-0.25) node[below, font=\small] {$\x$};
  }
  \foreach \y/\lbl in {0/0.00, 2/0.02, 4/0.04, 6/0.06, 8/0.08} {
    \draw[line width=0.7pt] (0,\y) -- (-0.015,\y) node[left, font=\small] {$\lbl$};
  }

  % Etiquetas de ejes
  \node[font=\small] at (0.50,-1.35) {$\alpha = x/L$};
  \node[rotate=90, font=\small] at (-0.115,4.50) {$\sigma' = \sigma/(32PL/\pi d^3)$};
\end{tikzpicture}
</script>

Figura 10: Problema 35: perfil de esfuerzos $\sigma'(\alpha)$. El esfuerzo crece desde el empotramiento, alcanza su máximo en $\alpha = 3/4$ y cae a cero en el extremo libre.

**Paso 4: sección del esfuerzo máximo.** El perfil no es monótono: el momento disminuye con $x$ (factor $1 - \alpha$), pero la sección se adelgaza y su módulo resistente disminuye aún más rápido. Para hallar el máximo se deriva (42) con la regla del producto:

$$\begin{aligned}
\frac{\mathrm{d}\sigma'}{\mathrm{d}\alpha} &= -(3 - 2\alpha)^{-3} + (1 - \alpha)(-3)(3 - 2\alpha)^{-4}(-2) \\
&= (3 - 2\alpha)^{-4}\bigl[-(3 - 2\alpha) + 6(1 - \alpha)\bigr] \\
&= \frac{3 - 4\alpha}{(3 - 2\alpha)^4}.
\end{aligned} \tag{43}$$

La derivada es positiva para $\alpha < 3/4$ y negativa para $\alpha > 3/4$, y se anula en

$$3 - 4\alpha = 0 \implies \alpha = \frac{3}{4} \quad \left(x = \frac{3L}{4}\right). \tag{44}$$

Es, por tanto, un máximo. Su valor es $\sigma' = \dfrac{1/4}{(3/2)^3} = \dfrac{1/4}{27/8} = \dfrac{2}{27}$, de donde

$$\sigma_{\text{máx}} = \frac{32PL}{\pi d^3}\cdot\frac{2}{27} = \frac{64\,PL}{27\,\pi d^3} \approx 0,7545\,\frac{PL}{d^3}. \tag{45}$$

*Comprobación con números.* En $x = 3L/4$ el momento es el $25\,\%$ del valor en el empotramiento, pero el diámetro es $1,5d$ (la mitad de $3d$) y el módulo resistente, que varía con $D^3$, es la octava parte: $12,5\,\%$. Como $\sigma \propto M/S$, el esfuerzo resulta $25/12,5 = 2$ veces el del empotramiento, de acuerdo con $\sigma' = 2/27$ frente a $1/27$.

**Paso 5: cálculo del giro.** Se sustituye en (32) el momento $M_x = P(L - x)$ y la inercia $I_x$:

$$\theta = \int_0^L \frac{P\,(L - x)}{E\,\dfrac{\pi}{64}\,d^4\left(3 - \dfrac{2x}{L}\right)^4}\,\mathrm{d}x = \frac{64\,P}{E\pi d^4}\int_0^L \frac{L - x}{\left(3 - \dfrac{2x}{L}\right)^4}\,\mathrm{d}x. \tag{46}$$

Se saca $L$ de $(L - x)$ y se cambia la variable: $u = x/L$, $\mathrm{d}u = \mathrm{d}x/L$, con $x = 0 \Rightarrow u = 0$ y $x = L \Rightarrow u = 1$:

$$\theta = \frac{64\,PL^2}{E\pi d^4}\int_0^1 \frac{1 - u}{(3 - 2u)^4}\,\mathrm{d}u. \tag{47}$$

La integral se resuelve con $w = 3 - 2u$. Entonces $u = \frac{3 - w}{2}$, $1 - u = \frac{w - 1}{2}$ y $\mathrm{d}u = -\frac{\mathrm{d}w}{2}$; los límites pasan de $u = 0, 1$ a $w = 3, 1$, y al invertirlos desaparece el signo menos:

$$\begin{aligned}
\int_0^1 \frac{1 - u}{(3 - 2u)^4}\,\mathrm{d}u &= \frac{1}{4}\int_1^3 \frac{w - 1}{w^4}\,\mathrm{d}w = \frac{1}{4}\int_1^3 (w^{-3} - w^{-4})\,\mathrm{d}w \\
&= \frac{1}{4}\left[-\frac{1}{2w^2} + \frac{1}{3w^3}\right]_1^3.
\end{aligned} \tag{48}$$

Se evalúa: en $w = 3$, $-\frac{1}{18} + \frac{1}{81} = -\frac{7}{162}$; en $w = 1$, $-\frac{1}{2} + \frac{1}{3} = -\frac{27}{162}$. La diferencia es $\frac{20}{162}$ y, con el factor $\frac{1}{4}$,

$$\int_0^1 \frac{1 - u}{(3 - 2u)^4}\,\mathrm{d}u = \frac{5}{162}. \tag{49}$$

Entonces

$$\theta = \frac{64 \cdot 5}{162}\,\frac{PL^2}{E\pi d^4} = \frac{160}{81}\,\frac{PL^2}{E\pi d^4} \approx 0,6287\,\frac{PL^2}{Ed^4}\text{ rad}. \tag{50}$$

La cantidad $PL^2/(Ed^4)$ es adimensional ($\text{fuerza} \times \text{longitud}^2$ dividida entre $\text{fuerza}/\text{longitud}^2 \times \text{longitud}^4$), como corresponde a un ángulo en radianes.

**Paso 6: cálculo de la deflexión.** Se aplica (33), con el brazo $L - x$:

$$\delta = \int_0^L (L - x)\frac{P\,(L - x)}{E\,\dfrac{\pi}{64}\,d^4\left(3 - \dfrac{2x}{L}\right)^4}\,\mathrm{d}x = \frac{64\,P}{E\pi d^4}\int_0^L \frac{(L - x)^2}{\left(3 - \dfrac{2x}{L}\right)^4}\,\mathrm{d}x. \tag{51}$$

Con $u = x/L$ se tiene $(L - x)^2 = L^2(1 - u)^2$ y $\mathrm{d}x = L\,\mathrm{d}u$:

$$\delta = \frac{64\,PL^3}{E\pi d^4}\int_0^1 \frac{(1 - u)^2}{(3 - 2u)^4}\,\mathrm{d}u. \tag{52}$$

Con $w = 3 - 2u$, $(1 - u)^2 = \dfrac{(w - 1)^2}{4}$:

$$\begin{aligned}
\int_0^1 \frac{(1 - u)^2}{(3 - 2u)^4}\,\mathrm{d}u &= \frac{1}{8}\int_1^3 \frac{(w - 1)^2}{w^4}\,\mathrm{d}w \\
&= \frac{1}{8}\int_1^3 (w^{-2} - 2w^{-3} + w^{-4})\,\mathrm{d}w \\
&= \frac{1}{8}\left[-\frac{1}{w} + \frac{1}{w^2} - \frac{1}{3w^3}\right]_1^3.
\end{aligned} \tag{53}$$

En $w = 3$: $-\frac{1}{3} + \frac{1}{9} - \frac{1}{81} = -\frac{19}{81}$; en $w = 1$: $-1 + 1 - \frac{1}{3} = -\frac{27}{81}$. La diferencia es $\frac{8}{81}$, y con el factor $\frac{1}{8}$ la integral vale $\frac{1}{81}$. Entonces

$$\delta_{\text{máx}} = \frac{64}{81}\,\frac{PL^3}{E\pi d^4} \approx 0,2515\,\frac{PL^3}{Ed^4}. \tag{54}$$

Las dimensiones de $PL^3/(Ed^4)$ son de longitud, como corresponde a una deflexión.

**Paso 7: comparación con la viga de sección constante.** La viga de referencia es un cilindro de diámetro $3d$ en toda su longitud, con $I_{\text{ref}} = \dfrac{\pi(3d)^4}{64} = \dfrac{81\pi d^4}{64}$ y $M_{\text{máx}} = PL$. Sus valores, con las fórmulas del voladizo con carga en el extremo, son:

$$\sigma_{\text{ref}} = \frac{32\,PL}{\pi(3d)^3} = \frac{32\,PL}{27\,\pi d^3}, \tag{55}$$

$$\theta_{\text{ref}} = \frac{PL^2}{2EI_{\text{ref}}} = \frac{32}{81}\,\frac{PL^2}{E\pi d^4}, \tag{56}$$

$$\delta_{\text{ref}} = \frac{PL^3}{3EI_{\text{ref}}} = \frac{64}{243}\,\frac{PL^3}{E\pi d^4}. \tag{57}$$

Las razones son

$$\frac{\sigma_{\text{máx}}}{\sigma_{\text{ref}}} = \frac{64/27}{32/27} = 2, \qquad \frac{\delta_{\text{máx}}}{\delta_{\text{ref}}} = \frac{64/81}{64/243} = 3, \qquad \frac{\theta}{\theta_{\text{ref}}} = \frac{160/81}{32/81} = 5. \tag{58}$$

> **Resultados del Problema 35**
>
> - **Sección del esfuerzo máximo:** $x = \dfrac{3L}{4}$, con $\sigma_{\text{máx}} = \dfrac{64\,PL}{27\,\pi d^3}$ ($2$ veces el de la viga constante).
> - **Deflexión máxima (extremo libre):** $\delta_{\text{máx}} = \dfrac{64}{81}\,\dfrac{PL^3}{E\pi d^4} \approx 0,2515\,\dfrac{PL^3}{Ed^4}$ ($3$ veces).
> - **Giro en el extremo libre:** $\theta = \dfrac{160}{81}\,\dfrac{PL^2}{E\pi d^4} \approx 0,6287\,\dfrac{PL^2}{Ed^4}$ ($5$ veces).
### 5.4. Problema 36: viga de altura variable con carga uniforme

*Enunciado.* Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{\text{máx}}$, $\vert{}f\vert{}_{\text{máx}}$ y $\vert{}\theta\vert{}_{\text{máx}}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro en el extremo libre.

**Datos y supuesto.** Voladizo de longitud $L$ y sección rectangular de ancho $b$ constante (como muestra la figura) y altura que disminuye linealmente de $3h$ a $h$. Carga uniforme $q$ sobre toda la longitud y carga concentrada $P = 3qL$ en el extremo libre.

<script type="text/tikz">
\begin{tikzpicture}[>=latex, x=1cm, y=1cm]
  % ===== Empotramiento 3D oblicuo (dibujado primero para oclusion correcta) =====
  % Cara lateral derecha del empotramiento
  \fill[gray!18] (0,-2.42) -- (0,0.32) -- (1.65,1.24) -- (1.65,-1.50) -- cycle;
  \draw[line width=1.6pt, line join=round]
    (0,-2.42) -- (0,0.32) -- (1.65,1.24) -- (1.65,-1.50) -- cycle;

  % Cara superior del empotramiento
  \fill[gray!10] (-0.60,0.32) -- (0,0.32) -- (1.65,1.24) -- (1.05,1.24) -- cycle;
  \draw[line width=1.6pt, line join=round]
    (-0.60,0.32) -- (0,0.32) -- (1.65,1.24) -- (1.05,1.24) -- cycle;

  % Cara frontal achurada del empotramiento
  \begin{scope}
    \clip (-0.60,-2.42) rectangle (0,0.32);
    \fill[gray!12] (-0.60,-2.42) rectangle (0,0.32);
    \foreach \ya/\yb in {-2.65/-1.95, -2.35/-1.65, -2.05/-1.35, -1.75/-1.05,
      -1.45/-0.75, -1.15/-0.45, -0.85/-0.15, -0.55/0.15, -0.25/0.45, 0.05/0.75} {
      \draw[line width=0.9pt] (-0.65,\ya) -- (0.05,\yb);
    }
  \end{scope}
  \draw[line width=1.8pt, line join=round] (-0.60,-2.42) rectangle (0,0.32);

  % ===== Cuerpo 3D de la viga (relacion 3h : h = 2.16 : 0.72 = 3 : 1) =====
  % Cara superior
  \fill[blue!22!cyan!12] (0,0) -- (7.60,0) -- (8.88,0.72) -- (1.28,0.72) -- cycle;
  \draw[line width=1.7pt, line join=round]
    (0,0) -- (7.60,0) -- (8.88,0.72) -- (1.28,0.72) -- cycle;

  % Cara frontal trapezoidal
  \fill[blue!35!cyan!18] (0,0) -- (7.60,0) -- (7.60,-0.72) -- (0,-2.16) -- cycle;
  \draw[line width=1.7pt, line join=round]
    (0,0) -- (7.60,0) -- (7.60,-0.72) -- (0,-2.16) -- cycle;

  % Cara del extremo libre
  \fill[blue!40!cyan!24] (7.60,0) -- (8.88,0.72) -- (8.88,0.00) -- (7.60,-0.72) -- cycle;
  \draw[line width=1.7pt, line join=round]
    (7.60,0) -- (8.88,0.72) -- (8.88,0.00) -- (7.60,-0.72) -- cycle;

  % ===== Carga uniforme distribuida q =====
  \draw[line width=1.5pt, green!45!black] (1.02,1.08) -- (8.18,1.08);
  \foreach \x in {1.16, 1.64, 2.12, 2.60, 3.08, 3.56, 4.04, 4.52, 5.00, 5.48, 5.96, 6.44, 6.92, 7.40, 7.88} {
    \draw[->, line width=1.3pt, green!45!black] (\x,1.06) -- (\x,0.50);
  }
  \node[green!45!black, font=\large] at (4.60,1.34) {$q$};

  % ===== Carga concentrada P = 3qL en el extremo libre =====
  \draw[->, line width=2.4pt, red!65!black] (8.24,0.36) -- (8.24,-1.20);
  \node[red!65!black, anchor=west] at (8.36,-0.98) {$P = 3qL$};

  % ===== Cotas y lineas auxiliares =====
  % Altura 3h
  \draw[line width=0.65pt, gray!75] (-0.60,0) -- (-1.58,0);
  \draw[line width=0.65pt, gray!75] (-0.60,-2.16) -- (-1.58,-2.16);
  \draw[<->, line width=1.1pt, blue!55!black] (-1.44,-2.12) -- (-1.44,-0.04);
  \node[blue!55!black] at (-1.78,-1.08) {$3h$};

  % Altura h
  \draw[line width=0.65pt, gray!75] (8.88,0.72) -- (9.78,0.72);
  \draw[line width=0.65pt, gray!75] (8.88,0.00) -- (9.78,0.00);
  \draw[<->, line width=1.1pt, blue!55!black] (9.62,0.04) -- (9.62,0.68);
  \node[blue!55!black] at (9.92,0.36) {$h$};

  % Longitud L
  \draw[line width=0.7pt, dotted, gray!80] (0,-2.42) -- (0,-3.02);
  \draw[line width=0.7pt, dotted, gray!80] (7.60,-0.72) -- (7.60,-3.02);
  \draw[<->, line width=1.1pt, blue!55!black] (0.04,-2.90) -- (7.56,-2.90);
  \node[blue!55!black] at (3.80,-2.62) {$L$};

  % Nota descriptiva inferior
  \node[font=\footnotesize, gray!75!black] at (3.80,-3.36)
    {secci\'on rectangular de ancho $b$ constante; altura $3h$ en el empotramiento y $h$ en el extremo libre};
\end{tikzpicture}
</script>

Figura 11: Enunciado del Problema 36: voladizo de sección rectangular, con altura $3h$ en el empotramiento y $h$ en el extremo libre, carga uniforme $q$ en toda la longitud $L$ y carga concentrada $P = 3qL$ en el extremo libre.

**Paso 1: esquema y fuerzas internas.** Se corta la viga en la sección $x$ (Figura 12). El tramo libre, de longitud $L - x$, soporta la carga uniforme $q$ sobre esa longitud (resultante $q(L - x)$, aplicada en el punto medio del tramo, a $(L - x)/2$ de la sección) y la carga concentrada $3qL$ en el extremo, a la distancia $L - x$. Las fuerzas internas son

$$V_x = q\,(L - x) + 3qL = 4qL - q\,x = qL\left(4 - \frac{x}{L}\right), \tag{59}$$

$$\begin{aligned} M_x &= 3qL(L - x) + \frac{1}{2}\,q\,(L - x)^2 \\ &= qL^2\left[3\left(1 - \frac{x}{L}\right) + \frac{1}{2}\left(1 - \frac{x}{L}\right)^2\right]. \end{aligned} \tag{60}$$

En el empotramiento ($x = 0$): $M_{\text{máx}} = qL^2\left(3 + \frac{1}{2}\right) = 3,5\,qL^2$. En el extremo libre ($x = L$): $M = 0$.

<script type="text/tikz">
\begin{tikzpicture}[>=latex, x=1cm, y=1cm]
  % ===== (a) Viga, cargas y sistema de coordenadas =====
  \begin{scope}
    \node[anchor=west, font=\small] at (-1.50,1.90) {\textbf{(a) Viga, cargas y sistema de coordenadas}};

    % Cotas superiores x y L - x
    \draw[<->, line width=1.0pt, green!45!black] (0.04,1.22) -- (3.30,1.22);
    \node[green!45!black] at (1.67,1.48) {$x$};
    \draw[<->, line width=1.0pt, blue!55!black] (3.42,1.22) -- (8.36,1.22);
    \node[blue!55!black] at (5.89,1.48) {$L - x$};

    % Carga uniforme q sobre toda la viga
    \draw[line width=1.4pt, green!45!black] (-0.06,0.58) -- (8.46,0.58);
    \foreach \x in {0.32, 0.80, 1.28, 1.76, 2.24, 2.72, 3.20, 3.68, 4.16, 4.64, 5.12, 5.60, 6.08, 6.56, 7.04, 7.52, 8.00} {
      \draw[->, line width=1.1pt, green!45!black] (\x,0.56) -- (\x,0.06);
    }
    \node[green!45!black] at (4.20,0.82) {$q$};

    % Cuerpo de la viga (relacion 3h : h = 1.68 : 0.56 = 3 : 1)
    \fill[blue!35!cyan!18] (0,0) -- (8.40,0) -- (8.40,-0.56) -- (0,-1.68) -- cycle;
    \draw[line width=1.6pt] (0,0) -- (8.40,0) -- (8.40,-0.56) -- (0,-1.68) -- cycle;

    % Empotramiento izquierdo con achurado
    \draw[line width=1.9pt] (0,-1.84) -- (0,0.12);
    \foreach \y/\yb in {-1.80/-1.96, -1.62/-1.78, -1.44/-1.60, -1.26/-1.42,
      -1.08/-1.24, -0.90/-1.06, -0.72/-0.88, -0.54/-0.70, -0.36/-0.52,
      -0.18/-0.34, 0.00/-0.16} {
      \draw[line width=0.8pt] (0,\y) -- (-0.34,\yb);
    }

    % Corte seccion x-x (en x = 0.4L = 3.36, y_inf = -1.232)
    \draw[line width=1.4pt, dashed, green!45!black] (3.36,-1.40) -- (3.36,0.14);
    \node[anchor=west, green!45!black, font=\footnotesize] at (3.46,-0.38) {secci\'on $x$-$x$};

    % Carga concentrada P = 3qL en el extremo libre
    \draw[->, line width=2.2pt, red!65!black] (8.40,0) -- (8.40,-1.28);
    \node[red!65!black, anchor=west] at (8.56,-0.98) {$P = 3qL$};

    % Cota altura 3h
    \draw[<->, line width=1.0pt, blue!55!black] (-0.62,-1.66) -- (-0.62,-0.02);
    \node[blue!55!black] at (-0.98,-0.84) {$3h$};

    % Cota altura h
    \draw[line width=0.65pt, gray!75] (8.40,0) -- (9.34,0);
    \draw[line width=0.65pt, gray!75] (8.40,-0.56) -- (9.34,-0.56);
    \draw[<->, line width=1.0pt, blue!55!black] (9.22,-0.54) -- (9.22,-0.02);
    \node[blue!55!black] at (9.50,-0.28) {$h$};

    % Anotacion de seccion (sin solapar la cota L) y cota L
    \node[gray!80!black, font=\footnotesize] at (6.05,-1.60)
      {secci\'on rectangular, ancho $b$ constante};
    \draw[line width=0.7pt, dotted, gray!80] (0,-1.84) -- (0,-2.48);
    \draw[line width=0.7pt, dotted, gray!80] (8.40,-1.30) -- (8.40,-2.48);
    \draw[<->, line width=1.0pt, blue!55!black] (0.04,-2.38) -- (8.36,-2.38);
    \node[blue!55!black] at (4.20,-2.10) {$L$};
  \end{scope}

  % ===== (b) Tramo libre en equilibrio =====
  \begin{scope}[yshift=-5.25cm]
    \node[anchor=west, font=\small] at (-1.50,1.45) {\textbf{(b) Tramo libre en equilibrio}};

    % Carga uniforme q sobre el tramo libre (L - x = 5.04)
    \draw[line width=1.4pt, green!45!black] (0.14,0.58) -- (5.30,0.58);
    \foreach \x in {0.42, 0.90, 1.38, 1.86, 2.34, 2.82, 3.30, 3.78, 4.26, 4.74, 5.08} {
      \draw[->, line width=1.1pt, green!45!black] (\x,0.56) -- (\x,0.06);
    }
    \node[green!45!black] at (2.72,0.82) {$q$};

    % Tramo libre de longitud L - x
    \fill[blue!35!cyan!18] (0.20,0) -- (5.24,0) -- (5.24,-0.56) -- (0.20,-1.232) -- cycle;
    \draw[line width=1.6pt] (0.20,0) -- (5.24,0) -- (5.24,-0.56) -- (0.20,-1.232) -- cycle;

    % Linea verde discontinua del corte
    \draw[line width=1.4pt, dashed, green!45!black] (0.20,-1.40) -- (0.20,0.16);

    % Fuerza cortante Vx y momento flector Mx en la cara cortada
    \draw[->, line width=2.2pt, red!65!black] (0.20,-1.22) -- (0.20,-0.32);
    \node[red!65!black] at (0.58,-0.68) {$V_x$};

    \draw[->, line width=2.0pt, red!65!black] (-0.08,-0.16) arc (115:245:0.40);
    \node[red!65!black] at (-0.98,-0.50) {$M_x$};

    % Carga concentrada 3qL en el extremo libre
    \draw[->, line width=2.2pt, red!65!black] (5.24,0) -- (5.24,-1.28);
    \node[red!65!black, anchor=west] at (5.38,-1.02) {$3qL$};

    % Cota L - x
    \draw[<->, line width=1.0pt, blue!55!black] (0.24,-2.02) -- (5.20,-2.02);
    \node[blue!55!black] at (2.72,-1.74) {$L - x$};
  \end{scope}

  % ===== (c) Seccion x-x =====
  \begin{scope}[xshift=8.45cm, yshift=-5.25cm]
    \node[font=\small] at (0,1.45) {\textbf{(c) Secci\'on $x$-$x$}};

    % Seccion rectangular achurada
    \fill[blue!35!cyan!18] (-0.38,-1.35) rectangle (0.38,0.55);
    \begin{scope}
      \clip (-0.38,-1.35) rectangle (0.38,0.55);
      \foreach \ya/\yb in {-1.85/-0.85, -1.52/-0.52, -1.19/-0.19, -0.86/0.14,
        -0.53/0.47, -0.20/0.80, 0.13/1.13} {
        \draw[line width=0.8pt, green!45!black!75] (-0.50,\ya) -- (0.50,\yb);
      }
    \end{scope}
    \draw[line width=2.2pt, green!45!black] (-0.38,-1.35) rectangle (0.38,0.55);

    % Cota de altura hx
    \draw[<->, line width=1.0pt, blue!55!black] (0.68,-1.32) -- (0.68,0.52);
    \node[blue!55!black] at (1.02,-0.40) {$h_x$};

    % Cota de ancho b
    \draw[<->, line width=1.0pt, blue!55!black] (-0.36,-1.65) -- (0.36,-1.65);
    \node[blue!55!black] at (0,-1.92) {$b$};

    % Expresion de hx rotada a la izquierda
    \node[rotate=90, font=\footnotesize] at (-0.98,-0.40) {$h_x = h\,(3 - 2x/L)$};
  \end{scope}
\end{tikzpicture}
</script>

Figura 12: Problema 36: (a) viga, cargas y corte en la sección $x$; (b) tramo libre en equilibrio con $V_x$ y $M_x$; (c) sección rectangular $x$-$x$.

**Paso 2: variación del peralte.** La altura disminuye linealmente de $3h$ a $h$, es decir, $2h$ en la longitud $L$:

$$h_x = 3h - \frac{2h}{L}\,x = h\left(3 - \frac{2x}{L}\right). \tag{61}$$

Comprobación: $x = 0$ da $3h$ y $x = L$ da $h$. El momento de inercia del rectángulo es

$$I_x = \frac{1}{12}\,b\,h_x^3 = \frac{1}{12}\,b\,h^3\left(3 - \frac{2x}{L}\right)^3. \tag{62}$$

Aquí el exponente es $3$, porque en un rectángulo $I$ varía con el cubo de la altura.

**Paso 3: cálculo del esfuerzo normal.** Con $c = h_x/2$, el esfuerzo extremo es

$$\sigma = \frac{M_x\,c}{I_x} = \frac{M_x\,(h_x/2)}{b\,h_x^3/12} = \frac{6\,M_x}{b\,h_x^2}. \tag{63}$$

Con $h_x = h(3 - 2x/L)$ y (60):

$$\sigma = \frac{6\,qL^2}{b\,h^2}\cdot\frac{3\left(1 - \dfrac{x}{L}\right) + \dfrac{1}{2}\left(1 - \dfrac{x}{L}\right)^2}{\left(3 - \dfrac{2x}{L}\right)^2}. \tag{64}$$

Se define el esfuerzo adimensional dividiendo entre $6qL^2/(bh^2)$, con $\alpha = x/L$:

$$\sigma' = \frac{\sigma}{\dfrac{6\,qL^2}{b\,h^2}} = \frac{3(1 - \alpha) + \frac{1}{2}(1 - \alpha)^2}{(3 - 2\alpha)^2}. \tag{65}$$

Se simplifica el numerador multiplicando y dividiendo por $2$ y sacando factor común $(1 - \alpha)$:

$$\begin{aligned} \sigma' &= \frac{6(1 - \alpha) + (1 - \alpha)^2}{2\,(3 - 2\alpha)^2} \\ &= \frac{(1 - \alpha)\bigl[6 + (1 - \alpha)\bigr]}{2\,(3 - 2\alpha)^2} = \frac{(1 - \alpha)(7 - \alpha)}{2\,(3 - 2\alpha)^2}, \qquad 0 \le \alpha \le 1. \end{aligned} \tag{66}$$

Se mantiene el cuadrado del denominador en todas las líneas. En el empotramiento $\sigma'(0) = \dfrac{7}{2 \cdot 9} = \dfrac{7}{18}$ y en el extremo libre $\sigma'(1) = 0$ (Tabla 6 y Figura 13).

**Tabla 6:** Problema 36: perfil de esfuerzos $\sigma'(\alpha)$.

| $\alpha$ | $0$ | $0,2$ | $0,4$ | $0,6$ | $0,8$ | $1,0$ |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| $\sigma'$ | $0,3889$ | $0,4024$ | **$0,4091$** | $0,3951$ | $0,3163$ | $0$ |

**Paso 4: sección del esfuerzo máximo.** Se escribe $\sigma' = N/D$ con $N = (1 - \alpha)(7 - \alpha) = 7 - 8\alpha + \alpha^2$ y $D = 2(3 - 2\alpha)^2$, de modo que $N' = -8 + 2\alpha$ y $D' = -8(3 - 2\alpha)$. Por la regla del cociente:

$$\begin{aligned} \frac{\mathrm{d}\sigma'}{\mathrm{d}\alpha} &= \frac{N'D - ND'}{D^2} \\ &= \frac{(3 - 2\alpha)\bigl[2(-8 + 2\alpha)(3 - 2\alpha) + 8(7 - 8\alpha + \alpha^2)\bigr]}{4(3 - 2\alpha)^4} \\ &= \frac{(3 - 2\alpha)(8 - 20\alpha)}{4(3 - 2\alpha)^4} = \frac{2 - 5\alpha}{(3 - 2\alpha)^3}. \end{aligned} \tag{67}$$

El corchete se simplificó así: $2(-8 + 2\alpha)(3 - 2\alpha) = -48 + 44\alpha - 8\alpha^2$, que sumado a $56 - 64\alpha + 8\alpha^2$ da $8 - 20\alpha$. La derivada se anula en

$$2 - 5\alpha = 0 \implies \alpha = \frac{2}{5} \quad (x = 0,4L), \tag{68}$$

<script type="text/tikz">
\begin{tikzpicture}[>=latex, x=9.2cm, y=0.90cm]
  % Lineas punteadas de referencia (empotramiento y maximo)
  \draw[line width=0.95pt, dotted, green!45!black] (0,3.889) -- (0.40,3.889);
  \draw[line width=0.95pt, dotted, red!70!black] (0.40,0) -- (0.40,4.091);

  % Curva sigma'(alpha) = (1 - alpha)*(7 - alpha) / (2*(3 - 2*alpha)^2) (escala y = 10 * sigma')
  \draw[line width=1.7pt, blue!55!black] plot[smooth] coordinates {
    (0.00,3.889) (0.10,3.960) (0.20,4.024) (0.30,4.071) (0.40,4.091)
    (0.50,4.063) (0.60,3.951) (0.70,3.691) (0.80,3.163) (0.85,2.729)
    (0.90,2.118) (0.95,1.250) (1.00,0.000)
  };

  % Puntos destacados
  \fill[green!45!black] (0,3.889) circle (2.6pt);
  \fill[red!70!black] (0.40,4.091) circle (2.8pt);

  % Linea guia y anotaciones
  \draw[line width=0.75pt, red!70!black] (0.29,4.30) -- (0.392,4.10);
  \node[red!70!black, anchor=east, font=\footnotesize] at (0.295,4.58)
    {m\'aximo: $\alpha = \frac{2}{5}, \;\; \sigma' = \frac{9}{22}$};
  \node[green!45!black, anchor=west, font=\footnotesize] at (0.03,2.90)
    {empotramiento: $\sigma' = \frac{7}{18}$};

  % Ejes izquierdo e inferior
  \draw[line width=0.8pt] (0,0) -- (0,5.52);
  \draw[line width=0.8pt] (0,0) -- (1.03,0);

  % Marcas de escala en x e y
  \foreach \x in {0.0,0.2,0.4,0.6,0.8,1.0} {
    \draw[line width=0.7pt] (\x,0) -- (\x,-0.16) node[below, font=\small] {$\x$};
  }
  \foreach \y/\lbl in {0/0.0, 1/0.1, 2/0.2, 3/0.3, 4/0.4, 5/0.5} {
    \draw[line width=0.7pt] (0,\y) -- (-0.015,\y) node[left, font=\small] {$\lbl$};
  }

  % Etiquetas de ejes
  \node[font=\small] at (0.50,-0.84) {$\alpha = x/L$};
  \node[rotate=90, font=\small] at (-0.11,2.75) {$\sigma' = \sigma/(6qL^2/bh^2)$};
\end{tikzpicture}
</script>

Figura 13: Problema 36: perfil de esfuerzos $\sigma'(\alpha)$. El máximo está en $\alpha = 2/5$ y es apenas mayor que el valor en el empotramiento.

y cambia de positiva a negativa, de modo que es un máximo. En ese punto

$$\sigma' = \frac{(0,6)(6,6)}{2\,(2,2)^2} = \frac{3,96}{9,68} = \frac{9}{22}, \tag{69}$$

y por tanto

$$\sigma_{\text{máx}} = \frac{6\,qL^2}{b\,h^2}\cdot\frac{9}{22} = \frac{27\,qL^2}{11\,b\,h^2} \approx 2,455\,\frac{qL^2}{bh^2}. \tag{70}$$

La viga de referencia (altura $3h$ constante) tiene su esfuerzo máximo en el empotramiento: $\sigma_{\text{ref}} = \dfrac{6\,(3,5\,qL^2)}{b\,(3h)^2} = \dfrac{7\,qL^2}{3\,b\,h^2} \approx 2,333\,\dfrac{qL^2}{bh^2}$, que coincide con $\sigma'(0) = 7/18$. La razón es

$$\frac{\sigma_{\text{máx}}}{\sigma_{\text{ref}}} = \frac{27/11}{7/3} = \frac{81}{77} \approx 1,05. \tag{71}$$

**Paso 5: cálculo del giro.** Se sustituyen (60) y (62) en (32):

$$\theta = \int_0^L \frac{qL^2\left[3\left(1 - \dfrac{x}{L}\right) + \dfrac{1}{2}\left(1 - \dfrac{x}{L}\right)^2\right]}{E\,\dfrac{1}{12}\,b\,h^3\left(3 - \dfrac{2x}{L}\right)^3}\,\mathrm{d}x. \tag{72}$$

Con $u = x/L$ y $\mathrm{d}x = L\,\mathrm{d}u$:

$$\theta = \frac{12\,qL^3}{E\,b\,h^3}\int_0^1 \frac{3(1 - u) + \frac{1}{2}(1 - u)^2}{(3 - 2u)^3}\,\mathrm{d}u. \tag{73}$$

Al meter el factor $12$ en el numerador, $12\left[3(1 - u) + \frac{1}{2}(1 - u)^2\right] = 6\bigl[6(1 - u) + (1 - u)^2\bigr]$, queda

$$\theta = \frac{6\,qL^3}{E\,b\,h^3}\int_0^1 \frac{6(1 - u) + (1 - u)^2}{(3 - 2u)^3}\,\mathrm{d}u, \qquad 6(1 - u) + (1 - u)^2 = (1 - u)(7 - u). \tag{74}$$

Se conserva el cubo del denominador, que proviene de (62). Para integrar se usa $w = 3 - 2u$: $1 - u = \frac{w - 1}{2}$, $7 - u = \frac{w + 11}{2}$ y $\mathrm{d}u = -\frac{\mathrm{d}w}{2}$, con límites $w = 3$ a $w = 1$. Entonces $(1 - u)(7 - u) = \dfrac{(w - 1)(w + 11)}{4} = \dfrac{w^2 + 10w - 11}{4}$ y

$$\begin{aligned} \int_0^1 \frac{(1 - u)(7 - u)}{(3 - 2u)^3}\,\mathrm{d}u &= \frac{1}{8}\int_1^3 \frac{w^2 + 10w - 11}{w^3}\,\mathrm{d}w \\ &= \frac{1}{8}\int_1^3 \left(\frac{1}{w} + \frac{10}{w^2} - \frac{11}{w^3}\right)\mathrm{d}w \\ &= \frac{1}{8}\left[\ln w - \frac{10}{w} + \frac{11}{2w^2}\right]_1^3. \end{aligned} \tag{75}$$

En $w = 3$: $\ln 3 - \frac{10}{3} + \frac{11}{18} = \ln 3 - \frac{49}{18}$. En $w = 1$: $-10 + \frac{11}{2} = -\frac{81}{18}$. La diferencia es $\ln 3 + \frac{32}{18} = \ln 3 + \frac{16}{9}$, y con el factor $\frac{1}{8}$ la integral vale $\frac{\ln 3}{8} + \frac{2}{9}$. Aparece el logaritmo natural porque el integrando contiene un término $1/w$. Entonces

$$\theta = 6\left(\frac{\ln 3}{8} + \frac{2}{9}\right)\frac{qL^3}{Ebh^3} = \left(\frac{3}{4}\ln 3 + \frac{4}{3}\right)\frac{qL^3}{Ebh^3} \approx 2,157\,\frac{qL^3}{Ebh^3}\text{ rad}. \tag{76}$$

**Paso 6: cálculo de la deflexión.** Con el mismo procedimiento se obtiene la deflexión aplicando (33), con el brazo $L - x = L(1 - u)$:

$$\delta = \frac{6\,qL^4}{E\,b\,h^3}\int_0^1 \frac{(1 - u)^2(7 - u)}{(3 - 2u)^3}\,\mathrm{d}u. \tag{77}$$

Con $w = 3 - 2u$, $(1 - u)^2(7 - u) = \dfrac{(w - 1)^2(w + 11)}{8}$ y $\mathrm{d}u = \dfrac{\mathrm{d}w}{2}$ (con los límites ya invertidos). Como $(w - 1)^2(w + 11) = w^3 + 9w^2 - 21w + 11$:

$$\begin{aligned} \int_0^1 \frac{(1 - u)^2(7 - u)}{(3 - 2u)^3}\,\mathrm{d}u &= \frac{1}{16}\int_1^3 \left(1 + \frac{9}{w} - \frac{21}{w^2} + \frac{11}{w^3}\right)\mathrm{d}w \\ &= \frac{1}{16}\left[w + 9\ln w + \frac{21}{w} - \frac{11}{2w^2}\right]_1^3. \end{aligned} \tag{78}$$

En $w = 3$: $3 + 9\ln 3 + 7 - \frac{11}{18} = \frac{169}{18} + 9\ln 3$. En $w = 1$: $1 + 21 - \frac{11}{2} = \frac{297}{18}$. La diferencia es $9\ln 3 - \frac{128}{18} = 9\ln 3 - \frac{64}{9}$, y con el factor $\frac{1}{16}$ la integral vale $\frac{9}{16}\ln 3 - \frac{4}{9}$. Entonces

$$\delta_{\text{máx}} = 6\left(\frac{9}{16}\ln 3 - \frac{4}{9}\right)\frac{qL^4}{Ebh^3} = \left(\frac{27}{8}\ln 3 - \frac{8}{3}\right)\frac{qL^4}{Ebh^3} \approx 1,041\,\frac{qL^4}{Ebh^3}. \tag{79}$$

**Paso 7: comparación con la viga de sección constante.** La viga de referencia es rectangular de altura $3h$ constante, con $I_{\text{ref}} = \dfrac{b(3h)^3}{12} = \dfrac{9\,bh^3}{4}$. Se superponen los efectos de $P = 3qL$ y de $q$ con las fórmulas del voladizo:

$$\theta_{\text{ref}} = \frac{PL^2}{2EI_{\text{ref}}} + \frac{qL^3}{6EI_{\text{ref}}} = \left(\frac{3}{2} + \frac{1}{6}\right)\frac{qL^3}{EI_{\text{ref}}} = \frac{20}{27}\,\frac{qL^3}{Ebh^3}, \tag{80}$$

$$\delta_{\text{ref}} = \frac{PL^3}{3EI_{\text{ref}}} + \frac{qL^4}{8EI_{\text{ref}}} = \left(1 + \frac{1}{8}\right)\frac{qL^4}{EI_{\text{ref}}} = \frac{1}{2}\,\frac{qL^4}{Ebh^3}. \tag{81}$$

Las razones son

$$\frac{\theta}{\theta_{\text{ref}}} = \frac{27}{20}\left(\frac{3}{4}\ln 3 + \frac{4}{3}\right) \approx 2,91, \qquad \frac{\delta_{\text{máx}}}{\delta_{\text{ref}}} = 2\left(\frac{27}{8}\ln 3 - \frac{8}{3}\right) \approx 2,08. \tag{82}$$

> **Resultados del Problema 36**
>
> - **Sección del esfuerzo máximo:** $x = 0,4L$, con $\sigma_{\text{máx}} = \dfrac{27\,qL^2}{11\,bh^2}$ ($\approx 1,05$ veces el de la viga constante).
> - **Deflexión máxima (extremo libre):** $\delta_{\text{máx}} = \left(\dfrac{27}{8}\ln 3 - \dfrac{8}{3}\right)\dfrac{qL^4}{Ebh^3} \approx 1,041\,\dfrac{qL^4}{Ebh^3}$ ($\approx 2,08$ veces).
> - **Giro en el extremo libre:** $\theta = \left(\dfrac{3}{4}\ln 3 + \dfrac{4}{3}\right)\dfrac{qL^3}{Ebh^3} \approx 2,157\,\dfrac{qL^3}{Ebh^3}$ ($\approx 2,91$ veces).

### 5.5. Verificación y errores frecuentes (Problemas 35 y 36)

#### Verificaciones realizadas

1. **Integración numérica directa.** Se evaluaron numéricamente las integrales del giro y de la deflexión de ambos problemas. Los resultados coinciden con los valores exactos hasta la sexta cifra: $160/81 = 1,975309$ y $64/81 = 0,790123$ (Problema 35); $2,157293$ y $1,041150$ (Problema 36).
2. **Máximos.** El máximo de $\sigma'$ calculado numéricamente cae en $\alpha = 0,75$ (valor $0,07407 = 2/27$) en el Problema 35 y en $\alpha = 0,40$ (valor $0,40909 = 9/22$) en el Problema 36.
3. **Prueba del empotramiento.** En $\alpha = 0$ la viga variable tiene la sección máxima, de modo que su esfuerzo debe coincidir con el de la viga de referencia. Así, $\sigma'(0)$ debe ser $1/27$ en el Problema 35 (porque $\sigma_{\text{ref}} = \frac{32PL}{27\pi d^3}$) y $7/18$ en el Problema 36 (porque $\sigma_{\text{ref}} = \frac{7qL^2}{3bh^2}$ y $6 \cdot \frac{7}{18} = \frac{7}{3}$). Ambos valores se cumplen.
4. **Prueba del brazo.** La fórmula (33) reproduce $PL^3/(3EI)$ en la viga prismática.

#### Errores frecuentes

- *Perder un exponente.* En la sección circular, $I \propto (3 - 2\alpha)^4$ y $S = I/c \propto (3 - 2\alpha)^3$, por lo que $\sigma'$ lleva exponente $3$ y las integrales de $\theta$ y $\delta$ llevan exponente $4$ en el denominador. En la sección rectangular, $I \propto (3 - 2\alpha)^3$ y $S \propto (3 - 2\alpha)^2$: $\sigma'$ lleva exponente $2$ y las integrales llevan exponente $3$. Perder un exponente al simplificar produce un perfil de esfuerzos sin máximo interior y valores de $\theta$ y $\delta$ varias veces mayores que los correctos.
- *Usar $x$ como brazo en la deflexión.* El brazo es la distancia de la sección al extremo libre, $L - x$.
- *Normalizar con una constante equivocada.* $\sigma'$ debe valer exactamente $\sigma_{\text{ref}}$ dividido por la constante de normalización en $\alpha = 0$ (prueba del empotramiento).
- *Olvidar las dimensiones.* $\theta$ es adimensional y $\delta$ tiene dimensión de longitud; si no salen, hay un error.

#### Resumen comparativo

**Tabla 7:** Resultados de los Problemas 35 y 36 y razón respecto a la viga de sección constante.

| Magnitud | P35: valor | Razón | P36: valor | Razón |
| --- | :---: | :---: | :---: | :---: |
| Sección de $\sigma_{\text{máx}}$ | $x = \dfrac{3}{4}L$ | — | $x = 0,4L$ | — |
| $\sigma_{\text{máx}}$ | $\dfrac{64\,PL}{27\pi d^3}$ | $2$ | $\dfrac{27\,qL^2}{11\,bh^2}$ | $1,05$ |
| $\delta_{\text{máx}}$ | $0,2515\,\dfrac{PL^3}{Ed^4}$ | $3$ | $1,041\,\dfrac{qL^4}{Ebh^3}$ | $2,08$ |
| $\theta$ | $0,6287\,\dfrac{PL^2}{Ed^4}$ | $5$ | $2,157\,\dfrac{qL^3}{Ebh^3}$ | $2,91$ |
<!-- INICIO CONTENIDO PROBLEMAS RESUELTOS VIGAS DE SECCION VARIABLE -->
> **Resumen.** Se presentan seis problemas resueltos de vigas de sección variable (Problemas 1 a 6): tres vigas cargadas por su propio peso (una viga simplemente apoyada de sección rectangular con altura variable linealmente, un voladizo de sección triangular y un voladizo troncocónico), una viga simplemente apoyada con inercia escalonada bajo cargas concentradas simétricas, y dos problemas inversos de diseño de vigas de resistencia constante (una viga simplemente apoyada y un voladizo rectangular bajo carga uniforme). En cada caso se deducen las leyes de variación geométrica, las fuerzas internas por el método de las secciones, la ubicación de las secciones críticas, los esfuerzos normales máximos y las deflexiones y giros correspondientes.

### Problema 1: viga simplemente apoyada de altura variable con peso propio

*Enunciado.* Determine los esfuerzos normales máximos $\sigma_{\max}$ debidos al peso propio de las vigas y encuentre la posición de la sección transversal crítica (peligrosa).

*Datos y supuestos.* Viga simplemente apoyada de luz $L$ y sección rectangular de ancho $b$ constante, como muestra el dibujo en 3D. La altura crece linealmente de $h$ en los apoyos a $2h$ en el centro del claro, simétricamente respecto a $x=L/2$. El material es homogéneo, de peso específico $\gamma$, y la única carga es el peso propio. Para el equilibrio de cada tramo, el peso se reemplaza por su resultante $W$: una fuerza puntual, vertical y hacia abajo, aplicada en el centro de gravedad (centroide) de ese tramo.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[font=\scriptsize,gray] at (4,2.35){secci\'on rectangular de ancho $b$ constante; altura $h$ en los apoyos y $2h$ en el centro del claro};
\path[fill=cyan!15,draw=black,line width=1.2pt,line join=round]
  (0,0.4)--(4,0.8)--(8,0.4)--(8.55,0.8)--(4.55,1.2)--(0.55,0.8)--cycle;
\path[fill=cyan!25,draw=black,line width=1.2pt,line join=round]
  (8,0.4)--(8,-0.4)--(8.55,0)--(8.55,0.8)--cycle;
\path[fill=cyan!20,draw=black,line width=1.2pt,line join=round]
  (0,0.4)--(4,0.8)--(8,0.4)--(8,-0.4)--(4,-0.8)--(0,-0.4)--cycle;
% apoyo fijo
\fill[gray!35] (-0.6,-1.1) rectangle (0.6,-0.9);
\draw[line width=1.1pt] (-0.6,-0.9)--(0.6,-0.9);
\path[fill=gray!30,draw=black,line width=1.1pt,line join=round] (0,-0.4)--(-0.3,-0.9)--(0.3,-0.9)--cycle;
% apoyo movil
\fill[gray!35] (7.4,-1.1) rectangle (8.6,-0.9);
\draw[line width=1.1pt] (7.4,-0.9)--(8.6,-0.9);
\path[fill=gray!30,draw=black,line width=1.1pt,line join=round] (8,-0.4)--(7.7,-0.72)--(8.3,-0.72)--cycle;
\draw[fill=gray!30,line width=0.9pt] (7.85,-0.81) circle (0.09) (8.15,-0.81) circle (0.09);
% cotas
\draw[gray!70,line width=0.6pt] (-1.2,0.4)--(0,0.4) (-1.2,-0.4)--(0,-0.4);
\draw[<->,blue!70!black,thick] (-1.0,-0.4)--(-1.0,0.4) node[midway,left]{$h$};
\draw[<->,blue!70!black,thick] (4,-0.8)--(4,0.8) node[midway,right,xshift=2pt]{$2h$};
\draw[gray!70,line width=0.6pt,dotted] (0,-1.3)--(0,-2.2) (8,-1.3)--(8,-2.2);
\draw[<->,blue!70!black,thick] (0,-2.1)--(8,-2.1) node[midway,above]{$L$};
\end{tikzpicture}
</script>

Figura 1: Enunciado del Problema 1: viga simplemente apoyada de sección rectangular con altura $h$ en los apoyos y $2h$ en el centro del claro, cargada solo por su peso propio.

**Paso 1: lectura del problema y estrategia.** El peso propio es una carga que actúa sobre todo el volumen de la viga y que depende de la sección, de modo que no es uniforme. Se pide el esfuerzo normal máximo y la sección donde ocurre. El procedimiento es: (i) escribir cómo varían la altura, el área y la inercia con $x$; (ii) calcular el peso total y las reacciones; (iii) cortar la viga en una sección $x$ y reemplazar el peso del tramo por su resultante en el centro de gravedad; (iv) obtener $V_x$ y $M_x$ por equilibrio; (v) calcular $\sigma_x=M_xc/I_x$ y normalizarlo; y (vi) derivar para hallar el máximo. Como la sección crece hacia el centro, el momento máximo (en el centro) no tiene por qué coincidir con el esfuerzo máximo.

**Paso 2: variación de la sección.** Se coloca el origen en el apoyo izquierdo, con $x$ hacia la derecha y $\alpha=x/L$. Por simetría se analiza el tramo $0\le x\le L/2$ y las secciones se cortan sobre el tramo izquierdo, de longitud $x$ (Fig. 2). La altura crece linealmente de $h$ en $x=0$ a $2h$ en $x=L/2$:

$$
h_x=h+\frac{2h-h}{L/2}\,x=h(1+2\alpha),\qquad A_x=b\,h(1+2\alpha) \tag{1}
$$

$$
I_x=\frac{b\,h_x^3}{12}=\frac{b\,h^3}{12}(1+2\alpha)^3,\qquad S_x=\frac{I_x}{h_x/2}=\frac{b\,h^2}{6}(1+2\alpha)^2 \tag{2}
$$

Comprobación: en $x=0$ da $h$ y en $x=L/2$ da $2h$. La inercia tiene exponente 3 y el módulo resistente exponente 2, porque la sección es rectangular.

**Paso 3: peso total y reacciones.** La cara frontal de la viga está formada por dos trapecios de bases $h$ y $2h$ y altura (en $x$) $L/2$; su área es $2\cdot\frac{1}{2}(h+2h)\frac{L}{2}=\frac{3}{2}hL$. El peso total es el peso específico por el volumen, $\gamma\,b\cdot\frac{3}{2}hL$:

$$
W=\frac{3}{2}\,\gamma\,b\,h\,L,\qquad R_A=R_B=\frac{W}{2}=\frac{3}{4}\,\gamma\,b\,h\,L \tag{3}
$$

El centro de gravedad de la viga completa está en $x=L/2$ por simetría, y por eso las dos reacciones son iguales (Fig. 2a). Equivalentemente, el peso por unidad de longitud es $q(x)=\gamma A_x=\gamma bh(1+2\alpha)$, trapezoidal; esa expresión sirve para comprobar los pesos de los tramos.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[font=\small\bfseries,anchor=west] at (-1.2,2.5){(a) Viga sim\'etrica y corte en $x$};
\path[fill=cyan!15,draw=black,line width=1.2pt,line join=round]
  (0,0.4)--(4,0.8)--(8,0.4)--(8.55,0.8)--(4.55,1.2)--(0.55,0.8)--cycle;
\path[fill=cyan!25,draw=black,line width=1.2pt,line join=round]
  (8,0.4)--(8,-0.4)--(8.55,0)--(8.55,0.8)--cycle;
\path[fill=cyan!20,draw=black,line width=1.2pt,line join=round]
  (0,0.4)--(4,0.8)--(8,0.4)--(8,-0.4)--(4,-0.8)--(0,-0.4)--cycle;
% apoyos
\fill[gray!35] (-0.6,-1.1) rectangle (0.6,-0.9);
\draw[line width=1.1pt] (-0.6,-0.9)--(0.6,-0.9);
\path[fill=gray!30,draw=black,line width=1.1pt,line join=round] (0,-0.4)--(-0.3,-0.9)--(0.3,-0.9)--cycle;
\fill[gray!35] (7.4,-1.1) rectangle (8.6,-0.9);
\draw[line width=1.1pt] (7.4,-0.9)--(8.6,-0.9);
\path[fill=gray!30,draw=black,line width=1.1pt,line join=round] (8,-0.4)--(7.7,-0.72)--(8.3,-0.72)--cycle;
\draw[fill=gray!30,line width=0.9pt] (7.85,-0.81) circle (0.09) (8.15,-0.81) circle (0.09);
% fuerzas
\fill[red!75!black] (4.275,0.2) circle (0.08);
\draw[->,red!75!black,very thick] (4.275,0.2)--(4.275,-2.1);
\node[red!75!black,font=\small,anchor=west] at (4.35,-1.7){$W=\frac{3}{2}\gamma bhL$};
\draw[green!50!black,dashed,thick] (2.5,0.65)--(2.5,-0.65)--(3.05,-0.25)--(3.05,1.05)--cycle;
\node[green!50!black,font=\small,anchor=east] at (2.4,-1.05){secci\'on $x$-$x$};
\draw[->,red!75!black,very thick] (0.275,-2.6)--(0.275,-1.2);
\node[font=\small] at (0.275,-2.9){$R_A=\frac{3}{4}\gamma bhL$};
\draw[->,red!75!black,very thick] (8.275,-2.6)--(8.275,-1.2);
\node[font=\small] at (8.275,-2.9){$R_B=\frac{3}{4}\gamma bhL$};
\draw[gray!70,line width=0.6pt,dotted] (2.775,-0.7)--(2.775,-3.65) (4.275,-2.2)--(4.275,-4.15) (0.275,-3.2)--(0.275,-4.65) (8.275,-3.2)--(8.275,-4.65);
\draw[<->,green!50!black,thick] (0.275,-3.55)--(2.775,-3.55) node[midway,below]{$x$};
\draw[<->,blue!70!black,thick] (0.275,-4.05)--(4.275,-4.05) node[midway,below]{$L/2$};
\draw[<->,blue!70!black,thick] (0.275,-4.55)--(8.275,-4.55) node[midway,below]{$L$};

\begin{scope}[yshift=-7.9cm]
\node[font=\small\bfseries,anchor=west] at (-1.2,2.2){(b) Tramo izquierdo en equilibrio};
\path[fill=cyan!15,draw=black,line width=1.2pt,line join=round]
  (0,0.4)--(2.5,0.65)--(3.05,1.05)--(0.55,0.8)--cycle;
\path[fill=cyan!25,draw=black,line width=1.2pt,line join=round]
  (2.5,0.65)--(2.5,-0.65)--(3.05,-0.25)--(3.05,1.05)--cycle;
\path[fill=cyan!20,draw=black,line width=1.2pt,line join=round]
  (0,0.4)--(2.5,0.65)--(2.5,-0.65)--(0,-0.4)--cycle;
\fill[red!75!black] (1.624,0.2) circle (0.08);
\draw[->,red!75!black,very thick] (1.624,0.2)--(1.624,-1.55);
\node[red!75!black,font=\small,anchor=west] at (1.7,-1.25){$W_x$};
\draw[->,red!75!black,very thick] (0.275,-1.9)--(0.275,-0.5);
\node[font=\small] at (0.275,-2.2){$R_A$};
\draw[green!50!black,thick] (2.5,0.7)--(2.5,-0.7);
\draw[->,red!75!black,very thick] (3.4,0.6)--(3.4,-0.5);
\node[right,font=\small] at (3.45,-0.35){$V_x$};
\draw[->,red!75!black,very thick] (4.0,-0.4) arc[start angle=-80,end angle=100,radius=0.5];
\node[font=\small,red!75!black] at (4.9,0.05){$M_x$};
\draw[gray!70,line width=0.6pt,dotted] (1.624,-1.6)--(1.624,-2.55) (2.775,-0.8)--(2.775,-3.1) (0.275,-2.45)--(0.275,-3.1);
\draw[<->,red!75!black,thick] (1.624,-2.45)--(2.775,-2.45) node[midway,above]{$d_x$};
\draw[<->,green!50!black,thick] (0.275,-3.0)--(2.775,-3.0) node[midway,below]{$x$};
\end{scope}

\begin{scope}[xshift=7.6cm,yshift=-7.8cm]
\node[font=\small\bfseries] at (0,1.55){(c) Secci\'on $x$-$x$};
\draw[fill=green!12,draw=green!50!black,line width=1.2pt] (-0.3,-0.65) rectangle (0.3,0.65);
\draw[<->,blue!70!black,thick] (0.6,-0.65)--(0.6,0.65) node[midway,right,font=\small]{$h_x$};
\draw[<->,blue!70!black,thick] (-0.3,-0.9)--(0.3,-0.9) node[midway,below,font=\small]{$b$};
\node[font=\scriptsize,gray] at (0,-1.55){$h_x=h\,(1+2x/L)$};
\end{scope}
\end{tikzpicture}
</script>

Figura 2: Problema 1: (a) viga, coordenadas, peso total $W$ en su centro de gravedad y corte en la sección $x$; (b) tramo izquierdo en equilibrio, con su peso $W_x$ en el centro de gravedad del tramo, la reacción $R_A$ y las fuerzas internas $V_x$ y $M_x$; (c) sección transversal $x$–$x$.

**Paso 4: peso del tramo izquierdo y cálculo de su centro de gravedad.** El centro de gravedad es el punto por donde pasa la resultante del peso. Como el material es homogéneo y el ancho es constante, su posición a lo largo de $x$ coincide con la del centroide del área de la cara frontal, y se calcula igualando el momento de la resultante con la suma de los momentos de los pesos elementales $dW=q(\xi)\,d\xi$ respecto al apoyo izquierdo:

$$
W_x\,x_c=\int_0^x\xi\,q(\xi)\,d\xi,\qquad x_c=\frac{\int_0^x\xi\,q(\xi)\,d\xi}{\int_0^x q(\xi)\,d\xi},\qquad q(\xi)=\gamma bh\left(1+\frac{2\xi}{L}\right) \tag{4}
$$

Las dos integrales son

$$
W_x=\int_0^x\gamma bh\left(1+\frac{2\xi}{L}\right)d\xi=\gamma bh\left(x+\frac{x^2}{L}\right),\qquad \int_0^x\xi\,q\,d\xi=\gamma bh\left(\frac{x^2}{2}+\frac{2x^3}{3L}\right) \tag{5}
$$

y por tanto

$$
W_x=\gamma\,b\,h\,L\,\alpha(1+\alpha),\qquad x_c=\frac{\frac{x^2}{2}+\frac{2x^3}{3L}}{x+\frac{x^2}{L}}=\frac{x(3L+4x)}{6(L+x)} \tag{6}
$$

*Comprobación por figuras simples.* La cara frontal del tramo es un trapecio de bases $h$ y $h_x$, que se descompone en un rectángulo y un triángulo; el centroide de cada parte es conocido (el del rectángulo está a la mitad de su base y el del triángulo a dos tercios de su base medidos desde el vértice):

| Parte | Área | Centroide | Peso |
| ----- | ----- | ----- | ----- |
| Rectángulo $h\times x$ | $h\,x$ | $x/2$ | $\gamma bh\,x$ |
| Triángulo (base $x$, altura $2h\alpha$) | $\tfrac{1}{2}\,x\cdot 2h\alpha=h\,x^2/L$ | $2x/3$ | $\gamma bh\,x^2/L$ |

El triángulo tiene su vértice (altura nula) en el apoyo y su altura máxima en el corte. Combinando: $x_c=\dfrac{\frac{x}{2}\cdot hx+\frac{2x}{3}\cdot\frac{hx^2}{L}}{hx+hx^2/L}=\dfrac{x(3L+4x)}{6(L+x)}$, igual que con las integrales. Para la viga completa, la simetría respecto a $x=L/2$ da $x_c=L/2$, y la integral $\int_0^L\xi\,q\,d\xi\big/W$ lo confirma.

El brazo de $W_x$ respecto a la sección es la distancia entre su línea de acción y el corte:

$$
d_x=x-x_c=\frac{x(3L+2x)}{6(L+x)}=\frac{L\,\alpha(3+2\alpha)}{6(1+\alpha)} \tag{7}
$$

Comprobación: para $x\to 0$, $x_c\to x/2$ (el tramo es casi un rectángulo) y $d_x\to x/2$; en $x=L/2$ el tramo es la mitad de la viga y $W_x=\frac{3}{4}\gamma bhL=W/2$.

**Paso 5: fuerzas internas, por el método de las secciones.** Se corta en $x$ y se estudia el tramo izquierdo (Fig. 2b), con $R_A$ hacia arriba, $W_x$ hacia abajo y, en la cara cortada, $V_x$ y $M_x$. El equilibrio de fuerzas verticales y de momentos respecto al centro de la sección da

$$
V_x=R_A-W_x,\qquad M_x=R_A\,x-W_x\,d_x \tag{8}
$$

Sustituyendo (6):

$$
V_x=\gamma bhL\left(\frac{3}{4}-\alpha-\alpha^2\right) \tag{9}
$$

$$
M_x=\frac{3}{4}\gamma bhL\cdot L\alpha-\gamma bhL\,\alpha(1+\alpha)\cdot\frac{L\alpha(3+2\alpha)}{6(1+\alpha)}=\gamma\,b\,h\,L^2\left(\frac{3}{4}\alpha-\frac{\alpha^2}{2}-\frac{\alpha^3}{3}\right),\qquad 0\le\alpha\le\frac{1}{2} \tag{10}
$$

En $M_x$ el factor $(1+\alpha)$ se simplifica y $\alpha^2(3+2\alpha)/6=\alpha^2/2+\alpha^3/3$.

*Comprobaciones.* (1) $M(0)=0$ en el apoyo. (2) $dM/dx=V$: la derivada del paréntesis de $M_x$ es $\frac{3}{4}-\alpha-\alpha^2$, igual al de $V_x$. (3) $V=0$ cuando $\alpha^2+\alpha-\frac{3}{4}=0$, es decir, $\alpha=\frac{1}{2}$ (la otra raíz es negativa); por eso $M$ es máximo en el centro, con $M(L/2)=\frac{5}{24}\gamma bhL^2$. (4) Cálculo independiente: $R_A\,L/2$ menos el momento del peso de media viga respecto al centro ($\gamma bhL^2/6$) da $(\frac{3}{8}-\frac{1}{6})\gamma bhL^2=\frac{5}{24}\gamma bhL^2$. (5) La integración numérica de $q(x)$ reproduce la fórmula.

**Paso 6: esfuerzo normal y normalización.** Con $c=h_x/2$ e $I_x$ de (1)–(2), $\sigma_x=M_xc/I_x=M_x/S_x$:

$$
\sigma_x=\frac{6\,M_x}{b\,h_x^2}=\frac{6\gamma L^2}{h}\cdot\frac{\frac{3}{4}\alpha-\frac{\alpha^2}{2}-\frac{\alpha^3}{3}}{(1+2\alpha)^2} \tag{11}
$$

Se normaliza dividiendo entre la constante $6\gamma L^2/h$, que agrupa todo lo que no depende de $\alpha$:

$$
\sigma'(\alpha)=\frac{\sigma_x}{6\gamma L^2/h}=\frac{\frac{3}{4}\alpha-\frac{\alpha^2}{2}-\frac{\alpha^3}{3}}{(1+2\alpha)^2}=\frac{9\alpha-6\alpha^2-4\alpha^3}{12\,(1+2\alpha)^2} \tag{12}
$$

El numerador crece como $\alpha$ cerca del apoyo y el denominador como $(1+2\alpha)^2$: el momento crece más despacio que el módulo resistente, y eso anticipa un máximo interior. La Tabla 1 y la Fig. 3 muestran el perfil.

**Tabla 1:** Problema 1: perfil de esfuerzos por peso propio

| $\alpha$ | 0 | 0,10 | 0,20 | 0,25 | **0,2665** | 0,30 | 0,40 | 0,50 |
| ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- |
| $M/(\gamma bhL^2)$ | 0 | 0,0697 | 0,1273 | 0,1510 | 0,1581 | 0,1710 | 0,1987 | 0,2083 |
| $\sigma'$ | 0 | 0,0484 | 0,0650 | 0,0671 | **0,0673** | 0,0668 | 0,0613 | 0,0521 |
| $\sigma h/(\gamma L^2)$ | 0 | 0,2903 | 0,3898 | 0,4028 | **0,4035** | 0,4008 | 0,3679 | 0,3125 |

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\draw[->] (0,0)--(9.5,0) node[right,font=\small]{$\alpha=x/L$};
\draw[->] (0,0)--(0,4.7) node[above,font=\small]{$\sigma'=\sigma/(6\gamma L^2/h)$};
\foreach \x/\lbl in {0/0{,}0, 1.8/0{,}2, 3.6/0{,}4, 5.4/0{,}6, 7.2/0{,}8, 9.0/1{,}0}{
  \draw (\x,0.08)--(\x,-0.08) node[below,font=\scriptsize]{\lbl};
}
\foreach \y/\lbl in {0/0{,}00, 1.1/0{,}02, 2.2/0{,}04, 3.3/0{,}06, 4.4/0{,}08}{
  \draw (0.08,\y)--(-0.08,\y) node[left,font=\scriptsize]{\lbl};
}
\draw[blue!60!black,very thick] plot[smooth] coordinates {
  (0,0) (0.45,1.636) (0.90,2.661) (1.35,3.265) (1.80,3.573) (2.25,3.692) (2.3988,3.6990) (2.70,3.674) (3.15,3.558) (3.60,3.373) (4.05,3.137) (4.50,2.8646)
};
\draw[blue!60!black,very thick] plot[smooth] coordinates {
  (4.50,2.8646) (4.95,3.137) (5.40,3.373) (5.85,3.558) (6.30,3.674) (6.6012,3.6990) (6.75,3.692) (7.20,3.573) (7.65,3.265) (8.10,2.661) (8.55,1.636) (9.0,0)
};
\draw[green!50!black,dotted,thick] (4.5,0)--(4.5,2.8646);
\fill[green!50!black] (4.5,2.8646) circle (0.07);
\draw[red!75!black,dotted,thick] (2.3988,0)--(2.3988,3.6990)--(6.6012,3.6990)--(6.6012,0);
\fill[red!75!black] (2.3988,3.6990) circle (0.08) (6.6012,3.6990) circle (0.08);
\node[red!75!black,font=\scriptsize,anchor=south] at (2.3,3.88){m\'ax: $\alpha^*=0{,}2665$};
\node[red!75!black,font=\scriptsize,anchor=south] at (6.7,3.88){m\'ax: $\alpha=0{,}7335$};
\node[green!50!black,font=\scriptsize,anchor=north] at (4.5,2.4){centro ($M_{\max}$)};
\end{tikzpicture}
</script>

Figura 3: Problema 1: perfil simétrico de esfuerzos por peso propio. Las secciones críticas están en $\alpha=0{,}2665$ y $\alpha=0{,}7335$, no en el centro, donde el momento flector es máximo.

**Paso 7: sección crítica.** Se deriva $\sigma'=N/D$ con $N=9\alpha-6\alpha^2-4\alpha^3$ y $D=12(1+2\alpha)^2$, de modo que $N'=9-12\alpha-12\alpha^2$ y $D'=48(1+2\alpha)$. Por la regla del cociente:

$$
\frac{d\sigma'}{d\alpha}=\frac{N'D-ND'}{D^2}=\frac{12(1+2\alpha)\left[N'(1+2\alpha)-4N\right]}{144\,(1+2\alpha)^4}=\frac{N'(1+2\alpha)-4N}{12\,(1+2\alpha)^3} \tag{13}
$$

El numerador se simplifica así:

$$
\begin{aligned}
N'(1+2\alpha)&=(9-12\alpha-12\alpha^2)(1+2\alpha)=9+6\alpha-36\alpha^2-24\alpha^3,\\
4N&=36\alpha-24\alpha^2-16\alpha^3,\\
N'(1+2\alpha)-4N&=9-30\alpha-12\alpha^2-8\alpha^3.
\end{aligned} \tag{14}
$$

Entonces

$$
\frac{d\sigma'}{d\alpha}=\frac{9-30\alpha-12\alpha^2-8\alpha^3}{12\,(1+2\alpha)^3}=0\ \Rightarrow\ 8\alpha^3+12\alpha^2+30\alpha-9=0 \tag{15}
$$

Con $\alpha=t-\frac{1}{2}$ se elimina el término cuadrático: $8(t-\frac{1}{2})^3=8t^3-12t^2+6t-1$, $12(t-\frac{1}{2})^2=12t^2-12t+3$ y $30(t-\frac{1}{2})=30t-15$; sumando y restando 9 queda $8t^3+24t-22=0$, es decir, $t^3+3t-\frac{11}{4}=0$. Por Cardano, con $p=3$ y $q=-\frac{11}{4}$, $\sqrt{q^2/4+p^3/27}=\sqrt{\frac{121}{64}+1}=\frac{\sqrt{185}}{8}$:

$$
\alpha^*=\sqrt[3]{\frac{11+\sqrt{185}}{8}}+\sqrt[3]{\frac{11-\sqrt{185}}{8}}-\frac{1}{2}=1{,}45419-0{,}68765-0{,}5\approx 0{,}26653 \tag{16}
$$

La derivada es positiva para $\alpha<\alpha^*$ (en $\alpha=0{,}1$ vale $9-3-0{,}12-0{,}008>0$) y negativa para $\alpha>\alpha^*$ (en $\alpha=0{,}5$ vale $9-15-3-1=-10$); por tanto es un máximo. Por simetría hay dos secciones críticas:

$$
x_1=\alpha^*L\approx 0{,}2665\,L,\qquad x_2=L-x_1\approx 0{,}7335\,L \tag{17}
$$

**Paso 8: valor del esfuerzo máximo y comparaciones.**

$$
\sigma'(\alpha^*)=\frac{9\alpha^*-6\alpha^{*2}-4\alpha^{*3}}{12(1+2\alpha^*)^2}\approx 0{,}06725,\qquad \sigma_{\max}=\frac{6\gamma L^2}{h}\cdot 0{,}06725\approx 0{,}4035\,\frac{\gamma L^2}{h}=0{,}4035\,\frac{\rho gL^2}{h} \tag{18}
$$

La fibra más tensionada es la inferior; la superior trabaja a compresión con el mismo valor. Comparaciones:

* En el centro del claro el esfuerzo es $\frac{6\gamma L^2}{h}\cdot\frac{5}{96}=0{,}3125\,\gamma L^2/h$ (con $\sigma'(1/2)=\frac{5/24}{4}=\frac{5}{96}$); el máximo es $0{,}4035/0{,}3125\approx 1{,}29$ veces ese valor.
* Una viga prismática de altura constante $2h$ pesa $2\gamma bh$ por unidad de longitud, tiene $M=\gamma bhL^2/4$ y $\sigma_{\mathrm{ref}}=\frac{6M}{b(2h)^2}=\frac{3}{8}\gamma L^2/h$; entonces $\sigma_{\max}/\sigma_{\mathrm{ref}}\approx 1{,}08$.
* Dimensiones: $\gamma[\mathrm{N/m^3}]\,L^2[\mathrm{m^2}]/h[\mathrm{m}]=\mathrm{N/m^2}$.

**Paso 9: interpretación física.** Cerca de los apoyos el momento es pequeño y la sección también; hacia el centro el momento sigue creciendo, pero la altura crece de $h$ a $2h$ y el módulo resistente se multiplica por cuatro, mientras que el momento solo aumenta de $0{,}158$ a $0{,}208\,\gamma bhL^2$ entre $\alpha^*$ y el centro. Por eso el cociente $M/S$ alcanza su máximo antes del centro.

**Resultados del Problema 1**

* *Secciones críticas:* $x=\alpha^*L\approx 0{,}2665\,L$ y $x=0{,}7335\,L$ (no en el centro).
* *Esfuerzo normal máximo:* $\sigma_{\max}\approx 0{,}4035\,\gamma L^2/h$ (1,29 veces el del centro; 1,08 veces el de la viga prismática de altura $2h$).
* *Momento máximo:* $\frac{5}{24}\gamma bhL^2$ en $x=L/2$, que no coincide con la sección crítica.
* *Reacciones:* $R_A=R_B=\frac{3}{4}\gamma bhL$; peso total $W=\frac{3}{2}\gamma bhL$.

---

### Problema 2: voladizo de sección triangular con peso propio

*Enunciado.* Determine las deflexiones de los extremos libres de las vigas debido a su peso propio. Se supone que el peso de las vigas $Q$, $t$, $E$ e $I_{\max}$ son conocidos.

*Datos y supuestos.* Voladizo de espesor $t$ constante (perpendicular al plano del dibujo) y cara frontal triangular: altura $h$ en el empotramiento, que decrece linealmente a cero en el extremo libre. La sección es rectangular de $t\times h_x$. El material es homogéneo (peso específico $\gamma$) y la única carga es el peso propio, que se representa por su resultante, una fuerza puntual aplicada en el centro de gravedad. $I_{\max}=th^3/12$ es la inercia en el empotramiento. Se pide la deflexión del extremo libre.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[font=\scriptsize,gray] at (4,2.55){espesor $t$ constante; cara frontal triangular de altura $h$ en el empotramiento};
% empotramiento
\path[fill=gray!24,draw=black,line width=1.2pt,line join=round] (0,-1.3)--(0,1.3)--(0.55,1.7)--(0.55,-0.9)--cycle;
\path[fill=gray!20,draw=black,line width=1.2pt,line join=round] (-0.55,1.3)--(0,1.3)--(0.55,1.7)--(0,1.7)--cycle;
\path[fill=gray!30,draw=black,line width=1.2pt] (-0.55,-1.3) rectangle (0,1.3);
% viga
\path[fill=cyan!15,draw=black,line width=1.2pt,line join=round] (0,1)--(8,0)--(8.55,0.4)--(0.55,1.4)--cycle;
\path[fill=cyan!20,draw=black,line width=1.2pt,line join=round] (0,1)--(8,0)--(0,-1)--cycle;
% cotas
\draw[gray!70,line width=0.6pt] (-1.7,1)--(-0.6,1) (-1.7,-1)--(-0.6,-1);
\draw[<->,blue!70!black,thick] (-1.5,-1)--(-1.5,1) node[midway,left]{$h$};
\draw[<->,blue!70!black,thick] (8.25,-0.25)--(8.8,0.15) node[midway,right]{$t$};
\draw[gray!70,line width=0.6pt,dotted] (0,-1.5)--(0,-2.15) (8,-0.3)--(8,-2.15);
\draw[<->,blue!70!black,thick] (0,-2.05)--(8,-2.05) node[midway,above]{$L$};
\end{tikzpicture}
</script>

Figura 4: Enunciado del Problema 2: voladizo de espesor $t$ constante con cara frontal triangular, de altura $h$ en el empotramiento y cero en el extremo libre, cargado por su peso propio.

**Paso 1: lectura del problema y estrategia.** Se pide la deflexión del extremo libre de un voladizo cuya carga es su propio peso. El procedimiento es: (i) escribir la variación de la sección y de la inercia; (ii) calcular el peso total y el peso de un tramo libre, con su centro de gravedad; (iii) obtener $V_x$ y $M_x$ por equilibrio del tramo libre; (iv) dividir $M_x$ entre $EI_x$ y (v) integrar el giro y la deflexión. Se corta en $x$ y se estudia el tramo libre, de longitud $L-x$, sin necesidad de calcular las reacciones del empotramiento.

**Paso 2: variación de la sección.** Origen en el empotramiento, $x$ hacia el extremo libre y $\alpha=x/L$:

$$
h_x=h(1-\alpha),\qquad A_x=t\,h(1-\alpha),\qquad I_x=\frac{t\,h_x^3}{12}=I_{\max}(1-\alpha)^3 \tag{19}
$$

Comprobación: en $x=0$ da $h$ y en $x=L$ da 0. El exponente de $I$ es 3 (sección rectangular de espesor constante).

**Paso 3: peso total.** La cara frontal es un triángulo de base $h$ y altura $L$, con área $hL/2$; el volumen es $t\,hL/2$ y el peso total es

$$
Q=\gamma\,t\,\frac{hL}{2}\ \Rightarrow\ \gamma\,t\,h=\frac{2Q}{L} \tag{20}
$$

Esta relación permite expresar todos los pesos en función de $Q$, que es el dato. El centro de gravedad de la viga completa está a $x=L/3$ del empotramiento (centroide de un triángulo: a un tercio de la altura medida desde la base).

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[font=\small\bfseries,anchor=west] at (-1.6,3.5){(a) Viga y sistema de coordenadas};
% empotramiento
\path[fill=gray!24,draw=black,line width=1.2pt,line join=round] (0,-1.3)--(0,1.3)--(0.55,1.7)--(0.55,-0.9)--cycle;
\path[fill=gray!20,draw=black,line width=1.2pt,line join=round] (-0.55,1.3)--(0,1.3)--(0.55,1.7)--(0,1.7)--cycle;
\path[fill=gray!30,draw=black,line width=1.2pt] (-0.55,-1.3) rectangle (0,1.3);
% viga
\path[fill=cyan!15,draw=black,line width=1.2pt,line join=round] (0,1)--(8,0)--(8.55,0.4)--(0.55,1.4)--cycle;
\path[fill=cyan!20,draw=black,line width=1.2pt,line join=round] (0,1)--(8,0)--(0,-1)--cycle;
% fuerzas y cortes
\fill[red!75!black] (2.942,0.2) circle (0.08);
\draw[->,red!75!black,very thick] (2.942,0.2)--(2.942,-1.9);
\node[red!75!black,font=\small,anchor=west] at (3.02,-1.55){$Q$};
\draw[green!50!black,dashed,thick] (4,0.5)--(4,-0.5)--(4.55,-0.1)--(4.55,0.9)--cycle;
\node[green!50!black,font=\small,anchor=north west] at (4.15,-0.6){secci\'on $x$-$x$};
\draw[gray!70,line width=0.6pt,dotted] (0,1.4)--(0,2.9) (4,1.1)--(4,2.9) (8.55,0.4)--(8.55,2.9);
\draw[<->,green!50!black,thick] (0,2.75)--(4,2.75) node[midway,above]{$x$};
\draw[<->,blue!70!black,thick] (4,2.75)--(8.55,2.75) node[midway,above]{$L-x$};
\draw[<->,blue!70!black,thick] (-1.5,-1)--(-1.5,1) node[midway,left]{$h$};
\draw[gray!70,line width=0.6pt] (-1.7,1)--(-0.6,1) (-1.7,-1)--(-0.6,-1);
\draw[gray!70,line width=0.6pt,dotted] (0,-1.5)--(0,-2.55) (8,-0.3)--(8,-2.55) (2.942,-2.0)--(2.942,-2.55);
\draw[<->,blue!70!black,thick] (0,-2.45)--(8,-2.45) node[midway,above]{$L$};

\begin{scope}[yshift=-5.9cm]
\node[font=\small\bfseries,anchor=west] at (-1.6,2.2){(b) Tramo libre en equilibrio};
\path[fill=cyan!15,draw=black,line width=1.2pt,line join=round] (0,0.5)--(4,0)--(4.55,0.4)--(0.55,0.9)--cycle;
\path[fill=cyan!20,draw=black,line width=1.2pt,line join=round] (0,0.5)--(4,0)--(0,-0.5)--cycle;
\fill[red!75!black] (1.608,0.2) circle (0.08);
\draw[->,red!75!black,very thick] (1.608,0.2)--(1.608,-1.4);
\node[red!75!black,font=\small,anchor=west] at (1.69,-1.1){$W_x$};
\draw[green!50!black,thick] (0,0.7)--(0,-0.7);
\draw[->,red!75!black,very thick] (-0.45,-0.9)--(-0.45,0.45);
\node[left,font=\small] at (-0.5,0.25){$V_x$};
\draw[->,red!75!black,very thick] (-1.2,0.75) arc[start angle=100,end angle=265,radius=0.85];
\node[font=\small,red!75!black] at (-1.95,0){$M_x$};
\draw[gray!70,line width=0.6pt,dotted] (0.275,-0.8)--(0.275,-2.3) (1.608,-1.45)--(1.608,-2.3) (4.275,-0.3)--(4.275,-2.3);
\draw[<->,red!75!black,thick] (0.275,-1.75)--(1.608,-1.75) node[midway,above]{$\frac{L-x}{3}$};
\draw[<->,blue!70!black,thick] (0.275,-2.25)--(4.275,-2.25) node[midway,below]{$L-x$};
\end{scope}

\begin{scope}[xshift=7.4cm,yshift=-5.6cm]
\node[font=\small\bfseries] at (0,1.55){(c) Secci\'on $x$-$x$};
\draw[fill=green!12,draw=green!50!black,line width=1.2pt] (-0.35,-0.5) rectangle (0.35,0.5);
\draw[<->,blue!70!black,thick] (0.65,-0.5)--(0.65,0.5) node[midway,right,font=\small]{$h_x$};
\draw[<->,blue!70!black,thick] (-0.35,-0.75)--(0.35,-0.75) node[midway,below,font=\small]{$t$};
\node[font=\scriptsize,gray] at (0,-1.4){$h_x=h\,(1-x/L)$};
\end{scope}
\end{tikzpicture}
</script>

Figura 5: Problema 2: (a) viga, coordenadas, peso total $Q$ en su centro de gravedad y corte en la sección $x$; (b) tramo libre en equilibrio, con su peso $W_x$ aplicado en el centro de gravedad del tramo, a $(L-x)/3$ de la sección, y las fuerzas internas $V_x$ y $M_x$; (c) sección rectangular $x$–$x$.

**Paso 4: peso del tramo libre y su centro de gravedad.** El tramo libre $[x,L]$ tiene también una cara frontal triangular, de base $h_x=h(1-\alpha)$ en el corte y altura $L-x=L(1-\alpha)$. Su área es $\frac{1}{2}h(1-\alpha)\cdot L(1-\alpha)=\frac{1}{2}hL(1-\alpha)^2$, y su peso es

$$
W_x=\gamma\,t\,\frac{hL}{2}(1-\alpha)^2=Q\,(1-\alpha)^2 \tag{21}
$$

ya que $\gamma t\,hL/2=Q$. Es una cuña semejante a la viga completa, con escala $(1-\alpha)$ en las dos dimensiones, por eso su peso es $Q(1-\alpha)^2$. El centro de gravedad se halla con $\bar{z}=\int z\,dW\big/W_x$, donde $z$ se mide desde la cara cortada hacia el extremo libre. Con $H=L-x$, a la distancia $z$ del corte la altura de la cara frontal es $h_x(1-z/H)$, de modo que $dW=\gamma t\,h_x\,(1-z/H)\,dz$ y

$$
\bar{z}=\frac{\int_0^Hz\,(1-z/H)\,dz}{\int_0^H(1-z/H)\,dz}=\frac{H^2/2-H^2/3}{H/2}=\frac{H}{3} \tag{22}
$$

Es decir, el centro de gravedad de un triángulo está a un tercio de su altura medida desde la base, y la base es la cara cortada. Para la viga completa, con $H=L$, queda a $L/3$ del empotramiento. Por tanto el peso $W_x$ actúa a la distancia

$$
d_x=\frac{L-x}{3}=\frac{L(1-\alpha)}{3} \tag{23}
$$

de la sección (Fig. 5b).

**Paso 5: fuerzas internas, por el método de las secciones.** Equilibrio del tramo libre: la fuerza vertical en el corte equilibra el peso, y el momento equilibra el momento del peso respecto a la sección,

$$
V_x=W_x=Q(1-\alpha)^2,\qquad M_x=W_x\,d_x=Q(1-\alpha)^2\cdot\frac{L(1-\alpha)}{3}=\frac{Q\,L}{3}(1-\alpha)^3,\qquad M_{\max}=\frac{QL}{3} \tag{24}
$$

El momento máximo está en el empotramiento ($\alpha=0$).

*Comprobaciones.* (1) Por integración directa: la carga es $q(x)=\gamma A_x=\frac{2Q}{L}(1-\alpha)$, y $M_x=\int_x^Lq(\xi)(\xi-x)\,d\xi=\frac{2Q}{L^2}\cdot\frac{(L-x)^3}{6}=\frac{QL}{3}(1-\alpha)^3$, el mismo resultado. (2) $dM/dx=-Q(1-\alpha)^2=-V_x$, el signo esperado al medir $x$ desde el empotramiento. (3) En el empotramiento, $M_{\max}/Q=L/3$ es la distancia del centro de gravedad de la viga completa al empotramiento.

**Paso 6: curvatura: el punto clave del problema.** Con $I_x$ de (19):

$$
\frac{M_x}{E\,I_x}=\frac{\dfrac{QL}{3}(1-\alpha)^3}{E\,I_{\max}(1-\alpha)^3}=\frac{Q\,L}{3\,E\,I_{\max}}=\kappa_0=\text{constante} \tag{25}
$$

Los factores $(1-\alpha)^3$ se cancelan: el momento y la inercia decrecen con la misma ley cúbica. Es una viga de curvatura constante, y su elástica es un arco de círculo. Esto simplifica las integrales. (Aunque no se pide, el esfuerzo normal también resulta simple: $\sigma_x=6M_x/(t\,h_x^2)=2QL(1-\alpha)/(t\,h^2)$, que decrece linealmente desde el empotramiento.)

**Paso 7: giro del extremo libre.** Con giro nulo en el empotramiento, el giro y la deflexión del extremo libre son (el brazo de cada giro elemental hasta el extremo libre es $L-x$, y no $x$)

$$
\theta=\int_0^L\frac{M}{EI}\,dx,\qquad \delta=\int_0^L(L-x)\,\frac{M}{EI}\,dx \tag{26}
$$

Como la curvatura es constante,

$$
\theta=\kappa_0\int_0^Ldx=\kappa_0L=\frac{Q\,L^2}{3\,E\,I_{\max}}\quad[\mathrm{rad}] \tag{27}
$$

**Paso 8: deflexión del extremo libre.**

$$
\delta=\kappa_0\int_0^L(L-x)\,dx=\kappa_0\,\frac{L^2}{2}=\frac{QL}{3EI_{\max}}\cdot\frac{L^2}{2}=\frac{Q\,L^3}{6\,E\,I_{\max}}\quad[\mathrm{L}] \tag{28}
$$

*Comprobaciones.* (1) Dimensiones: $Q[\mathrm{N}]\,L^3[\mathrm{m^3}]/(E[\mathrm{N/m^2}]\,I[\mathrm{m^4}])$ es una longitud y $\theta$ es adimensional. (2) Con curvatura constante, la elástica cumple $\theta(x)=\kappa_0x$ y $w(x)=\kappa_0x^2/2$; en $x=L$ da $\theta=\kappa_0L$ y $\delta=\kappa_0L^2/2$, lo mismo que arriba. (3) La integración numérica con $L=Q=E=I_{\max}=1$ da $\theta=0{,}3333$ y $\delta=0{,}1667$, que coinciden con $1/3$ y $1/6$.

**Paso 9: comparación con una viga prismática.** Una viga de sección constante $I_{\max}$ con el mismo peso $Q$ repartido uniformemente (carga $Q/L$) tiene $\delta_{\mathrm{ref}}=\dfrac{(Q/L)L^4}{8EI_{\max}}=\dfrac{QL^3}{8EI_{\max}}$ y $\theta_{\mathrm{ref}}=\dfrac{(Q/L)L^3}{6EI_{\max}}=\dfrac{QL^2}{6EI_{\max}}$:

$$
\frac{\delta}{\delta_{\mathrm{ref}}}=\frac{8}{6}=\frac{4}{3}\approx 1{,}33,\qquad \frac{\theta}{\theta_{\mathrm{ref}}}=\frac{6}{3}=2 \tag{29}
$$

La viga triangular pesa lo mismo que la prismática y su inercia máxima está en el empotramiento, pero se deflecta 1,33 veces más y gira el doble porque su rigidez cae muy rápido hacia el extremo libre.

**Resultados del Problema 2**

* *Deflexión del extremo libre:* $\delta=\dfrac{Q\,L^3}{6\,E\,I_{\max}}$.
* *Giro del extremo libre:* $\theta=\dfrac{Q\,L^2}{3\,E\,I_{\max}}$.
* *Curvatura:* constante, $M/EI=\dfrac{Q\,L}{3\,E\,I_{\max}}$; $M_{\max}=\dfrac{QL}{3}$ en el empotramiento; peso del tramo libre $W_x=Q(1-\alpha)^2$ a $(L-x)/3$ de la sección.
* *Razón con la viga prismática:* $\delta/\delta_{\mathrm{ref}}=4/3\approx 1{,}33$ y $\theta/\theta_{\mathrm{ref}}=2$.

---

### Problema 3: voladizo troncocónico con peso propio

*Enunciado.* Determine las deflexiones de los extremos libres de las vigas debido a su peso propio. Se supone que el peso de las vigas $Q$, $t$, $E$ e $I_{\max}$ son conocidos.

*Datos y supuestos.* Voladizo de sección circular maciza, con diámetro $2d$ en el empotramiento y $d$ en el extremo libre, de variación lineal y longitud $L$ (el dibujo la llama $l$). El material es homogéneo (peso específico $\gamma$) y la única carga es el peso propio, que se representa por su resultante, una fuerza puntual aplicada en el centro de gravedad. $I_{\max}=\pi(2d)^4/64=\pi d^4/4$ es la inercia en el empotramiento. El enunciado menciona una «$t$» entre los datos; como el dibujo no tiene otra dimensión que $l$, se interpreta como la longitud $L$. Se pide la deflexión del extremo libre.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[font=\scriptsize,gray] at (3.8,2.3){secci\'on circular: di\'ametro $2d$ en el empotramiento y $d$ en el extremo libre; peso propio $Q$};
\draw[gray!70,line width=0.6pt] (-2.1,1)--(-0.75,1) (-2.1,-1)--(-0.75,-1);
\draw[<->,blue!70!black,thick] (-1.9,-1)--(-1.9,1) node[midway,left]{$2d$};
\draw[gray!70,line width=0.6pt] (8,0.5)--(9.2,0.5) (8,-0.5)--(9.2,-0.5);
\draw[<->,blue!70!black,thick] (9,-0.5)--(9,0.5) node[midway,right]{$d$};
% empotramiento circular
\fill[gray!25] (-0.85,1.35)--(0,1.35)--(0,-1.35)--(-0.85,-1.35)--cycle;
\fill[gray!25] (-0.85,0) ellipse (0.3375cm and 1.35cm);
\draw[line width=1.2pt] (-0.85,1.35)--(0,1.35) (-0.85,-1.35)--(0,-1.35);
\draw[line width=1.2pt] (-0.85,1.35) arc[start angle=90,end angle=270,x radius=0.3375cm,y radius=1.35cm];
\draw[fill=gray!20,line width=1.2pt] (0,0) ellipse (0.3375cm and 1.35cm);
% tronco de cono
\fill[cyan!20] (0,1)--(8,0.5)--(8,-0.5)--(0,-1)--cycle;
\fill[cyan!20] (8,0) ellipse (0.125cm and 0.5cm);
\draw[line width=1.2pt] (0,1)--(8,0.5) (0,-1)--(8,-0.5);
\draw[line width=1.2pt] (0,1) arc[start angle=90,end angle=270,x radius=0.25cm,y radius=1cm];
\draw[line width=1.2pt] (8,0) ellipse (0.125cm and 0.5cm);
% cotas
\draw[gray!70,line width=0.6pt,dotted] (0,-1.45)--(0,-2.15) (8,-0.55)--(8,-2.15);
\draw[<->,blue!70!black,thick] (0,-2.05)--(8,-2.05) node[midway,above]{$L$};
\end{tikzpicture}
</script>

Figura 6: Enunciado del Problema 3: voladizo troncocónico de longitud $L$, con diámetro $2d$ en el empotramiento y $d$ en el extremo libre, cargado por su peso propio.

**Paso 1: lectura del problema y estrategia.** Se pide la deflexión del extremo libre de un cono truncado en voladizo cargado por su peso. El procedimiento es: (i) variación del diámetro, el área y la inercia; (ii) peso total (volumen del tronco de cono) y relación con $\gamma$; (iii) peso del tramo libre y su centro de gravedad con las fórmulas del tronco de cono; (iv) $V_x$ y $M_x$ por equilibrio; (v) curvatura $M_x/EI_x$; y (vi) giro y deflexión por integración con el cambio de variable. Se corta en $x$ y se estudia el tramo libre, de longitud $L-x$, sin reacciones (Fig. 7).

**Paso 2: variación de la sección.** Origen en el empotramiento, $x$ hacia el extremo libre y $\alpha=x/L$. Para simplificar se usa $c=2-\alpha$:

$$
d_x=2d-\frac{d}{L}x=d(2-\alpha)=d\,c,\qquad A_x=\frac{\pi}{4}d^2c^2,\qquad I_x=\frac{\pi}{64}d^4c^4=I_{\max}\,\frac{c^4}{16} \tag{30}
$$

Comprobación: en $x=0$, $c=2$ y da $2d$ e $I_{\max}$; en $x=L$, $c=1$ y da $d$. El exponente de $I$ es 4, porque la sección es circular.

**Paso 3: peso total y centro de gravedad de la viga.** El volumen de un tronco de cono de altura $H$ y diámetros $D_1$ y $D_2$ es $\frac{\pi H}{12}(D_1^2+D_1D_2+D_2^2)$. Con $D_1=2d$, $D_2=d$ y $H=L$:

$$
V=\frac{\pi L}{12}\,d^2(4+2+1)=\frac{7\pi d^2L}{12},\qquad Q=\gamma V=\frac{7\,\gamma\pi d^2L}{12}\ \Rightarrow\ \gamma\,\frac{\pi d^2}{12}=\frac{Q}{7L} \tag{31}
$$

Comprobación por integración: $Q=\gamma\int_0^LA_x\,dx=\gamma\frac{\pi}{4}d^2L\int_0^1(2-\alpha)^2d\alpha=\gamma\frac{\pi}{4}d^2L\cdot\frac{7}{3}$, lo mismo. El centro de gravedad de un cuerpo homogéneo se halla con $\bar{z}=\int z\,dV\big/\int dV$, con $z$ medido a lo largo del eje. Para un tronco de cono de altura $H$, con radio $R$ en la base mayor ($z=0$) y $r$ en la menor ($z=H$), el radio a la distancia $z$ de la base mayor es $\rho(z)=R-kz$ con $k=(R-r)/H$, y $dV=\pi\rho^2dz$. Con el cambio de variable $z=(R-\rho)/k$, $dz=-d\rho/k$, las dos integrales son

$$
\begin{aligned}
\int_0^H\rho^2\,dz&=\frac{1}{k}\int_r^R\rho^2\,d\rho=\frac{R^3-r^3}{3k}=\frac{H}{3}\,(R^2+Rr+r^2),\\
\int_0^Hz\,\rho^2\,dz&=\frac{1}{k^2}\int_r^R(R-\rho)\rho^2\,d\rho=\frac{1}{k^2}\left[\frac{R(R^3-r^3)}{3}-\frac{R^4-r^4}{4}\right]=\frac{H^2}{12}\,(R^2+2Rr+3r^2),
\end{aligned} \tag{32}
$$

donde se usó $R^3-r^3=(R-r)(R^2+Rr+r^2)$, $R^4-r^4=(R-r)(R+r)(R^2+r^2)$ y $R^3+R^2r+Rr^2-3r^3=(R-r)(R^2+2Rr+3r^2)$. El cociente de ambas integrales da la distancia del centro de gravedad a la base mayor:

$$
\bar{z}=\frac{H}{4}\cdot\frac{R^2+2Rr+3r^2}{R^2+Rr+r^2} \tag{33}
$$

Para $r=0$ se reduce al conocido $H/4$ del cono. Para la viga completa, con $R=d$, $r=d/2$ y $H=L$: $\bar{z}=\frac{L}{4}\cdot\frac{1+1+3/4}{1+1/2+1/4}=\frac{11L}{28}\approx 0{,}393\,L$ del empotramiento.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[font=\small\bfseries,anchor=west] at (-2.2,3.4){(a) Viga y sistema de coordenadas};
\draw[gray!70,line width=0.6pt] (-2.1,1)--(-0.75,1) (-2.1,-1)--(-0.75,-1);
\draw[<->,blue!70!black,thick] (-1.9,-1)--(-1.9,1) node[midway,left]{$2d$};
\draw[gray!70,line width=0.6pt] (8,0.5)--(9.2,0.5) (8,-0.5)--(9.2,-0.5);
\draw[<->,blue!70!black,thick] (9,-0.5)--(9,0.5) node[midway,right]{$d$};
% empotramiento
\fill[gray!25] (-0.85,1.35)--(0,1.35)--(0,-1.35)--(-0.85,-1.35)--cycle;
\fill[gray!25] (-0.85,0) ellipse (0.3375cm and 1.35cm);
\draw[line width=1.2pt] (-0.85,1.35)--(0,1.35) (-0.85,-1.35)--(0,-1.35);
\draw[line width=1.2pt] (-0.85,1.35) arc[start angle=90,end angle=270,x radius=0.3375cm,y radius=1.35cm];
\draw[fill=gray!20,line width=1.2pt] (0,0) ellipse (0.3375cm and 1.35cm);
% tronco
\fill[cyan!20] (0,1)--(8,0.5)--(8,-0.5)--(0,-1)--cycle;
\fill[cyan!20] (8,0) ellipse (0.125cm and 0.5cm);
\draw[line width=1.2pt] (0,1)--(8,0.5) (0,-1)--(8,-0.5);
\draw[line width=1.2pt] (0,1) arc[start angle=90,end angle=270,x radius=0.25cm,y radius=1cm];
\draw[line width=1.2pt] (8,0) ellipse (0.125cm and 0.5cm);
% cargas y cortes
\fill[red!75!black] (3.143,0) circle (0.08);
\draw[->,red!75!black,very thick] (3.143,0)--(3.143,-1.9);
\node[red!75!black,font=\small,anchor=west] at (3.22,-1.5){$Q$};
\draw[green!50!black,dashed,thick] (4,0) ellipse (0.1875cm and 0.75cm);
\node[green!50!black,font=\small,anchor=north west] at (4.25,-0.95){secci\'on $x$-$x$};
\draw[gray!70,line width=0.6pt,dotted] (0,1.45)--(0,2.9) (4,0.8)--(4,2.9) (8,0.55)--(8,2.9);
\draw[<->,green!50!black,thick] (0,2.75)--(4,2.75) node[midway,above]{$x$};
\draw[<->,blue!70!black,thick] (4,2.75)--(8,2.75) node[midway,above]{$L-x$};
\draw[gray!70,line width=0.6pt,dotted] (0,-1.45)--(0,-2.55) (8,-0.55)--(8,-2.55) (3.143,-2.0)--(3.143,-2.55);
\draw[<->,blue!70!black,thick] (0,-2.45)--(8,-2.45) node[midway,above]{$L$};

\begin{scope}[yshift=-5.7cm]
\node[font=\small\bfseries,anchor=west] at (-2.2,2.2){(b) Tramo libre en equilibrio};
\fill[cyan!20] (0,0.75)--(4,0.5)--(4,-0.5)--(0,-0.75)--cycle;
\fill[cyan!20] (4,0) ellipse (0.125cm and 0.5cm);
\draw[line width=1.2pt] (0,0.75)--(4,0.5) (0,-0.75)--(4,-0.5);
\draw[line width=1.2pt] (0,0.75) arc[start angle=90,end angle=270,x radius=0.1875cm,y radius=0.75cm];
\draw[line width=1.2pt] (4,0) ellipse (0.125cm and 0.5cm);
\draw[green!50!black,dashed,thick] (0,0) ellipse (0.1875cm and 0.75cm);
\fill[red!75!black] (1.737,0) circle (0.08);
\draw[->,red!75!black,very thick] (1.737,0)--(1.737,-1.4);
\node[red!75!black,font=\small,anchor=west] at (1.82,-1.1){$W_x$};
\draw[->,red!75!black,very thick] (-0.45,-0.95)--(-0.45,0.45);
\node[left,font=\small] at (-0.5,0.25){$V_x$};
\draw[->,red!75!black,very thick] (-1.2,0.75) arc[start angle=100,end angle=265,radius=0.85];
\node[font=\small,red!75!black] at (-1.95,0){$M_x$};
\draw[gray!70,line width=0.6pt,dotted] (0,-0.8)--(0,-2.2) (1.737,-1.45)--(1.737,-2.2) (4,-0.55)--(4,-2.2);
\draw[<->,red!75!black,thick] (0,-1.75)--(1.737,-1.75) node[midway,above]{$d_x$};
\draw[<->,blue!70!black,thick] (0,-2.15)--(4,-2.15) node[midway,below]{$L-x$};
\end{scope}

\begin{scope}[xshift=7.6cm,yshift=-5.5cm]
\node[font=\small\bfseries] at (0,1.55){(c) Secci\'on $x$-$x$};
\draw[fill=green!12,draw=green!50!black,line width=1.2pt] (0,0) circle (0.65);
\draw[<->,blue!70!black,thick] (-0.65,0)--(0.65,0);
\node[blue!70!black,font=\scriptsize,fill=white,inner sep=1pt] at (0,0){$d_x$};
\node[font=\scriptsize,gray] at (0,-1.15){$d_x=d\,(2-x/L)$};
\end{scope}
\end{tikzpicture}
</script>

Figura 7: Problema 3: (a) viga, coordenadas, peso total $Q$ en su centro de gravedad y corte en la sección $x$; (b) tramo libre en equilibrio, con su peso $W_x$ en el centro de gravedad del tramo y las fuerzas internas $V_x$ y $M_x$; (c) sección transversal $x$–$x$.

**Paso 4: peso del tramo libre y su centro de gravedad.** El tramo libre $[x,L]$ es también un tronco de cono, de altura $L-x=L(c-1)$, con diámetro $dc$ en el corte y $d$ en el extremo. Su volumen y su peso son

$$
W_x=\gamma\,\frac{\pi}{12}(L-x)\left(d^2c^2+d^2c+d^2\right)=\gamma\,\frac{\pi d^2}{12}\,L\,(c-1)(c^2+c+1)=\frac{Q}{7}\,(c^3-1) \tag{34}
$$

Con (33), $R=dc/2$ y $r=d/2$, el centro de gravedad del tramo está a la distancia del corte

$$
d_x=\frac{L-x}{4}\cdot\frac{c^2+2c+3}{c^2+c+1}=\frac{L\,(c-1)(c^2+2c+3)}{4\,(c^2+c+1)} \tag{35}
$$

Comprobación: en $x=0$ ($c=2$) da $W=Q\cdot\frac{7}{7}=Q$ y $d_0=\frac{L\cdot 1\cdot 11}{4\cdot 7}=\frac{11L}{28}$, igual que el paso 3.

**Paso 5: fuerzas internas, por el método de las secciones.** Equilibrio del tramo libre: la fuerza vertical en el corte equilibra el peso y el momento equilibra el momento del peso respecto a la sección,

$$
V_x=W_x=\frac{Q}{7}\left(c^3-1\right),\qquad M_x=W_x\,d_x=\frac{Q}{7}(c-1)(c^2+c+1)\cdot\frac{L(c-1)(c^2+2c+3)}{4(c^2+c+1)} \tag{36}
$$

El factor $(c^2+c+1)$ se simplifica y queda

$$
M_x=\frac{QL}{28}\,(c-1)^2(c^2+2c+3)=\frac{QL}{28}\,(c^4-4c+3)=\frac{QL}{28}\,(1-\alpha)^2(\alpha^2-6\alpha+11),\qquad M_{\max}=\frac{11\,QL}{28} \tag{37}
$$

donde $(c-1)^2(c^2+2c+3)=c^4-4c+3$ y $c^2+2c+3=\alpha^2-6\alpha+11$ al sustituir $c=2-\alpha$. El momento máximo está en el empotramiento.

*Comprobaciones.* (1) Por integración directa del peso: $M_x=\int_x^Lq(\xi)(\xi-x)\,d\xi$ con $q=\frac{3Q}{7L}(2-s)^2$, $\xi=Ls$ y el cambio $w=2-s$, da $\frac{3QL}{7}\int_1^cw^2(c-w)\,dw=\frac{3QL}{7}\cdot\frac{c^4-4c+3}{12}$, el mismo resultado. (2) $M_{\max}/Q=11L/28$ es la distancia del centro de gravedad de la viga completa al empotramiento (paso 3). (3) $M_x$ se anula en el extremo libre con doble raíz, porque la carga también se anula allí.

**Paso 6: curvatura.** Con $I_x$ de (30):

$$
\frac{M_x}{E\,I_x}=\frac{\frac{QL}{28}(c^4-4c+3)}{E\,I_{\max}\,c^4/16}=\frac{4\,QL}{7\,E\,I_{\max}}\cdot\frac{c^4-4c+3}{c^4} \tag{38}
$$

A diferencia del Problema 2, aquí la curvatura no es constante: $M$ decrece más rápido que $I$ cerca del extremo libre, así que hay que integrar. La curvatura es máxima en el empotramiento y se anula en el extremo (Tabla 2).

**Paso 7: giro del extremo libre.** Con giro nulo en el empotramiento, el giro y la deflexión del extremo libre son (el brazo es $L-x$, y no $x$)

$$
\theta=\int_0^L\frac{M}{EI}\,dx,\qquad \delta=\int_0^L(L-x)\,\frac{M}{EI}\,dx \tag{39}
$$

Con $u=x/L$ ($dx=L\,du$) y $c=2-u$ ($du=-dc$; los límites $u=0,1$ pasan a $c=2,1$ y al invertirlos desaparece el signo menos):

$$
\theta=\frac{4QL^2}{7EI_{\max}}\int_1^2\frac{c^4-4c+3}{c^4}\,dc=\frac{4QL^2}{7EI_{\max}}\int_1^2\left(1-\frac{4}{c^3}+\frac{3}{c^4}\right)dc=\frac{4QL^2}{7EI_{\max}}\left[c+\frac{2}{c^2}-\frac{1}{c^3}\right]_1^2 \tag{40}
$$

Evaluando, $\left(2+\frac{1}{2}-\frac{1}{8}\right)-(1+2-1)=\frac{19}{8}-2=\frac{3}{8}$, y

$$
\theta=\frac{4QL^2}{7EI_{\max}}\cdot\frac{3}{8}=\frac{3\,Q\,L^2}{14\,E\,I_{\max}}\quad[\mathrm{rad}] \tag{41}
$$

**Paso 8: deflexión del extremo libre.** Con el brazo $L-x=L(1-u)=L(c-1)$:

$$
\delta=\frac{4QL^3}{7EI_{\max}}\int_1^2\frac{(c-1)(c^4-4c+3)}{c^4}\,dc \tag{42}
$$

El integrando se desarrolla así: $(c-1)(c^4-4c+3)=c^5-c^4-4c^2+7c-3$, que dividido entre $c^4$ da $c-1-\frac{4}{c^2}+\frac{7}{c^3}-\frac{3}{c^4}$. Entonces

$$
\begin{aligned}
\int_1^2\left(c-1-\frac{4}{c^2}+\frac{7}{c^3}-\frac{3}{c^4}\right)dc&=\left[\frac{c^2}{2}-c+\frac{4}{c}-\frac{7}{2c^2}+\frac{1}{c^3}\right]_1^2\\
&=\left(2-2+2-\frac{7}{8}+\frac{1}{8}\right)-\left(\frac{1}{2}-1+4-\frac{7}{2}+1\right)=\frac{5}{4}-1=\frac{1}{4},
\end{aligned} \tag{43}
$$

$$
\delta=\frac{4QL^3}{7EI_{\max}}\cdot\frac{1}{4}=\frac{Q\,L^3}{7\,E\,I_{\max}}\quad[\mathrm{L}] \tag{44}
$$

*Comprobaciones.* (1) Dimensiones: $\delta$ tiene unidades de longitud y $\theta$ es adimensional. (2) Se integró dos veces la curvatura por un método numérico ($L=Q=E=I_{\max}=1$) y se obtuvo $\theta=0{,}214286=3/14$ y $\delta=0{,}142857=1/7$, que coinciden con las fórmulas. (3) El brazo de la deflexión es $L-x$ como en cualquier voladizo con origen en el empotramiento.

**Paso 9: comparación con una viga prismática.** Un cilindro de diámetro $2d$ con el mismo peso $Q$ uniforme (carga $Q/L$) tiene $\delta_{\mathrm{ref}}=QL^3/(8EI_{\max})$ y $\theta_{\mathrm{ref}}=QL^2/(6EI_{\max})$:

$$
\frac{\delta}{\delta_{\mathrm{ref}}}=\frac{8}{7}\approx 1{,}14,\qquad \frac{\theta}{\theta_{\mathrm{ref}}}=\frac{9}{7}\approx 1{,}29 \tag{45}
$$

El cono pesa lo mismo, pero su centro de gravedad está más cerca del empotramiento ($11L/28<L/2$) y su rigidez cae hacia la punta; el efecto neto es una deflexión algo mayor que la del cilindro.

**Tabla 2:** Problema 3: variación a lo largo de la viga (valores normalizados)

| $\alpha$ | 0 | 0,25 | 0,50 | 0,75 | 1,00 |
| ----- | ----- | ----- | ----- | ----- | ----- |
| $M/M_{\max}=(1-\alpha)^2(\alpha^2-6\alpha+11)/11$ | 1 | 0,4890 | 0,1875 | 0,0401 | 0 |
| $I/I_{\max}=(2-\alpha)^4/16$ | 1 | 0,5862 | 0,3164 | 0,1526 | 0,0625 |
| $(M/EI)\big/\frac{4QL}{7EI_{\max}}$ | 0,6875 | 0,5735 | 0,4074 | 0,1808 | 0 |

**Resultados del Problema 3**

* *Deflexión del extremo libre:* $\delta=\dfrac{Q\,L^3}{7\,E\,I_{\max}}$.
* *Giro del extremo libre:* $\theta=\dfrac{3\,Q\,L^2}{14\,E\,I_{\max}}$.
* *Momento máximo:* $M_{\max}=\dfrac{11\,QL}{28}$, en el empotramiento; centro de gravedad de la viga a $11L/28$ del empotramiento.
* *Razón con la viga prismática:* $\delta/\delta_{\mathrm{ref}}=8/7$ y $\theta/\theta_{\mathrm{ref}}=9/7$.

---

### Problema 4: viga simplemente apoyada con inercia escalonada

*Enunciado.* Calcule el giro en los apoyos de la viga mostrada a continuación; además, encuentre la máxima deflexión de la viga e indique la posición donde ocurre esta.

*Datos y supuestos.* Viga simplemente apoyada de luz $4a$, con apoyos $A$ ($x=0$) y $E$ ($x=4a$). Cargas: $P$ en $B$ ($x=a$), $2P$ en $C$ ($x=2a$) y $P$ en $D$ ($x=3a$). Rigidez $EI$ en los tramos $AB$ y $DE$, y $3EI$ en el tramo $BD$, de longitud $2a$. La viga y las cargas son simétricas respecto a $C$ y se desprecia el peso propio.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\path[fill=cyan!20,draw=black,line width=1.2pt,line join=round]
  (0,0)--(8,0)--(8,-0.55)--(6,-0.55)--(6,-1.0)--(2,-1.0)--(2,-0.55)--(0,-0.55)--cycle;
% apoyos
\fill[gray!35] (-0.6,-1.25) rectangle (0.6,-1.05);
\draw[line width=1.1pt] (-0.6,-1.05)--(0.6,-1.05);
\path[fill=gray!30,draw=black,line width=1.1pt,line join=round] (0,-0.55)--(-0.3,-1.05)--(0.3,-1.05)--cycle;
\fill[gray!35] (7.4,-1.25) rectangle (8.6,-1.05);
\draw[line width=1.1pt] (7.4,-1.05)--(8.6,-1.05);
\path[fill=gray!30,draw=black,line width=1.1pt,line join=round] (8,-0.55)--(7.7,-0.87)--(8.3,-0.87)--cycle;
\draw[fill=gray!30,line width=0.9pt] (7.85,-0.96) circle (0.09) (8.15,-0.96) circle (0.09);
% rigideces y cargas
\node[font=\small] at (1,-0.28){$EI$}; \node[font=\small] at (4,-0.55){$3EI$}; \node[font=\small] at (7,-0.28){$EI$};
\draw[->,red!75!black,very thick] (2,1.8)--(2,0.05); \node[red!75!black] at (2,2.1){$P$};
\draw[->,red!75!black,very thick] (4,1.8)--(4,0.05); \node[red!75!black] at (4,2.1){$2P$};
\draw[->,red!75!black,very thick] (6,1.8)--(6,0.05); \node[red!75!black] at (6,2.1){$P$};
\node at (-0.35,0.3){$A$}; \node at (2.3,0.35){$B$}; \node at (4.3,0.35){$C$}; \node at (6.3,0.35){$D$}; \node at (8.35,0.3){$E$};
\foreach \i in {0,2,4,6}{\draw[<->,blue!70!black,thick] (\i,-2.5)--(\i+2,-2.5) node[midway,above]{$a$};}
\draw[gray!70,line width=0.6pt,dotted] (0,-1.3)--(0,-2.6) (2,-1.05)--(2,-2.6) (4,-1.05)--(4,-2.6) (6,-1.05)--(6,-2.6) (8,-1.3)--(8,-2.6);
\end{tikzpicture}
</script>

Figura 8: Enunciado del Problema 4: viga simplemente apoyada de luz $4a$ con cargas $P$, $2P$ y $P$ en $B$, $C$ y $D$, y rigidez $EI$ en $AB$ y $DE$ y $3EI$ en $BD$.

**Paso 1: lectura del problema y estrategia.** Se piden el giro en los apoyos y la deflexión máxima con su posición. La rigidez cambia de golpe en $B$ y en $D$, así que el diagrama de momentos reducidos $M/EI$ tiene saltos, pero el giro y la deflexión de la viga son continuos. El procedimiento es: (i) reacciones; (ii) momento flector por tramos con el método de las secciones; (iii) diagrama $M/EI$; (iv) giro y deflexión con los teoremas del área de momentos, aprovechando la simetría. Por simetría de la viga y de las cargas, la tangente en $C$ es horizontal, y se integra solo en la mitad $0\le x\le 2a$.

**Paso 2: reacciones.** Las cargas suman $P+2P+P=4P$ y son simétricas, así que $R_A=R_E=2P$. Comprobación por momentos respecto a $A$: $R_E\cdot 4a=P\,a+2P\cdot 2a+P\cdot 3a=8Pa$, de donde $R_E=2P$.

**Paso 3: fuerzas internas, por el método de las secciones.** Se corta en $x$ y se estudia el tramo izquierdo (Fig. 9).

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[font=\small\bfseries,anchor=west] at (-1.2,2.5){(a) Corte en el tramo $AB$ ($0\le x\le a$)};
\path[fill=cyan!20,draw=black,line width=1.2pt,line join=round] (0,0)--(2.2,0)--(2.2,-0.55)--(0,-0.55)--cycle;
\draw[->,red!75!black,very thick] (0,-1.9)--(0,-0.6); \node[font=\small] at (0,-2.2){$R_A=2P$};
\draw[green!50!black,thick] (2.2,0.15)--(2.2,-0.7);
\draw[->,red!75!black,very thick] (2.9,0.6)--(2.9,-0.5);
\node[right,font=\small] at (2.95,-0.35){$V$};
\draw[->,red!75!black,very thick] (3.55,-0.35) arc[start angle=-80,end angle=100,radius=0.5];
\node[font=\small,red!75!black] at (4.45,0.1){$M$};
\draw[<->,blue!70!black,thick] (0,-2.7)--(2.2,-2.7) node[midway,above]{$x$};
\draw[gray!70,line width=0.6pt,dotted] (0,-2.45)--(0,-2.8) (2.2,-0.6)--(2.2,-2.8);

\begin{scope}[xshift=6.8cm]
\node[font=\small\bfseries,anchor=west] at (-1.2,2.5){(b) Corte en el tramo $BC$ ($a\le x\le 2a$)};
\path[fill=cyan!20,draw=black,line width=1.2pt,line join=round] (0,0)--(3.2,0)--(3.2,-1.0)--(2,-1.0)--(2,-0.55)--(0,-0.55)--cycle;
\draw[->,red!75!black,very thick] (0,-1.9)--(0,-0.6); \node[font=\small] at (0,-2.2){$R_A=2P$};
\draw[->,red!75!black,very thick] (2,1.9)--(2,0.05); \node[red!75!black] at (2,2.2){$P$};
\draw[green!50!black,thick] (3.2,0.15)--(3.2,-1.15);
\draw[->,red!75!black,very thick] (3.9,0.6)--(3.9,-0.5);
\node[right,font=\small] at (3.95,-0.35){$V$};
\draw[->,red!75!black,very thick] (4.55,-0.35) arc[start angle=-80,end angle=100,radius=0.5];
\node[font=\small,red!75!black] at (5.4,0.1){$M$};
\draw[<->,blue!70!black,thick] (0,-2.7)--(3.2,-2.7) node[midway,above]{$x$};
\draw[gray!70,line width=0.6pt,dotted] (0,-2.45)--(0,-2.8) (3.2,-1.2)--(3.2,-2.8);
\end{scope}
\end{tikzpicture}
</script>

Figura 9: Problema 4: (a) tramo izquierdo en equilibrio al cortar en $AB$; (b) tramo izquierdo en equilibrio al cortar en $BC$, con la carga $P$ en $B$. La sección transversal no se especifica: solo importa la rigidez $EI$.

**Tramo $AB$ ($0\le x\le a$):** sobre el tramo actúa solo $R_A$, de modo que

$$
V=2P,\qquad M=2P\,x,\qquad M_B=2P\,a \tag{46}
$$

**Tramo $BC$ ($a\le x\le 2a$),** con la carga $P$ de $B$ ya incluida en el tramo:

$$
V=2P-P=P,\qquad M=2P\,x-P(x-a)=P(x+a),\qquad M_C=3P\,a \tag{47}
$$

*Comprobaciones.* (1) $M$ es continuo en $B$: $2Pa$ por ambos lados. (2) $dM/dx=V$ en cada tramo. (3) El cortante cambia de signo en $C$ ($V=P$ antes y $-P$ después), por eso el momento máximo, $3Pa$, ocurre en $C$. (4) Por simetría, el momento en la mitad derecha es el reflejo del de la izquierda.

**Paso 4: variación de la rigidez y diagrama $M/EI$.**

| Tramo | Rigidez | $M/EI$ |
| ----- | ----- | ----- |
| $AB$ ($0\le x\le a$) | $EI$ | $2P\,x/EI$ |
| $BC$ ($a\le x\le 2a$) | $3EI$ | $P(x+a)/(3EI)$ |

$$
\left(\frac{M}{EI}\right)_A=0,\quad\left(\frac{M}{EI}\right)_{B^-}=\frac{2Pa}{EI},\quad\left(\frac{M}{EI}\right)_{B^+}=\frac{2Pa}{3EI},\quad\left(\frac{M}{EI}\right)_C=\frac{3Pa}{3EI}=\frac{Pa}{EI} \tag{48}
$$

El diagrama de momentos reducidos salta de $2Pa/EI$ a $2Pa/(3EI)$ en $B$, porque el momento es continuo pero la rigidez se triplica; lo mismo ocurre en $D$. El máximo de $M/EI$ está justo a la izquierda de $B$, no en $C$ donde $M$ es máximo (Fig. 10).

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
% Subgrafico 1: V
\begin{scope}
\draw[->] (0,0)--(9.3,0);
\draw[->] (0,-1.45)--(0,1.55) node[above,font=\scriptsize]{$V\ (/P)$};
\foreach \x/\lbl in {0/0, 2.2/a, 4.4/2a, 6.6/3a, 8.8/4a}{\draw (\x,0.07)--(\x,-0.07) node[below,font=\scriptsize]{\lbl};}
\foreach \y/\lbl in {-1.1/-2, -0.55/-1, 0.55/1, 1.1/2}{\draw (0.08,\y)--(-0.08,\y) node[left,font=\scriptsize]{\lbl};}
\draw[blue!60!black,very thick] (0,1.1)--(2.2,1.1)--(2.2,0.55)--(4.4,0.55)--(4.4,-0.55)--(6.6,-0.55)--(6.6,-1.1)--(8.8,-1.1);
\end{scope}

% Subgrafico 2: M
\begin{scope}[yshift=-3.8cm]
\draw[->] (0,0)--(9.3,0);
\draw[->] (0,0)--(0,2.35) node[above,font=\scriptsize]{$M\ (/Pa)$};
\foreach \x/\lbl in {0/0, 2.2/a, 4.4/2a, 6.6/3a, 8.8/4a}{\draw (\x,0.07)--(\x,-0.07) node[below,font=\scriptsize]{\lbl};}
\foreach \y/\lbl in {0/0, 0.65/1, 1.30/2, 1.95/3}{\draw (0.08,\y)--(-0.08,\y) node[left,font=\scriptsize]{\lbl};}
\draw[blue!60!black,very thick] (0,0)--(2.2,1.30)--(4.4,1.95)--(6.6,1.30)--(8.8,0);
\fill[red!75!black] (4.4,1.95) circle (0.07);
\node[red!75!black,font=\scriptsize,anchor=south] at (4.4,2.0){$M_{\max}=3Pa$};
\end{scope}

% Subgrafico 3: M/EI
\begin{scope}[yshift=-6.8cm]
\draw[->] (0,0)--(9.3,0) node[right,font=\scriptsize]{$x$};
\draw[->] (0,0)--(0,2.3) node[above,font=\scriptsize]{$M/EI\ (/(Pa/EI))$};
\foreach \x/\lbl in {0/0, 2.2/a, 4.4/2a, 6.6/3a, 8.8/4a}{\draw (\x,0.07)--(\x,-0.07) node[below,font=\scriptsize]{\lbl};}
\foreach \y/\lbl in {0/0, 0.85/1, 1.70/2}{\draw (0.08,\y)--(-0.08,\y) node[left,font=\scriptsize]{\lbl};}
\draw[blue!60!black,very thick] (0,0)--(2.2,1.70)--(2.2,0.5667)--(4.4,0.85)--(6.6,0.5667)--(6.6,1.70)--(8.8,0);
\fill[red!75!black] (2.2,1.70) circle (0.07) (6.6,1.70) circle (0.07);
\node[red!75!black,font=\scriptsize,anchor=south] at (2.2,1.75){$2$};
\node[font=\scriptsize,anchor=west] at (2.3,0.38){$2/3$};
\end{scope}
\end{tikzpicture}
</script>

Figura 10: Problema 4: diagramas de cortante, momento flector y momento reducido. El diagrama $M/EI$ salta en $B$ y $D$ por el cambio de rigidez, y su máximo está en $B^-$ y $D^+$, no en el centro.

**Paso 5: teoremas del área de momentos y condición de simetría.** La curvatura es $d\theta/dx=M/EI$, y el giro entre dos puntos es el área del diagrama $M/EI$ entre ellos. Además, la deflexión de un punto respecto a la tangente trazada en otro punto es el momento de ese área respecto al primero. Como por simetría la tangente en $C$ es horizontal ($\theta_C=0$), $C$ es el punto de referencia y los dos teoremas dan el giro y la deflexión en $A$ respecto a $C$, que son el giro en $A$ y la deflexión en $C$.

**Paso 6: giro en los apoyos.** El giro en $A$ es, en magnitud, el área del diagrama $M/EI$ entre $A$ y $C$:

$$
|\theta_A|=\int_0^{2a}\frac{M}{EI}\,dx \tag{49}
$$

$$
\text{Tramo }AB:\quad\int_0^a\frac{2P\,x}{EI}\,dx=\frac{P\,a^2}{EI}\quad\text{(triángulo de base }a\text{ y altura }2Pa/EI) \tag{50}
$$

$$
\begin{aligned}
\text{Tramo }BC:\quad\int_a^{2a}\frac{P(x+a)}{3EI}\,dx&=\frac{P}{3EI}\left[\frac{x^2}{2}+a\,x\right]_a^{2a}\\
&=\frac{P}{3EI}\left[(2a^2+2a^2)-\left(\frac{a^2}{2}+a^2\right)\right]=\frac{5P\,a^2}{6EI}\quad\text{(trapecio de bases }\tfrac{2Pa}{3EI}\text{ y }\tfrac{Pa}{EI})
\end{aligned} \tag{51}
$$

La segunda área también se obtiene como trapecio: $\frac{1}{2}\left(\frac{2}{3}+1\right)a\cdot\frac{Pa}{EI}=\frac{5}{6}\frac{Pa^2}{EI}$. Entonces

$$
|\theta_A|=\frac{P\,a^2}{EI}+\frac{5P\,a^2}{6EI}=\frac{11\,P\,a^2}{6\,EI} \tag{52}
$$

En $E$ el giro tiene la misma magnitud y sentido contrario: $A$ gira en sentido horario y $E$ en sentido antihorario. El giro en $B$ es $\frac{11}{6}-1=\frac{5Pa^2}{6EI}$.

**Paso 7: deflexión máxima y su posición.** *Posición.* $M>0$ en toda la viga, así que $M/EI$ no cambia de signo y el giro se anula una sola vez; por simetría eso ocurre en $C$. La deflexión máxima está en el centro, $x=2a$, donde $\theta=0$.

*Valor.* La deflexión de $A$ respecto a la tangente en $C$ es el momento del área $M/EI$ respecto a $A$:

$$
\delta_C=\int_0^{2a}x\,\frac{M}{EI}\,dx \tag{53}
$$

$$
\text{Tramo }AB:\quad\int_0^ax\cdot\frac{2P\,x}{EI}\,dx=\frac{2P\,a^3}{3EI}\quad(\text{área }1\text{ por centroide }\tfrac{2}{3}a) \tag{54}
$$

$$
\begin{aligned}
\text{Tramo }BC:\quad\int_a^{2a}x\,\frac{P(x+a)}{3EI}\,dx&=\frac{P}{3EI}\left[\frac{x^3}{3}+\frac{a\,x^2}{2}\right]_a^{2a}\\
&=\frac{P}{3EI}\left[\left(\frac{8a^3}{3}+2a^3\right)-\left(\frac{a^3}{3}+\frac{a^3}{2}\right)\right]=\frac{23P\,a^3}{18EI}
\end{aligned} \tag{55}
$$

La segunda integral también se calcula descomponiendo el trapecio en un rectángulo de altura $\frac{2Pa}{3EI}$ (área $\frac{2}{3}\frac{Pa^2}{EI}$, centroide en $\frac{3}{2}a$, momento $1$) y un triángulo de altura $\frac{Pa}{3EI}$ (área $\frac{1}{6}\frac{Pa^2}{EI}$, centroide en $\frac{5}{3}a$, momento $\frac{5}{18}$), cuya suma es $\frac{23}{18}$. Entonces

$$
\delta_{\max}=\frac{2P\,a^3}{3EI}+\frac{23P\,a^3}{18EI}=\frac{35\,P\,a^3}{18\,EI}\approx 1{,}944\,\frac{P\,a^3}{EI} \tag{56}
$$

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
% Giro
\begin{scope}
\node[font=\small\bfseries] at (2.8,2.5){Giro};
\draw[->] (0,-2.2)--(6.0,-2.2) node[right,font=\scriptsize]{$x$};
\draw[->] (0,-2.2)--(0,2.2) node[above,font=\scriptsize]{$\theta\ (\times Pa^2/EI)$};
\draw[thin,gray] (0,0)--(5.6,0);
\foreach \x/\lbl in {0/0, 1.4/a, 2.8/2a, 4.2/3a, 5.6/4a}{\draw (\x,-2.2)--(\x,-2.3) node[below,font=\scriptsize]{\lbl};}
\foreach \y/\lbl in {-1.9/-2, -0.95/-1, 0/0, 0.95/1, 1.9/2}{\draw (0.08,\y)--(-0.08,\y) node[left,font=\scriptsize]{\lbl};}
\draw[blue!60!black,very thick] plot[smooth] coordinates {(0,-1.7417)(0.28,-1.7037)(0.56,-1.5897)(0.84,-1.3997)(1.12,-1.1337)(1.40,-0.7917)};
\draw[blue!60!black,very thick] plot[smooth] coordinates {(1.40,-0.7917)(1.68,-0.6587)(1.96,-0.5130)(2.24,-0.3547)(2.52,-0.1837)(2.80,0)(3.08,0.1837)(3.36,0.3547)(3.64,0.5130)(3.92,0.6587)(4.20,0.7917)};
\draw[blue!60!black,very thick] plot[smooth] coordinates {(4.20,0.7917)(4.48,1.1337)(4.76,1.3997)(5.04,1.5897)(5.32,1.7037)(5.60,1.7417)};
\fill[red!75!black] (0,-1.7417) circle (0.07) (5.6,1.7417) circle (0.07) (2.8,0) circle (0.07);
\node[red!75!black,font=\scriptsize,anchor=south west] at (0.14,-1.66){$-\frac{11}{6}$};
\end{scope}

% Deflexion
\begin{scope}[xshift=7.6cm,yshift=1.85cm]
\node[font=\small\bfseries] at (2.8,0.65){Deflexi\'on};
\draw[->] (0,-4.05)--(6.0,-4.05) node[right,font=\scriptsize]{$x$};
\draw[->] (0,-4.05)--(0,0.35) node[above,font=\scriptsize]{$w\ (\times Pa^3/EI)$};
\draw[thin,gray] (0,0)--(5.6,0);
\foreach \x/\lbl in {0/0, 1.4/a, 2.8/2a, 4.2/3a, 5.6/4a}{\draw (\x,-4.05)--(\x,-4.15) node[below,font=\scriptsize]{\lbl};}
\foreach \y/\lbl in {-3.5/-2, -1.75/-1, 0/0}{\draw (0.08,\y)--(-0.08,\y) node[left,font=\scriptsize]{\lbl};}
\draw[blue!60!black,very thick] plot[smooth] coordinates {
  (0,0)(0.28,-0.637)(0.56,-1.246)(0.84,-1.799)(1.12,-2.268)(1.40,-2.625)(1.68,-2.893)(1.96,-3.109)(2.24,-3.269)(2.52,-3.369)(2.80,-3.4028)(3.08,-3.369)(3.36,-3.269)(3.64,-3.109)(3.92,-2.893)(4.20,-2.625)(4.48,-2.268)(4.76,-1.799)(5.04,-1.246)(5.32,-0.637)(5.60,0)
};
\fill[red!75!black] (2.8,-3.4028) circle (0.07) (1.4,-2.625) circle (0.07) (4.2,-2.625) circle (0.07);
\node[red!75!black,font=\scriptsize,anchor=north] at (2.8,-3.48){$-\frac{35}{18}$};
\end{scope}
\end{tikzpicture}
</script>

Figura 11: Problema 4: giro y deflexión. El giro se anula en $C$, donde la deflexión es máxima ($35Pa^3/18EI$); en $B$ y $D$ la deflexión es $3Pa^3/2EI$.

**Paso 8: comprobaciones.**

* *Segundo camino.* $w_B=\theta_Aa-\int_0^a(a-x)\frac{2Px}{EI}dx=\frac{11}{6}-\frac{1}{3}=\frac{3\,Pa^3}{2\,EI}$; y $w_C=w_B+\theta_Ba-\int_a^{2a}(2a-x)\frac{P(x+a)}{3EI}dx=\frac{3}{2}+\frac{5}{6}-\frac{7}{18}=\frac{35}{18}$. Coincide con (56).
* *Integración numérica doble* de la curvatura, con $w(0)=w(4a)=0$ y $a=P=EI=1$: $\theta_A=1{,}8333$, $\theta_B=0{,}8333$, $w_B=1{,}5$ y $w_C=1{,}9444$, con el máximo en $x=2a$.
* *Cotas.* Una viga con $EI$ constante daría $\theta=7/2$ y $\delta=9/2$ en las mismas unidades; una con $3EI$ constante daría $7/6$ y $3/2$. Los resultados de la viga escalonada, $11/6$ y $35/18$, quedan entre esos extremos.
* *Dimensiones.* $Pa^2/EI$ es adimensional y $Pa^3/EI$ es una longitud.

**Tabla 3:** Problema 4: valores en los puntos notables (unidades $P$, $a$, $EI$)

| Punto | $A$ | $B$ | $C$ | $D$, $E$ (simétricos) |
| ----- | ----- | ----- | ----- | ----- |
| $M/(Pa)$ | 0 | 2 | 3 | 2, 0 |
| $M/EI\ (Pa/EI)$ | 0 | $2$ ($B^-$), $2/3$ ($B^+$) | 1 | $2/3$ ($D^-$), 2 ($D^+$), 0 |
| $\theta\ (Pa^2/EI)$ | $-11/6$ | $-5/6$ | 0 | $5/6$, $11/6$ |
| $w\ (Pa^3/EI)$ | 0 | $-3/2$ | $-35/18$ | $-3/2$, 0 |

**Resultados del Problema 4**

* *Giro en los apoyos:* $|\theta_A|=|\theta_E|=\dfrac{11\,P\,a^2}{6\,EI}$ (en $B$ y $D$: $\dfrac{5\,P\,a^2}{6\,EI}$).
* *Deflexión máxima:* $\delta_{\max}=\dfrac{35\,P\,a^3}{18\,EI}\approx 1{,}944\,\dfrac{Pa^3}{EI}$, en $C$ ($x=2a$, centro del claro).
* *Momento máximo:* $3Pa$ en $C$. *Deflexión en $B$ y $D$:* $\dfrac{3\,P\,a^3}{2\,EI}$. *Reacciones:* $R_A=R_E=2P$.

---

### Problema 5: viga simplemente apoyada de resistencia constante

*Enunciado.* La viga está hecha a partir de una placa que tiene un espesor constante $b$. Si está simplemente apoyada y soporta una carga uniforme $w$, determine la variación de su altura (profundidad) como función de $x$ de manera que mantenga un esfuerzo máximo de flexión constante $\sigma_{\mathrm{adm}}$ a lo largo de toda su longitud.

*Datos y supuestos.* Viga simplemente apoyada de luz $L$ y espesor $b$ constante, con sección rectangular de altura $y(x)$. Carga uniforme $w$ (fuerza por unidad de longitud); se desprecia el peso propio. La coordenada $x$ se mide desde el centro del claro, como en el dibujo, y $h_0$ es la altura en el centro ($x=0$). Es un problema inverso: la condición es $\sigma_{\max}=\sigma_{\mathrm{adm}}$ en cada sección y la incógnita es la altura. El procedimiento es el mismo que en los problemas anteriores, con el último paso invertido: en lugar de derivar $\sigma$ para buscar un máximo, se iguala $\sigma$ a una constante y se despeja la altura.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\path[fill=cyan!20,draw=black,line width=1.2pt,line join=round]
  (0,0)--(8,0)--plot[domain=0:180,samples=60]({4+4*cos(\x)},{-1.8*sin(\x)})--cycle;
% apoyo movil izq
\fill[gray!35] (-0.6,-0.7) rectangle (0.6,-0.5);
\draw[line width=1.1pt] (-0.6,-0.5)--(0.6,-0.5);
\path[fill=gray!30,draw=black,line width=1.1pt,line join=round] (0,0)--(-0.3,-0.32)--(0.3,-0.32)--cycle;
\draw[fill=gray!30,line width=0.9pt] (-0.15,-0.41) circle (0.09) (0.15,-0.41) circle (0.09);
% apoyo fijo der
\fill[gray!35] (7.4,-0.7) rectangle (8.6,-0.5);
\draw[line width=1.1pt] (7.4,-0.5)--(8.6,-0.5);
\path[fill=gray!30,draw=black,line width=1.1pt,line join=round] (8,0)--(7.7,-0.5)--(8.3,-0.5)--cycle;
% carga y cotas
\draw[green!50!black,very thick] (0,1.2)--(8,1.2) node[right,font=\normalsize]{$w$};
\foreach \i in {0.4,1.2,...,7.7}{\draw[->,green!50!black,thick] (\i,1.17)--(\i,0.05);}
\draw[<->,blue!70!black,thick] (4,-1.8)--(4,0) node[midway,left]{$h_0$};
\draw[green!50!black,dashed,thick] (5.5,0)--(5.5,-1.669);
\node[green!50!black,font=\small,anchor=west] at (5.55,-0.8){$y$};
\draw[gray!70,line width=0.6pt,dotted] (4,-1.85)--(4,-2.7) (5.5,-1.72)--(5.5,-2.7);
\draw[<->,green!50!black,thick] (4,-2.6)--(5.5,-2.6) node[midway,below]{$x$};
\draw[gray!70,line width=0.6pt,dotted] (0,-0.85)--(0,-3.45) (8,-0.85)--(8,-3.45);
\draw[<->,blue!70!black,thick] (0,-3.3)--(4,-3.3) node[midway,above]{$L/2$};
\draw[<->,blue!70!black,thick] (4,-3.3)--(8,-3.3) node[midway,above]{$L/2$};
\end{tikzpicture}
</script>

Figura 12: Enunciado del Problema 5: viga simplemente apoyada de espesor $b$ constante bajo carga uniforme $w$, con altura variable $y(x)$ que se anula en los apoyos y vale $h_0$ en el centro.

**Paso 1: lectura del problema y estrategia.** La carga y los apoyos no dependen de la altura de la viga, de modo que el momento flector $M(x)$ puede calcularse primero, sin conocer $y(x)$. Después se impone que $\sigma=M c/I=6M/(by^2)$ valga $\sigma_{\mathrm{adm}}$ en toda sección y se despeja $y$. Por eso la altura resulta proporcional a $\sqrt{M(x)}$.

**Paso 2: reacciones.** Por simetría de la carga, $R_A=R_B=wL/2$. Comprobación: la carga total es $wL$ y se reparte por igual entre los dos apoyos.

**Paso 3: fuerzas internas, por el método de las secciones.** Se corta a la distancia $x$ del centro y se estudia el tramo derecho, de longitud $L/2-x$ hasta el apoyo $B$ (Fig. 13). Sobre él actúan la reacción $R_B$ hacia arriba, la carga uniforme $w$ en esa longitud (resultante $w(L/2-x)$ a $(L/2-x)/2$ de la sección) y, en la cara cortada, $V_x$ y $M_x$. El equilibrio de momentos respecto a la sección da:

$$
\begin{aligned}
M(x)&=\frac{wL}{2}\left(\frac{L}{2}-x\right)-w\left(\frac{L}{2}-x\right)\cdot\frac{L/2-x}{2}\\
&=\frac{w}{2}\left(\frac{L}{2}-x\right)\left[L-\left(\frac{L}{2}-x\right)\right]=\frac{w}{2}\left(\frac{L}{2}-x\right)\left(\frac{L}{2}+x\right)=\frac{w}{2}\left(\frac{L^2}{4}-x^2\right)
\end{aligned} \tag{57}
$$

válido para $-L/2\le x\le L/2$. El equilibrio de fuerzas da $V=w\,x$ en valor absoluto; con el sentido de la figura $V=-wx$.

*Comprobaciones.* (1) $M(\pm L/2)=0$ en los apoyos. (2) $M(0)=wL^2/8$, el valor conocido de la viga simplemente apoyada con carga uniforme. (3) $dM/dx=-w\,x=V$, que se anula en el centro, donde $M$ es máximo. (4) Cortando por el lado izquierdo se obtiene la misma expresión, por simetría.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[font=\small\bfseries,anchor=west] at (-1.2,2.4){(a) Viga, coordenadas y corte en $x$};
\path[fill=cyan!20,draw=black,line width=1.2pt,line join=round]
  (0,0)--(8,0)--plot[domain=0:180,samples=60]({4+4*cos(\x)},{-1.8*sin(\x)})--cycle;
% apoyos
\fill[gray!35] (-0.6,-0.7) rectangle (0.6,-0.5);
\draw[line width=1.1pt] (-0.6,-0.5)--(0.6,-0.5);
\path[fill=gray!30,draw=black,line width=1.1pt,line join=round] (0,0)--(-0.3,-0.32)--(0.3,-0.32)--cycle;
\draw[fill=gray!30,line width=0.9pt] (-0.15,-0.41) circle (0.09) (0.15,-0.41) circle (0.09);
\fill[gray!35] (7.4,-0.7) rectangle (8.6,-0.5);
\draw[line width=1.1pt] (7.4,-0.5)--(8.6,-0.5);
\path[fill=gray!30,draw=black,line width=1.1pt,line join=round] (8,0)--(7.7,-0.5)--(8.3,-0.5)--cycle;
% carga y reacciones
\draw[green!50!black,very thick] (0,1.2)--(8,1.2) node[right,font=\normalsize]{$w$};
\foreach \i in {0.4,1.2,...,7.7}{\draw[->,green!50!black,thick] (\i,1.17)--(\i,0.05);}
\draw[green!50!black,dashed,thick] (5.5,0.2)--(5.5,-1.669);
\node[green!50!black,font=\small,anchor=east] at (5.4,-0.9){secci\'on $x$-$x$};
\draw[->,red!75!black,very thick] (0,-1.95)--(0,-0.78); \node[font=\small,anchor=west] at (0.1,-1.7){$R_A=wL/2$};
\draw[->,red!75!black,very thick] (8,-1.95)--(8,-0.78); \node[font=\small,anchor=east] at (7.9,-1.7){$R_B=wL/2$};
\draw[gray!70,line width=0.6pt,dotted] (4,-1.85)--(4,-3.35) (5.5,-1.72)--(5.5,-3.35);
\draw[<->,green!50!black,thick] (4,-3.25)--(5.5,-3.25) node[midway,below]{$x$};
\draw[gray!70,line width=0.6pt,dotted] (0,-2.1)--(0,-3.95) (8,-2.1)--(8,-3.95);
\draw[<->,blue!70!black,thick] (0,-3.85)--(8,-3.85) node[midway,below]{$L$};

\begin{scope}[yshift=-7.1cm,xshift=-4cm]
\node[font=\small\bfseries,anchor=west] at (3.0,2.1){(b) Tramo derecho en equilibrio};
\path[fill=cyan!20,draw=black,line width=1.2pt,line join=round]
  (5.5,0)--(8,0)--plot[domain=0:67.9757,samples=30]({4+4*cos(\x)},{-1.8*sin(\x)})--cycle;
\draw[green!50!black,very thick] (5.5,1.2)--(8,1.2) node[right,font=\normalsize]{$w$};
\foreach \i in {5.7,6.3,6.9,7.5}{\draw[->,green!50!black,thick] (\i,1.17)--(\i,0.05);}
\fill[gray!35] (7.4,-0.7) rectangle (8.6,-0.5);
\draw[line width=1.1pt] (7.4,-0.5)--(8.6,-0.5);
\path[fill=gray!30,draw=black,line width=1.1pt,line join=round] (8,0)--(7.7,-0.5)--(8.3,-0.5)--cycle;
\draw[->,red!75!black,very thick] (8,-1.95)--(8,-0.78); \node[font=\small,anchor=east] at (7.9,-1.7){$R_B$};
\draw[green!50!black,thick] (5.5,0.15)--(5.5,-1.669);
\draw[->,red!75!black,very thick] (5.0,0.6)--(5.0,-0.6);
\node[left,font=\small] at (4.95,-0.45){$V_x$};
\draw[->,red!75!black,very thick] (4.3,0.75) arc[start angle=100,end angle=265,radius=0.85];
\node[font=\small,red!75!black] at (3.5,0){$M_x$};
\draw[gray!70,line width=0.6pt,dotted] (5.5,-1.72)--(5.5,-2.85) (8,-0.85)--(8,-2.85);
\draw[<->,blue!70!black,thick] (5.5,-2.75)--(8,-2.75) node[midway,below]{$L/2-x$};
\end{scope}

\begin{scope}[xshift=7.2cm,yshift=-6.8cm]
\node[font=\small\bfseries] at (0,1.55){(c) Secci\'on $x$-$x$};
\draw[fill=green!12,draw=green!50!black,line width=1.2pt] (-0.3,-0.7) rectangle (0.3,0.7);
\draw[<->,blue!70!black,thick] (0.6,-0.7)--(0.6,0.7) node[midway,right,font=\small]{$y$};
\draw[<->,blue!70!black,thick] (-0.3,-0.95)--(0.3,-0.95) node[midway,below,font=\small]{$b$};
\node[font=\scriptsize,gray] at (0,-1.6){$y=h_0\sqrt{1-4x^2/L^2}$};
\end{scope}
\end{tikzpicture}
</script>

Figura 13: Problema 5: (a) viga, coordenadas desde el centro y corte en la sección $x$; (b) tramo derecho en equilibrio con $V_x$ y $M_x$; (c) sección rectangular $x$–$x$.

**Paso 4: propiedades de la sección rectangular.**

$$
I=\frac{b\,y^3}{12},\qquad c=\frac{y}{2},\qquad S=\frac{I}{c}=\frac{b\,y^2}{6} \tag{58}
$$

La altura $y$ es la incógnita; el módulo resistente $S$ crece como $y^2$.

**Paso 5: esfuerzo normal en función de $y$.**

$$
\sigma(x)=\frac{M(x)\,c}{I}=\frac{M(x)}{S}=\frac{6\,M(x)}{b\,y^2} \tag{59}
$$

**Paso 6: condición de resistencia constante.** Se exige $\sigma(x)=\sigma_{\mathrm{adm}}$ en cada sección y se despeja la altura:

$$
\frac{6\,M(x)}{b\,y^2}=\sigma_{\mathrm{adm}}\ \Rightarrow\ y^2=\frac{6\,M(x)}{b\,\sigma_{\mathrm{adm}}}=\frac{3w\left(L^2/4-x^2\right)}{b\,\sigma_{\mathrm{adm}}} \tag{60}
$$

En el centro ($x=0$) la altura es $h_0$:

$$
h_0^2=\frac{3wL^2}{4\,b\,\sigma_{\mathrm{adm}}}\ \Rightarrow\ h_0=\frac{L}{2}\sqrt{\frac{3w}{b\,\sigma_{\mathrm{adm}}}} \tag{61}
$$

Dividiendo $y^2$ entre $h_0^2$ (el factor $3w/(b\sigma_{\mathrm{adm}})$ se simplifica) se obtiene la altura en cualquier $x$:

$$
\frac{y^2}{h_0^2}=\frac{L^2/4-x^2}{L^2/4}=1-\frac{4x^2}{L^2}\ \Rightarrow\ y(x)=h_0\sqrt{1-\frac{4x^2}{L^2}} \tag{62}
$$

La ecuación equivale a $(2x/L)^2+(y/h_0)^2=1$: el perfil es una semielipse de semiejes $L/2$ (horizontal) y $h_0$ (vertical), con altura máxima en el centro y altura nula en los apoyos. Es la forma del dibujo. Si la coordenada se mide desde el apoyo izquierdo ($\xi=x+L/2$), $y(\xi)=\dfrac{2h_0}{L}\sqrt{\xi\,(L-\xi)}$.

**Tabla 4:** Problema 5: altura de la viga de resistencia constante

| $2x/L$ | 0 | 0,25 | 0,50 | 0,75 | 0,90 | 1,00 |
| ----- | ----- | ----- | ----- | ----- | ----- | ----- |
| $y/h_0$ | 1 | 0,968 | 0,866 | 0,661 | 0,436 | 0 |

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\draw[->] (-4.2,0)--(4.62,0) node[right,font=\small]{$2x/L$};
\draw[->] (-4.2,0)--(-4.2,4.95) node[above,font=\small]{$y/h_0$};
\foreach \x/\lbl in {-4.2/-1{,}0, -2.1/-0{,}5, 0/0{,}0, 2.1/0{,}5, 4.2/1{,}0}{
  \draw (\x,0.08)--(\x,-0.08) node[below,font=\scriptsize]{\lbl};
}
\foreach \y/\lbl in {0/0{,}0, 2.1/0{,}5, 4.2/1{,}0}{
  \draw (-4.12,\y)--(-4.28,\y) node[left,font=\scriptsize]{\lbl};
}
\draw[blue!60!black,very thick] plot[domain=0:180,samples=80] ({4.2*cos(\x)},{4.2*sin(\x)});
\draw[green!50!black,dotted,thick] (2.1,0)--(2.1,3.637)--(-4.2,3.637);
\fill[green!50!black] (2.1,3.637) circle (0.07);
\node[green!50!black,font=\scriptsize,anchor=south west] at (2.18,3.70){$0{,}866$};
\fill[red!75!black] (0,4.2) circle (0.08);
\node[red!75!black,font=\scriptsize,anchor=south] at (0,4.28){$h_0$};
\end{tikzpicture}
</script>

Figura 14: Problema 5: altura de la viga de resistencia constante: una semielipse, con $y=h_0$ en el centro, $y=0{,}866\,h_0$ en $2x/L=0{,}5$ e $y=0$ en los apoyos.

**Paso 7: comprobaciones y ahorro de material.**

* *Dimensiones.* $w/(b\,\sigma_{\mathrm{adm}})=(\mathrm{N/m})/(\mathrm{m}\cdot\mathrm{N/m^2})$ es adimensional, así que $h_0$ tiene unidades de longitud.
* *En $x=L/4$:* $y=h_0\sqrt{3/4}\approx 0{,}866\,h_0$ y $M=\frac{w}{2}\left(\frac{L^2}{4}-\frac{L^2}{16}\right)=\frac{3wL^2}{32}$; entonces $\sigma=\frac{6M}{by^2}=\frac{6\cdot 3wL^2/32}{b\cdot\frac{3}{4}h_0^2}=\frac{3}{4}\frac{wL^2}{b\,h_0^2}$, igual que en el centro, $\frac{6\,(wL^2/8)}{b\,h_0^2}=\frac{3}{4}\frac{wL^2}{b\,h_0^2}$.
* *Ahorro de material.* El área de la cara frontal es $\int_{-L/2}^{L/2}y\,dx=h_0\frac{L}{2}\int_{-1}^{1}\sqrt{1-s^2}\,ds=h_0\frac{L}{2}\cdot\frac{\pi}{2}=\frac{\pi}{4}Lh_0$, frente a $Lh_0$ de la viga prismática de altura $h_0$: la razón es $\pi/4\approx 0{,}785$, es decir, un ahorro de $21{,}5\,\%$.

**Paso 8: limitación práctica: el esfuerzo cortante.** La solución de flexión pura tiene un problema cerca de los apoyos, donde $y\to 0$ mientras la fuerza cortante vale $wL/2$. En una sección rectangular $\tau_{\max}=3V/(2by)$, que tiende a infinito cuando $y\to 0$. La forma elíptica solo es válida mientras el cortante no gobierne; la altura mínima en los apoyos debe cumplir

$$
y_{\min}=\frac{3\,V}{2\,b\,\tau_{\mathrm{adm}}}=\frac{3\,w\,L}{4\,b\,\tau_{\mathrm{adm}}} \tag{63}
$$

En la práctica, la viga se recorta en los apoyos con esa altura mínima. Además, la fórmula $\sigma=My/I$ supone una altura que varía lentamente, y cerca de los apoyos la pendiente de la semielipse es muy grande.

**Resultados del Problema 5**

* *Perfil de altura:* $y(x)=h_0\sqrt{1-4x^2/L^2}$, una semielipse, con $x$ medido desde el centro.
* *Altura en el centro:* $h_0=\dfrac{L}{2}\sqrt{\dfrac{3w}{b\,\sigma_{\mathrm{adm}}}}$. *Altura en los apoyos (flexión):* $y=0$.
* *Altura mínima por cortante:* $y_{\min}=\dfrac{3wL}{4\,b\,\tau_{\mathrm{adm}}}$. *Ahorro de material:* $\approx 21{,}5\,\%$ frente a la viga prismática de altura $h_0$.

---

### Problema 6: voladizo de resistencia constante

*Enunciado.* Determine la altura $h$ de la viga en voladizo de sección rectangular y ancho constante $b$, en función de $h_0$, $L$ y $x$, de modo que el esfuerzo normal máximo en la viga sea constante a lo largo de toda su longitud.

*Datos y supuestos.* Voladizo de longitud $L$, con sección rectangular de ancho $b$ constante y altura $h(x)$, y altura $h_0$ en el empotramiento. Carga uniforme $w$ en toda la longitud, como muestra el dibujo; se desprecia el peso propio. Como indica la figura, $x$ se mide desde el extremo libre hasta la sección, de modo que el empotramiento está en $x=L$. Es otro problema inverso, con la condición $\sigma_{\max}=\sigma_{\mathrm{adm}}$ constante.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[font=\scriptsize,gray] at (4,2.1){ancho $b$ constante; altura $h_0$ en el empotramiento y $h(x)$ variable (perfil por determinar)};
% empotramiento
\path[fill=gray!24,draw=black,line width=1.2pt,line join=round] (0,-2.3)--(0,0.45)--(0.55,0.85)--(0.55,-1.9)--cycle;
\path[fill=gray!20,draw=black,line width=1.2pt,line join=round] (-0.55,0.45)--(0,0.45)--(0.55,0.85)--(0,0.85)--cycle;
\path[fill=gray!30,draw=black,line width=1.2pt] (-0.55,-2.3) rectangle (0,0.45);
% viga
\path[fill=cyan!15,draw=black,line width=1.2pt,line join=round] (0,0)--(8,0)--(8.55,0.4)--(0.55,0.4)--cycle;
\path[fill=cyan!20,draw=black,line width=1.2pt,line join=round] (0,0)--(8,0)--plot[domain=8:0,samples=80]({\x},{-2.0*(1-(\x/8)^2)})--cycle;
% carga y cotas
\draw[green!50!black,very thick] (0.3,1.25)--(8.4,1.25);
\node[left,font=\normalsize] at (0.3,1.25){$w$};
\foreach \i in {0.5,1.2,...,8.0}{\draw[->,green!50!black,thick] (\i,1.22)--(\i,0.25);}
\draw[gray!70,line width=0.6pt] (-1.7,0)--(-0.6,0) (-1.7,-2.0)--(-0.6,-2.0);
\draw[<->,blue!70!black,thick] (-1.5,-2.0)--(-1.5,0) node[midway,left]{$h_0$};
\draw[gray!70,line width=0.6pt,dotted] (0,-2.35)--(0,-3.0) (8,-0.3)--(8,-3.0);
\draw[<->,blue!70!black,thick] (0,-2.9)--(8,-2.9) node[midway,above]{$L$};
\end{tikzpicture}
</script>

Figura 15: Enunciado del Problema 6: voladizo de sección rectangular de ancho $b$ constante, con altura $h_0$ en el empotramiento, bajo carga uniforme $w$ en toda su longitud. El borde inferior curvo representa el perfil $h(x)$, que es la incógnita.

**Paso 1: lectura del problema y estrategia.** Igual que en el Problema 5, la carga y el apoyo no dependen de la altura, así que primero se calcula $M(x)$ y después se impone $\sigma=6M/(bh^2)=\sigma_{\mathrm{adm}}$ para despejar $h$. Se corta a la distancia $x$ del extremo libre y se estudia el tramo libre, de longitud $x$ (no $L-x$); no hacen falta las reacciones del empotramiento. El brazo de la carga uniforme es $x/2$ (Fig. 16).

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[font=\small\bfseries,anchor=west] at (-1.2,2.7){(a) Viga, cargas y sistema de coordenadas};
% empotramiento
\path[fill=gray!24,draw=black,line width=1.2pt,line join=round] (0,-2.3)--(0,0.45)--(0.55,0.85)--(0.55,-1.9)--cycle;
\path[fill=gray!20,draw=black,line width=1.2pt,line join=round] (-0.55,0.45)--(0,0.45)--(0.55,0.85)--(0,0.85)--cycle;
\path[fill=gray!30,draw=black,line width=1.2pt] (-0.55,-2.3) rectangle (0,0.45);
% viga
\path[fill=cyan!15,draw=black,line width=1.2pt,line join=round] (0,0)--(8,0)--(8.55,0.4)--(0.55,0.4)--cycle;
\path[fill=cyan!20,draw=black,line width=1.2pt,line join=round] (0,0)--(8,0)--plot[domain=8:0,samples=80]({\x},{-2.0*(1-(\x/8)^2)})--cycle;
% carga y corte
\draw[green!50!black,very thick] (0.3,1.25)--(8.4,1.25);
\node[left,font=\normalsize] at (0.3,1.25){$w$};
\foreach \i in {0.5,1.2,...,8.0}{\draw[->,green!50!black,thick] (\i,1.22)--(\i,0.25);}
\draw[green!50!black,dashed,thick] (3,0)--(3,-1.719)--(3.55,-1.319)--(3.55,0.4)--cycle;
\node[green!50!black,font=\small,anchor=north west] at (3.1,-1.85){secci\'on $x$-$x$};
\draw[gray!70,line width=0.6pt] (-1.7,0)--(-0.6,0) (-1.7,-2.0)--(-0.6,-2.0);
\draw[<->,blue!70!black,thick] (-1.5,-2.0)--(-1.5,0) node[midway,left]{$h_0$};
\draw[gray!70,line width=0.6pt,dotted] (3,-1.8)--(3,-3.3) (8,-0.3)--(8,-3.3) (0,-2.35)--(0,-3.8);
\draw[<->,green!50!black,thick] (3,-3.2)--(8,-3.2) node[midway,above]{$x$};
\draw[<->,blue!70!black,thick] (0,-3.7)--(8,-3.7) node[midway,above]{$L$};

\begin{scope}[yshift=-6.6cm,xshift=-2.6cm]
\node[font=\small\bfseries,anchor=west] at (1.4,2.1){(b) Tramo libre en equilibrio};
\path[fill=cyan!15,draw=black,line width=1.2pt,line join=round] (3,0)--(8,0)--(8.55,0.4)--(3.55,0.4)--cycle;
\path[fill=cyan!20,draw=black,line width=1.2pt,line join=round] (3,0)--(8,0)--plot[domain=8:3,samples=60]({\x},{-2.0*(1-(\x/8)^2)})--cycle;
\draw[green!50!black,very thick] (3.3,1.25)--(8.4,1.25) node[right,font=\normalsize]{$w$};
\foreach \i in {3.5,4.2,...,8.0}{\draw[->,green!50!black,thick] (\i,1.22)--(\i,0.25);}
\draw[green!50!black,thick] (3,0.1)--(3,-1.719);
\draw[->,red!75!black,very thick] (2.5,-0.6)--(2.5,0.6);
\node[left,font=\small] at (2.45,-0.4){$V_x$};
\draw[->,red!75!black,very thick] (1.8,0.75) arc[start angle=100,end angle=265,radius=0.85];
\node[font=\small,red!75!black] at (1.0,0){$M_x$};
\draw[gray!70,line width=0.6pt,dotted] (3,-1.8)--(3,-2.15) (8,-0.3)--(8,-2.15);
\draw[<->,blue!70!black,thick] (3,-2.05)--(8,-2.05) node[midway,above]{$x$};
\end{scope}

\begin{scope}[xshift=7.4cm,yshift=-6.1cm]
\node[font=\small\bfseries] at (0,1.55){(c) Secci\'on $x$-$x$};
\draw[fill=green!12,draw=green!50!black,line width=1.2pt] (-0.3,-0.6) rectangle (0.3,0.6);
\draw[<->,blue!70!black,thick] (0.6,-0.6)--(0.6,0.6) node[midway,right,font=\small]{$h$};
\draw[<->,blue!70!black,thick] (-0.3,-0.85)--(0.3,-0.85) node[midway,below,font=\small]{$b$};
\node[font=\scriptsize,gray] at (0,-1.5){$h=h(x)$};
\end{scope}
\end{tikzpicture}
</script>

Figura 16: Problema 6: (a) viga, cargas y corte en la sección $x$ (medida desde el extremo libre); (b) tramo libre en equilibrio con $V_x$ y $M_x$; (c) sección rectangular $x$–$x$.

**Paso 2: fuerzas internas, por el método de las secciones.** Sobre el tramo libre actúa la carga uniforme $w$ en una longitud $x$; su resultante es $w\,x$ y está a $x/2$ de la sección. El equilibrio de fuerzas verticales y de momentos respecto a la sección da

$$
V(x)=w\,x,\qquad M(x)=w\,x\cdot\frac{x}{2}=\frac{w\,x^2}{2} \tag{64}
$$

*Comprobaciones.* $dM/dx=wx=V$; en el empotramiento ($x=L$) $M_{\max}=wL^2/2$, el valor conocido del voladizo con carga uniforme; y en el extremo libre $M=0$ y $V=0$.

**Paso 3: propiedades de la sección rectangular.**

$$
I=\frac{b\,h^3}{12},\qquad c=\frac{h}{2},\qquad S=\frac{b\,h^2}{6} \tag{65}
$$

**Paso 4: esfuerzo normal en función de $h$.**

$$
\sigma(x)=\frac{M(x)}{S}=\frac{6\,M(x)}{b\,h^2}=\frac{3\,w\,x^2}{b\,h^2} \tag{66}
$$

**Paso 5: condición de resistencia constante.** Se exige $\sigma(x)=\sigma_{\mathrm{adm}}$ y se despeja $h$:

$$
\frac{3wx^2}{b\,h^2}=\sigma_{\mathrm{adm}}\ \Rightarrow\ h^2=\frac{3\,w\,x^2}{b\,\sigma_{\mathrm{adm}}} \tag{67}
$$

La constante se fija con $h=h_0$ en $x=L$:

$$
h_0^2=\frac{3wL^2}{b\,\sigma_{\mathrm{adm}}}\ \Rightarrow\ \sigma_{\mathrm{adm}}=\frac{3wL^2}{b\,h_0^2},\qquad h_0=L\sqrt{\frac{3w}{b\,\sigma_{\mathrm{adm}}}} \tag{68}
$$

Dividiendo $h^2$ entre $h_0^2$:

$$
\frac{h^2}{h_0^2}=\frac{x^2}{L^2}\ \Rightarrow\ h(x)=h_0\,\frac{x}{L} \tag{69}
$$

La altura crece linealmente desde la punta ($h=0$) hasta el empotramiento ($h=h_0$): el perfil es triangular. Medida desde el empotramiento ($\xi=L-x$), la misma ley es $h=h_0(1-\xi/L)$. La razón es que $M\propto x^2$ y $S\propto h^2$, de modo que $\sigma$ es constante cuando $h\propto x$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
% empotramiento
\path[fill=gray!24,draw=black,line width=1.2pt,line join=round] (0,-2.3)--(0,0.45)--(0.55,0.85)--(0.55,-1.9)--cycle;
\path[fill=gray!20,draw=black,line width=1.2pt,line join=round] (-0.55,0.45)--(0,0.45)--(0.55,0.85)--(0,0.85)--cycle;
\path[fill=gray!30,draw=black,line width=1.2pt] (-0.55,-2.3) rectangle (0,0.45);
% viga triangular obtenida
\path[fill=cyan!15,draw=black,line width=1.2pt,line join=round] (0,0)--(8,0)--(8.55,0.4)--(0.55,0.4)--cycle;
\path[fill=cyan!25,draw=black,line width=1.2pt,line join=round] (8,0)--(8,-0.03)--(8.55,0.37)--(8.55,0.4)--cycle;
\path[fill=cyan!20,draw=black,line width=1.2pt,line join=round] (0,0)--(8,0)--(8,-0.03)--(0,-2.0)--cycle;
% perfil curvo ilustrativo
\draw[gray!80,dashed,line width=0.9pt] plot[domain=0:8,samples=60]({\x},{-2.0*(1-(\x/8)^2)});
\draw[green!50!black,dashed,thick] (3,0)--(3,-1.25)--(3.55,-0.85)--(3.55,0.4)--cycle;
\node[green!50!black,font=\small,anchor=east] at (2.9,-0.45){$h=h_0\,x/L$};
\draw[gray!70,line width=0.6pt] (-1.7,0)--(-0.6,0) (-1.7,-2.0)--(-0.6,-2.0);
\draw[<->,blue!70!black,thick] (-1.5,-2.0)--(-1.5,0) node[midway,left]{$h_0$};
\draw[gray!70,line width=0.6pt,dotted] (3,-1.3)--(3,-2.95) (8,-0.3)--(8,-2.95) (0,-2.35)--(0,-3.45);
\draw[<->,green!50!black,thick] (3,-2.85)--(8,-2.85) node[midway,above]{$x$};
\draw[<->,blue!70!black,thick] (0,-3.35)--(8,-3.35) node[midway,above]{$L$};
% leyenda
\draw[black,line width=1.5pt] (0.2,-4.15)--(1.0,-4.15); \node[font=\small,anchor=west] at (1.1,-4.15){perfil obtenido para carga uniforme: $h=h_0\,x/L$ (recto)};
\draw[gray!80,dashed,line width=0.9pt] (0.2,-4.65)--(1.0,-4.65); \node[font=\small,anchor=west] at (1.1,-4.65){esquema del enunciado (curvo, solo ilustrativo)};
\end{tikzpicture}
</script>

Figura 17: Problema 6: perfil obtenido para carga uniforme, $h(x)=h_0\,x/L$, con $x$ medido desde el extremo libre, comparado con el esquema curvo del enunciado.

**Paso 6: comprobaciones y ahorro de material.**

* *En $x=L/2$:* $h=h_0/2$ y $M=wL^2/8$, de modo que $\sigma=\frac{6\,(wL^2/8)}{b\,h_0^2/4}=\frac{3wL^2}{b\,h_0^2}$, igual que en el empotramiento, donde $\sigma=\frac{6\,(wL^2/2)}{b\,h_0^2}=\frac{3wL^2}{b\,h_0^2}$.
* *Dimensiones.* $h_0=L\sqrt{3w/(b\sigma_{\mathrm{adm}})}$ y $w/(b\sigma_{\mathrm{adm}})$ es adimensional, así que $h_0$ tiene unidades de longitud.
* *Integración numérica.* Con $L=w=b=\sigma_{\mathrm{adm}}=1$, el cálculo de $6M/(bh^2)$ con $h=h_0x/L$ da $1$ en todas las secciones evaluadas.
* *Ahorro de material.* El área de la cara frontal triangular es $Lh_0/2$, frente a $Lh_0$ de una viga prismática de altura $h_0$: ahorro de $50\,\%$.

**Paso 7: esfuerzo cortante y limitaciones prácticas.** A diferencia del Problema 5, aquí el cortante no diverge. En una sección rectangular,

$$
\tau_{\max}=\frac{3V}{2\,b\,h}=\frac{3\,w\,x}{2\,b\,h_0\,x/L}=\frac{3\,w\,L}{2\,b\,h_0} \tag{70}
$$

que resulta constante en toda la viga: en la punta $h\to 0$, pero $V$ también tiende a 0, así que el cociente se mantiene finito. Con carga uniforme, el perfil triangular es consistente en flexión y en cortante. En la práctica una viga real no puede terminar en altura cero; se deja una altura mínima para apoyar la carga, y la curvatura $M/EI=2\sigma_{\mathrm{adm}}/(E\,h)$ crece sin límite cuando $h\to 0$, de modo que la deformación cerca de la punta es muy sensible a esa altura mínima.

*Nota sobre el dibujo.* El borde inferior del dibujo del enunciado es curvo porque representa el perfil desconocido $h(x)$. Con carga uniforme $w$ el cálculo da un perfil recto (Fig. 17). Un perfil curvo, parabólico, aparece con una carga concentrada $P$ en el extremo: entonces $M=Px$, $\sigma=6Px/(bh^2)$ y la condición da $h=h_0\sqrt{x/L}$. Con carga puntual el cortante es constante, $V=P$, y $\tau=3P/(2bh)$ crece sin límite hacia la punta, por lo que sí necesitaría una altura mínima por cortante. Como el enunciado indica una carga distribuida $w$, la respuesta es la lineal.

**Resultados del Problema 6**

* *Perfil de altura:* $h(x)=h_0\,x/L$, con $x$ medida desde el extremo libre (perfil triangular).
* *Constante:* $h_0=L\sqrt{\dfrac{3w}{b\,\sigma_{\mathrm{adm}}}}$, es decir, $\sigma_{\mathrm{adm}}=\dfrac{3wL^2}{b\,h_0^2}$.
* *Esfuerzo cortante máximo:* $\tau=\dfrac{3wL}{2\,b\,h_0}$, constante en toda la viga. *Ahorro de material:* $50\,\%$ frente a la viga prismática de altura $h_0$.

### Problema 7: voladizo troncocónico circular ($3d \to d$) bajo carga triangular

*Enunciado.* Determine el esfuerzo normal máximo $\sigma_{\max}$, la posición de la sección crítica, el giro y la deflexión en el extremo libre de un voladizo troncocónico de longitud $L$, diámetro $3d$ en el empotramiento y $d$ en la punta, sometido a una carga distribuida triangular que crece linealmente desde $0$ en el empotramiento hasta $q$ en el extremo libre.

*Datos y supuestos.* Longitud $L$; diámetro en $x=0$ igual a $3d$; diámetro en $x=L$ igual a $d$; módulo de elasticidad $E$. La carga actúa verticalmente hacia abajo con intensidad lineal $q(\xi)=q\,\xi/L$. Se desprecia el peso propio.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(9.65,0) node[right,font=\scriptsize]{$x$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,2.45) node[above,font=\scriptsize]{$y$};
  % empotramiento circular 3D
  \fill[gray!22] (-0.85,1.55)--(0,1.55)--(0,-1.55)--(-0.85,-1.55)--cycle;
  \fill[gray!22] (-0.85,0) ellipse (0.403cm and 1.55cm);
  \draw[line width=1.25pt] (-0.85,1.55)--(0,1.55) (-0.85,-1.55)--(0,-1.55);
  \draw[line width=1.25pt] (-0.85,1.55) arc[start angle=90,end angle=270,x radius=0.403cm,y radius=1.55cm];
  \draw[fill=gray!18,line width=1.25pt] (0,0) ellipse (0.403cm and 1.55cm);
  % tronco de cono 3D
  \fill[cyan!20] (0,1.2)--(8,0.4)--(8,-0.4)--(0,-1.2)--cycle;
  \fill[cyan!20] (8,0) ellipse (0.104cm and 0.4cm);
  \draw[line width=1.25pt] (0,1.2)--(8,0.4) (0,-1.2)--(8,-0.4);
  \draw[line width=1.25pt] (0,1.2) arc[start angle=90,end angle=270,x radius=0.312cm,y radius=1.2cm];
  \draw[dashed,black!40,line width=0.75pt] (0,-1.2) arc[start angle=-90,end angle=90,x radius=0.312cm,y radius=1.2cm];
  \draw[line width=1.25pt] (8,0) ellipse (0.104cm and 0.4cm);
  \draw[dashdotted,black!55,line width=0.7pt] (-0.15,0)--(8.25,0);
  % carga triangular
  \draw[green!55!black,very thick] (0,1.2)--(8,2.05) node[right,font=\small]{$q$};
  \foreach \i in {1,2,...,8}{\draw[->,>=stealth,green!55!black,thick] (\i,{1.2+0.10625*\i})--(\i,{1.2-0.1*\i+0.04});}
  \draw[->,>=stealth,red!75!black,very thick] (5.333,2.55)--(5.333,1.82);
  \node[red!75!black,font=\scriptsize,anchor=south] at (5.333,2.58){$W=\frac{1}{2}qL\ (x_G=\frac{2}{3}L)$};
  % cotas
  \draw[gray!65,line width=0.55pt] (-1.85,1.2)--(-0.85,1.2) (-1.85,-1.2)--(-0.85,-1.2);
  \draw[<->,>=stealth,blue!70!black,thick] (-1.65,-1.2)--(-1.65,1.2) node[midway,left,font=\scriptsize]{$3d$};
  \draw[gray!65,line width=0.55pt] (8,0.4)--(8.85,0.4) (8,-0.4)--(8.85,-0.4);
  \draw[<->,>=stealth,blue!70!black,thick] (8.65,-0.4)--(8.65,0.4);
  \node[blue!70!black,font=\scriptsize,right] at (8.68,0.24){$d$};
  \draw[gray!65,line width=0.55pt,dotted] (0,-1.62)--(0,-2.25) (8,-0.45)--(8,-2.25);
  \draw[<->,>=stealth,blue!70!black,thick] (0,-2.12)--(8,-2.12) node[midway,above,font=\scriptsize]{$L$};
\end{tikzpicture}
</script>

Figura 37.1: Problema 37: voladizo troncocónico $3d\to d$ bajo carga triangular $q(\xi)=q\xi/L$.

**Paso 1: fórmulas geométricas de la sección y equilibrio global en el empotramiento.** Colocamos el origen $x=0$ en el empotramiento izquierdo y definimos la coordenada adimensional $\alpha=x/L\in[0,1]$. Interpolando linealmente el diámetro entre $x=0$ ($3d$) y $x=L$ ($d$):

$$
d_x = d_{\mathrm{inicial}}+\frac{d_{\mathrm{final}}-d_{\mathrm{inicial}}}{L}\,x = 3d+\frac{d-3d}{L}\,x = 3d-2d\,\frac{x}{L} = d(3-2\alpha)
$$

*Verificación en extremos:* si $\alpha=0\implies d_0=3d$; si $\alpha=1\implies d_L=d(3-2)=d$. Para una sección circular maciza de diámetro $D=d_x$, el momento de inercia centroidal $I_x$ y el módulo resistente elástico $S_x$ son:

$$
\begin{aligned}
I_x &= \frac{\pi\,d_x^4}{64} = \frac{\pi\big[d(3-2\alpha)\big]^4}{64} = \frac{\pi\,d^4}{64}(3-2\alpha)^4, \\
S_x &= \frac{I_x}{d_x/2} = \frac{\pi\,d_x^3}{32} = \frac{\pi\,d^3}{32}(3-2\alpha)^3.
\end{aligned}
$$

La carga triangular tiene base $L$ y altura $q$, por lo que su resultante total es $W=\frac{1}{2}qL$ hacia abajo, ubicada en el centroide del triángulo a $x_G=\frac{2}{3}L$ del empotramiento:

$$
\begin{aligned}
\sum F_y &= 0 \implies R_A = W = \frac{1}{2}qL\ (\uparrow), \\
\sum M_A &= 0 \implies M_A = W\cdot x_G = \left(\frac{1}{2}qL\right)\left(\frac{2}{3}L\right) = \frac{1}{3}qL^2\ (\circlearrowleft).
\end{aligned}
$$

**Paso 2: corte transversal y cálculo de $V_x$ y $M_x$ desde cero.** Hacemos un corte imaginario en $x=\alpha L$ y aislamos el **tramo libre derecho** $[x,L]$, de longitud $\Delta L=L-x=L(1-\alpha)$ (Figura 37.2b). En la sección de corte la ordenada de la carga vale $q(x)=q\frac{x}{L}=q\alpha$, mientras que en la punta vale $q$. La carga distribuida sobre el tramo aislado forma un **trapecio** de base menor $q\alpha$, base mayor $q$ y longitud $L(1-\alpha)$, que descomponemos en dos figuras elementales:

1. **Rectángulo inferior** de altura $q\alpha$ y base $L(1-\alpha)$: su resultante es $F_1=qL\alpha(1-\alpha)$, aplicada en su centro geométrico a distancia $d_1=\frac{L(1-\alpha)}{2}$ de la sección de corte.
2. **Triángulo superior** de altura $q(1-\alpha)$ y base $L(1-\alpha)$: su resultante es $F_2=\frac{qL}{2}(1-\alpha)^2$, aplicada en su centroide (a $2/3$ desde el vértice agudo en el corte) a distancia $d_2=\frac{2}{3}L(1-\alpha)$ de la sección de corte.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
  % (a) Viga completa y plano de corte
  \node[font=\small\bfseries,blue!60!black,anchor=west] at (-1.5,3.45){(a) Viga completa y plano de corte $x$-$x$};
  \fill[gray!22] (-0.8,1.45)--(0,1.45)--(0,-1.45)--(-0.8,-1.45)--cycle;
  \fill[gray!22] (-0.8,0) ellipse (0.377cm and 1.45cm);
  \draw[line width=1.25pt] (-0.8,1.45)--(0,1.45) (-0.8,-1.45)--(0,-1.45);
  \draw[line width=1.25pt] (-0.8,1.45) arc[start angle=90,end angle=270,x radius=0.377cm,y radius=1.45cm];
  \draw[fill=gray!18,line width=1.25pt] (0,0) ellipse (0.377cm and 1.45cm);
  \fill[cyan!20] (0,1.12)--(8.4,0.38)--(8.4,-0.38)--(0,-1.12)--cycle;
  \fill[cyan!20] (8.4,0) ellipse (0.099cm and 0.38cm);
  \draw[line width=1.25pt] (0,1.12)--(8.4,0.38) (0,-1.12)--(8.4,-0.38);
  \draw[line width=1.25pt] (0,1.12) arc[start angle=90,end angle=270,x radius=0.291cm,y radius=1.12cm];
  \draw[dashed,black!40,line width=0.75pt] (0,-1.12) arc[start angle=-90,end angle=90,x radius=0.291cm,y radius=1.12cm];
  \draw[line width=1.25pt] (8.4,0) ellipse (0.099cm and 0.38cm);
  \draw[dashdotted,black!55,line width=0.7pt] (-0.15,0)--(8.65,0);
  \draw[green!55!black,very thick] (0,1.12)--(8.4,1.95) node[right,font=\small]{$q$};
  \foreach \i in {1.05,2.10,...,7.35}{\draw[->,>=stealth,green!55!black,thick] (\i,{1.12+0.0988*\i})--(\i,{1.12-0.0881*\i+0.04});}
  \draw[->,>=stealth,green!55!black,thick] (8.4,1.95)--(8.4,0.42);
  \draw[green!55!black,dashed,thick] (3.36,0) ellipse (0.19cm and 0.824cm);
  \node[green!55!black,font=\scriptsize,anchor=north] at (3.36,-0.92){corte $x$-$x$};
  \draw[gray!65,line width=0.55pt,dotted] (0,1.60)--(0,2.55) (3.36,1.52)--(3.36,2.55) (8.4,2.02)--(8.4,2.55);
  \draw[<->,>=stealth,green!55!black,thick] (0,2.42)--(3.36,2.42) node[midway,above,font=\scriptsize]{$x=\alpha L$};
  \draw[<->,>=stealth,blue!70!black,thick] (3.36,2.42)--(8.4,2.42) node[midway,above,font=\scriptsize]{$L(1-\alpha)$};

  % (b) Tramo libre en equilibrio
  \begin{scope}[yshift=-5.55cm]
    \node[font=\small\bfseries,blue!60!black,anchor=west] at (-1.5,2.35){(b) Tramo libre $[x,L]$ (rect\'angulo + tri\'angulo)};
    \fill[cyan!20] (0,0.824)--(5.04,0.38)--(5.04,-0.38)--(0,-0.824)--cycle;
    \fill[cyan!20] (5.04,0) ellipse (0.099cm and 0.38cm);
    \draw[line width=1.25pt] (0,0.824)--(5.04,0.38) (0,-0.824)--(5.04,-0.38);
    \draw[line width=1.25pt] (0,0.824) arc[start angle=90,end angle=270,x radius=0.214cm,y radius=0.824cm];
    \draw[dashed,black!40,line width=0.75pt] (0,-0.824) arc[start angle=-90,end angle=90,x radius=0.214cm,y radius=0.824cm];
    \draw[line width=1.25pt] (5.04,0) ellipse (0.099cm and 0.38cm);
    \draw[dashdotted,black!55,line width=0.7pt] (-0.15,0)--(5.29,0);
    \draw[green!55!black,dashed,thick] (0,0) ellipse (0.19cm and 0.824cm);
    \fill[green!12] (0,1.25)--(0,1.45)--(5.04,1.95)--(5.04,1.25)--cycle;
    \draw[green!55!black,very thick] (0,1.45)--(5.04,1.95) node[right,font=\scriptsize]{$q$};
    \draw[green!55!black,dashed,thick] (0,1.45)--(5.04,1.45);
    \draw[green!55!black,thick] (0,1.25)--(5.04,1.25);
    \node[green!55!black,font=\scriptsize,left] at (-0.06,1.35){$q\alpha$};
    \draw[->,>=stealth,red!75!black,very thick] (2.52,1.21)--(2.52,0.58) node[left,pos=0.48,font=\scriptsize]{$F_1$};
    \draw[->,>=stealth,red!75!black,very thick] (3.36,1.21)--(3.36,0.52) node[right,pos=0.48,font=\scriptsize]{$F_2$};
    \draw[->,>=stealth,red!75!black,very thick] (-0.42,-0.92)--(-0.42,0.48) node[left,font=\scriptsize,pos=0.88]{$V_x$};
    \draw[->,>=stealth,red!75!black,very thick] (-1.05,0.62) arc[start angle=100,end angle=265,radius=0.68];
    \node[font=\scriptsize,red!75!black] at (-1.58,0){$M_x$};
    \draw[gray!65,line width=0.55pt,dotted] (0,-0.88)--(0,-1.65) (5.04,-0.42)--(5.04,-1.65);
    \draw[<->,>=stealth,blue!70!black,thick] (0,-1.52)--(5.04,-1.52) node[midway,below,font=\scriptsize]{$L-x=L(1-\alpha)$};
  \end{scope}

  % (c) Sección transversal
  \begin{scope}[xshift=9.35cm,yshift=-5.55cm]
    \node[font=\small\bfseries,blue!60!black] at (0,2.35){(c) Secci\'on $x$-$x$};
    \draw[fill=green!12,draw=green!55!black,line width=1.25pt] (0,0) circle (0.76);
    \draw[dashdotted,black!55,line width=0.7pt] (-1.05,0)--(1.05,0) node[right,font=\scriptsize]{$z$};
    \draw[<->,>=stealth,blue!70!black,thick] (-0.76,0)--(0.76,0);
    \node[blue!70!black,font=\scriptsize,fill=white,inner sep=1.2pt] at (0,0.24){$d_x$};
    \node[font=\scriptsize,gray!75!black] at (0,-1.18){$d_x=d(3-2\alpha)$};
    \node[font=\scriptsize,gray!75!black] at (0,-1.62){$S_x=\frac{\pi}{32}d^3(3-2\alpha)^3$};
  \end{scope}
\end{tikzpicture}
</script>

Figura 37.2: Problema 37: método de las secciones con descomposición trapezoidal de la carga sobre $[x,L]$.

Aplicamos equilibrio estático al tramo libre $[x,L]$ ($\sum F_y=0$ y $\sum M_{\text{corte}}=0$):

$$
\begin{aligned}
V_x &= F_1 + F_2 = qL\alpha(1-\alpha) + \frac{qL}{2}(1-\alpha)^2 = \frac{q\,L}{2}(1-\alpha^2), \\[4pt]
M_x &= F_1 d_1 + F_2 d_2 = qL\alpha(1-\alpha)\cdot\frac{L(1-\alpha)}{2} + \frac{qL}{2}(1-\alpha)^2\cdot\frac{2}{3}L(1-\alpha) \\
    &= \frac{q\,L^2}{6}(1-\alpha)^2\big[3\alpha+2(1-\alpha)\big] = \frac{q\,L^2}{6}(1-\alpha)^2(2+\alpha).
\end{aligned}
$$

*Comprobación:* En $\alpha=0$, $V_0=\frac{1}{2}qL=R_A$ y $M_0=\frac{1}{3}qL^2=M_A$. Además, expandiendo $(1-\alpha)^2(2+\alpha)=2-3\alpha+\alpha^3$, se verifica $\frac{dM_x}{dx}=\frac{1}{L}\frac{dM_x}{d\alpha}=\frac{qL}{6}(-3+3\alpha^2)=-V_x$.

**Paso 3: esfuerzo normal máximo y localización de la sección crítica.** Sustituimos $M_x$ y $S_x$ en la fórmula de Navier $\sigma_x=M_x/S_x$:

$$
\sigma_x = \frac{M_x}{S_x} = \frac{\frac{qL^2}{6}(1-\alpha)^2(2+\alpha)}{\frac{\pi d^3}{32}(3-2\alpha)^3} = \frac{16\,q\,L^2}{3\,\pi\,d^3}\,\underbrace{\frac{(1-\alpha)^2(2+\alpha)}{(3-2\alpha)^3}}_{\sigma'(\alpha)}
$$

Para hallar el máximo de $\sigma'(\alpha)=u(\alpha)/v(\alpha)$ aplicamos la regla del cociente con $u(\alpha)=(1-\alpha)^2(2+\alpha)$ ($u'=-3(1-\alpha)(1+\alpha)$) y $v(\alpha)=(3-2\alpha)^3$ ($v'=-6(3-2\alpha)^2$):

$$
\begin{aligned}
\frac{d\sigma'}{d\alpha} &= \frac{-3(1-\alpha)(1+\alpha)(3-2\alpha)^3 - (1-\alpha)^2(2+\alpha)\big[-6(3-2\alpha)^2\big]}{(3-2\alpha)^6} \\
&= \frac{3(1-\alpha)\big[(-3-\alpha+2\alpha^2) + (4-2\alpha-2\alpha^2)\big]}{(3-2\alpha)^4} = \frac{3(1-\alpha)(1-3\alpha)}{(3-2\alpha)^4} = 0.
\end{aligned}
$$

En el interior de la viga ($\alpha<1$), el numerador se anula únicamente cuando $1-3\alpha=0\implies\alpha^*=\frac{1}{3}$. Analizando el signo: para $0\le\alpha<1/3$, $(1-3\alpha)>0\implies\frac{d\sigma'}{d\alpha}>0$ (creciente); para $1/3<\alpha<1$, $(1-3\alpha)<0\implies\frac{d\sigma'}{d\alpha}<0$ (decreciente). Por tanto, $x^*=L/3$ ($d_{x^*}=\frac{7}{3}d$) es un **máximo absoluto**:

$$
\sigma_{\max} = \frac{16\,q\,L^2}{3\,\pi\,d^3}\cdot\frac{(1-1/3)^2(2+1/3)}{(7/3)^3} = \frac{16\,q\,L^2}{3\,\pi\,d^3}\cdot\frac{(2/3)^2(7/3)}{(7/3)^3} = \frac{64\,q\,L^2}{147\,\pi\,d^3}
$$

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,xscale=9.2,yscale=34]
  \node[font=\small\bfseries,blue!60!black] at (0.5,0.128){Perfil del esfuerzo normal adimensional $\sigma'(\alpha)=\sigma_x/(16qL^2/3\pi d^3)$};
  \foreach \y in {0.02,0.04,0.06,0.08,0.10}{\draw[gray!20] (0,\y)--(1,\y);}
  \foreach \x in {0.2,0.4,0.6,0.8,1.0}{\draw[gray!20] (\x,0)--(\x,0.10);}
  \fill[cyan!14] (0,0)--(0,0.0741)--(0.1,0.0775)--(0.2,0.0801)--(0.3333,0.0816)--(0.5,0.0781)--(0.65,0.0661)--(0.8,0.0408)--(0.9,0.0168)--(1,0)--cycle;
  \draw[blue!60!black,very thick] plot[smooth] coordinates {(0,0.0741)(0.1,0.0775)(0.2,0.0801)(0.3333,0.0816)(0.5,0.0781)(0.65,0.0661)(0.8,0.0408)(0.9,0.0168)(1,0)};
  \draw[green!55!black,dashed,thick] (0,0.0741)--(1,0.0741);
  \draw[red!75!black,dotted,thick] (0.3333,0)--(0.3333,0.0816);
  \node[circle,fill=red!75!black,inner sep=1.6pt] at (0.3333,0.0816) {};
  \node[red!75!black,font=\scriptsize,anchor=south west] at (0.35,0.083){$\sigma'_{\max}=4/49\approx0{,}0816$ ($\alpha^*=1/3$)};
  \node[green!55!black,font=\scriptsize,anchor=north west,fill=cyan!14,inner sep=1.5pt] at (0.02,0.0715){Viga prism\'atica $3d$: $\sigma'_{\mathrm{ref}}=2/27\approx0{,}0741$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(1.04,0) node[right,font=\scriptsize]{$\alpha=x/L$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,0.112) node[above,font=\scriptsize]{$\sigma'(\alpha)$};
  \foreach \x/\t in {0/{0,0},0.2/{0,2},0.4/{0,4},0.6/{0,6},0.8/{0,8},1/{1,0}}{\draw (\x,0)--(\x,-0.002) node[below,font=\scriptsize]{\t};}
  \foreach \y/\t in {0/{0,00},0.02/{0,02},0.04/{0,04},0.06/{0,06},0.08/{0,08},0.10/{0,10}}{\draw (0,\y)--(-0.012,\y) node[left,font=\scriptsize]{\t};}
\end{tikzpicture}
</script>

Figura 37.3: Problema 37: perfil del esfuerzo normal $\sigma'(\alpha)$ con pico en $x^*=L/3$.

**Paso 4: integración paso a paso de giro y deflexión en el extremo libre.** Como el empotramiento en $x=0$ impide tanto el giro ($\theta_0=0$) como la flecha ($w_0=0$), por los teoremas de Mohr:

$$
\frac{M_x}{EI_x} = \frac{\frac{qL^2}{6}(1-\alpha)^2(2+\alpha)}{E\frac{\pi d^4}{64}(3-2\alpha)^4} = \frac{32\,q\,L^2}{3\,E\,\pi\,d^4}\frac{(1-\alpha)^2(2+\alpha)}{(3-2\alpha)^4}
$$

Hacemos el cambio de variable $c=3-2\alpha$ ($\alpha=\frac{3-c}{2}$, $1-\alpha=\frac{c-1}{2}$, $2+\alpha=\frac{7-c}{2}$, $dx=-\frac{L}{2}\,dc$, límites $c\in[1,3]$). Como $(1-\alpha)^2(2+\alpha)=\frac{-c^3+9c^2-15c+7}{8}$, dividimos entre $c^4$ e integramos para el giro $\theta$:

$$
\begin{aligned}
\theta &= \int_0^L\frac{M_x}{EI_x}\,dx = \frac{32qL^2}{3E\pi d^4}\int_1^3\frac{-c^3+9c^2-15c+7}{8c^4}\,\frac{L}{2}\,dc = \frac{2qL^3}{3E\pi d^4}\int_1^3\left(-\frac{1}{c}+\frac{9}{c^2}-\frac{15}{c^3}+\frac{7}{c^4}\right)dc \\
       &= \frac{2qL^3}{3E\pi d^4}\left[-\ln c-\frac{9}{c}+\frac{15}{2c^2}-\frac{7}{3c^3}\right]_1^3 = \frac{2qL^3}{3E\pi d^4}\left[\left(-\ln 3-\frac{365}{162}\right)-\left(-\frac{621}{162}\right)\right] \\
       &= \frac{2qL^3}{3E\pi d^4}\left(\frac{128}{81}-\ln 3\right) \approx 0{,}3211\,\frac{q\,L^3}{E\,\pi\,d^4}.
\end{aligned}
$$

Para la deflexión $\delta_{\max}$, multiplicamos por $L-x=L\frac{c-1}{2}$. Expandiendo $(c-1)(-c^3+9c^2-15c+7)=-c^4+10c^3-24c^2+22c-7$ y dividiendo entre $c^4$:

$$
\begin{aligned}
\delta_{\max} &= \int_0^L(L-x)\,\frac{M_x}{EI_x}\,dx = \frac{qL^4}{3E\pi d^4}\int_1^3\left(-1+\frac{10}{c}-\frac{24}{c^2}+\frac{22}{c^3}-\frac{7}{c^4}\right)dc \\
              &= \frac{qL^4}{3E\pi d^4}\left[-c+10\ln c+\frac{24}{c}-\frac{11}{c^2}+\frac{7}{3c^3}\right]_1^3 = \frac{qL^4}{3E\pi d^4}\left[\left(10\ln 3+\frac{313}{81}\right)-\frac{1161}{81}\right] \\
              &= \frac{qL^4}{3E\pi d^4}\left(10\ln 3-\frac{848}{81}\right) \approx 0{,}1723\,\frac{q\,L^4}{E\,\pi\,d^4}.
\end{aligned}
$$

**Paso 5: comparación con la viga prismática de diámetro $3d$.** Para un cilindro uniforme de diámetro $3d$ ($I_{\max}=\frac{81\pi d^4}{64}$), $\sigma_{\mathrm{ref}}=\frac{32qL^2}{81\pi d^3}$, $\theta_{\mathrm{ref}}=\frac{8qL^3}{81E\pi d^4}$ y $\delta_{\mathrm{ref}}=\frac{88qL^4}{1215E\pi d^4}$:

$$
\frac{\sigma_{\max}}{\sigma_{\mathrm{ref}}}=\frac{64/147}{32/81}=\frac{54}{49}\approx1{,}102,\qquad \frac{\delta_{\max}}{\delta_{\mathrm{ref}}}\approx2{,}380,\qquad \frac{\theta}{\theta_{\mathrm{ref}}}\approx3{,}251
$$

**Resultados del Problema 37**

- *Sección crítica:* $x^*=L/3$ ($d_{x^*}=7d/3$), con $\sigma_{\max}=\dfrac{64\,q\,L^2}{147\,\pi\,d^3}$ ($1{,}10\times$ la viga prismática).
- *Deflexión en el extremo libre:* $\delta_{\max}=\dfrac{1}{3}\left(10\ln 3-\dfrac{848}{81}\right)\dfrac{qL^4}{E\pi d^4}\approx0{,}0549\,\dfrac{q\,L^4}{E\,d^4}$ ($2{,}38\times$ la viga prismática).
- *Giro en el extremo libre:* $\theta=\dfrac{2}{3}\left(\dfrac{128}{81}-\ln 3\right)\dfrac{qL^3}{E\pi d^4}\approx0{,}1022\,\dfrac{q\,L^3}{E\,d^4}$ ($3{,}25\times$ la viga prismática).

---

### Problema 8: viga simplemente apoyada rectangular ($h \to 2h \to h$) con carga uniforme

*Enunciado.* Determine el esfuerzo normal máximo $\sigma_{\max}$, las secciones críticas, el giro máximo en los apoyos y la deflexión máxima de una viga simplemente apoyada de sección rectangular de ancho constante $b$, cuya altura crece linealmente de $h$ en los apoyos a $2h$ en el centro del claro, sometida a una carga distribuida uniforme $q$.

*Datos y supuestos.* Luz $L$; ancho constante $b$; altura simétrica respecto al centro: $h(0)=h(L)=h$ y $h(L/2)=2h$; módulo de elasticidad $E$. Inercia máxima central $I_{\max}=\frac{b(2h)^3}{12}=\frac{2}{3}bh^3$. Se desprecia el peso propio.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
  \draw[->,>=stealth,black!75,line width=0.7pt] (-0.3,0)--(9.1,0) node[right,font=\scriptsize]{$x$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,2.2) node[above,font=\scriptsize]{$y$};
  % viga simétrica en altura 3D
  \draw[fill=cyan!14,draw=black,line width=1.2pt,line join=round]
    (0,0.4)--(4,0.8)--(8,0.4)--(8.55,0.78)--(4.55,1.18)--(0.55,0.78)--cycle;
  \draw[fill=cyan!28,draw=black,line width=1.2pt,line join=round]
    (8,0.4)--(8,-0.4)--(8.55,-0.02)--(8.55,0.78)--cycle;
  \draw[fill=cyan!20,draw=black,line width=1.2pt,line join=round]
    (0,0.4)--(4,0.8)--(8,0.4)--(8,-0.4)--(4,-0.8)--(0,-0.4)--cycle;
  \draw[dashdotted,black!55,line width=0.7pt] (-0.15,0)--(8.25,0);
  % apoyo fijo A
  \fill[gray!18] (-0.55,-1.06) rectangle (0.55,-0.88);
  \draw[line width=1.05pt] (-0.55,-0.88)--(0.55,-0.88);
  \draw[fill=gray!28,draw=black,line width=1.1pt,line join=round] (0,-0.4)--(-0.28,-0.88)--(0.28,-0.88)--cycle;
  % apoyo móvil B
  \fill[gray!18] (7.45,-1.06) rectangle (8.55,-0.88);
  \draw[line width=1.05pt] (7.45,-0.88)--(8.55,-0.88);
  \draw[fill=gray!28,draw=black,line width=1.1pt,line join=round] (8,-0.4)--(7.72,-0.71)--(8.28,-0.71)--cycle;
  \draw[fill=gray!28,draw=black,line width=0.9pt] (7.86,-0.795) circle (0.085) (8.14,-0.795) circle (0.085);
  % reacciones y carga
  \draw[->,>=stealth,blue!60!black,very thick] (0,-1.65)--(0,-0.95) node[left,pos=0.4,font=\scriptsize]{$R_A=\frac{1}{2}qL$};
  \draw[->,>=stealth,blue!60!black,very thick] (8,-1.65)--(8,-0.95) node[right,pos=0.4,font=\scriptsize]{$R_B=\frac{1}{2}qL$};
  \draw[green!55!black,very thick] (0,1.5)--(8,1.5) node[right,font=\small]{$q$};
  \foreach \i in {0.4,1.2,2.0,2.8,3.6}{\draw[->,>=stealth,green!55!black,thick] (\i,1.47)--(\i,{0.4+0.1*\i+0.04});}
  \draw[->,>=stealth,green!55!black,thick] (4.0,1.47)--(4.0,0.84);
  \foreach \i in {4.4,5.2,6.0,6.8,7.6}{\draw[->,>=stealth,green!55!black,thick] (\i,1.47)--(\i,{1.2-0.1*\i+0.04});}
  % cotas
  \draw[gray!65,line width=0.55pt] (-1.2,0.4)--(0,0.4) (-1.2,-0.4)--(0,-0.4);
  \draw[<->,>=stealth,blue!70!black,thick] (-1.0,-0.4)--(-1.0,0.4) node[midway,left,font=\scriptsize]{$h$};
  \draw[<->,>=stealth,blue!70!black,thick] (4,-0.8)--(4,0.8);
  \node[blue!70!black,font=\scriptsize,fill=cyan!20,inner sep=1.2pt] at (4,0.32){$2h$};
  \draw[gray!65,line width=0.55pt,dotted] (0,-1.75)--(0,-2.35) (8,-1.75)--(8,-2.35);
  \draw[<->,>=stealth,blue!70!black,thick] (0,-2.25)--(8,-2.25) node[midway,above,font=\scriptsize]{$L$ (ancho $b$ constante)};
\end{tikzpicture}
</script>

Figura 38.1: Problema 38: viga simplemente apoyada simétrica de peralte variable ($h\to 2h\to h$) bajo carga uniforme $q$.

**Paso 1: aprovechamiento de la simetría y geometría en la mitad izquierda $[0,L/2]$.** Tanto la geometría de la viga como la carga uniforme $q$ son **completamente simétricas** respecto al centro del claro $x=L/2$ ($\alpha=x/L=1/2$). Por ello basta estudiar el semitramo izquierdo $0\le x\le L/2$ ($0\le\alpha\le 1/2$), donde la altura $h_x$ aumenta linealmente desde $h$ hasta $2h$:

$$
\begin{aligned}
h_x &= h + \frac{2h-h}{L/2}\,x = h + \frac{2h}{L}\,x = h(1+2\alpha), \\
I_x &= \frac{b\,h_x^3}{12} = \frac{b\,h^3}{12}(1+2\alpha)^3, \qquad S_x = \frac{I_x}{h_x/2} = \frac{b\,h_x^2}{6} = \frac{b\,h^2}{6}(1+2\alpha)^2.
\end{aligned}
$$

**Paso 2: cálculo de reacciones y momento flector en cualquier corte $x$.** La carga total sobre toda la luz $L$ es $W=qL$, aplicada en el centro de gravedad $x_G=L/2$. Planteando el equilibrio global de la viga:

$$
\begin{aligned}
\sum M_A &= 0 \implies R_B\cdot L - (qL)\cdot\frac{L}{2} = 0 \implies R_B = \frac{q\,L}{2}\ (\uparrow), \\
\sum F_y &= 0 \implies R_A + R_B - qL = 0 \implies R_A = qL - \frac{qL}{2} = \frac{q\,L}{2}\ (\uparrow).
\end{aligned}
$$

Cortando a distancia $x=\alpha L$ desde el apoyo izquierdo $A$ y aislando el segmento $[0,x]$, sobre él actúan $R_A=\frac{qL}{2}$ hacia arriba en $x=0$ y la carga uniforme $qx$ hacia abajo con resultante en $x/2$:

$$
\begin{aligned}
V_x &= R_A - qx = \frac{qL}{2} - q(\alpha L) = \frac{q\,L}{2}(1-2\alpha), \\
M_x &= R_A\,x - (qx)\left(\frac{x}{2}\right) = \frac{qL}{2}(\alpha L) - \frac{q}{2}(\alpha L)^2 = \frac{q\,L^2}{2}\,\alpha(1-\alpha).
\end{aligned}
$$

*Comprobación:* Se cumple $\frac{dM_x}{dx}=\frac{1}{L}\frac{dM_x}{d\alpha}=\frac{qL}{2}(1-2\alpha)=V_x$, y en el centro ($\alpha=1/2$) el momento máximo vale $M_{\max}=\frac{qL^2}{2}\left(\frac{1}{2}\right)\left(\frac{1}{2}\right)=\frac{qL^2}{8}$.

**Paso 3: esfuerzo normal máximo y localización de las dos secciones críticas.** Dividiendo el momento flector $M_x$ entre el módulo resistente $S_x$:

$$
\sigma_x = \frac{M_x}{S_x} = \frac{\frac{qL^2}{2}\alpha(1-\alpha)}{\frac{bh^2}{6}(1+2\alpha)^2} = \frac{3\,q\,L^2}{b\,h^2}\,\underbrace{\frac{\alpha-\alpha^2}{(1+2\alpha)^2}}_{\sigma'(\alpha)}
$$

Derivamos $\sigma'(\alpha)$ aplicando la regla del cociente con $u(\alpha)=\alpha-\alpha^2$ ($u'=1-2\alpha$) y $v(\alpha)=(1+2\alpha)^2$ ($v'=4(1+2\alpha)$):

$$
\frac{d\sigma'}{d\alpha} = \frac{(1-2\alpha)(1+2\alpha)^2 - (\alpha-\alpha^2)\cdot 4(1+2\alpha)}{(1+2\alpha)^4} = \frac{1-4\alpha}{(1+2\alpha)^3} = 0 \implies \alpha^* = \frac{1}{4}
$$

Como $(1+2\alpha)^3>0$ en todo $[0,1/2]$, el numerador $1-4\alpha$ es positivo para $\alpha<1/4$ y negativo para $\alpha>1/4$, confirmando un máximo absoluto en $\alpha^*=1/4$. Por simetría existen **dos secciones críticas** ubicadas a los cuartos de luz: $x_1=L/4$ y $x_2=3L/4$, donde la altura de la sección es $h_{x^*}=h(1+2\cdot\frac{1}{4})=\frac{3}{2}h$:

$$
\sigma_{\max} = \frac{3\,q\,L^2}{b\,h^2}\cdot\frac{(1/4)(3/4)}{(3/2)^2} = \frac{3\,q\,L^2}{b\,h^2}\cdot\frac{3/16}{9/4} = \frac{q\,L^2}{4\,b\,h^2}
$$

*Contraste físico:* en el centro del claro ($x=L/2$), aunque el momento flector es máximo ($qL^2/8$), el peralte $2h$ cuadruplica el módulo resistente $S_x$, por lo que el esfuerzo allí vale solo $\sigma(L/2)=\frac{qL^2/8}{b(2h)^2/6}=\frac{3qL^2}{16bh^2}=\frac{3}{4}\sigma_{\max}$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,xscale=9.2,yscale=34]
  \node[font=\small\bfseries,blue!60!black] at (0.5,0.128){Perfil sim\'etrico del esfuerzo normal adimensional $\sigma'(\alpha)=\sigma_x/(3qL^2/bh^2)$};
  \foreach \y in {0.02,0.04,0.06,0.08,0.10}{\draw[gray!20] (0,\y)--(1,\y);}
  \foreach \x in {0.2,0.4,0.6,0.8,1.0}{\draw[gray!20] (\x,0)--(\x,0.10);}
  \fill[cyan!14] (0,0)--(0.08,0.0547)--(0.16,0.0771)--(0.25,0.0833)--(0.375,0.0765)--(0.5,0.0625)--(0.625,0.0765)--(0.75,0.0833)--(0.84,0.0771)--(0.92,0.0547)--(1,0)--cycle;
  \draw[blue!60!black,very thick] plot[smooth] coordinates {(0,0)(0.08,0.0547)(0.16,0.0771)(0.25,0.0833)(0.375,0.0765)(0.5,0.0625)};
  \draw[blue!60!black,very thick] plot[smooth] coordinates {(0.5,0.0625)(0.625,0.0765)(0.75,0.0833)(0.84,0.0771)(0.92,0.0547)(1,0)};
  \draw[green!55!black,dashed,thick] (0,0.0625)--(1,0.0625);
  \draw[red!75!black,dotted,thick] (0.25,0)--(0.25,0.0833) (0.75,0)--(0.75,0.0833);
  \node[circle,fill=red!75!black,inner sep=1.6pt] at (0.25,0.0833) {};
  \node[circle,fill=red!75!black,inner sep=1.6pt] at (0.75,0.0833) {};
  \node[red!75!black,font=\scriptsize,anchor=south] at (0.24,0.086){$\sigma'_{\max}=1/12$ ($\alpha_1^*=0{,}25$)};
  \node[red!75!black,font=\scriptsize,anchor=south] at (0.76,0.086){$\sigma'_{\max}=1/12$ ($\alpha_2^*=0{,}75$)};
  \node[green!55!black,font=\scriptsize,anchor=north,fill=cyan!14,inner sep=1.5pt] at (0.5,0.0585){Viga prism\'atica $2h$: $\sigma'_{\mathrm{ref}}=1/16=0{,}0625$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(1.04,0) node[right,font=\scriptsize]{$\alpha=x/L$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,0.112) node[above,font=\scriptsize]{$\sigma'(\alpha)$};
  \foreach \x/\t in {0/{0,0},0.2/{0,2},0.4/{0,4},0.6/{0,6},0.8/{0,8},1/{1,0}}{\draw (\x,0)--(\x,-0.002) node[below,font=\scriptsize]{\t};}
  \foreach \y/\t in {0/{0,00},0.02/{0,02},0.04/{0,04},0.06/{0,06},0.08/{0,08},0.10/{0,10}}{\draw (0,\y)--(-0.012,\y) node[left,font=\scriptsize]{\t};}
\end{tikzpicture}
</script>

Figura 38.2: Problema 38: distribución simétrica de $\sigma'(\alpha)$ con máximos en los cuartos de luz.

**Paso 4: integración paso a paso del giro en los apoyos y la deflexión máxima central.** Por simetría, la tangente a la elástica en el centro del claro ($x=L/2$) es horizontal ($\theta_C=0$). Aplicando los teoremas de Mohr entre el apoyo $A$ ($x=0$) y el centro $C$ ($x=L/2$), con el cambio de variable $u=1+2\alpha$ ($\alpha=\frac{u-1}{2}$, $1-\alpha=\frac{3-u}{2}$, $dx=\frac{L}{2}\,du$, límites $u\in[1,2]$):

$$
\begin{aligned}
\theta_{\max} &= |\theta_A| = \int_0^{L/2}\frac{M_x}{EI_x}\,dx = \frac{6qL^2}{Ebh^3}\int_1^2\frac{-u^2+4u-3}{4u^3}\,\frac{L}{2}\,du = \frac{3qL^3}{4Ebh^3}\int_1^2\left(-\frac{1}{u}+\frac{4}{u^2}-\frac{3}{u^3}\right)du \\
              &= \frac{3qL^3}{4Ebh^3}\left[-\ln u-\frac{4}{u}+\frac{3}{2u^2}\right]_1^2 = \frac{3qL^3}{4Ebh^3}\left[\left(-\ln 2-\frac{13}{8}\right)-\left(-\frac{20}{8}\right)\right] \\
              &= \frac{3qL^3}{4Ebh^3}\left(\frac{7}{8}-\ln 2\right) \approx 0{,}1364\,\frac{q\,L^3}{E\,b\,h^3}.
\end{aligned}
$$

Para la deflexión máxima $\delta_{\max}$, multiplicamos el integrando por $x=L\frac{u-1}{2}$. Expandiendo $(u-1)(-u^2+4u-3)=-u^3+5u^2-7u+3$ y dividiendo entre $u^3$:

$$
\begin{aligned}
\delta_{\max} &= \int_0^{L/2}x\,\frac{M_x}{EI_x}\,dx = \frac{3qL^4}{8Ebh^3}\int_1^2\left(-1+\frac{5}{u}-\frac{7}{u^2}+\frac{3}{u^3}\right)du \\
              &= \frac{3qL^4}{8Ebh^3}\left[-u+5\ln u+\frac{7}{u}-\frac{3}{2u^2}\right]_1^2 = \frac{3qL^4}{8Ebh^3}\left[\left(5\ln 2+\frac{9}{8}\right)-\frac{36}{8}\right] \\
              &= \frac{3qL^4}{8Ebh^3}\left(5\ln 2-\frac{27}{8}\right) \approx 0{,}0340\,\frac{q\,L^4}{E\,b\,h^3}.
\end{aligned}
$$

**Paso 5: comparación con la viga prismática de altura $2h$.** Para una viga prismática de sección $b\times 2h$ ($I_{\max}=\frac{2}{3}bh^3$), $\sigma_{\mathrm{ref}}=\frac{3qL^2}{16bh^2}$, $\theta_{\mathrm{ref}}=\frac{qL^3}{16Ebh^3}$ y $\delta_{\mathrm{ref}}=\frac{5qL^4}{256Ebh^3}$:

$$
\frac{\sigma_{\max}}{\sigma_{\mathrm{ref}}}=\frac{1/4}{3/16}=\frac{4}{3}\approx1{,}333,\qquad \frac{\delta_{\max}}{\delta_{\mathrm{ref}}}\approx1{,}741,\qquad \frac{\theta_{\max}}{\theta_{\mathrm{ref}}}\approx2{,}182
$$

**Resultados del Problema 38**

- *Secciones críticas:* $x_1=L/4$ y $x_2=3L/4$ ($h_{x^*}=1{,}5h$), con $\sigma_{\max}=\dfrac{q\,L^2}{4\,b\,h^2}$ ($1{,}33\times$ la viga prismática).
- *Deflexión máxima (en $x=L/2$):* $\delta_{\max}=\dfrac{3}{8}\left(5\ln 2-\dfrac{27}{8}\right)\dfrac{qL^4}{Ebh^3}\approx0{,}0340\,\dfrac{q\,L^4}{E\,b\,h^3}$ ($1{,}74\times$ la viga prismática).
- *Giro máximo en los apoyos:* $\theta_{\max}=\dfrac{3}{4}\left(\dfrac{7}{8}-\ln 2\right)\dfrac{qL^3}{Ebh^3}\approx0{,}1364\,\dfrac{q\,L^3}{E\,b\,h^3}$ ($2{,}18\times$ la viga prismática).

---

### Problema 9: viga simplemente apoyada troncocónica ($d \to 2d \to d$) con carga puntual central

*Enunciado.* Determine el esfuerzo normal máximo $\sigma_{\max}$, las secciones críticas, el giro en los apoyos y la deflexión máxima de una viga simplemente apoyada troncocónica simétrica de luz $L$, con diámetro $d$ en ambos apoyos y $2d$ en el centro del claro, sometida a una carga puntual $P$ en $x=L/2$.

*Datos y supuestos.* Sección circular maciza simétrica respecto a $x=L/2$: $d(0)=d(L)=d$ y $d(L/2)=2d$; módulo de elasticidad $E$. Inercia máxima central $I_{\max}=\frac{\pi(2d)^4}{64}=\frac{\pi d^4}{4}$. Se desprecia el peso propio.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
  \draw[->,>=stealth,black!75,line width=0.7pt] (-0.3,0)--(9.1,0) node[right,font=\scriptsize]{$x$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,2.25) node[above,font=\scriptsize]{$y$};
  % tronco izquierdo (d -> 2d)
  \fill[cyan!20] (0,0.45)--(4,0.9)--(4,-0.9)--(0,-0.45)--cycle;
  \fill[cyan!20] (4,0) ellipse (0.234cm and 0.9cm);
  \draw[line width=1.25pt] (0,0.45)--(4,0.9) (0,-0.45)--(4,-0.9);
  \draw[line width=1.25pt] (0,0.45) arc[start angle=90,end angle=270,x radius=0.117cm,y radius=0.45cm];
  \draw[dashed,black!40,line width=0.75pt] (0,-0.45) arc[start angle=-90,end angle=90,x radius=0.117cm,y radius=0.45cm];
  \draw[line width=1.25pt] (4,0) ellipse (0.234cm and 0.9cm);
  % tronco derecho (2d -> d)
  \fill[cyan!20] (4,0.9)--(8,0.45)--(8,-0.45)--(4,-0.9)--cycle;
  \fill[cyan!20] (8,0) ellipse (0.117cm and 0.45cm);
  \draw[line width=1.25pt] (4,0.9)--(8,0.45) (4,-0.9)--(8,-0.45);
  \draw[line width=1.25pt] (8,0) ellipse (0.117cm and 0.45cm);
  \draw[dashdotted,black!55,line width=0.7pt] (-0.15,0)--(8.25,0);
  % apoyos
  \fill[gray!18] (-0.55,-1.11) rectangle (0.55,-0.93);
  \draw[line width=1.05pt] (-0.55,-0.93)--(0.55,-0.93);
  \draw[fill=gray!28,draw=black,line width=1.1pt,line join=round] (0,-0.45)--(-0.28,-0.93)--(0.28,-0.93)--cycle;
  \fill[gray!18] (7.45,-1.11) rectangle (8.55,-0.93);
  \draw[line width=1.05pt] (7.45,-0.93)--(8.55,-0.93);
  \draw[fill=gray!28,draw=black,line width=1.1pt,line join=round] (8,-0.45)--(7.72,-0.76)--(8.28,-0.76)--cycle;
  \draw[fill=gray!28,draw=black,line width=0.9pt] (7.86,-0.845) circle (0.085) (8.14,-0.845) circle (0.085);
  % reacciones y carga puntual
  \draw[->,>=stealth,blue!60!black,very thick] (0,-1.7)--(0,-1.0) node[left,pos=0.4,font=\scriptsize]{$R_A=\frac{1}{2}P$};
  \draw[->,>=stealth,blue!60!black,very thick] (8,-1.7)--(8,-1.0) node[right,pos=0.4,font=\scriptsize]{$R_B=\frac{1}{2}P$};
  \draw[->,>=stealth,red!75!black,very thick] (4,2.1)--(4,0.95); \node[red!75!black,font=\small] at (4.35,1.92){$P$};
  % cotas
  \draw[gray!65,line width=0.55pt] (-1.1,0.45)--(0,0.45) (-1.1,-0.45)--(0,-0.45);
  \draw[<->,>=stealth,blue!70!black,thick] (-0.9,-0.45)--(-0.9,0.45) node[midway,left,font=\scriptsize]{$d$};
  \draw[<->,>=stealth,blue!70!black,thick] (4,-0.9)--(4,0.9);
  \node[blue!70!black,font=\scriptsize,fill=cyan!20,inner sep=1.2pt] at (4,0.34){$2d$};
  \draw[gray!65,line width=0.55pt,dotted] (0,-1.8)--(0,-2.35) (8,-1.8)--(8,-2.35);
  \draw[<->,>=stealth,blue!70!black,thick] (0,-2.25)--(8,-2.25) node[midway,above,font=\scriptsize]{$L$};
\end{tikzpicture}
</script>

Figura 39.1: Problema 39: viga simplemente apoyada de doble tronco de cono simétrico ($d\to 2d\to d$) con carga puntual $P$.

**Paso 1: geometría simétrica, reacciones en los apoyos y fuerzas internas.** Por simetría estructural y de carga respecto a $x=L/2$ ($\alpha=x/L=1/2$), analizamos el semitramo izquierdo $0\le x\le L/2$ ($0\le\alpha\le 1/2$), donde el diámetro crece linealmente desde $d$ hasta $2d$:

$$
d_x = d(1+2\alpha), \qquad I_x = \frac{\pi\,d_x^4}{64} = \frac{\pi\,d^4}{64}(1+2\alpha)^4, \qquad S_x = \frac{\pi\,d_x^3}{32} = \frac{\pi\,d^3}{32}(1+2\alpha)^3
$$

Por equilibrio global ($\sum M_A=0\implies R_B\cdot L-P\cdot\frac{L}{2}=0$ y $\sum F_y=0\implies R_A+R_B-P=0$), las reacciones en los apoyos son $R_A=R_B=\frac{P}{2}$ hacia arriba. Cortando en $x=\alpha L\in[0,L/2]$ y equilibrando el segmento izquierdo $[0,x]$ (donde solo actúa $R_A$):

$$
V_x = R_A = \frac{P}{2}, \qquad M_x = R_A\,x = \frac{P}{2}(\alpha L) = \frac{P\,L}{2}\,\alpha
$$

El momento flector crece linealmente desde $0$ en $A$ hasta $M_{\max}=\frac{PL}{4}$ en el centro del claro ($\alpha=1/2$).

**Paso 2: esfuerzo normal máximo y localización de las dos secciones críticas.** Aplicando $\sigma_x=M_x/S_x$ en el semitramo $[0,L/2]$ y derivando mediante la regla del cociente:

$$
\begin{aligned}
\sigma_x &= \frac{M_x}{S_x} = \frac{\frac{PL}{2}\alpha}{\frac{\pi d^3}{32}(1+2\alpha)^3} = \frac{16\,P\,L}{\pi\,d^3}\,\underbrace{\frac{\alpha}{(1+2\alpha)^3}}_{\sigma'(\alpha)}, \\[4pt]
\frac{d\sigma'}{d\alpha} &= \frac{1\cdot(1+2\alpha)^3 - \alpha\cdot 6(1+2\alpha)^2}{(1+2\alpha)^6} = \frac{1-4\alpha}{(1+2\alpha)^4} = 0 \implies \alpha^* = \frac{1}{4}.
\end{aligned}
$$

El denominador $(1+2\alpha)^4$ es siempre positivo, mientras que el numerador $1-4\alpha$ pasa de positivo ($\alpha<1/4$) a negativo ($\alpha>1/4$), confirmando un máximo absoluto en $\alpha^*=1/4$. Por simetría existen **dos secciones críticas** en $x_1=L/4$ y $x_2=3L/4$, donde el diámetro vale $d_{x^*}=d(1+2\cdot\frac{1}{4})=\frac{3}{2}d=1{,}5d$:

$$
\sigma_{\max} = \frac{16\,P\,L}{\pi\,d^3}\cdot\frac{1/4}{(3/2)^3} = \frac{16\,P\,L}{\pi\,d^3}\cdot\frac{1/4}{27/8} = \frac{32\,P\,L}{27\,\pi\,d^3}
$$

*Contraste físico:* en el centro del claro ($x=L/2$), donde el momento es máximo ($PL/4$), el diámetro es $2d$ ($8$ veces más módulo resistente que en el apoyo) y el esfuerzo vale $\sigma(L/2)=\frac{PL/4}{\pi(2d)^3/32}=\frac{PL}{\pi d^3}=\frac{27}{32}\sigma_{\max}\approx0{,}844\,\sigma_{\max}$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,xscale=9.2,yscale=36]
  \node[font=\small\bfseries,blue!60!black] at (0.5,0.114){Perfil sim\'etrico del esfuerzo normal adimensional $\sigma'(\alpha)=\sigma_x/(16PL/\pi d^3)$};
  \foreach \y in {0.02,0.04,0.06,0.08}{\draw[gray!20] (0,\y)--(1,\y);}
  \foreach \x in {0.2,0.4,0.6,0.8,1.0}{\draw[gray!20] (\x,0)--(\x,0.09);}
  \fill[cyan!14] (0,0)--(0.08,0.0513)--(0.16,0.0696)--(0.25,0.0741)--(0.375,0.0700)--(0.5,0.0625)--(0.625,0.0700)--(0.75,0.0741)--(0.84,0.0696)--(0.92,0.0513)--(1,0)--cycle;
  \draw[blue!60!black,very thick] plot[smooth] coordinates {(0,0)(0.08,0.0513)(0.16,0.0696)(0.25,0.0741)(0.375,0.0700)(0.5,0.0625)};
  \draw[blue!60!black,very thick] plot[smooth] coordinates {(0.5,0.0625)(0.625,0.0700)(0.75,0.0741)(0.84,0.0696)(0.92,0.0513)(1,0)};
  \draw[green!55!black,dashed,thick] (0,0.0625)--(1,0.0625);
  \draw[red!75!black,dotted,thick] (0.25,0)--(0.25,0.0741) (0.75,0)--(0.75,0.0741);
  \node[circle,fill=red!75!black,inner sep=1.6pt] at (0.25,0.0741) {};
  \node[circle,fill=red!75!black,inner sep=1.6pt] at (0.75,0.0741) {};
  \node[red!75!black,font=\scriptsize,anchor=south] at (0.24,0.077){$\sigma'_{\max}=2/27$ ($\alpha_1^*=0{,}25$)};
  \node[red!75!black,font=\scriptsize,anchor=south] at (0.76,0.077){$\sigma'_{\max}=2/27$ ($\alpha_2^*=0{,}75$)};
  \node[green!55!black,font=\scriptsize,anchor=north,fill=cyan!14,inner sep=1.5pt] at (0.5,0.0585){Viga prism\'atica $2d$: $\sigma'_{\mathrm{ref}}=1/16=0{,}0625$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(1.04,0) node[right,font=\scriptsize]{$\alpha=x/L$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,0.098) node[above,font=\scriptsize]{$\sigma'(\alpha)$};
  \foreach \x/\t in {0/{0,0},0.2/{0,2},0.4/{0,4},0.6/{0,6},0.8/{0,8},1/{1,0}}{\draw (\x,0)--(\x,-0.002) node[below,font=\scriptsize]{\t};}
  \foreach \y/\t in {0/{0,00},0.02/{0,02},0.04/{0,04},0.06/{0,06},0.08/{0,08}}{\draw (0,\y)--(-0.012,\y) node[left,font=\scriptsize]{\t};}
\end{tikzpicture}
</script>

Figura 39.2: Problema 39: perfil de esfuerzo normal $\sigma'(\alpha)$ con máximos en $x=L/4$ y $x=3L/4$.

**Paso 3: integración paso a paso del giro en los apoyos y la deflexión máxima central.** Por simetría, la pendiente en $x=L/2$ es nula ($\theta_{L/2}=0$). Con el cambio de variable $u=1+2\alpha$ ($\alpha=\frac{u-1}{2}$, $dx=\frac{L}{2}\,du$, límites $u\in[1,2]$), aplicamos los teoremas de Mohr entre $x=0$ y $x=L/2$:

$$
\begin{aligned}
\theta_{\max} &= |\theta_A| = \int_0^{L/2}\frac{M_x}{EI_x}\,dx = \frac{8PL^2}{E\pi d^4}\int_1^2\left(\frac{1}{u^3}-\frac{1}{u^4}\right)du \\
              &= \frac{8PL^2}{E\pi d^4}\left[-\frac{1}{2u^2}+\frac{1}{3u^3}\right]_1^2 = \frac{8PL^2}{E\pi d^4}\left[\left(-\frac{1}{8}+\frac{1}{24}\right)-\left(-\frac{1}{2}+\frac{1}{3}\right)\right] = \frac{2\,P\,L^2}{3\,E\,\pi\,d^4}, \\[5pt]
\delta_{\max} &= \int_0^{L/2}x\,\frac{M_x}{EI_x}\,dx = \frac{4PL^3}{E\pi d^4}\int_1^2\left(\frac{1}{u^2}-\frac{2}{u^3}+\frac{1}{u^4}\right)du \\
              &= \frac{4PL^3}{E\pi d^4}\left[-\frac{1}{u}+\frac{1}{u^2}-\frac{1}{3u^3}\right]_1^2 = \frac{4PL^3}{E\pi d^4}\left[\left(-\frac{1}{2}+\frac{1}{4}-\frac{1}{24}\right)-\left(-1+1-\frac{1}{3}\right)\right] = \frac{P\,L^3}{6\,E\,\pi\,d^4}.
\end{aligned}
$$

**Paso 4: comparación con la viga prismática de diámetro $2d$.** Con $I_{\max}=\frac{\pi d^4}{4}$, $\sigma_{\mathrm{ref}}=\frac{PL}{\pi d^3}$, $\theta_{\mathrm{ref}}=\frac{PL^2}{4E\pi d^4}$ y $\delta_{\mathrm{ref}}=\frac{PL^3}{12E\pi d^4}$:

$$
\frac{\sigma_{\max}}{\sigma_{\mathrm{ref}}}=\frac{32}{27}\approx1{,}185,\qquad \frac{\delta_{\max}}{\delta_{\mathrm{ref}}}=\frac{1/6}{1/12}=2{,}000,\qquad \frac{\theta_{\max}}{\theta_{\mathrm{ref}}}=\frac{2/3}{1/4}=\frac{8}{3}\approx2{,}667
$$

**Resultados del Problema 39**

- *Secciones críticas:* $x_1=L/4$ y $x_2=3L/4$ ($d_{x^*}=1{,}5d$), con $\sigma_{\max}=\dfrac{32\,P\,L}{27\,\pi\,d^3}$ ($1{,}19\times$ la viga prismática).
- *Deflexión máxima (en $x=L/2$):* $\delta_{\max}=\dfrac{P\,L^3}{6\,E\,\pi\,d^4}\approx0{,}0531\,\dfrac{P\,L^3}{E\,d^4}$ ($2{,}00\times$ la viga prismática).
- *Giro máximo en los apoyos:* $\theta_{\max}=\dfrac{2\,P\,L^2}{3\,E\,\pi\,d^4}\approx0{,}2122\,\dfrac{P\,L^2}{E\,d^4}$ ($2{,}67\times$ la viga prismática).

---

### Problema 10: viga troncocónica ($d \to 2d$) con par concentrado en un apoyo

*Enunciado.* Determine el esfuerzo normal máximo $\sigma_{\max}$, la sección crítica, los giros en los apoyos $A$ y $B$, y la deflexión máxima (con su posición) de una viga simplemente apoyada troncocónica de luz $L$, con diámetro $d$ en el apoyo $A$ y $2d$ en el apoyo $B$, sometida a un par concentrado $M_B$ en el apoyo $B$.

*Datos y supuestos.* Luz $L$; sección circular maciza de diámetro lineal $d(0)=d$ y $d(L)=2d$; módulo de elasticidad $E$. Inercia máxima en $B$: $I_{\max}=\frac{\pi(2d)^4}{64}=\frac{\pi d^4}{4}$. Par $M_B$ aplicado en sentido antihorario en $B$ (flexión positiva en toda la luz). Se desprecia el peso propio.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
  \draw[->,>=stealth,black!75,line width=0.7pt] (-0.3,0)--(10.3,0) node[right,font=\scriptsize]{$x$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,1.85) node[above,font=\scriptsize]{$y$};
  % tronco de cono (d -> 2d)
  \fill[cyan!20] (0,0.45)--(8,0.9)--(8,-0.9)--(0,-0.45)--cycle;
  \fill[cyan!20] (8,0) ellipse (0.234cm and 0.9cm);
  \draw[line width=1.25pt] (0,0.45)--(8,0.9) (0,-0.45)--(8,-0.9);
  \draw[line width=1.25pt] (0,0.45) arc[start angle=90,end angle=270,x radius=0.117cm,y radius=0.45cm];
  \draw[dashed,black!40,line width=0.75pt] (0,-0.45) arc[start angle=-90,end angle=90,x radius=0.117cm,y radius=0.45cm];
  \draw[line width=1.25pt] (8,0) ellipse (0.234cm and 0.9cm);
  \draw[dashdotted,black!55,line width=0.7pt] (-0.15,0)--(8.25,0);
  % apoyo fijo A
  \fill[gray!18] (-0.55,-1.11) rectangle (0.55,-0.93);
  \draw[line width=1.05pt] (-0.55,-0.93)--(0.55,-0.93);
  \draw[fill=gray!28,draw=black,line width=1.1pt,line join=round] (0,-0.45)--(-0.28,-0.93)--(0.28,-0.93)--cycle;
  % apoyo móvil B
  \fill[gray!18] (7.45,-1.56) rectangle (8.55,-1.38);
  \draw[line width=1.05pt] (7.45,-1.38)--(8.55,-1.38);
  \draw[fill=gray!28,draw=black,line width=1.1pt,line join=round] (8,-0.9)--(7.72,-1.21)--(8.28,-1.21)--cycle;
  \draw[fill=gray!28,draw=black,line width=0.9pt] (7.86,-1.295) circle (0.085) (8.14,-1.295) circle (0.085);
  % reacciones y par M_B
  \draw[->,>=stealth,blue!60!black,very thick] (0,-1.7)--(0,-1.0) node[left,pos=0.4,font=\scriptsize]{$R_A=\frac{M_B}{L}$};
  \draw[->,>=stealth,blue!60!black,very thick] (8,-1.45)--(8,-2.15) node[right,pos=0.55,font=\scriptsize]{$R_B=\frac{M_B}{L}$};
  \draw[->,>=stealth,red!75!black,very thick] (8.45,-0.55) arc[start angle=-55,end angle=85,radius=0.68];
  \node[red!75!black,font=\small] at (8.95,0.42){$M_B$};
  \node[font=\small\bfseries,blue!60!black] at (-0.35,0.75){$A$};
  \node[font=\small\bfseries,blue!60!black] at (7.65,1.25){$B$};
  % cotas
  \draw[gray!65,line width=0.55pt] (-1.1,0.45)--(0,0.45) (-1.1,-0.45)--(0,-0.45);
  \draw[<->,>=stealth,blue!70!black,thick] (-0.9,-0.45)--(-0.9,0.45) node[midway,left,font=\scriptsize]{$d$};
  \draw[gray!65,line width=0.55pt] (8,0.9)--(9.9,0.9) (8,-0.9)--(9.9,-0.9);
  \draw[<->,>=stealth,blue!70!black,thick] (9.75,-0.9)--(9.75,0.9);
  \node[blue!70!black,font=\scriptsize,right] at (9.78,0.32){$2d$};
  \draw[gray!65,line width=0.55pt,dotted] (0,-1.8)--(0,-2.45) (8,-2.2)--(8,-2.45);
  \draw[<->,>=stealth,blue!70!black,thick] (0,-2.35)--(8,-2.35) node[midway,above,font=\scriptsize]{$L$};
\end{tikzpicture}
</script>

Figura 40.1: Problema 40: viga troncocónica ($d\to 2d$) sometida a par concentrado $M_B$ en el apoyo derecho.

**Paso 1: geometría variable, cálculo de reacciones y fuerzas internas.** Midiéndo $x$ desde el apoyo izquierdo $A$ y definiendo $\alpha=x/L\in[0,1]$, el diámetro varía linealmente desde $d$ hasta $2d$:

$$
d_x = d(1+\alpha), \qquad I_x = \frac{\pi\,d^4}{64}(1+\alpha)^4, \qquad S_x = \frac{\pi\,d^3}{32}(1+\alpha)^3
$$

Por equilibrio global ($\sum M_A=0\implies M_B - R_B\cdot L = 0$ y $\sum F_y=0\implies R_A - R_B = 0$), las reacciones en los apoyos son $R_A=\frac{M_B}{L}$ ($\uparrow$) y $R_B=\frac{M_B}{L}$ ($\downarrow$). Cortando a distancia $x=\alpha L$ desde $A$ y equilibrando el tramo izquierdo $[0,x]$ (donde solo actúa $R_A$):

$$
V_x = R_A = \frac{M_B}{L}, \qquad M_x = R_A\,x = M_B\,\alpha, \qquad M_{\max} = M_B\ (\text{en }B,\ \alpha=1)
$$

**Paso 2: esfuerzo normal máximo y localización de la sección crítica.** Dividiendo $M_x$ entre $S_x$ y derivando mediante la regla del cociente:

$$
\begin{aligned}
\sigma_x &= \frac{M_x}{S_x} = \frac{M_B\,\alpha}{\frac{\pi d^3}{32}(1+\alpha)^3} = \frac{32\,M_B}{\pi\,d^3}\,\underbrace{\frac{\alpha}{(1+\alpha)^3}}_{\sigma'(\alpha)}, \\[4pt]
\frac{d\sigma'}{d\alpha} &= \frac{1\cdot(1+\alpha)^3 - \alpha\cdot 3(1+\alpha)^2}{(1+\alpha)^6} = \frac{1-2\alpha}{(1+\alpha)^4} = 0 \implies \alpha^* = \frac{1}{2}.
\end{aligned}
$$

Como $(1-2\alpha)>0$ para $\alpha<1/2$ y $(1-2\alpha)<0$ para $\alpha>1/2$, el esfuerzo normal máximo no ocurre en el apoyo $B$ (donde el momento es máximo, pero el módulo resistente es $8$ veces mayor que en $A$), sino exactamente en el **centro del claro** $x^*=L/2$ (donde $d_{x^*}=1{,}5d$):

$$
\sigma_{\max} = \frac{32\,M_B}{\pi\,d^3}\cdot\frac{1/2}{(3/2)^3} = \frac{32\,M_B}{\pi\,d^3}\cdot\frac{4}{27} = \frac{128\,M_B}{27\,\pi\,d^3} \approx 1{,}509\,\frac{M_B}{d^3}
$$

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,xscale=9.2,yscale=19]
  \node[font=\small\bfseries,blue!60!black] at (0.5,0.222){Perfil del esfuerzo normal adimensional $\sigma'(\alpha)=\sigma_x/(32M_B/\pi d^3)$};
  \foreach \y in {0.04,0.08,0.12,0.16}{\draw[gray!20] (0,\y)--(1,\y);}
  \foreach \x in {0.2,0.4,0.6,0.8,1.0}{\draw[gray!20] (\x,0)--(\x,0.175);}
  \fill[cyan!14] (0,0)--(0.15,0.0986)--(0.30,0.1366)--(0.50,0.1481)--(0.75,0.1399)--(1,0.1250)--(1,0)--cycle;
  \draw[blue!60!black,very thick] plot[smooth] coordinates {(0,0)(0.15,0.0986)(0.30,0.1366)(0.50,0.1481)(0.75,0.1399)(1,0.1250)};
  \draw[green!55!black,dashed,thick] (0,0.125)--(1,0.125);
  \draw[red!75!black,dotted,thick] (0.5,0)--(0.5,0.1481);
  \node[circle,fill=red!75!black,inner sep=1.6pt] at (0.5,0.1481) {};
  \node[red!75!black,font=\scriptsize,anchor=south] at (0.5,0.152){$\sigma'_{\max}=4/27\approx0{,}1481$ ($\alpha^*=0{,}50$)};
  \node[green!55!black,font=\scriptsize,anchor=north west,fill=cyan!14,inner sep=1.5pt] at (0.52,0.120){Viga prism\'atica $2d$: $\sigma'_{\mathrm{ref}}=1/8=0{,}1250$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(1.04,0) node[right,font=\scriptsize]{$\alpha=x/L$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,0.192) node[above,font=\scriptsize]{$\sigma'(\alpha)$};
  \foreach \x/\t in {0/{0,0},0.2/{0,2},0.4/{0,4},0.6/{0,6},0.8/{0,8},1/{1,0}}{\draw (\x,0)--(\x,-0.004) node[below,font=\scriptsize]{\t};}
  \foreach \y/\t in {0/{0,00},0.04/{0,04},0.08/{0,08},0.12/{0,12},0.16/{0,16}}{\draw (0,\y)--(-0.012,\y) node[left,font=\scriptsize]{\t};}
\end{tikzpicture}
</script>

Figura 40.2: Problema 40: perfil de $\sigma'(\alpha)$ con máximo central en $x^*=L/2$ pese a que $M_{\max}$ ocurre en $B$.

**Paso 3: integración paso a paso de los giros en los apoyos y la deflexión máxima.** Con el cambio de variable $u=1+\alpha$ ($\alpha=u-1$, $dx=L\,du$, límites $u\in[1,2]$), aplicamos los teoremas de Mohr para el cambio de pendiente $\theta_B-\theta_A$ y la desviación tangencial $t_{B/A}$ (con brazo $L-x=L(2-u)$):

$$
\begin{aligned}
\theta_B - \theta_A &= \int_0^L\frac{M_x}{EI_x}\,dx = \frac{64M_B L}{E\pi d^4}\int_1^2\left(\frac{1}{u^3}-\frac{1}{u^4}\right)du \\
                    &= \frac{64M_B L}{E\pi d^4}\left[-\frac{1}{2u^2}+\frac{1}{3u^3}\right]_1^2 = \frac{64M_B L}{E\pi d^4}\left[\left(-\frac{1}{8}+\frac{1}{24}\right)-\left(-\frac{1}{2}+\frac{1}{3}\right)\right] = \frac{16\,M_B\,L}{3\,E\,\pi\,d^4}, \\[5pt]
t_{B/A} &= \int_0^L(L-x)\,\frac{M_x}{EI_x}\,dx = \frac{64M_B L^2}{E\pi d^4}\int_1^2\left(-\frac{1}{u^2}+\frac{3}{u^3}-\frac{2}{u^4}\right)du \\
        &= \frac{64M_B L^2}{E\pi d^4}\left[\frac{1}{u}-\frac{3}{2u^2}+\frac{2}{3u^3}\right]_1^2 = \frac{64M_B L^2}{E\pi d^4}\left(\frac{5}{24}-\frac{4}{24}\right) = \frac{8\,M_B\,L^2}{3\,E\,\pi\,d^4}.
\end{aligned}
$$

Como $w_A=w_B=0$, se cumple $|\theta_A|=t_{B/A}/L$, de donde obtenemos los giros en ambos apoyos:

$$
|\theta_A| = \frac{t_{B/A}}{L} = \frac{8\,M_B\,L}{3\,E\,\pi\,d^4}\ (\text{horario}), \qquad \theta_B = -\frac{8M_B L}{3E\pi d^4} + \frac{16M_B L}{3E\pi d^4} = +\frac{8\,M_B\,L}{3\,E\,\pi\,d^4}\ (\text{antihorario})
$$

Integrando la curvatura desde $A$ ($v=1$) hasta una sección genérica $u$ obtenemos la función pendiente $\theta(u)$ y la condición de flecha máxima $\theta(u^*)=0$:

$$
\begin{aligned}
\theta(u) &= \theta_A + \int_1^u\frac{64M_B L}{E\pi d^4}\left(\frac{1}{v^3}-\frac{1}{v^4}\right)dv = -\frac{8M_B L}{3E\pi d^4} + \frac{64M_B L}{E\pi d^4}\left[-\frac{1}{2v^2}+\frac{1}{3v^3}\right]_1^u \\
          &= \frac{64M_B L}{24E\pi d^4}\left(3-\frac{12}{u^2}+\frac{8}{u^3}\right) = 0 \implies 3u^3 - 12u + 8 = 0 \implies u^* \approx 1{,}48447\ (x^* \approx 0{,}4845\,L).
\end{aligned}
$$

Integrando $\theta(v)$ desde $A$ ($v=1$) hasta $u^*$ se obtiene la deflexión máxima vertical:

$$
\begin{aligned}
w(u^*) &= \int_1^{u^*}\theta(v)\,L\,dv = \frac{64M_B L^2}{E\pi d^4}\int_1^{u^*}\left(\frac{1}{8}-\frac{1}{2v^2}+\frac{1}{3v^3}\right)dv = \frac{64M_B L^2}{E\pi d^4}\left[\frac{v}{8}+\frac{1}{2v}-\frac{1}{6v^2}\right]_1^{u^*} \\
       &= \frac{64M_B L^2}{E\pi d^4}\left(\frac{u^*}{8}+\frac{1}{2u^*}-\frac{1}{6u^{*2}}-\frac{11}{24}\right) \approx -0{,}7415\,\frac{M_B\,L^2}{E\,\pi\,d^4}.
\end{aligned}
$$

**Paso 4: comparación con la viga prismática de diámetro $2d$.** Con $I_{\max}=\frac{\pi d^4}{4}$, $\sigma_{\mathrm{ref}}=\frac{4M_B}{\pi d^3}$, $\theta_{B,\mathrm{ref}}=\frac{4M_B L}{3E\pi d^4}$ y $\delta_{\mathrm{ref}}=\frac{4M_B L^2}{9\sqrt{3}E\pi d^4}$:

$$
\frac{\sigma_{\max}}{\sigma_{\mathrm{ref}}}=\frac{32}{27}\approx1{,}185,\qquad \frac{|\theta_A|}{\theta_{B,\mathrm{ref}}}=\frac{\theta_B}{\theta_{B,\mathrm{ref}}}=2{,}000,\qquad \frac{\delta_{\max}}{\delta_{\mathrm{ref}}}\approx2{,}889
$$

**Resultados del Problema 40**

- *Sección crítica:* $x^*=L/2$ ($d_{x^*}=1{,}5d$), con $\sigma_{\max}=\dfrac{128\,M_B}{27\,\pi\,d^3}$ ($1{,}19\times$ la viga prismática).
- *Giros en los apoyos:* $|\theta_A|=\theta_B=\dfrac{8\,M_B\,L}{3\,E\,\pi\,d^4}$ ($2{,}00\times$ el giro $\theta_B$ de la viga prismática).
- *Deflexión máxima:* $\delta_{\max}\approx0{,}7415\,\dfrac{M_B\,L^2}{E\,\pi\,d^4}$ en $x^*\approx0{,}4845\,L$ ($2{,}89\times$ la viga prismática).

---

### Problema 11: viga de altura constante y ancho variable ($b \to 2b \to b$) con peso propio

*Enunciado.* Determine los esfuerzos normales máximos $\sigma_{\max}$ debidos al peso propio, la posición de las secciones críticas, así como los giros y deflexión máxima de una viga simplemente apoyada de luz $L$, altura constante $h$ y ancho que crece linealmente de $b$ en los apoyos a $2b$ en el centro del claro.

*Datos y supuestos.* Luz $L$; altura constante $h$; ancho simétrico $b(0)=b(L)=b$ y $b(L/2)=2b$; peso específico $\gamma$; módulo de elasticidad $E$. Carga única: peso propio distribuido $q(x)=\gamma\,A(x)$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
  \draw[->,>=stealth,black!75,line width=0.7pt] (-0.35,0)--(9.1,0) node[right,font=\scriptsize]{$x$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,2.15) node[above,font=\scriptsize]{$y$};
  % viga simétrica en planta 3D (b -> 2b -> b)
  \draw[fill=cyan!14,draw=black,line width=1.2pt,line join=round]
    (-0.28,0.27)--(3.44,0.09)--(7.72,0.27)--(8.28,0.63)--(4.56,0.81)--(0.28,0.63)--cycle;
  \draw[fill=cyan!20,draw=black,line width=1.2pt,line join=round]
    (-0.28,0.27)--(3.44,0.09)--(3.44,-0.81)--(-0.28,-0.63)--cycle;
  \draw[fill=cyan!20,draw=black,line width=1.2pt,line join=round]
    (3.44,0.09)--(7.72,0.27)--(7.72,-0.63)--(3.44,-0.81)--cycle;
  \draw[fill=cyan!28,draw=black,line width=1.2pt,line join=round]
    (7.72,0.27)--(8.28,0.63)--(8.28,-0.27)--(7.72,-0.63)--cycle;
  \draw[dashdotted,black!55,line width=0.7pt] (-0.25,0)--(8.35,0);
  % apoyos
  \fill[gray!18] (-0.55,-1.11) rectangle (0.55,-0.93);
  \draw[line width=1.05pt] (-0.55,-0.93)--(0.55,-0.93);
  \draw[fill=gray!28,draw=black,line width=1.1pt,line join=round] (0,-0.45)--(-0.28,-0.93)--(0.28,-0.93)--cycle;
  \fill[gray!18] (7.45,-1.11) rectangle (8.55,-0.93);
  \draw[line width=1.05pt] (7.45,-0.93)--(8.55,-0.93);
  \draw[fill=gray!28,draw=black,line width=1.1pt,line join=round] (8,-0.45)--(7.72,-0.76)--(8.28,-0.76)--cycle;
  \draw[fill=gray!28,draw=black,line width=0.9pt] (7.86,-0.845) circle (0.085) (8.14,-0.845) circle (0.085);
  % reacciones y peso propio
  \draw[->,>=stealth,blue!60!black,very thick] (0,-1.75)--(0,-1.05) node[left,pos=0.45,font=\scriptsize]{$R_A=\frac{3}{4}\gamma bhL$};
  \draw[->,>=stealth,blue!60!black,very thick] (8,-1.75)--(8,-1.05) node[right,pos=0.45,font=\scriptsize]{$R_B=\frac{3}{4}\gamma bhL$};
  \fill[red!75!black] (4,0) circle (2pt);
  \node[red!75!black,font=\scriptsize,above right] at (4.03,0.01){$G$};
  \draw[->,>=stealth,red!75!black,very thick] (4,0)--(4,-1.68);
  \node[red!75!black,font=\scriptsize,right] at (4.12,-1.35){$Q=\frac{3}{2}\gamma bhL$};
  % cotas
  \draw[gray!65,line width=0.55pt] (-1.35,0.27)--(-0.28,0.27) (-1.35,-0.63)--(-0.28,-0.63);
  \draw[<->,>=stealth,blue!70!black,thick] (-1.15,-0.63)--(-1.15,0.27) node[midway,left,font=\scriptsize]{$h$};
  \draw[gray!65,line width=0.55pt] (-0.28,0.27)--(-0.72,0.96) (0.28,0.63)--(-0.16,1.32);
  \draw[<->,>=stealth,blue!70!black,thick] (-0.65,0.85)--(-0.09,1.21);
  \node[blue!70!black,font=\scriptsize,anchor=east] at (-0.42,1.12){$b$};
  \draw[gray!65,line width=0.55pt] (3.44,0.09)--(3.00,0.78) (4.56,0.81)--(4.12,1.50);
  \draw[<->,>=stealth,blue!70!black,thick] (3.07,0.67)--(4.19,1.39);
  \node[blue!70!black,font=\scriptsize,anchor=south east] at (3.58,1.06){$2b$};
  \draw[gray!65,line width=0.55pt,dotted] (0,-1.85)--(0,-2.45) (8,-1.85)--(8,-2.45);
  \draw[<->,>=stealth,blue!70!black,thick] (0,-2.35)--(8,-2.35) node[midway,above,font=\scriptsize]{$L$};
\end{tikzpicture}
</script>

Figura 41.1: Problema 41: viga de altura constante $h$ y ancho simétrico $b\to 2b\to b$ bajo su peso propio $Q$.

**Paso 1: geometría variable, cálculo del peso propio total $Q$, centroide $x_G$ y reacciones.** En la mitad izquierda $0\le x\le L/2$ ($\alpha=x/L\in[0,1/2]$), el ancho crece linealmente desde $b$ hasta $2b$ manteniendo constante el peralte $h$:

$$
\begin{aligned}
b_x &= b + \frac{2b-b}{L/2}\,x = b(1+2\alpha), & A_x &= b_x\,h = b\,h(1+2\alpha), \\
I_x &= \frac{b\,h^3}{12}(1+2\alpha), & S_x &= \frac{b\,h^2}{6}(1+2\alpha).
\end{aligned}
$$

Un elemento diferencial de longitud $dx$ tiene volumen $d\mathcal{V}=A_x\,dx$ y pesa $dW=\gamma\,A_x\,dx$, por lo que la carga distribuida debida al peso propio es $q(x)=\gamma\,A_x=\gamma bh(1+2\alpha)$. Integrando sobre ambas mitades simétricas ($dx=L\,d\alpha$):

$$
Q = 2\int_0^{L/2}\gamma\,A_x\,dx = 2\gamma bhL\int_0^{1/2}(1+2\alpha)\,d\alpha = 2\gamma bhL\Big[\alpha+\alpha^2\Big]_0^{1/2} = \frac{3}{2}\,\gamma\,b\,h\,L
$$

*Verificación geométrica:* en planta, cada mitad es un trapecio de bases $b$ y $2b$ y longitud $L/2$; el volumen total es $\mathcal{V}=2\left[\frac{b+2b}{2}\cdot\frac{L}{2}\right]h=\frac{3}{2}bhL$. Por simetría, el centro de gravedad $G$ está en $x_G=L/2$ y las reacciones en ambos apoyos valen $R_A=R_B=\frac{Q}{2}=\frac{3}{4}\,\gamma\,b\,h\,L$ ($\uparrow$).

**Paso 2: fuerza cortante $V_x$ y momento flector $M_x$ por descomposición de carga.** Aislamos el tramo izquierdo $[0,x]$ con $0\le\alpha\le 1/2$. Sobre este segmento actúa $R_A=\frac{3}{4}\gamma bhL$ hacia arriba y la carga trapezoidal de peso propio hacia abajo, descompuesta en:

1. **Parte uniforme (rectángulo)** de intensidad $q_0=\gamma bh$ y longitud $x=\alpha L$: peso $W_1=\gamma bh(\alpha L)$, ubicado a distancia $d_1=\frac{\alpha L}{2}$ del corte.
2. **Parte lineal (triángulo)** de altura $(q_x-q_0)=2\gamma bh\alpha$ y base $\alpha L$: peso $W_2=\frac{1}{2}(\alpha L)(2\gamma bh\alpha)=\gamma bhL\alpha^2$, ubicado en su centroide a distancia $d_2=\frac{\alpha L}{3}$ del corte.

Por equilibrio del tramo $[0,x]$ obtenemos directamente $V_x$ y $M_x$:

$$
\begin{aligned}
V_x &= R_A - (W_1 + W_2) = \frac{3}{4}\gamma bhL - \gamma bhL(\alpha+\alpha^2) = \gamma\,b\,h\,L\left(\frac{3}{4}-\alpha-\alpha^2\right), \\[4pt]
M_x &= R_A\,x - W_1 d_1 - W_2 d_2 = \frac{3}{4}\gamma bhL(\alpha L) - \gamma bhL\alpha\left(\frac{\alpha L}{2}\right) - \gamma bhL\alpha^2\left(\frac{\alpha L}{3}\right) \\
    &= \gamma\,b\,h\,L^2\left(\frac{3}{4}\alpha-\frac{\alpha^2}{2}-\frac{\alpha^3}{3}\right).
\end{aligned}
$$

*Comprobación diferencial:* $\frac{dM_x}{dx}=\frac{1}{L}\frac{dM_x}{d\alpha}=\gamma bhL\left(\frac{3}{4}-\alpha-\alpha^2\right)=V_x$, y en el centro ($\alpha=1/2$), $V_{L/2}=0$ y $M_{\max}=\gamma bhL^2\left(\frac{3}{8}-\frac{1}{8}-\frac{1}{24}\right)=\frac{5}{24}\gamma bhL^2$.

**Paso 3: esfuerzo normal máximo y localización de las dos secciones críticas.** Sustituimos $M_x=\frac{1}{12}\gamma bhL^2(9\alpha-6\alpha^2-4\alpha^3)$ y $S_x=\frac{1}{6}bh^2(1+2\alpha)$ en $\sigma_x=M_x/S_x$, derivamos e igualamos a cero el numerador:

$$
\begin{aligned}
\sigma_x &= \frac{M_x}{S_x} = \frac{\frac{1}{12}\gamma bhL^2(9\alpha-6\alpha^2-4\alpha^3)}{\frac{1}{6}bh^2(1+2\alpha)} = \frac{\gamma\,L^2}{2h}\,\frac{9\alpha-6\alpha^2-4\alpha^3}{1+2\alpha}, \\[4pt]
(9&-12\alpha-12\alpha^2)(1+2\alpha) - 2(9\alpha-6\alpha^2-4\alpha^3) = 9-12\alpha-24\alpha^2-16\alpha^3 = 0.
\end{aligned}
$$

Observando que $2(2\alpha+1)^3=16\alpha^3+24\alpha^2+12\alpha+2$, la ecuación cúbica se reescribe de forma exacta como $11-2(2\alpha+1)^3=0$:

$$
(2\alpha+1)^3 = \frac{11}{2} = 5{,}5 \implies \alpha^* = \frac{\sqrt[3]{5{,}5}-1}{2} \approx 0{,}3826
$$

Por simetría hay **dos secciones críticas** en $x_1\approx0{,}3826\,L$ y $x_2\approx0{,}6174\,L$, con esfuerzo máximo:

$$
\sigma_{\max} = \frac{\gamma\,L^2}{2h}\cdot\frac{9(0{,}38259)-6(0{,}38259)^2-4(0{,}38259)^3}{1+2(0{,}38259)} \approx 0{,}6631\,\frac{\gamma\,L^2}{h}
$$

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,xscale=9.2,yscale=4.0]
  \node[font=\small\bfseries,blue!60!black] at (0.5,1.07){Perfil sim\'etrico del esfuerzo normal adimensional $\sigma_x/(\gamma L^2/h)$};
  \foreach \y in {0.2,0.4,0.6,0.8}{\draw[gray!20] (0,\y)--(1,\y);}
  \foreach \x in {0.2,0.4,0.6,0.8,1.0}{\draw[gray!20] (\x,0)--(\x,0.85);}
  \fill[cyan!14] (0,0)--(0.12,0.3979)--(0.25,0.6042)--(0.3826,0.6631)--(0.50,0.6250)--(0.6174,0.6631)--(0.75,0.6042)--(0.88,0.3979)--(1,0)--cycle;
  \draw[blue!60!black,very thick] plot[smooth] coordinates {(0,0)(0.12,0.3979)(0.25,0.6042)(0.3826,0.6631)(0.50,0.6250)};
  \draw[blue!60!black,very thick] plot[smooth] coordinates {(0.50,0.6250)(0.6174,0.6631)(0.75,0.6042)(0.88,0.3979)(1,0)};
  \draw[green!55!black,dashed,thick] (0,0.75)--(1,0.75);
  \node[green!55!black,font=\scriptsize,anchor=south] at (0.5,0.76){Viga prism\'atica $2b\times h$: $\sigma_{\mathrm{ref}}/(\gamma L^2/h)=0{,}750$};
  \draw[red!75!black,dotted,thick] (0.3826,0)--(0.3826,0.6631) (0.6174,0)--(0.6174,0.6631);
  \node[circle,fill=red!75!black,inner sep=1.6pt] at (0.3826,0.6631) {};
  \node[circle,fill=red!75!black,inner sep=1.6pt] at (0.6174,0.6631) {};
  \node[red!75!black,font=\scriptsize,anchor=north,fill=cyan!14,inner sep=1.5pt] at (0.5,0.55){$\sigma_{\max}=0{,}663\,\gamma L^2/h$ ($\alpha^*=0{,}383$ y $0{,}617$)};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(1.04,0) node[right,font=\scriptsize]{$\alpha=x/L$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,0.93) node[above,font=\scriptsize]{$\sigma_x/(\gamma L^2/h)$};
  \foreach \x/\t in {0/{0,0},0.2/{0,2},0.4/{0,4},0.6/{0,6},0.8/{0,8},1/{1,0}}{\draw (\x,0)--(\x,-0.018) node[below,font=\scriptsize]{\t};}
  \foreach \y/\t in {0/{0,0},0.2/{0,2},0.4/{0,4},0.6/{0,6},0.8/{0,8}}{\draw (0,\y)--(-0.012,\y) node[left,font=\scriptsize]{\t};}
\end{tikzpicture}
</script>

Figura 41.2: Problema 41: al reducir el ancho hacia los apoyos se aligera el peso propio, logrando $\sigma_{\max}<\sigma_{\mathrm{ref}}$.

**Paso 4: integración paso a paso del giro máximo y la flecha máxima central.** Expresamos la curvatura $\frac{M_x}{EI_x}=\frac{\gamma L^2}{Eh^2}\frac{-4\alpha^3-6\alpha^2+9\alpha}{2\alpha+1}$. Efectuando la división algebraica del polinomio cúbico entre $(2\alpha+1)$ e integrando en $[0,L/2]$ ($dx=L\,d\alpha$, con $\theta_{L/2}=0$):

$$
\begin{aligned}
\theta_{\max} &= \int_0^{L/2}\frac{M_x}{EI_x}\,dx = \frac{\gamma L^3}{Eh^2}\int_0^{1/2}\left(-2\alpha^2-2\alpha+\frac{11}{2}-\frac{11}{2(2\alpha+1)}\right)d\alpha \\
              &= \frac{\gamma L^3}{Eh^2}\left[-\frac{2}{3}\alpha^3-\alpha^2+\frac{11}{2}\alpha-\frac{11}{4}\ln(2\alpha+1)\right]_0^{1/2} = \frac{\gamma L^3}{Eh^2}\left(-\frac{1}{12}-\frac{1}{4}+\frac{11}{4}-\frac{11}{4}\ln 2\right) \\
              &= \frac{\gamma L^3}{Eh^2}\left(\frac{29}{12}-\frac{11}{4}\ln 2\right) \approx 0{,}5105\,\frac{\gamma\,L^3}{E\,h^2}.
\end{aligned}
$$

Para la deflexión máxima central $\delta_{\max}=\int_0^{L/2}x\frac{M_x}{EI_x}\,dx$, multiplicamos el integrando por $\alpha$, dividimos $\frac{-4\alpha^4-6\alpha^3+9\alpha^2}{2\alpha+1} = -2\alpha^3 - 2\alpha^2 + \frac{11}{2}\alpha - \frac{11}{4} + \frac{11}{4(2\alpha+1)}$ e integramos entre $0$ y $1/2$:

$$
\begin{aligned}
\delta_{\max} &= \frac{\gamma L^4}{Eh^2}\left[-\frac{\alpha^4}{2}-\frac{2}{3}\alpha^3+\frac{11}{4}\alpha^2-\frac{11}{4}\alpha+\frac{11}{8}\ln(2\alpha+1)\right]_0^{1/2} \\
              &= \frac{\gamma L^4}{Eh^2}\left(-\frac{1}{32}-\frac{1}{12}+\frac{11}{16}-\frac{11}{8}+\frac{11}{8}\ln 2\right) = \frac{\gamma L^4}{Eh^2}\left(\frac{11}{8}\ln 2-\frac{77}{96}\right) \approx 0{,}1510\,\frac{\gamma\,L^4}{E\,h^2}.
\end{aligned}
$$

**Paso 5: comparación con la viga prismática de ancho $2b$ y altura $h$.** Una viga prismática de sección $2b\times h$ tiene $\sigma_{\mathrm{ref}}=0{,}750\frac{\gamma L^2}{h}$, $\theta_{\mathrm{ref}}=0{,}500\frac{\gamma L^3}{Eh^2}$ y $\delta_{\mathrm{ref}}=0{,}1563\frac{\gamma L^4}{Eh^2}$:

$$
\frac{\sigma_{\max}}{\sigma_{\mathrm{ref}}}\approx\frac{0{,}6631}{0{,}7500}\approx0{,}884,\qquad \frac{\delta_{\max}}{\delta_{\mathrm{ref}}}\approx\frac{0{,}1510}{0{,}1563}\approx0{,}966,\qquad \frac{\theta_{\max}}{\theta_{\mathrm{ref}}}\approx1{,}021
$$

**Resultados del Problema 41**

- *Secciones críticas:* $x_1\approx0{,}3826\,L$ y $x_2\approx0{,}6174\,L$, con $\sigma_{\max}\approx0{,}663\,\dfrac{\gamma\,L^2}{h}$ ($0{,}88\times$ la viga prismática, más favorable).
- *Deflexión máxima central:* $\delta_{\max}=\left(\dfrac{11}{8}\ln 2-\dfrac{77}{96}\right)\dfrac{\gamma L^4}{Eh^2}\approx0{,}1510\,\dfrac{\gamma\,L^4}{E\,h^2}$ ($0{,}97\times$ la viga prismática).
- *Peso total y reacciones:* $Q=\frac{3}{2}\gamma bhL$, $R_A=R_B=\frac{3}{4}\gamma bhL$; giro $\theta_{\max}\approx0{,}5105\,\frac{\gamma L^3}{Eh^2}$.

---

### Problema 12: voladizo de espesor constante y planta triangular ($b_0 \to 0$) con peso propio

*Enunciado.* Determine el giro $\theta$ y la deflexión $\delta$ en el extremo libre de una viga en voladizo de espesor vertical constante $t$ y planta triangular (ancho $b_0$ en el empotramiento y $0$ en la punta), sometida únicamente a su peso propio $Q$.

*Datos y supuestos.* Longitud $L$; espesor vertical constante $t$; ancho lineal $b(0)=b_0$ y $b(L)=0$; inercia máxima en el empotramiento $I_{\max}=\frac{b_0 t^3}{12}$; módulo resistente máximo $S_{\max}=\frac{b_0 t^2}{6}$; peso específico $\gamma$; módulo de elasticidad $E$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
  \draw[gray!65,line width=0.55pt] (-0.42,0.19)--(-1.12,1.32) (0.42,0.71)--(-0.28,1.84);
  % empotramiento rectangular simétrico 3D
  \draw[fill=gray!26,draw=black,line width=1.2pt,line join=round]
    (-0.42,-1.31)--(-0.42,0.79)--(0.42,1.31)--(0.42,-0.79)--cycle;
  \draw[fill=gray!18,draw=black,line width=1.2pt,line join=round]
    (-0.97,0.79)--(-0.42,0.79)--(0.42,1.31)--(-0.13,1.31)--cycle;
  \fill[gray!14] (-0.97,-1.31) rectangle (-0.42,0.79);
  \foreach \y in {-1.15,-0.90,...,0.65}{\draw[black!55,line width=0.55pt] (-0.97,\y)--(-0.42,\y+0.25);}
  \draw[line width=1.25pt] (-0.97,-1.31) rectangle (-0.42,0.79);
  % voladizo simétrico de planta triangular 3D
  \draw[fill=cyan!14,draw=black,line width=1.2pt,line join=round]
    (-0.42,0.19)--(8,0.45)--(0.42,0.71)--cycle;
  \draw[fill=cyan!20,draw=black,line width=1.2pt,line join=round]
    (-0.42,0.19)--(8,0.45)--(8,-0.45)--(-0.42,-0.71)--cycle;
  \draw[dashdotted,black!55,line width=0.7pt] (-0.25,0)--(8.35,0);
  % ejes y carga
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(9.1,0) node[right,font=\scriptsize]{$x$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,2.35) node[above,font=\scriptsize]{$y$};
  \fill[red!75!black] (2.667,0) circle (2pt);
  \node[red!75!black,font=\scriptsize,below right] at (2.70,-0.02){$G$};
  \draw[->,>=stealth,red!75!black,very thick] (2.667,1.52)--(2.667,0.06);
  \node[red!75!black,font=\scriptsize,right] at (2.78,1.18){$Q=\frac{1}{2}\gamma b_0 t L\ (x_G=L/3)$};
  % cotas
  \draw[gray!65,line width=0.55pt] (-1.55,0.19)--(-0.42,0.19) (-1.55,-0.71)--(-0.42,-0.71);
  \draw[<->,>=stealth,blue!70!black,thick] (-1.35,-0.71)--(-1.35,0.19) node[midway,left,font=\scriptsize]{$t$};
  \draw[<->,>=stealth,blue!70!black,thick] (-1.05,1.21)--(-0.21,1.73);
  \node[blue!70!black,font=\scriptsize,anchor=south east] at (-0.65,1.50){$b_0$};
  \draw[gray!65,line width=0.55pt,dotted] (0,-1.38)--(0,-1.88) (8,-0.55)--(8,-1.88);
  \draw[<->,>=stealth,blue!70!black,thick] (0,-1.75)--(8,-1.75) node[midway,above,font=\scriptsize]{$L$};
\end{tikzpicture}
</script>

Figura 42.1: Problema 42: voladizo de espesor $t$ constante y planta triangular simétrica ($b_0\to 0$) bajo su peso propio $Q$.

**Paso 1: leyes geométricas, peso propio total $Q$, centroide $x_G$ y reacciones.** Colocamos el origen $x=0$ en el empotramiento izquierdo y definimos $\alpha=x/L\in[0,1]$. El ancho en planta decrece linealmente desde $b_0$ hasta $0$, manteniendo constante el espesor $t$:

$$
\begin{aligned}
b_x &= b_0\left(1-\frac{x}{L}\right) = b_0(1-\alpha), & A_x &= b_x\,t = b_0 t(1-\alpha), \\
I_x &= \frac{b_x\,t^3}{12} = I_{\max}(1-\alpha), & S_x &= \frac{b_x\,t^2}{6} = S_{\max}(1-\alpha).
\end{aligned}
$$

Un elemento diferencial de longitud $dx=L\,d\alpha$ tiene volumen $d\mathcal{V}=A_x\,dx$ y peso $dW=\gamma\,A_x\,dx=\gamma b_0 t(1-\alpha)L\,d\alpha$. Integrando sobre toda la longitud obtenemos el **peso propio total $Q$** y la **abscisa de su centro de gravedad $x_G$**:

$$
\begin{aligned}
Q &= \int_0^L dW = \gamma b_0 t L\int_0^1(1-\alpha)\,d\alpha = \gamma b_0 t L\left[\alpha-\frac{\alpha^2}{2}\right]_0^1 = \frac{1}{2}\,\gamma\,b_0\,t\,L, \\[4pt]
x_G &= \frac{\int_0^L x\,dW}{Q} = 2L\int_0^1\alpha(1-\alpha)\,d\alpha = 2L\left[\frac{\alpha^2}{2}-\frac{\alpha^3}{3}\right]_0^1 = 2L\left(\frac{1}{2}-\frac{1}{3}\right) = \frac{L}{3}.
\end{aligned}
$$

*Verificación geométrica:* en planta la viga es un triángulo de base $b_0$ y altura $L$, cuyo centroide se ubica exactamente a $L/3$ de su base (el empotramiento). Por equilibrio global ($\sum F_y=0$ y $\sum M_A=0$), las reacciones en el empotramiento son:

$$
R_A = Q = \frac{1}{2}\,\gamma\,b_0\,t\,L\ (\uparrow), \qquad M_A = Q\cdot x_G = \frac{1}{3}\,Q\,L = \frac{1}{6}\,\gamma\,b_0\,t\,L^2\ (\circlearrowleft)
$$

**Paso 2: método de las secciones: cálculo de $V_x$, $M_x$ y distribución de esfuerzos $\sigma_x$.** Hacemos un corte transversal en $x=\alpha L$ y aislamos la **punta triangular libre** $[x,L]$ (Figura 42.2a). Este sub-triángulo tiene longitud $\Delta L=L-x=L(1-\alpha)$ y ancho en el corte $b_x=b_0(1-\alpha)$:

- **Peso propio $W_x$ del tramo libre $[x,L]$:** $W_x = \gamma\left(\frac{1}{2}b_x\,\Delta L\right)t = \frac{1}{2}\gamma\big[b_0(1-\alpha)\big]\big[L(1-\alpha)\big]t = Q(1-\alpha)^2$.
- **Brazo $d_x$ de su centroide respecto al corte:** al ser un triángulo de longitud $\Delta L=L(1-\alpha)$, su centro de gravedad se sitúa a un tercio de su base (el plano de corte): $d_x=\frac{1}{3}\Delta L=\frac{1}{3}L(1-\alpha)$.

Aplicando equilibrio estático al tramo aislado $[x,L]$ ($\sum F_y=0$ y $\sum M_{\text{corte}}=0$):

$$
V_x = W_x = Q(1-\alpha)^2, \qquad M_x = W_x\cdot d_x = Q(1-\alpha)^2\cdot\frac{1}{3}L(1-\alpha) = \frac{Q\,L}{3}(1-\alpha)^3
$$

*Comprobación diferencial:* $\frac{dM_x}{dx}=\frac{1}{L}\frac{dM_x}{d\alpha}=-Q(1-\alpha)^2=-V_x$ y $\frac{dV_x}{dx}=-\frac{2Q}{L}(1-\alpha)=-\gamma b_0 t(1-\alpha)=-q(x)$. Dividiendo $M_x$ entre $S_x=S_{\max}(1-\alpha)$ obtenemos el esfuerzo normal en cualquier sección:

$$
\sigma_x = \frac{M_x}{S_x} = \frac{\frac{QL}{3}(1-\alpha)^3}{\frac{b_0 t^2}{6}(1-\alpha)} = \frac{2\,Q\,L}{b_0\,t^2}(1-\alpha)^2 = \frac{\gamma\,L^2}{t}(1-\alpha)^2
$$

Como $(1-\alpha)^2$ es estrictamente decreciente en $[0,1]$, no existe pico intermedio: el esfuerzo normal máximo ocurre en el empotramiento ($\alpha=0$) y vale $\sigma_{\max}=\frac{2QL}{b_0 t^2}=\frac{\gamma L^2}{t}$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
  % (a) Sub-triángulo aislado [x,L]
  \begin{scope}[xshift=-0.2cm,yshift=0.3cm]
    \node[font=\small\bfseries,blue!60!black,anchor=west] at (-0.6,2.15){(a) Tramo libre triangular $[x,L]$};
    \draw[fill=cyan!14,draw=black,line width=1.15pt,line join=round]
      (-0.35,0.22)--(4.4,0.38)--(0.35,0.54)--cycle;
    \draw[fill=cyan!20,draw=black,line width=1.15pt,line join=round]
      (-0.35,0.22)--(4.4,0.38)--(4.4,-0.38)--(-0.35,-0.22)--cycle;
    \draw[green!55!black,dashed,thick] (-0.35,0.22)--(0.35,0.54);
    \fill[red!75!black] (1.35,0) circle (1.8pt);
    \draw[->,>=stealth,red!75!black,very thick] (1.35,1.65)--(1.35,0.06);
    \node[red!75!black,font=\scriptsize,right] at (1.44,1.42){$W_x=Q(1-\alpha)^2$};
    \draw[->,>=stealth,red!75!black,very thick] (-0.52,-0.78)--(-0.52,0.55) node[left,font=\scriptsize,pos=0.88]{$V_x$};
    \draw[->,>=stealth,red!75!black,very thick] (-1.05,0.52) arc[start angle=105,end angle=260,radius=0.56];
    \node[font=\scriptsize,red!75!black] at (-1.48,0){$M_x$};
    \draw[gray!65,line width=0.55pt,dotted] (0,-0.25)--(0,-1.35) (1.35,-0.04)--(1.35,-0.76) (4.4,-0.42)--(4.4,-1.35);
    \draw[<->,>=stealth,green!55!black,thick] (0,-0.68)--(1.35,-0.68) node[right,font=\scriptsize,xshift=3pt]{$d_x=\frac{1}{3}L(1-\alpha)$};
    \draw[<->,>=stealth,blue!70!black,thick] (0,-1.22)--(4.4,-1.22) node[midway,below,font=\scriptsize]{$\Delta L=L(1-\alpha)$};
  \end{scope}

  % (b) Curvas normalizadas
  \begin{scope}[xshift=6.6cm,yshift=-0.85cm,xscale=5.2,yscale=2.45]
    \node[font=\small\bfseries,blue!60!black] at (0.5,1.18){(b) Perfiles normalizados en $[0,L]$};
    \foreach \y in {0.25,0.5,0.75,1.0}{\draw[gray!20] (0,\y)--(1,\y);}
    \foreach \x in {0.25,0.5,0.75,1.0}{\draw[gray!20] (\x,0)--(\x,1.02);}
    \draw[blue!60!black,very thick] plot[smooth] coordinates {(0,1)(0.1,0.81)(0.2,0.64)(0.3,0.49)(0.4,0.36)(0.5,0.25)(0.6,0.16)(0.7,0.09)(0.8,0.04)(0.9,0.01)(1,0)};
    \draw[red!75!black,dashed,thick] plot[smooth] coordinates {(0,1)(0.1,0.729)(0.2,0.512)(0.3,0.343)(0.4,0.216)(0.5,0.125)(0.6,0.064)(0.7,0.027)(0.8,0.008)(0.9,0.001)(1,0)};
    \node[blue!60!black,font=\scriptsize,anchor=south west] at (0.36,0.44){$\sigma_x/\sigma_{\max}=\kappa/\kappa_0=(1-\alpha)^2$};
    \node[red!75!black,font=\scriptsize,anchor=north east] at (0.40,0.20){$M_x/M_A=(1-\alpha)^3$};
    \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(1.06,0) node[right,font=\scriptsize]{$\alpha$};
    \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,1.10);
    \foreach \x/\t in {0/{0},0.5/{0,5},1/{1,0}}{\draw (\x,0)--(\x,-0.03) node[below,font=\scriptsize]{\t};}
    \foreach \y/\t in {0/{0},0.5/{0,5},1/{1,0}}{\draw (0,\y)--(-0.025,\y) node[left,font=\scriptsize]{\t};}
  \end{scope}
\end{tikzpicture}
</script>

Figura 42.2: Problema 42: (a) equilibrio del sub-triángulo $[x,L]$ y (b) variación parabólica de esfuerzo y curvatura.

**Paso 3: integración completa de la línea elástica: giro $\theta(\alpha)$ y deflexión $w(\alpha)$.** Dividiendo $M_x$ entre $EI_x=EI_{\max}(1-\alpha)$, el factor $(1-\alpha)$ se simplifica y obtenemos una **ley parabólica de curvatura**:

$$
\kappa(\alpha) = \frac{M_x}{E\,I_x} = \frac{\frac{QL}{3}(1-\alpha)^3}{E\,I_{\max}(1-\alpha)} = \frac{Q\,L}{3\,E\,I_{\max}}(1-\alpha)^2
$$

Integrando $\frac{d\theta}{d\alpha}=L\,\kappa(\alpha)$ con la condición de empotramiento $\theta(0)=0$, obtenemos la pendiente en cualquier sección $\alpha\in[0,1]$:

$$
\theta(\alpha) = \int_0^\alpha L\,\kappa(s)\,ds = \frac{Q\,L^2}{3\,E\,I_{\max}}\int_0^\alpha(1-s)^2\,ds = \frac{Q\,L^2}{3\,E\,I_{\max}}\left[-\frac{(1-s)^3}{3}\right]_0^\alpha = \frac{Q\,L^2}{9\,E\,I_{\max}}\big[1-(1-\alpha)^3\big]
$$

Integrando ahora $\frac{dw}{d\alpha}=L\,\theta(\alpha)$ con la condición de flecha nula en el empotramiento $w(0)=0$, deducimos la ecuación completa de la elástica:

$$
\begin{aligned}
w(\alpha) &= \int_0^\alpha L\,\theta(s)\,ds = \frac{Q\,L^3}{9\,E\,I_{\max}}\int_0^\alpha\big[1-(1-s)^3\big]\,ds \\
          &= \frac{Q\,L^3}{9\,E\,I_{\max}}\left[s+\frac{(1-s)^4}{4}\right]_0^\alpha = \frac{Q\,L^3}{36\,E\,I_{\max}}\big[4\alpha - 1 + (1-\alpha)^4\big].
\end{aligned}
$$

Evaluando ambas expresiones en el extremo libre ($\alpha=1$):

$$
\theta = \theta(1) = \frac{Q\,L^2}{9\,E\,I_{\max}} = \frac{2\,\gamma\,L^3}{3\,E\,t^2}, \qquad \delta = w(1) = \frac{Q\,L^3}{36\,E\,I_{\max}}(4-1+0) = \frac{Q\,L^3}{12\,E\,I_{\max}} = \frac{\gamma\,L^4}{2\,E\,t^2}
$$

**Paso 4: comparación con la viga prismática de igual $I_{\max}$ ($b_0\times t$) y de igual peso $Q$.** Una viga prismática de sección constante $b_0\times t$ pesa el doble ($Q_{\mathrm{prism}}=\gamma b_0 t L=2Q$, carga uniforme $q_{\mathrm{prism}}=2Q/L$), por lo que bajo su peso propio tiene $\sigma_{\mathrm{prism}}=\frac{\gamma L^2}{t}=\sigma_{\max}$, $\theta_{\mathrm{prism}}=\frac{QL^2}{3EI_{\max}}$ y $\delta_{\mathrm{prism}}=\frac{QL^3}{4EI_{\max}}$:

$$
\frac{\sigma_{\max}}{\sigma_{\mathrm{prism}}}=1{,}000,\qquad \frac{\theta}{\theta_{\mathrm{prism}}}=\frac{1/9}{1/3}=\frac{1}{3},\qquad \frac{\delta}{\delta_{\mathrm{prism}}}=\frac{1/12}{1/4}=\frac{1}{3}
$$

Recortar la planta en triángulo mantiene idéntica la tensión máxima en la base mientras reduce a la tercera parte tanto el giro como la flecha en la punta.

**Resultados del Problema 42**

- *Deflexión en el extremo libre:* $\delta=\dfrac{Q\,L^3}{12\,E\,I_{\max}}=\dfrac{\gamma\,L^4}{2\,E\,t^2}$ ($1/3$ de la viga prismática de igual $I_{\max}$).
- *Giro en el extremo libre:* $\theta=\dfrac{Q\,L^2}{9\,E\,I_{\max}}=\dfrac{2\,\gamma\,L^3}{3\,E\,t^2}$ ($1/3$ de la viga prismática de igual $I_{\max}$).
- *Esfuerzo máximo y centroide:* $\sigma_{\max}=\dfrac{2\,Q\,L}{b_0\,t^2}=\dfrac{\gamma\,L^2}{t}$ en el empotramiento ($x=0$); $Q=\frac{1}{2}\gamma b_0 t L$ en $x_G=L/3$.

---

### Problema 13: voladizo rectangular de espesor constante y altura lineal ($2h \to h$) con peso propio

*Enunciado.* Determine el giro $\theta$ y la deflexión $\delta$ en el extremo libre de un voladizo rectangular de espesor constante $t$ y altura que decrece linealmente desde $2h$ en el empotramiento hasta $h$ en el extremo libre, sometido únicamente a su peso propio $Q$.

*Datos y supuestos.* Longitud $L$; espesor constante $t$; altura $h(0)=2h$ y $h(L)=h$; inercia máxima en el empotramiento $I_{\max}=\frac{t(2h)^3}{12}=\frac{2}{3}th^3$; módulo resistente máximo $S_{\max}=\frac{t(2h)^2}{6}=\frac{2}{3}th^2$; peso específico $\gamma$; módulo de elasticidad $E$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(8.75,0) node[right,font=\scriptsize]{$x$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,2.1) node[above,font=\scriptsize]{$y$};
  % empotramiento rectangular 3D
  \draw[fill=gray!26,draw=black,line width=1.2pt,line join=round]
    (0,-1.45)--(0,1.45)--(0.55,1.83)--(0.55,-1.07)--cycle;
  \draw[fill=gray!18,draw=black,line width=1.2pt,line join=round]
    (-0.55,1.45)--(0,1.45)--(0.55,1.83)--(0,1.83)--cycle;
  \fill[gray!14] (-0.55,-1.45) rectangle (0,1.45);
  \foreach \y in {-1.25,-0.95,...,1.20}{\draw[black!55,line width=0.55pt] (-0.55,\y)--(0,\y+0.25);}
  \draw[line width=1.25pt] (-0.55,-1.45) rectangle (0,1.45);
  % viga rectangular de altura variable 3D (2h -> h)
  \draw[fill=cyan!14,draw=black,line width=1.2pt,line join=round]
    (0,1.0)--(8,0.5)--(8.55,0.88)--(0.55,1.38)--cycle;
  \draw[fill=cyan!28,draw=black,line width=1.2pt,line join=round]
    (8,0.5)--(8,-0.5)--(8.55,-0.12)--(8.55,0.88)--cycle;
  \draw[fill=cyan!20,draw=black,line width=1.2pt,line join=round]
    (0,1.0)--(8,0.5)--(8,-0.5)--(0,-1.0)--cycle;
  \draw[dashdotted,black!55,line width=0.7pt] (-0.15,0)--(8.25,0);
  % peso propio
  \fill[red!75!black] (3.556,0) circle (2pt);
  \node[red!75!black,font=\scriptsize,below left] at (3.50,-0.02){$G$};
  \draw[->,>=stealth,red!75!black,very thick] (3.556,1.68)--(3.556,0.06);
  \node[red!75!black,font=\scriptsize,right] at (3.68,1.35){$Q=\frac{3}{2}\gamma t h L\ (x_G=\frac{4}{9}L)$};
  % cotas
  \draw[gray!65,line width=0.55pt] (-1.25,1.0)--(-0.58,1.0) (-1.25,-1.0)--(-0.58,-1.0);
  \draw[<->,>=stealth,blue!70!black,thick] (-1.05,-1.0)--(-1.05,1.0) node[midway,left,font=\scriptsize]{$2h$};
  \draw[gray!65,line width=0.55pt] (8.62,0.88)--(9.45,0.88) (8.62,-0.12)--(9.45,-0.12);
  \draw[<->,>=stealth,blue!70!black,thick] (9.25,-0.12)--(9.25,0.88) node[midway,right,font=\scriptsize]{$h$};
  \draw[gray!65,line width=0.55pt,dotted] (0,-1.52)--(0,-1.98) (8,-0.8)--(8,-1.98);
  \draw[<->,>=stealth,blue!70!black,thick] (0,-1.85)--(8,-1.85) node[midway,above,font=\scriptsize]{$L$ (espesor $t$ constante)};
\end{tikzpicture}
</script>

Figura 43.1: Problema 43: voladizo rectangular ($2h\to h$) de espesor constante $t$ cargado por su peso propio $Q$.

**Paso 1: deducción del peso propio $Q$, centro de gravedad $x_G$ y reacciones.** Con $\alpha=x/L\in[0,1]$ medida desde el empotramiento, la altura varía linealmente desde $2h$ hasta $h$. Definimos la variable auxiliar $c=2-\alpha\in[1,2]$ ($c=2$ en el empotramiento y $c=1$ en la punta):

$$
h_x = 2h+\frac{h-2h}{L}\,x = h(2-\alpha) = h\,c, \qquad I_x = \frac{t\,h_x^3}{12} = I_{\max}\,\frac{c^3}{8}, \qquad S_x = \frac{t\,h_x^2}{6} = S_{\max}\,\frac{c^2}{4}
$$

Calculamos el **peso propio total $Q$** y la **posición de su centro de gravedad $x_G$** integrando $dW=\gamma t h(2-\alpha)\,L\,d\alpha$:

$$
\begin{aligned}
Q &= \int_0^L dW = \gamma t h L\int_0^1(2-\alpha)\,d\alpha = \gamma t h L\left[2\alpha-\frac{\alpha^2}{2}\right]_0^1 = \frac{3}{2}\,\gamma\,t\,h\,L \implies \gamma t h L = \frac{2}{3}Q, \\[4pt]
x_G &= \frac{\int_0^L x\,dW}{Q} = \frac{2}{3}L\int_0^1\alpha(2-\alpha)\,d\alpha = \frac{2}{3}L\left[\alpha^2-\frac{\alpha^3}{3}\right]_0^1 = \frac{2}{3}L\left(1-\frac{1}{3}\right) = \frac{4}{9}\,L.
\end{aligned}
$$

*Verificación geométrica:* el alzado lateral es un trapecio de bases $2h$ y $h$ y longitud $L$, cuyo centroide desde la base mayor vale $x_G=\frac{L}{3}\frac{2h+2(h)}{2h+h}=\frac{4}{9}L$. Por equilibrio global en el empotramiento, $R_A=Q$ ($\uparrow$) y $M_A=Q\cdot x_G=\frac{4}{9}QL$ ($\circlearrowleft$).

**Paso 2: método de las secciones: descomposición trapezoidal de $[x,L]$.** Hacemos un corte en $x=\alpha L$ y aislamos el **tramo libre trapezoidal** $[x,L]$ (Figura 43.2a), de longitud $\Delta L=L-x=L(1-\alpha)=L(c-1)$, altura $hc$ en el corte y altura $h$ en la punta. Lo descomponemos en dos volúmenes elementales:

1. **Prisma rectangular** de altura $h$, longitud $L(c-1)$ y espesor $t$: peso $W_1=\gamma t h L(c-1)=\frac{2}{3}Q(c-1)$, aplicado en su centro a distancia $d_1=\frac{1}{2}L(c-1)$ del corte.
2. **Cuña triangular** de altura $(hc-h)=h(c-1)$, base $L(c-1)$ y espesor $t$: peso $W_2=\frac{1}{2}\gamma t h(c-1)L(c-1)=\frac{1}{3}Q(c-1)^2$, aplicada en su centroide a distancia $d_2=\frac{1}{3}L(c-1)$ del corte.

Sumando ambas contribuciones obtenemos la fuerza cortante $V_x$ y el momento flector $M_x$:

$$
\begin{aligned}
V_x &= W_x = W_1 + W_2 = \frac{2}{3}Q(c-1) + \frac{1}{3}Q(c-1)^2 = \frac{Q}{3}(c^2-1), \\[4pt]
M_x &= W_1 d_1 + W_2 d_2 = \frac{2}{3}Q(c-1)\cdot\frac{L(c-1)}{2} + \frac{1}{3}Q(c-1)^2\cdot\frac{L(c-1)}{3} \\
    &= \frac{Q\,L}{9}(c-1)^2\big[3+(c-1)\big] = \frac{Q\,L}{9}(c-1)^2(c+2).
\end{aligned}
$$

*Comprobación:* en el empotramiento ($c=2$), $M_0=\frac{4}{9}QL=M_A$, y $\frac{dM_x}{dx}=-\frac{1}{L}\frac{dM_x}{dc}=-\frac{Q}{9}\big[2(c-1)(c+2)+(c-1)^2\big]=-\frac{Q}{3}(c^2-1)=-V_x$.

**Paso 3: distribución de esfuerzos normales $\sigma_x$ y localización del máximo.** Dividiendo $M_x$ entre $S_x=S_{\max}\frac{c^2}{4}=\frac{th^2}{6}c^2$ (con $\sigma_0=\frac{M_A}{S_{\max}}=\frac{2QL}{3th^2}$):

$$
\sigma_x = \frac{M_x}{S_x} = \frac{\frac{QL}{9}(c-1)^2(c+2)}{\frac{th^2}{6}c^2} = \frac{2\,Q\,L}{3\,t\,h^2}\frac{(c-1)^2(c+2)}{c^2} = \sigma_0\,\frac{c^3-3c+2}{c^2}
$$

Derivando el factor adimensional respecto a $c\in(1,2]$:

$$
\frac{d}{dc}\left(c-\frac{3}{c}+\frac{2}{c^2}\right) = 1+\frac{3}{c^2}-\frac{4}{c^3} = \frac{c^3+3c-4}{c^3} = \frac{(c-1)(c^2+c+4)}{c^3} > 0\quad\forall c\in(1,2]
$$

Al ser estrictamente creciente con $c$, el esfuerzo normal máximo ocurre sin pico intermedio en el empotramiento ($c=2$, $x=0$): $\sigma_{\max}=\sigma_0=\frac{2QL}{3th^2}=\frac{\gamma L^2}{h}$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
  % (a) Sub-trapecio aislado [x,L]
  \begin{scope}[xshift=-0.2cm,yshift=0.35cm]
    \node[font=\small\bfseries,blue!60!black,anchor=west] at (-0.6,2.25){(a) Tramo libre trapezoidal $[x,L]$};
    \draw[fill=cyan!14,draw=black,line width=1.2pt,line join=round]
      (0,0.82)--(4.4,0.45)--(4.95,0.83)--(0.55,1.20)--cycle;
    \draw[fill=cyan!28,draw=black,line width=1.2pt,line join=round]
      (4.4,0.45)--(4.4,-0.45)--(4.95,-0.07)--(4.95,0.83)--cycle;
    \draw[fill=cyan!20,draw=black,line width=1.2pt,line join=round]
      (0,0.82)--(4.4,0.45)--(4.4,-0.45)--(0,-0.82)--cycle;
    \draw[dashdotted,black!55,line width=0.7pt] (-0.15,0)--(4.65,0);
    \draw[dashed,black!55,thick] (0,0.45)--(4.4,0.45) (0,-0.45)--(4.4,-0.45);
    \draw[->,>=stealth,red!75!black,very thick] (2.2,1.78)--(2.2,0.05) node[right,pos=0.12,font=\scriptsize]{$W_1$};
    \draw[->,>=stealth,red!75!black,very thick] (1.47,1.78)--(1.47,0.58) node[left,pos=0.12,font=\scriptsize]{$W_2$};
    \draw[->,>=stealth,red!75!black,very thick] (-0.42,-0.88)--(-0.42,0.52) node[left,font=\scriptsize,pos=0.88]{$V_x$};
    \draw[->,>=stealth,red!75!black,very thick] (-0.98,0.55) arc[start angle=105,end angle=260,radius=0.58];
    \node[font=\scriptsize,red!75!black] at (-1.42,0){$M_x$};
    \draw[gray!65,line width=0.55pt,dotted] (0,-0.92)--(0,-1.45) (4.4,-0.55)--(4.4,-1.45);
    \draw[<->,>=stealth,blue!70!black,thick] (0,-1.32)--(4.4,-1.32) node[midway,below,font=\scriptsize]{$\Delta L=L(c-1)$};
  \end{scope}

  % (b) Perfil del esfuerzo normal
  \begin{scope}[xshift=6.6cm,yshift=-0.85cm,xscale=5.2,yscale=2.45]
    \node[font=\small\bfseries,blue!60!black] at (0.5,1.18){(b) Esfuerzo normal $\sigma_x/\sigma_{\max}$ en $[0,L]$};
    \foreach \y in {0.25,0.5,0.75,1.0}{\draw[gray!20] (0,\y)--(1,\y);}
    \foreach \x in {0.25,0.5,0.75,1.0}{\draw[gray!20] (\x,0)--(\x,1.02);}
    \fill[cyan!14] (0,1)--(0.1,0.8751)--(0.2,0.7506)--(0.3,0.6273)--(0.4,0.5063)--(0.5,0.3889)--(0.6,0.2776)--(0.7,0.1757)--(0.8,0.0889)--(0.9,0.0256)--(1,0)--(0,0)--cycle;
    \draw[blue!60!black,very thick] plot[smooth] coordinates {(0,1)(0.1,0.8751)(0.2,0.7506)(0.3,0.6273)(0.4,0.5063)(0.5,0.3889)(0.6,0.2776)(0.7,0.1757)(0.8,0.0889)(0.9,0.0256)(1,0)};
    \node[circle,fill=red!75!black,inner sep=1.6pt] at (0,1) {};
    \node[red!75!black,font=\scriptsize,anchor=west] at (0.05,0.92){$\sigma_{\max}=\frac{2QL}{3th^2}$ ($\alpha=0$)};
    \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(1.06,0) node[right,font=\scriptsize]{$\alpha=x/L$};
    \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,1.10);
    \foreach \x/\t in {0/{0},0.5/{0,5},1/{1,0}}{\draw (\x,0)--(\x,-0.03) node[below,font=\scriptsize]{\t};}
    \foreach \y/\t in {0/{0},0.5/{0,5},1/{1,0}}{\draw (0,\y)--(-0.025,\y) node[left,font=\scriptsize]{\t};}
  \end{scope}
\end{tikzpicture}
</script>

Figura 43.2: Problema 43: (a) descomposición trapezoidal de $[x,L]$ y (b) perfil monótono de $\sigma_x/\sigma_{\max}$.

**Paso 4: integración paso a paso de giro y deflexión en el extremo libre.** Dividiendo $M_x$ entre $EI_x=EI_{\max}\frac{c^3}{8}$, aplicamos el cambio $c=2-\alpha$ ($dx=-L\,dc$, $c\in[1,2]$). Expandiendo $(c-1)^2(c+2)=c^3-3c+2$ y dividiendo entre $c^3$:

$$
\begin{aligned}
\theta &= \int_0^L\frac{M_x}{EI_x}\,dx = \frac{8QL^2}{9EI_{\max}}\int_1^2\frac{c^3-3c+2}{c^3}\,dc = \frac{8QL^2}{9EI_{\max}}\int_1^2\left(1-\frac{3}{c^2}+\frac{2}{c^3}\right)dc \\
       &= \frac{8QL^2}{9EI_{\max}}\left[c+\frac{3}{c}-\frac{1}{c^2}\right]_1^2 = \frac{8QL^2}{9EI_{\max}}\left(\frac{13}{4}-3\right) = \frac{2\,Q\,L^2}{9\,E\,I_{\max}}.
\end{aligned}
$$

Para la deflexión $\delta$, multiplicamos por $L-x=L(c-1)$. Expandiendo $(c-1)(c^3-3c+2)=c^4-c^3-3c^2+5c-2$ y dividiendo entre $c^3$:

$$
\begin{aligned}
\delta &= \int_0^L(L-x)\,\frac{M_x}{EI_x}\,dx = \frac{8QL^3}{9EI_{\max}}\int_1^2\left(c-1-\frac{3}{c}+\frac{5}{c^2}-\frac{2}{c^3}\right)dc \\
       &= \frac{8QL^3}{9EI_{\max}}\left[\frac{c^2}{2}-c-3\ln c-\frac{5}{c}+\frac{1}{c^2}\right]_1^2 = \frac{8QL^3}{9EI_{\max}}\left[\left(-3\ln 2-\frac{9}{4}\right)-\left(-\frac{9}{2}\right)\right] \\
       &= \frac{8QL^3}{9EI_{\max}}\left(\frac{9}{4}-3\ln 2\right) = \left(2-\frac{8}{3}\ln 2\right)\frac{Q\,L^3}{E\,I_{\max}} \approx 0{,}1516\,\frac{Q\,L^3}{E\,I_{\max}}.
\end{aligned}
$$

**Paso 5: comparación con la viga prismática de igual $I_{\max}$ ($t\times 2h$).** Una viga prismática de sección constante $t\times 2h$ pesa $Q_{\mathrm{prism}}=\gamma t(2h)L=\frac{4}{3}Q$ (carga uniforme $q_{\mathrm{prism}}=\frac{4Q}{3L}$), por lo que $\sigma_{\mathrm{prism}}=\frac{\gamma L^2}{h}=\sigma_{\max}$, $\theta_{\mathrm{prism}}=\frac{2QL^2}{9EI_{\max}}$ y $\delta_{\mathrm{prism}}=\frac{QL^3}{6EI_{\max}}$:

$$
\frac{\sigma_{\max}}{\sigma_{\mathrm{prism}}}=1{,}000,\qquad \frac{\theta}{\theta_{\mathrm{prism}}}=1{,}000,\qquad \frac{\delta}{\delta_{\mathrm{prism}}}=\frac{2-\frac{8}{3}\ln 2}{1/6}\approx0{,}910
$$

**Resultados del Problema 43**

- *Deflexión en el extremo libre:* $\delta=\left(2-\dfrac{8}{3}\ln 2\right)\dfrac{Q\,L^3}{E\,I_{\max}}\approx0{,}1516\,\dfrac{Q\,L^3}{E\,I_{\max}}$ ($0{,}91\times$ la viga prismática de igual $I_{\max}$).
- *Giro en el extremo libre:* $\theta=\dfrac{2\,Q\,L^2}{9\,E\,I_{\max}}$ ($1{,}00\times$ idéntico al de la viga prismática de igual $I_{\max}$).
- *Esfuerzo máximo y centroide:* $\sigma_{\max}=\dfrac{2\,Q\,L}{3\,t\,h^2}=\dfrac{\gamma\,L^2}{h}$ en el empotramiento ($x=0$); $Q=\frac{3}{2}\gamma thL$ en $x_G=4L/9$.

---

### Problema 14: viga simplemente apoyada de luz $4a$ con rigidez escalonada ($EI - 2EI - EI$)

*Enunciado.* Calcule el giro en los apoyos $A$ y $E$, los giros en los escalones $B$ y $D$, y la deflexión máxima (indicando su posición) de una viga simplemente apoyada de luz $L=4a$, con rigidez $EI$ en los tramos extremos $AB$ y $DE$ (de longitud $a$ cada uno) y rigidez $2EI$ en el tramo central $BD$ (de longitud $2a$), sometida a una carga puntual $P$ en el centro $C$ ($x=2a$).

*Datos y supuestos.* Apoyos $A$ ($x=0$) y $E$ ($x=4a$); cambios bruscos de sección en $B$ ($x=a$) y $D$ ($x=3a$); carga puntual $P$ en $C$ ($x=2a$). Simetría completa respecto a $C$; se desprecia el peso propio.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
  \draw[fill=cyan!20,draw=black,line width=1.25pt,line join=round]
    (0,0)--(8,0)--(8,-0.55)--(6,-0.55)--(6,-0.95)--(2,-0.95)--(2,-0.55)--(0,-0.55)--cycle;
  \draw[->,>=stealth,black!75,line width=0.7pt] (8.05,0)--(8.95,0) node[right,font=\scriptsize]{$x$};
  % apoyos
  \fill[gray!18] (-0.55,-1.21) rectangle (0.55,-1.03);
  \draw[line width=1.05pt] (-0.55,-1.03)--(0.55,-1.03);
  \draw[fill=gray!28,draw=black,line width=1.1pt,line join=round] (0,-0.55)--(-0.28,-1.03)--(0.28,-1.03)--cycle;
  \fill[gray!18] (7.45,-1.21) rectangle (8.55,-1.03);
  \draw[line width=1.05pt] (7.45,-1.03)--(8.55,-1.03);
  \draw[fill=gray!28,draw=black,line width=1.1pt,line join=round] (8,-0.55)--(7.72,-0.86)--(8.28,-0.86)--cycle;
  \draw[fill=gray!28,draw=black,line width=0.9pt] (7.86,-0.945) circle (0.085) (8.14,-0.945) circle (0.085);
  % reacciones y carga
  \draw[->,>=stealth,blue!60!black,very thick] (0,-1.8)--(0,-1.1) node[left,pos=0.4,font=\scriptsize]{$R_A=\frac{1}{2}P$};
  \draw[->,>=stealth,blue!60!black,very thick] (8,-1.8)--(8,-1.1) node[right,pos=0.4,font=\scriptsize]{$R_E=\frac{1}{2}P$};
  \node[font=\small\bfseries,blue!60!black] at (1,-0.28){$EI$};
  \node[font=\small\bfseries,blue!60!black] at (4,-0.5){$2EI$};
  \node[font=\small\bfseries,blue!60!black] at (7,-0.28){$EI$};
  \draw[->,>=stealth,red!75!black,very thick] (4,1.8)--(4,0.05); \node[red!75!black,font=\small] at (4.35,1.65){$P$};
  \node[font=\small\bfseries] at (-0.28,0.32){$A$};
  \node[font=\small\bfseries] at (2.15,0.32){$B$};
  \node[font=\small\bfseries] at (4.25,0.32){$C$};
  \node[font=\small\bfseries] at (6.15,0.32){$D$};
  \node[font=\small\bfseries] at (8.25,0.32){$E$};
  \foreach \i in {0,2,4,6}{\draw[<->,>=stealth,blue!70!black,thick] (\i,-2.25)--(\i+2,-2.25) node[midway,above,font=\scriptsize]{$a$};}
  \draw[gray!65,line width=0.55pt,dotted] (0,-1.85)--(0,-2.35) (2,-1.0)--(2,-2.35) (4,-1.0)--(4,-2.35) (6,-1.0)--(6,-2.35) (8,-1.85)--(8,-2.35);
\end{tikzpicture}
</script>

Figura 44.1: Problema 44: viga simplemente apoyada con rigidez escalonada $EI - 2EI - EI$ y carga puntual $P$ en $C$.

**Paso 1: reacciones, diagrama de momento $M(x)$ y discontinuidad de curvatura $M(x)/EI(x)$.** Por equilibrio global ($\sum M_A=0\implies R_E\cdot 4a-P\cdot 2a=0$ y $\sum F_y=0\implies R_A+R_E-P=0$), las reacciones verticales en ambos apoyos son $R_A=R_E=\frac{P}{2}$ hacia arriba. Al cortar en cualquier sección del semitramo izquierdo $0\le x\le 2a$ y equilibrar el segmento $[0,x]$, el cortante es constante $V(x)=\frac{P}{2}$ y el momento flector crece linealmente $M(x)=R_A\,x=\frac{P}{2}x$, alcanzando $M_B=\frac{Pa}{2}$ en $x=a$ y $M_C=Pa$ en el centro $x=2a$.

Aunque $M(x)$ es continuo en todo el claro, al dividir entre la rigidez flexional escalonada $EI(x)$ la curvatura $\kappa(x)=M(x)/EI(x)$ presenta un salto brusco en $B$ ($x=a$) y $D$ ($x=3a$), reduciéndose a la mitad en el tramo central reforzado:

$$
\left(\frac{M}{EI}\right)_{AB} = \frac{P\,x}{2\,EI}\quad(0\le x<a), \qquad \left(\frac{M}{EI}\right)_{BC} = \frac{P\,x}{4\,EI}\quad(a<x\le 2a)
$$

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,xscale=2.45,yscale=1.95]
  % Diagrama M(x) arriba
  \begin{scope}[yshift=1.75cm]
    \fill[cyan!14] (0,0)--(2,1)--(4,0)--cycle;
    \draw[blue!60!black,very thick] (0,0)--(2,1)--(4,0);
    \draw[dotted,gray] (1,0)--(1,0.5) (3,0)--(3,0.5);
    \node[circle,fill=red!75!black,inner sep=1.6pt] at (2,1) {};
    \node[above,font=\scriptsize,red!75!black] at (2,1.04){$M_{\max}=Pa$};
    \node[blue!60!black,font=\scriptsize,anchor=south east] at (0.98,0.52){$M_B=\frac{Pa}{2}$};
    \node[blue!60!black,font=\scriptsize,anchor=south west] at (3.02,0.52){$M_D=\frac{Pa}{2}$};
    \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(4.3,0) node[right,font=\scriptsize]{$x$};
    \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,1.32) node[above,font=\scriptsize]{$M\ (/Pa)$};
    \foreach \x in {1,2,3,4}{\draw (\x,0)--(\x,-0.04);}
    \foreach \y in {0,0.5,1}{\draw (0,\y)--(-0.06,\y) node[left,font=\scriptsize]{\y};}
  \end{scope}
  % Diagrama M/EI abajo
  \fill[cyan!14] (0,0)--(1,0.5)--(1,0.25)--(2,0.5)--(3,0.25)--(3,0.5)--(4,0)--cycle;
  \draw[blue!60!black,very thick] (0,0)--(1,0.5)--(1,0.25)--(2,0.5)--(3,0.25)--(3,0.5)--(4,0);
  \node[circle,fill=red!75!black,inner sep=1.6pt] at (1,0.5) {};
  \node[circle,fill=red!75!black,inner sep=1.6pt] at (2,0.5) {};
  \node[circle,fill=red!75!black,inner sep=1.6pt] at (3,0.5) {};
  \node[blue!60!black,font=\scriptsize,anchor=south] at (2,0.54){$0{,}5$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(4.3,0) node[right,font=\scriptsize]{$x$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,0.82) node[above,font=\scriptsize]{$M/EI\ (/(Pa/EI))$};
  \foreach \x/\t in {0/{$0\ (A)$},1/{$a\ (B)$},2/{$2a\ (C)$},3/{$3a\ (D)$},4/{$4a\ (E)$}}{\draw (\x,0)--(\x,-0.06) node[below,font=\scriptsize]{\t};}
  \foreach \y/\t in {0/{0},0.25/{0,25},0.5/{0,5}}{\draw (0,\y)--(-0.06,\y) node[left,font=\scriptsize]{\t};}
\end{tikzpicture}
</script>

Figura 44.2: Problema 44: diagramas de momento flector $M(x)$ y curvatura $M(x)/EI(x)$ con escalones en $B$ y $D$.

**Paso 2: método del área de momentos (Mohr): áreas, centroides, giros y flecha máxima.** Dividimos el diagrama $M/EI$ en la mitad izquierda $[0,2a]$ en tres áreas elementales, midiendo la distancia $\bar{x}_i$ de cada centroide respecto al apoyo izquierdo $A$ ($x=0$):

1. **Triángulo $A_1$ en $AB$ ($0\le x\le a$):** base $a$, altura $\frac{Pa}{2EI}\implies A_1 = \frac{1}{2}\cdot a\cdot\frac{Pa}{2EI} = \frac{Pa^2}{4EI}$, $\bar{x}_1 = \frac{2}{3}a$.
2. **Rectángulo inferior $A_2$ en $BC$ ($a\le x\le 2a$):** base $a$, altura $\frac{Pa}{4EI}\implies A_2 = a\cdot\frac{Pa}{4EI} = \frac{Pa^2}{4EI}$, $\bar{x}_2 = a + \frac{a}{2} = \frac{3}{2}a$.
3. **Triángulo superior $A_3$ en $BC$ ($a\le x\le 2a$):** base $a$, altura $\frac{Pa}{4EI}\implies A_3 = \frac{1}{2}\cdot a\cdot\frac{Pa}{4EI} = \frac{Pa^2}{8EI}$, $\bar{x}_3 = a + \frac{2}{3}a = \frac{5}{3}a$.

Por simetría, la tangente en $C$ ($x=2a$) es horizontal ($\theta_C=0$) y la flecha máxima ocurre en $C$. Aplicando el primer y segundo teoremas de Mohr:

$$
\begin{aligned}
|\theta_A| &= \theta_E = A_1 + A_2 + A_3 = \left(\frac{1}{4}+\frac{1}{4}+\frac{1}{8}\right)\frac{Pa^2}{EI} = \frac{5\,P\,a^2}{8\,EI}, \\
|\theta_B| &= \theta_D = A_2 + A_3 = \left(\frac{1}{4}+\frac{1}{8}\right)\frac{Pa^2}{EI} = \frac{3\,P\,a^2}{8\,EI}, \\[4pt]
\delta_{\max} &= t_{A/C} = A_1\bar{x}_1 + A_2\bar{x}_2 + A_3\bar{x}_3 = \left(\frac{1}{4}\cdot\frac{2}{3}+\frac{1}{4}\cdot\frac{3}{2}+\frac{1}{8}\cdot\frac{5}{3}\right)\frac{Pa^3}{EI} = \left(\frac{4+9+5}{24}\right)\frac{Pa^3}{EI} = \frac{3\,P\,a^3}{4\,EI}.
\end{aligned}
$$

**Paso 3: verificación analítica por integración directa de la elástica por tramos.** Integramos la ecuación diferencial $EI(x)w''(x)=M(x)$ en ambos tramos de la mitad izquierda ($w$ positiva hacia arriba) imponiendo condiciones de contorno y continuidad en el escalón $B$ ($x=a$):

$$
\begin{aligned}
\text{Tramo }AB\ (0\le x\le a):&\quad EI\,w_1''=\frac{P}{2}x \implies EI\,w_1'=\frac{P}{4}x^2+C_1,\quad EI\,w_1=\frac{P}{12}x^3+C_1 x+C_2, \\
\text{Tramo }BC\ (a\le x\le 2a):&\quad 2EI\,w_2''=\frac{P}{2}x \implies EI\,w_2'=\frac{P}{8}x^2+C_3,\quad EI\,w_2=\frac{P}{24}x^3+C_3 x+C_4.
\end{aligned}
$$

Determinamos las cuatro constantes de integración paso a paso:

1. **Apoyo en $A$:** $w_1(0)=0 \implies C_2=0$.
2. **Simetría en $C$:** $w_2'(2a)=0 \implies \frac{P}{8}(4a^2)+C_3=0 \implies C_3=-\frac{Pa^2}{2}$.
3. **Continuidad de pendiente en $B$:** $w_1'(a)=w_2'(a) \implies \frac{Pa^2}{4}+C_1=\frac{Pa^2}{8}-\frac{Pa^2}{2} \implies C_1=-\frac{5Pa^2}{8}$.
4. **Continuidad de flecha en $B$:** $w_1(a)=w_2(a) \implies \frac{Pa^3}{12}-\frac{5Pa^3}{8}=\frac{Pa^3}{24}-\frac{Pa^3}{2}+C_4 \implies C_4=-\frac{Pa^3}{12}$.

Evaluando en los puntos notables $B$ ($x=a$) y $C$ ($x=2a$) se confirman exactamente los giros y se obtiene además la deflexión en los escalones:

$$
\delta_B = \delta_D = |w_1(a)| = \frac{13\,P\,a^3}{24\,EI}, \qquad \delta_{\max} = |w_2(2a)| = \left|\frac{8Pa^3}{24EI}-\frac{Pa^3}{EI}-\frac{Pa^3}{12EI}\right| = \frac{3\,P\,a^3}{4\,EI}
$$

**Paso 4: eficiencia del refuerzo central frente a vigas prismáticas envolventes.** Una viga prismática sin reforzar (rigidez uniforme $EI$ en $L=4a$) tendría $\theta_{A,EI}=\frac{P(4a)^2}{16EI}=\frac{Pa^2}{EI}$ y $\delta_{EI}=\frac{P(4a)^3}{48EI}=\frac{4Pa^3}{3EI}$, mientras que una viga totalmente reforzada ($2EI$ en toda la luz) tendría $\theta_{A,2EI}=\frac{Pa^2}{2EI}$ y $\delta_{2EI}=\frac{2Pa^3}{3EI}$:

$$
\frac{\delta_{\max}}{\delta_{EI}}=\frac{3/4}{4/3}=\frac{9}{16}=0{,}5625\ (\text{reducción del }43{,}75\,\%),\qquad \frac{\delta_{\max}}{\delta_{2EI}}=\frac{3/4}{2/3}=\frac{9}{8}=1{,}125
$$

Reforzar únicamente el $50\,\%$ central de la viga captura casi el $88\,\%$ de la rigidez de una viga totalmente reforzada.

**Resultados del Problema 44**

- *Giros en los apoyos:* $|\theta_A|=\theta_E=\dfrac{5\,P\,a^2}{8\,EI}$ (en los escalones $B$ y $D$: $|\theta_B|=\theta_D=\dfrac{3\,P\,a^2}{8\,EI}$).
- *Deflexión máxima y en escalones:* $\delta_{\max}=\dfrac{3\,P\,a^3}{4\,EI}$ en $C$ ($x=2a$), y $\delta_B=\delta_D=\dfrac{13\,P\,a^3}{24\,EI}$ en $B$ y $D$.

---

### Problema 15: voladizo isoresistente de espesor constante y ancho variable bajo carga puntual

*Enunciado.* Diseñe el perfil en planta $w(x)$ de una viga en voladizo de longitud $L$ y espesor vertical constante $t$, sometida a una carga puntual $P$ en su extremo libre, de modo que el esfuerzo normal máximo en todas las secciones transversales sea constante e igual al esfuerzo admisible $\sigma_{\mathrm{allow}}$. Determine también la deflexión $\delta$ y el giro $\theta$ en el extremo libre.

*Datos y supuestos.* Voladizo de longitud $L$; espesor vertical constante $t$; coordenada $x$ medida desde el extremo libre ($x=0$) hasta el empotramiento ($x=L$); carga puntual $P$ en $x=0$; módulo de elasticidad $E$. Se desprecia el peso propio.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
  \draw[gray!65,line width=0.55pt] (-0.42,0.19)--(-1.12,1.32) (0.42,0.71)--(-0.28,1.84);
  % empotramiento rectangular simétrico 3D
  \draw[fill=gray!26,draw=black,line width=1.2pt,line join=round]
    (-0.42,-1.31)--(-0.42,0.79)--(0.42,1.31)--(0.42,-0.79)--cycle;
  \draw[fill=gray!18,draw=black,line width=1.2pt,line join=round]
    (-0.97,0.79)--(-0.42,0.79)--(0.42,1.31)--(-0.13,1.31)--cycle;
  \fill[gray!14] (-0.97,-1.31) rectangle (-0.42,0.79);
  \foreach \y in {-1.15,-0.90,...,0.65}{\draw[black!55,line width=0.55pt] (-0.97,\y)--(-0.42,\y+0.25);}
  \draw[line width=1.25pt] (-0.97,-1.31) rectangle (-0.42,0.79);
  % voladizo triangular simétrico 3D
  \draw[fill=cyan!14,draw=black,line width=1.2pt,line join=round]
    (-0.42,0.19)--(8,0.45)--(0.42,0.71)--cycle;
  \draw[fill=cyan!20,draw=black,line width=1.2pt,line join=round]
    (-0.42,0.19)--(8,0.45)--(8,-0.45)--(-0.42,-0.71)--cycle;
  \draw[dashdotted,black!55,line width=0.7pt] (-0.25,0)--(8.35,0);
  % carga puntual P
  \draw[->,>=stealth,red!75!black,very thick] (8,1.85)--(8,0.5); \node[red!75!black,font=\small] at (8,2.1){$P$};
  \node[gray!75!black,font=\scriptsize,anchor=west] at (8.22,0){$x=0$};
  % cotas
  \draw[gray!65,line width=0.55pt] (-1.55,0.19)--(-0.42,0.19) (-1.55,-0.71)--(-0.42,-0.71);
  \draw[<->,>=stealth,blue!70!black,thick] (-1.35,-0.71)--(-1.35,0.19) node[midway,left,font=\scriptsize]{$t$};
  \draw[<->,>=stealth,blue!70!black,thick] (-1.05,1.21)--(-0.21,1.73);
  \node[blue!70!black,font=\scriptsize,anchor=south east] at (-0.65,1.50){$b_0=\frac{6PL}{\sigma_{\mathrm{allow}}t^2}$};
  \draw[gray!65,line width=0.55pt,dotted] (4.3,-0.62)--(4.3,-1.35) (8,-0.55)--(8,-1.95) (0,-1.38)--(0,-1.95);
  \draw[<->,>=stealth,green!55!black,thick] (4.3,-1.22)--(8,-1.22) node[midway,above,font=\scriptsize]{$x$};
  \draw[<->,>=stealth,blue!70!black,thick] (0,-1.82)--(8,-1.82) node[midway,above,font=\scriptsize]{$L$};
\end{tikzpicture}
</script>

Figura 45.1: Problema 45: voladizo isoresistente de espesor $t$ y planta triangular simétrica $w(x)=b_0 x/L$ bajo carga puntual $P$.

**Paso 1: equilibrio estático y deducción del perfil en planta $w(x)$.** Colocamos el origen $x=0$ en el extremo libre de la viga, de modo que $x=L$ corresponde al empotramiento. Al aislar el tramo libre $[0,x]$, únicamente actúa la carga puntual $P$ hacia abajo en $x=0$, por lo que las fuerzas internas son $V(x)=P$ y $M(x)=P\,x$ ($M_{\max}=PL$ en $x=L$). Para una sección rectangular de ancho variable $w(x)$ y espesor vertical constante $t$:

$$
I(x) = \frac{w(x)\,t^3}{12}, \qquad S(x) = \frac{I(x)}{t/2} = \frac{w(x)\,t^2}{6}
$$

La condición de diseño **isoresistente** exige que la tensión normal máxima en las fibras extremas alcance $\sigma_{\mathrm{allow}}$ en todas las secciones $x\in(0,L]$:

$$
\sigma(x) = \frac{M(x)}{S(x)} = \frac{6\,P\,x}{w(x)\,t^2} = \sigma_{\mathrm{allow}} \implies w(x) = \frac{6\,P}{\sigma_{\mathrm{allow}}\,t^2}\,x = b_0\,\frac{x}{L}, \qquad b_0 = \frac{6\,P\,L}{\sigma_{\mathrm{allow}}\,t^2}
$$

**Paso 2: ahorro de material y verificación por esfuerzo cortante en la punta libre.** El perfil en planta es un **triángulo** isósceles de base $b_0$ y altura $L$. Calculando su volumen total $\mathcal{V}_{\mathrm{opt}}$ frente a la placa prismática de sección constante $b_0\times t$ ($\mathcal{V}_{\mathrm{prism}}=b_0 t L$):

$$
\mathcal{V}_{\mathrm{opt}} = \int_0^L w(x)\,t\,dx = \frac{b_0 t}{L}\left[\frac{x^2}{2}\right]_0^L = \frac{1}{2}\,b_0\,t\,L = 0{,}50\,\mathcal{V}_{\mathrm{prism}}\quad(\text{ahorro exacto del }50{,}0\,\%)
$$

*Consideración práctica por cortante:* aunque $w(x)\to 0$ cuando $x\to 0^+$ satisface la flexión pura, la fuerza cortante $V(x)=P$ permanece constante en toda la viga. En una sección rectangular de área $A(x)=w(x)t$, el esfuerzo cortante máximo (en el eje neutro) vale $\tau_{\max}(x)=\frac{3P}{2w(x)t}=\frac{\sigma_{\mathrm{allow}}t}{4x}$. Para no superar el esfuerzo cortante admisible $\tau_{\mathrm{allow}}$, el ancho no debe reducirse por debajo de $w_{\min}=\frac{3P}{2t\tau_{\mathrm{allow}}}$, es decir, para $x < x_{\min}=\frac{\sigma_{\mathrm{allow}}t}{4\tau_{\mathrm{allow}}}$ se mantiene un ancho constante $w_{\min}$ en la punta.

**Paso 3: curvatura constante, ecuaciones completas de la elástica, giro y deflexión.** Sustituimos la ley del ancho óptimo $w(x)=\frac{6Px}{\sigma_{\mathrm{allow}}t^2}$ en la rigidez flexional $EI(x)=\frac{EPtx}{2\sigma_{\mathrm{allow}}}$. Al calcular la curvatura $\kappa(x)=M(x)/[EI(x)]$, la coordenada $x$ se cancela por completo:

$$
\kappa(x) = \frac{M(x)}{E\,I(x)} = \frac{P\,x}{\frac{E\,P\,t\,x}{2\,\sigma_{\mathrm{allow}}}} = \frac{2\,\sigma_{\mathrm{allow}}}{E\,t} = \kappa_0 = \text{constante}
$$

Físicamente, una curvatura constante indica que la línea elástica deformada es un **arco de circunferencia exacto** de radio $\rho=\frac{1}{\kappa_0}=\frac{E\,t}{2\,\sigma_{\mathrm{allow}}}$. Integrando la curvatura desde el empotramiento ($x=L$, donde $\theta(L)=0$ y $w(L)=0$) hacia cualquier sección $x\in[0,L]$:

$$
\begin{aligned}
\theta(x) &= \int_x^L \kappa_0\,d\xi = \kappa_0(L-x) = \frac{2\,\sigma_{\mathrm{allow}}}{E\,t}(L-x), \\
w(x) &= \int_x^L \theta(\xi)\,d\xi = \kappa_0\int_x^L(L-\xi)\,d\xi = \frac{\kappa_0}{2}(L-x)^2 = \frac{\sigma_{\mathrm{allow}}}{E\,t}(L-x)^2.
\end{aligned}
$$

Evaluando en el extremo libre ($x=0$):

$$
\theta = \theta(0) = \frac{2\,\sigma_{\mathrm{allow}}\,L}{E\,t} = \frac{12\,P\,L^2}{E\,b_0\,t^3}, \qquad \delta = w(0) = \frac{\sigma_{\mathrm{allow}}\,L^2}{E\,t} = \frac{6\,P\,L^3}{E\,b_0\,t^3}
$$

**Paso 4: comparación con la viga prismática de ancho $b_0$ y espesor $t$.** En una viga prismática de sección constante $b_0\times t$, $\sigma_{\mathrm{allow}}=\frac{6PL}{b_0 t^2}\implies \frac{PL}{EI_0}=\frac{2\sigma_{\mathrm{allow}}}{Et}$, por lo que $\theta_{\mathrm{prism}}=\frac{\sigma_{\mathrm{allow}}L}{Et}$ y $\delta_{\mathrm{prism}}=\frac{2\sigma_{\mathrm{allow}}L^2}{3Et}$:

$$
\frac{\theta}{\theta_{\mathrm{prism}}}=\frac{2}{1}=2{,}00,\qquad \frac{\delta}{\delta_{\mathrm{prism}}}=\frac{1}{2/3}=\frac{3}{2}=1{,}50,\qquad \frac{\mathcal{V}_{\mathrm{opt}}}{\mathcal{V}_{\mathrm{prism}}}=0{,}50\ (\text{ahorro }50\,\%)
$$

Este principio es la base física de los **muelles de ballesta laminados** en vehículos pesados: al cortar la placa triangular en tiras longitudinales y apilarlas escalonadamente una debajo de otra, se obtiene una suspensión compacta de resistencia uniforme con un $50\,\%$ más de capacidad de absorción de energía elástica ($\frac{1}{2}P\delta$) por unidad de masa.

**Resultados del Problema 45**

- *Perfil en planta isoresistente:* $w(x)=\dfrac{6\,P}{\sigma_{\mathrm{allow}}\,t^2}\,x=b_0\dfrac{x}{L}$ (planta triangular; ahorro de $50\,\%$ de material).
- *Deflexión y giro en la punta:* $\delta=\dfrac{\sigma_{\mathrm{allow}}\,L^2}{E\,t}=\dfrac{6PL^3}{Eb_0 t^3}$ ($1{,}50\times$ la prismática) y $\theta=\dfrac{2\,\sigma_{\mathrm{allow}}\,L}{E\,t}=\dfrac{12PL^2}{Eb_0 t^3}$ ($2{,}00\times$ la prismática).

---

### Problema 16: voladizo circular isoresistente bajo carga distribuida uniforme

*Enunciado.* Determine la variación del radio $r(x)$ de una viga en voladizo de sección circular maciza y longitud $L$, sometida a una carga distribuida uniforme $w$ en toda su longitud, de modo que el esfuerzo normal máximo en todas las secciones sea constante e igual a $\sigma_{\max}$. Calcule asimismo el giro $\theta$ y la deflexión $\delta$ en el extremo libre en función del radio $r_0$ en el empotramiento.

*Datos y supuestos.* Longitud $L$; coordenada $x$ medida desde el extremo libre ($x=0$) hasta el empotramiento ($x=L$), donde $r(L)=r_0$ e $I_0=\frac{\pi r_0^4}{4}$; carga uniforme $w$; módulo de elasticidad $E$. Se desprecia el peso propio.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
  % empotramiento circular 3D
  \fill[gray!22] (-0.85,1.35)--(0,1.35)--(0,-1.35)--(-0.85,-1.35)--cycle;
  \fill[gray!22] (-0.85,0) ellipse (0.351cm and 1.35cm);
  \draw[line width=1.25pt] (-0.85,1.35)--(0,1.35) (-0.85,-1.35)--(0,-1.35);
  \draw[line width=1.25pt] (-0.85,1.35) arc[start angle=90,end angle=270,x radius=0.351cm,y radius=1.35cm];
  \draw[fill=gray!18,line width=1.25pt] (0,0) ellipse (0.351cm and 1.35cm);
  % perfil isoresistente r(x)=r_0(x/L)^(2/3)
  \fill[cyan!20]
    (0,0.950)--(1,0.869)--(2,0.784)--(3,0.695)--(4,0.598)--(5,0.493)--(6,0.377)--(6.8,0.271)--(7.4,0.178)--(7.8,0.097)--(8,0)--
    (7.8,-0.097)--(7.4,-0.178)--(6.8,-0.271)--(6,-0.377)--(5,-0.493)--(4,-0.598)--(3,-0.695)--(2,-0.784)--(1,-0.869)--(0,-0.950)--cycle;
  \draw[line width=1.25pt] plot[smooth] coordinates {(0,0.950)(1,0.869)(2,0.784)(3,0.695)(4,0.598)(5,0.493)(6,0.377)(6.8,0.271)(7.4,0.178)(7.8,0.097)(8,0)};
  \draw[line width=1.25pt] plot[smooth] coordinates {(0,-0.950)(1,-0.869)(2,-0.784)(3,-0.695)(4,-0.598)(5,-0.493)(6,-0.377)(6.8,-0.271)(7.4,-0.178)(7.8,-0.097)(8,0)};
  \draw[black!55,line width=0.65pt] (2.6,0.742) arc[start angle=90,end angle=270,x radius=0.19cm,y radius=0.742cm];
  \draw[dashed,black!35,line width=0.6pt] (2.6,-0.742) arc[start angle=-90,end angle=90,x radius=0.19cm,y radius=0.742cm];
  \draw[black!55,line width=0.65pt] (5.3,0.464) arc[start angle=90,end angle=270,x radius=0.12cm,y radius=0.464cm];
  \draw[dashed,black!35,line width=0.6pt] (5.3,-0.464) arc[start angle=-90,end angle=90,x radius=0.12cm,y radius=0.464cm];
  \draw[dashdotted,black!55,line width=0.7pt] (-0.15,0)--(8.3,0);
  \node[gray!75!black,font=\scriptsize,anchor=west] at (8.35,0){$x=0$};
  % carga uniforme
  \draw[green!55!black,very thick] (0,1.72)--(8,1.72) node[right,font=\small]{$w$};
  \foreach \i/\y in {0.4/0.918,1.2/0.853,2.0/0.784,2.8/0.713,3.6/0.637,4.4/0.557,5.2/0.471,6.0/0.377,6.8/0.271,7.6/0.141}{\draw[->,>=stealth,green!55!black,thick] (\i,1.69)--(\i,{\y+0.05});}
  % cotas
  \draw[gray!65,line width=0.55pt] (-1.75,0.95)--(-0.85,0.95) (-1.75,-0.95)--(-0.85,-0.95);
  \draw[<->,>=stealth,blue!70!black,thick] (-1.55,-0.95)--(-1.55,0.95) node[midway,left,font=\scriptsize]{$2r_0$};
  \draw[gray!65,line width=0.55pt,dotted] (5.3,-0.52)--(5.3,-1.45) (8,-0.15)--(8,-2.05) (0,-1.45)--(0,-2.05);
  \draw[<->,>=stealth,green!55!black,thick] (5.3,-1.32)--(8,-1.32) node[midway,above,font=\scriptsize]{$x$};
  \draw[<->,>=stealth,blue!70!black,thick] (0,-1.92)--(8,-1.92) node[midway,above,font=\scriptsize]{$L$};
\end{tikzpicture}
</script>

Figura 46.1: Problema 46: voladizo circular isoresistente de perfil $r(x)=r_0(x/L)^{2/3}$ bajo carga uniforme $w$.

**Paso 1: equilibrio del tramo libre $[0,x]$ y deducción del perfil $r(x)$.** Midiéndo $x\in[0,L]$ desde el extremo libre ($x=0$) hasta el empotramiento ($x=L$), aislamos el tramo libre $[0,x]$. Sobre este segmento actúa la carga distribuida uniforme $w$ hacia abajo, cuya resultante $W_x=w\,x$ se sitúa en el punto medio a distancia $d_x=x/2$ de la sección de corte:

$$
V(x) = w\,x, \qquad M(x) = W_x\cdot d_x = (w\,x)\left(\frac{x}{2}\right) = \frac{1}{2}\,w\,x^2, \qquad M_{\max} = \frac{1}{2}\,w\,L^2
$$

Para una sección circular maciza de radio $r(x)$, el momento de inercia y el módulo resistente elástico valen:

$$
I(x) = \frac{\pi\,r(x)^4}{4}, \qquad S(x) = \frac{I(x)}{r(x)} = \frac{\pi\,r(x)^3}{4}
$$

En el empotramiento ($x=L$, donde $r(L)=r_0$), el esfuerzo normal máximo vale $\sigma_{\max}=\frac{M(L)}{S(L)}=\frac{2wL^2}{\pi r_0^3}$. Exigiendo que la tensión normal máxima en cualquier sección $x\in(0,L]$ sea idéntica a $\sigma_{\max}$:

$$
\sigma(x) = \frac{M(x)}{S(x)} = \frac{\frac{1}{2}w\,x^2}{\frac{\pi}{4}r(x)^3} = \frac{2\,w\,x^2}{\pi\,r(x)^3} = \frac{2\,w\,L^2}{\pi\,r_0^3} \implies r(x) = r_0\left(\frac{x}{L}\right)^{2/3}
$$

**Paso 2: ahorro de volumen y verificación del esfuerzo cortante en la punta.** Calculamos el volumen total $\mathcal{V}_{\mathrm{opt}}$ de este sólido de revolución mediante el cambio de variable $u=x/L\in[0,1]$ ($dx=L\,du$):

$$
\mathcal{V}_{\mathrm{opt}} = \int_0^L\pi\,r(x)^2\,dx = \pi r_0^2 L\int_0^1 u^{4/3}\,du = \pi r_0^2 L\left[\frac{3}{7}\,u^{7/3}\right]_0^1 = \frac{3}{7}\,\pi\,r_0^2\,L
$$

Frente al cilindro prismático de radio constante $r_0$ (cuyo volumen es $\mathcal{V}_{\mathrm{cil}}=\pi r_0^2 L$), este diseño logra un **ahorro de material exacto de $1-\frac{3}{7}=\frac{4}{7}\approx57{,}14\,\%$**.

*Verificación por esfuerzo cortante cerca de $x=0$:* en una sección circular maciza de área $A(x)=\pi r(x)^2$, el esfuerzo cortante máximo en el eje neutro vale $\tau_{\max}(x)=\frac{4V(x)}{3A(x)}=\frac{4wx}{3\pi r_0^2 (x/L)^{4/3}}=\frac{4wL}{3\pi r_0^2}\left(\frac{x}{L}\right)^{-1/3}$. Como diverge suavemente ($x^{-1/3}$) en la punta aguzada, en la fabricación real se trunca el perfil a partir de $x_{\min}=L\left(\frac{4wL}{3\pi r_0^2\tau_{\mathrm{allow}}}\right)^3$ con un radio mínimo constante $r_{\min}=r_0(x_{\min}/L)^{2/3}$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,xscale=7.6,yscale=2.8]
  \node[font=\small\bfseries,blue!60!black] at (0.5,1.32){Perfil geom\'etrico normalizado $r(x)/r_0$ frente a geometr\'ias convencionales};
  \foreach \y in {0.25,0.5,0.75,1.0}{\draw[gray!20] (0,\y)--(1,\y);}
  \foreach \x in {0.25,0.5,0.75,1.0}{\draw[gray!20] (\x,0)--(\x,1.02);}
  \fill[cyan!14] (0,0)--(0.02,0.0737)--(0.05,0.1357)--(0.10,0.2154)--(0.20,0.3420)--(0.30,0.4481)--(0.40,0.5429)--(0.50,0.6300)--(0.60,0.7114)--(0.70,0.7884)--(0.80,0.8618)--(0.90,0.9322)--(1.00,1.0000)--(1,0)--cycle;
  \draw[blue!60!black,very thick] plot[smooth] coordinates {(0,0)(0.02,0.0737)(0.05,0.1357)(0.10,0.2154)(0.20,0.3420)(0.30,0.4481)(0.40,0.5429)(0.50,0.6300)(0.60,0.7114)(0.70,0.7884)(0.80,0.8618)(0.90,0.9322)(1.00,1.0000)};
  \draw[green!55!black,dashed,thick] (0,0)--(1,1);
  \draw[gray!75!black,dotted,thick] (0,1)--(1,1);
  \node[blue!60!black,font=\scriptsize,anchor=south] at (0.46,0.68){Par\'abola semic\'ubica: $r(x)/r_0=(x/L)^{2/3}$};
  \node[green!55!black,font=\scriptsize,anchor=north west,rotate=20] at (0.32,0.34){Cono lineal: $r(x)/r_0=x/L$};
  \node[gray!75!black,font=\scriptsize,anchor=south west] at (0.26,1.01){Cilindro prism\'atico: $r(x)/r_0=1$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(1.05,0) node[right,font=\scriptsize]{$x/L$};
  \draw[->,>=stealth,black!75,line width=0.7pt] (0,0)--(0,1.14) node[above,font=\scriptsize]{$r(x)/r_0$};
  \foreach \x/\t in {0/{0,0},0.25/{0,25},0.5/{0,50},0.75/{0,75},1/{1,00}}{\draw (\x,0)--(\x,-0.025) node[below,font=\scriptsize]{\t};}
  \foreach \y/\t in {0/{0,00},0.25/{0,25},0.5/{0,50},0.75/{0,75},1/{1,00}}{\draw (0,\y)--(-0.018,\y) node[left,font=\scriptsize]{\t};}
\end{tikzpicture}
</script>

Figura 46.2: Problema 46: comparación del perfil isoresistente $r(x)=r_0(x/L)^{2/3}$ con un cono lineal y un cilindro.

**Paso 3: curvatura, ecuaciones completas de giro $\theta(x)$ y deflexión $w(x)$.** Sustituyendo $r(x)=r_0(x/L)^{2/3}$ en el momento de inercia $I(x)$ y dividiendo $M(x)$ entre $EI(x)$:

$$
I(x) = \frac{\pi\,r_0^4}{4}\left(\frac{x}{L}\right)^{8/3} \implies \kappa(x) = \frac{M(x)}{E\,I(x)} = \frac{\frac{1}{2}w\,x^2}{E\frac{\pi r_0^4}{4}\left(\frac{x}{L}\right)^{8/3}} = \frac{2\,w\,L^2}{E\,\pi\,r_0^4}\left(\frac{x}{L}\right)^{-2/3}
$$

Aunque la curvatura tiende a infinito en la punta aguzada ($x\to 0^+$), su exponente $-2/3>-1$ garantiza que la integral impropia converja a un valor finito. Integrando desde el empotramiento ($x=L$, donde $\theta(L)=0$ y $w(L)=0$) hasta una sección genérica $x\in[0,L]$:

$$
\begin{aligned}
\theta(x) &= \int_x^L \kappa(\xi)\,d\xi = \frac{2\,w\,L^2}{E\,\pi\,r_0^4}\int_x^L\left(\frac{\xi}{L}\right)^{-2/3}d\xi = \frac{6\,w\,L^3}{E\,\pi\,r_0^4}\left[1-\left(\frac{x}{L}\right)^{1/3}\right], \\[5pt]
w(x) &= \int_x^L \theta(\xi)\,d\xi = \frac{6\,w\,L^3}{E\,\pi\,r_0^4}\int_x^L\left[1-\left(\frac{\xi}{L}\right)^{1/3}\right]d\xi = \frac{3\,w\,L^4}{2\,E\,\pi\,r_0^4}\left[1 - 4\left(\frac{x}{L}\right) + 3\left(\frac{x}{L}\right)^{4/3}\right].
\end{aligned}
$$

*Verificación en extremos:* en el empotramiento ($x=L$), $\theta(L)=0$ y $w(L)=\frac{3wL^4}{2E\pi r_0^4}(1-4+3)=0$. Evaluando en el extremo libre ($x=0$):

$$
\theta = \theta(0) = \frac{6\,w\,L^3}{E\,\pi\,r_0^4} = \frac{3\,w\,L^3}{2\,E\,I_0}, \qquad \delta = w(0) = \frac{3\,w\,L^4}{2\,E\,\pi\,r_0^4} = \frac{3\,w\,L^4}{8\,E\,I_0}
$$

**Paso 4: comparación con la viga cilíndrica de radio $r_0$.** Para un cilindro prismático de radio constante $r_0$ ($I_0=\frac{\pi r_0^4}{4}$), el giro y la deflexión en el extremo libre bajo carga uniforme $w$ valen $\theta_{\mathrm{ref}}=\frac{wL^3}{6EI_0}=\frac{2wL^3}{3E\pi r_0^4}$ y $\delta_{\mathrm{ref}}=\frac{wL^4}{8EI_0}=\frac{wL^4}{2E\pi r_0^4}$:

$$
\frac{\theta}{\theta_{\mathrm{ref}}}=\frac{6}{2/3}=9{,}00,\qquad \frac{\delta}{\delta_{\mathrm{ref}}}=\frac{3/2}{1/2}=3{,}00,\qquad \frac{\mathcal{V}_{\mathrm{opt}}}{\mathcal{V}_{\mathrm{cil}}}=\frac{3}{7}\approx0{,}429\ (\text{ahorro }57{,}1\,\%)
$$

**Resultados del Problema 46**

- *Perfil isoresistente:* $r(x)=r_0\left(\dfrac{x}{L}\right)^{2/3}$ (parábola semicúbica, con $x$ desde la punta; ahorro de $57{,}1\,\%$ de material).
- *Giro y deflexión en el extremo libre:* $\theta=\dfrac{6\,w\,L^3}{E\,\pi\,r_0^4}$ ($9{,}00\times$ el cilindro) y $\delta=\dfrac{3\,w\,L^4}{2\,E\,\pi\,r_0^4}$ ($3{,}00\times$ el cilindro).

---
<!-- FIN CONTENIDO PROBLEMAS RESUELTOS VIGAS DE SECCION VARIABLE -->

## 6. Conclusiones

- Cada integración de la cadena $q \to V \to M \to \theta \to w$ introduce una constante que debe fijarse con las condiciones de apoyo.
- Con $EI$ variable, el cambio esencial es dividir $M$ entre $EI(x)$ punto a punto; la regla del trapecio permite resolver el problema con una hoja de cálculo. La corrección $b = \frac{1}{L}\int \theta\,\mathrm{d}x$ equivale a imponer $w(L) = 0$.
- El ejemplo de la viga simplemente apoyada converge a $w_{\text{máx}} \approx 0,505\text{ mm}$ en $x \approx 2,2\text{–}2,25\text{ m}$; debe vigilarse la coherencia de unidades (factor $10^3$ en las columnas de la tabla).
- El método gráfico con escalas conduce a la misma integral, con la condición $E_z = E_x E_y e$.
- En los voladizos, el esfuerzo normal máximo no está en el empotramiento: en el Problema 35 aparece a $3L/4$ y duplica el valor de la viga cilíndrica de referencia; en el Problema 36 aparece a $0,4L$ y excede apenas en un $5\,\%$ al valor del empotramiento, porque la altura variable acompaña bien al momento flector.
- La deflexión y el giro del extremo libre aumentan mucho más ($3$ y $5$ veces en el cono, $2,08$ y $2,91$ veces en la viga rectangular), lo que muestra que aligerar una viga reduce su peso pero penaliza sobre todo su rigidez.
- El procedimiento de los voladizos es siempre el mismo y se comprueba con dos pruebas simples: que el esfuerzo en el empotramiento coincida con el de la viga de referencia y que las dimensiones de los resultados sean correctas.

## Apéndice A: Tabla del ejemplo

Columnas de la tabla del ejemplo en sus unidades originales: $x$ en $\text{m}$, $q$ en $\text{kN/m}$, $V$ en $\text{kN}$, $M$ en $\text{kN}\cdot\text{m}$, $h$ en $\text{m}$, $I$ en $\text{m}^4$; $M/EI$, $\theta'$, $w'$, $\theta$ y $w$ en las unidades mixtas descritas en la sección 5.1. Aquí $\theta'$ y $w'$ son el giro y la deflexión provisionales (con $\theta_0 = 0$), y $\theta$ y $w$ los valores corregidos.

**Tabla 8:** Tabla del ejemplo ($n = 40$ tramos de $\Delta x = 0,125\text{ m}$).

<div style="overflow-x: auto;">
<table style="font-size: 0.78em; white-space: nowrap;">
  <thead>
    <tr>
      <th>$x/L$</th>
      <th>$x$</th>
      <th>$q$</th>
      <th>$V$</th>
      <th>$M$</th>
      <th>$h$</th>
      <th>$I$</th>
      <th>$M/EI$</th>
      <th>$\theta'$</th>
      <th>$w'$</th>
      <th>$\theta$</th>
      <th>$w$</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>0,000</td><td>0,000</td><td>0,000</td><td>16,6719</td><td>0,0000</td><td>0,2000</td><td>0,000167</td><td>0,000E+00</td><td>0,000E+00</td><td>0,000E+00</td><td>&minus;4,058E&minus;07</td><td>0,000E+00</td></tr>
    <tr><td>0,025</td><td>0,125</td><td>0,500</td><td>16,6406</td><td>2,0820</td><td>0,2075</td><td>0,000186</td><td>5,593E&minus;08</td><td>3,496E&minus;09</td><td>2,185E&minus;10</td><td>&minus;4,023E&minus;07</td><td>&minus;5,050E&minus;08</td></tr>
    <tr><td>0,050</td><td>0,250</td><td>1,000</td><td>16,5469</td><td>4,1562</td><td>0,2150</td><td>0,000207</td><td>1,004E&minus;07</td><td>1,326E&minus;08</td><td>1,266E&minus;09</td><td>&minus;3,925E&minus;07</td><td>&minus;1,002E&minus;07</td></tr>
    <tr><td>0,075</td><td>0,375</td><td>1,500</td><td>16,3906</td><td>6,2148</td><td>0,2225</td><td>0,000229</td><td>1,354E&minus;07</td><td>2,800E&minus;08</td><td>3,845E&minus;09</td><td>&minus;3,778E&minus;07</td><td>&minus;1,483E&minus;07</td></tr>
    <tr><td>0,100</td><td>0,500</td><td>2,000</td><td>16,1719</td><td>8,2500</td><td>0,2300</td><td>0,000253</td><td>1,627E&minus;07</td><td>4,663E&minus;08</td><td>8,510E&minus;09</td><td>&minus;3,591E&minus;07</td><td>&minus;1,944E&minus;07</td></tr>
    <tr><td>0,125</td><td>0,625</td><td>2,500</td><td>15,8906</td><td>10,2539</td><td>0,2375</td><td>0,000279</td><td>1,837E&minus;07</td><td>6,829E&minus;08</td><td>1,569E&minus;08</td><td>&minus;3,375E&minus;07</td><td>&minus;2,379E&minus;07</td></tr>
    <tr><td>0,150</td><td>0,750</td><td>3,000</td><td>15,5469</td><td>12,2188</td><td>0,2450</td><td>0,000306</td><td>1,994E&minus;07</td><td>9,223E&minus;08</td><td>2,572E&minus;08</td><td>&minus;3,135E&minus;07</td><td>&minus;2,786E&minus;07</td></tr>
    <tr><td>0,175</td><td>0,875</td><td>3,500</td><td>15,1406</td><td>14,1367</td><td>0,2525</td><td>0,000335</td><td>2,108E&minus;07</td><td>1,179E&minus;07</td><td>3,886E&minus;08</td><td>&minus;2,879E&minus;07</td><td>&minus;3,162E&minus;07</td></tr>
    <tr><td>0,200</td><td>1,000</td><td>4,000</td><td>14,6719</td><td>16,0000</td><td>0,2600</td><td>0,000366</td><td>2,185E&minus;07</td><td>1,447E&minus;07</td><td>5,527E&minus;08</td><td>&minus;2,611E&minus;07</td><td>&minus;3,505E&minus;07</td></tr>
    <tr><td>0,225</td><td>1,125</td><td>4,500</td><td>14,1406</td><td>17,8008</td><td>0,2675</td><td>0,000399</td><td>2,232E&minus;07</td><td>1,723E&minus;07</td><td>7,508E&minus;08</td><td>&minus;2,335E&minus;07</td><td>&minus;3,814E&minus;07</td></tr>
    <tr><td>0,250</td><td>1,250</td><td>5,000</td><td>13,5469</td><td>19,5312</td><td>0,2750</td><td>0,000433</td><td>2,254E&minus;07</td><td>2,003E&minus;07</td><td>9,837E&minus;08</td><td>&minus;2,054E&minus;07</td><td>&minus;4,088E&minus;07</td></tr>
    <tr><td>0,275</td><td>1,375</td><td>5,500</td><td>12,8906</td><td>21,1836</td><td>0,2825</td><td>0,000470</td><td>2,255E&minus;07</td><td>2,285E&minus;07</td><td>1,252E&minus;07</td><td>&minus;1,773E&minus;07</td><td>&minus;4,328E&minus;07</td></tr>
    <tr><td>0,300</td><td>1,500</td><td>6,000</td><td>12,1719</td><td>22,7500</td><td>0,2900</td><td>0,000508</td><td>2,239E&minus;07</td><td>2,566E&minus;07</td><td>1,555E&minus;07</td><td>&minus;1,492E&minus;07</td><td>&minus;4,532E&minus;07</td></tr>
    <tr><td>0,325</td><td>1,625</td><td>6,500</td><td>11,3906</td><td>24,2227</td><td>0,2975</td><td>0,000549</td><td>2,208E&minus;07</td><td>2,844E&minus;07</td><td>1,893E&minus;07</td><td>&minus;1,214E&minus;07</td><td>&minus;4,701E&minus;07</td></tr>
    <tr><td>0,350</td><td>1,750</td><td>7,000</td><td>10,5469</td><td>25,5938</td><td>0,3050</td><td>0,000591</td><td>2,165E&minus;07</td><td>3,117E&minus;07</td><td>2,266E&minus;07</td><td>&minus;9,404E&minus;08</td><td>&minus;4,835E&minus;07</td></tr>
    <tr><td>0,375</td><td>1,875</td><td>7,500</td><td>9,6406</td><td>26,8555</td><td>0,3125</td><td>0,000636</td><td>2,112E&minus;07</td><td>3,385E&minus;07</td><td>2,672E&minus;07</td><td>&minus;6,731E&minus;08</td><td>&minus;4,936E&minus;07</td></tr>
    <tr><td>0,400</td><td>2,000</td><td>8,000</td><td>8,6719</td><td>28,0000</td><td>0,3200</td><td>0,000683</td><td>2,051E&minus;07</td><td>3,645E&minus;07</td><td>3,111E&minus;07</td><td>&minus;4,130E&minus;08</td><td>&minus;5,004E&minus;07</td></tr>
    <tr><td>0,425</td><td>2,125</td><td>8,500</td><td>7,6406</td><td>29,0195</td><td>0,3275</td><td>0,000732</td><td>1,983E&minus;07</td><td>3,897E&minus;07</td><td>3,583E&minus;07</td><td>&minus;1,609E&minus;08</td><td>&minus;5,040E&minus;07</td></tr>
    <tr><td>0,450</td><td>2,250</td><td>9,000</td><td>6,5469</td><td>29,9062</td><td>0,3350</td><td>0,000783</td><td>1,909E&minus;07</td><td>4,140E&minus;07</td><td>4,085E&minus;07</td><td>8,238E&minus;09</td><td>&minus;5,045E&minus;07</td></tr>
    <tr><td>0,475</td><td>2,375</td><td>9,500</td><td>5,3906</td><td>30,6523</td><td>0,3425</td><td>0,000837</td><td>1,831E&minus;07</td><td>4,374E&minus;07</td><td>4,617E&minus;07</td><td>3,161E&minus;08</td><td>&minus;5,020E&minus;07</td></tr>
    <tr><td>0,500</td><td>2,500</td><td>10,000</td><td>4,1719</td><td>31,2500</td><td>0,3500</td><td>0,000893</td><td>1,749E&minus;07</td><td>4,598E&minus;07</td><td>5,178E&minus;07</td><td>5,399E&minus;08</td><td>&minus;4,966E&minus;07</td></tr>
    <tr><td>0,525</td><td>2,625</td><td>10,500</td><td>2,8906</td><td>31,6914</td><td>0,3575</td><td>0,000952</td><td>1,665E&minus;07</td><td>4,811E&minus;07</td><td>5,766E&minus;07</td><td>7,533E&minus;08</td><td>&minus;4,886E&minus;07</td></tr>
    <tr><td>0,550</td><td>2,750</td><td>11,000</td><td>1,5469</td><td>31,9688</td><td>0,3650</td><td>0,001013</td><td>1,578E&minus;07</td><td>5,014E&minus;07</td><td>6,380E&minus;07</td><td>9,559E&minus;08</td><td>&minus;4,779E&minus;07</td></tr>
    <tr><td>0,575</td><td>2,875</td><td>11,500</td><td>0,1406</td><td>32,0742</td><td>0,3725</td><td>0,001077</td><td>1,489E&minus;07</td><td>5,205E&minus;07</td><td>7,019E&minus;07</td><td>1,148E&minus;07</td><td>&minus;4,647E&minus;07</td></tr>
    <tr><td>0,600</td><td>3,000</td><td>12,000</td><td>&minus;1,3281</td><td>32,0000</td><td>0,3800</td><td>0,001143</td><td>1,400E&minus;07</td><td>5,386E&minus;07</td><td>7,680E&minus;07</td><td>1,328E&minus;07</td><td>&minus;4,493E&minus;07</td></tr>
    <tr><td>0,625</td><td>3,125</td><td>12,500</td><td>&minus;2,8594</td><td>31,7383</td><td>0,3875</td><td>0,001212</td><td>1,309E&minus;07</td><td>5,555E&minus;07</td><td>8,364E&minus;07</td><td>1,497E&minus;07</td><td>&minus;4,316E&minus;07</td></tr>
    <tr><td>0,650</td><td>3,250</td><td>13,000</td><td>&minus;4,4531</td><td>31,2812</td><td>0,3950</td><td>0,001284</td><td>1,218E&minus;07</td><td>5,713E&minus;07</td><td>9,069E&minus;07</td><td>1,655E&minus;07</td><td>&minus;4,119E&minus;07</td></tr>
    <tr><td>0,675</td><td>3,375</td><td>13,500</td><td>&minus;6,1094</td><td>30,6211</td><td>0,4025</td><td>0,001358</td><td>1,127E&minus;07</td><td>5,860E&minus;07</td><td>9,792E&minus;07</td><td>1,802E&minus;07</td><td>&minus;3,903E&minus;07</td></tr>
    <tr><td>0,700</td><td>3,500</td><td>14,000</td><td>&minus;7,8281</td><td>29,7500</td><td>0,4100</td><td>0,001436</td><td>1,036E&minus;07</td><td>5,995E&minus;07</td><td>1,053E&minus;06</td><td>1,937E&minus;07</td><td>&minus;3,669E&minus;07</td></tr>
    <tr><td>0,725</td><td>3,625</td><td>14,500</td><td>&minus;9,6094</td><td>28,6602</td><td>0,4175</td><td>0,001516</td><td>9,452E&minus;08</td><td>6,119E&minus;07</td><td>1,129E&minus;06</td><td>2,061E&minus;07</td><td>&minus;3,419E&minus;07</td></tr>
    <tr><td>0,750</td><td>3,750</td><td>15,000</td><td>&minus;11,4531</td><td>27,3438</td><td>0,4250</td><td>0,001599</td><td>8,549E&minus;08</td><td>6,231E&minus;07</td><td>1,206E&minus;06</td><td>2,174E&minus;07</td><td>&minus;3,155E&minus;07</td></tr>
    <tr><td>0,775</td><td>3,875</td><td>15,500</td><td>&minus;13,3594</td><td>25,7930</td><td>0,4325</td><td>0,001685</td><td>7,652E&minus;08</td><td>6,332E&minus;07</td><td>1,285E&minus;06</td><td>2,275E&minus;07</td><td>&minus;2,877E&minus;07</td></tr>
    <tr><td>0,800</td><td>4,000</td><td>16,000</td><td>&minus;15,3281</td><td>24,0000</td><td>0,4400</td><td>0,001775</td><td>6,762E&minus;08</td><td>6,423E&minus;07</td><td>1,364E&minus;06</td><td>2,365E&minus;07</td><td>&minus;2,587E&minus;07</td></tr>
    <tr><td>0,825</td><td>4,125</td><td>16,500</td><td>&minus;17,3594</td><td>21,9570</td><td>0,4475</td><td>0,001867</td><td>5,880E&minus;08</td><td>6,502E&minus;07</td><td>1,445E&minus;06</td><td>2,444E&minus;07</td><td>&minus;2,286E&minus;07</td></tr>
    <tr><td>0,850</td><td>4,250</td><td>17,000</td><td>&minus;19,4531</td><td>19,6562</td><td>0,4550</td><td>0,001962</td><td>5,008E&minus;08</td><td>6,570E&minus;07</td><td>1,527E&minus;06</td><td>2,512E&minus;07</td><td>&minus;1,976E&minus;07</td></tr>
    <tr><td>0,875</td><td>4,375</td><td>17,500</td><td>&minus;21,6094</td><td>17,0898</td><td>0,4625</td><td>0,002061</td><td>4,146E&minus;08</td><td>6,627E&minus;07</td><td>1,609E&minus;06</td><td>2,569E&minus;07</td><td>&minus;1,659E&minus;07</td></tr>
    <tr><td>0,900</td><td>4,500</td><td>18,000</td><td>&minus;23,8281</td><td>14,2500</td><td>0,4700</td><td>0,002163</td><td>3,294E&minus;08</td><td>6,673E&minus;07</td><td>1,692E&minus;06</td><td>2,616E&minus;07</td><td>&minus;1,335E&minus;07</td></tr>
    <tr><td>0,925</td><td>4,625</td><td>18,500</td><td>&minus;26,1094</td><td>11,1289</td><td>0,4775</td><td>0,002268</td><td>2,453E&minus;08</td><td>6,709E&minus;07</td><td>1,776E&minus;06</td><td>2,652E&minus;07</td><td>&minus;1,005E&minus;07</td></tr>
    <tr><td>0,950</td><td>4,750</td><td>19,000</td><td>&minus;28,4531</td><td>7,7188</td><td>0,4850</td><td>0,002377</td><td>1,624E&minus;08</td><td>6,735E&minus;07</td><td>1,860E&minus;06</td><td>2,677E&minus;07</td><td>&minus;6,724E&minus;08</td></tr>
    <tr><td>0,975</td><td>4,875</td><td>19,500</td><td>&minus;30,8594</td><td>4,0117</td><td>0,4925</td><td>0,002489</td><td>8,060E&minus;09</td><td>6,750E&minus;07</td><td>1,944E&minus;06</td><td>2,692E&minus;07</td><td>&minus;3,368E&minus;08</td></tr>
    <tr><td>1,000</td><td>5,000</td><td>20,000</td><td>&minus;33,3281</td><td>0,0000</td><td>0,5000</td><td>0,002604</td><td>0,000E+00</td><td>6,755E&minus;07</td><td>2,029E&minus;06</td><td>2,697E&minus;07</td><td>&approx; 0</td></tr>
  </tbody>
</table>
</div>

## Referencias

1. E. Capcha, «Elementos de sección variable», Notas de clase, Resistencia de Materiales II, Facultad de Ingeniería Mecánica, Universidad Nacional de Ingeniería, ciclo 2025-I.
2. F. P. Beer, E. R. Johnston Jr., J. T. DeWolf y D. F. Mazurek, *Mechanics of Materials*, McGraw-Hill Education.
3. R. L. Burden y J. D. Faires, *Numerical Analysis*, 9.ª ed., Cengage, 2011.