## 1. Diagramas de carga en elementos curvos

Al igual que una viga de eje recto, a menudo existen elementos curvos que se usan y diseñan para soportar y transmitir cargas transversales. El diseño de ingeniería básico requiere determinar cómo están variando internamente las fuerzas axiales, cortantes y momentos flectores, con la finalidad de poder cuantificar los esfuerzos máximos que ocurren en estos elementos y luego poder dimensionarlos apropiadamente.

En la siguiente figura se muestra un arco general isostático sometido a un conjunto de cargas transversales, tanto distribuidas como cargas concentradas. A diferencia de una viga de eje recto, donde se usaban una coordenada lineal para marcar las posiciones de las cargas, en un elemento de arco resulta mucho mas conveniente el uso de coordenadas angulares, tal como se muestra a continuación.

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

Como se puede apreciar de esta figura la carga distribuida es una función compleja de teta, que inicia en teta1 y termina en teta2, de igual forma se puede decir que el arco da comienza en la coordenada teta0 y termina en teta=180°.




## 2. Cargas centrales distribuidas

Un caso frecuente en el análisis y diseño de arcos son las cargas distribuidas centrales, como es el caso por ejemplo en el análisis y diseño de elementos de sostenimiento en la construcción de túneles.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\Large, scale=0.95]

  \def\R{5}
  \def\thO{20}
  \def\thC{84}
  \def\thB{160}
  \colorlet{gr}{green!50!black}


  \fill[yellow!50] (0,0) -- (-5,0) -- (-0.53,1.88) -- cycle;

  \draw[dotted, thick, gray!70!black] (-5.1,0) -- (5.9,0);
  \draw[dotted, thick, gray!70!black] (0,0) -- (160.1:6.07);
  \draw[dotted, thick, gray!70!black] (0,0) -- (\thO:5.9);
  \draw[dotted, thick, gray!70!black] (0,0) -- (84.24:6.53);
  \draw[dotted, thick, gray!70!black] (0,0) -- (105:6.6);
  \draw[dotted, thick, gray!70!black] (0,0) -- (110:6.6);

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


  \draw[red, ->, thick] (-1.97,6.35) -- (-1.58,4.94);
  \node[red] at (-2.29,6.53) {$dF$};
  \node[blue] at (-0.8,4.5) {$ds$};

  \draw[gray, thin, <->] (-4.86,0.16) -- (-0.55,1.96);
  \node[gray] at (-2.6,1.42) {$d$};

  \draw[thick, fill=white] (-5,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
  \draw[thick] (-5.5,-0.5) -- (-4.5,-0.5);

  \foreach \x in {-5.45,-5.25,...,-4.55}{
    \draw[yellow!60!orange, thin] (\x,-0.5) -- ++(-0.1,-0.15);
  }

  \fill[yellow!30] (-5.5,-0.5) rectangle (-4.5,-0.65);

  \node[text=black] at (-6,-0.71) {$A_y$};
  \draw[red, ->, thick] (-5,-1.1) -- (-5,-0.55);
  \node at (-4.54,-1.16) {$A_x$};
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

  \draw[gr, ->, thick] (0.75,0) arc (0:108:0.75);
  \node[gr!40!black] at (-0.04,1.05) {$\Theta$};

  \node at (-2.6,-0.3) {$R$};
  \node at (-5.45,0.15) {$A$};
  \node at (153:4.55) {$B$};
  \node[xshift=8pt, yshift=2pt] at (\thC:5.45) {$C$};

\end{tikzpicture}
</script>

Figura 2: Diagrama de carga libre de arco con carga gravitacional distribuida.

En la figura anterior se muestra un arco con carga distribuida central. Para calcular la resultante de esta carga se realiza una integración con coordenada de arco o coordenada angular, encontrándose a la siguiente expresión:

$$
dF = q_{(\theta)}(-\sin\theta\,\hat{i}+\cos\theta\,\hat{j})\,ds
= q_{(\theta)}R(-\sin\theta\,\hat{i}+\cos\theta\,\hat{j})\,d\theta
$$

$$
F = R\left[
\int_{\theta_1}^{\theta_2}q\sin\theta\,d\theta\,\hat{i}
+
\int_{\theta_1}^{\theta_2}q\cos\theta\,d\theta\,\hat{j}
\right]
$$

En el caso del momento flector, considerando como punto de referencia el apoyo A, el momento flector resultante se puede obtener a partir de la siguiente expresión:

$$
dM = q\,ds\,ds = q\,dR\,d\theta = qR^2\sin\theta\,d\theta
$$

$$
M = R^2\int_{\theta_1}^{\theta_2}q\sin\theta\,d\theta
$$




## 3. Cargas gravitatorias distribuidas

A menudo las cargas actuantes sobre los arcos no se limitan solo a cargas o momentos puntuales, de hecho, la mayor parte de las cargas actuantes sobre estos elementos son en general cargas distribuidas, ya sean cargas uniformemente distribuidas o cargas distribuidas generales, tal como se muestra a continuación.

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

Figura 3: Diagrama de carga libre de arco con carga gravitacional distribuida.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\normalsize, scale=0.95]

  \colorlet{gr}{green!50!black}
  \begin{scope}[xshift=4.36cm, yshift=0.04cm]
    \draw[dotted, thick, gray!70!black] (-4.8,0) -- (4.8,0);
    \draw[dotted, thick, gray!70!black] (0,0) -- (0,4.9);
    \draw[gr] plot[smooth] coordinates {(-4,5.6)(-3,5.75)(-2,5.6)(-1,5.8)(0,6.0)(1,6.4)(2,6.9)(3,6.3)(4,5.9)};
    \draw[gr] (-4,4.9) -- (4,4.9);
    \draw[gr] (-4,4.9) -- (-4,5.6);
    \draw[gr] (4,4.9) -- (4,5.9);
    \foreach \x/\y in {-4/5.6,-3.5/5.67,-3/5.75,-2.5/5.68,-2/5.6,-1.5/5.7,-1/5.8,-0.5/5.9,0/6.0,0.5/6.2,1/6.4,1.5/6.65,2/6.9,2.5/6.6,3/6.3,3.5/6.1,4/5.9}{
      \draw[gr, ->] (\x,\y) -- (\x,4.9);
    }
    \node[gr] at (0.2,6.9) {\Large $P$};
    \begin{scope}[shift={(-4,0)}]
      \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
      \draw[thick] (-0.5,-0.5) -- (0.5,-0.5);
      \fill[yellow!30] (-0.5,-0.5) rectangle (0.5,-0.65);
      \foreach \x in {-0.45,-0.3,-0.15,0,0.15,0.3,0.45}{
        \draw[yellow!60!orange, thin] (\x,-0.5) -- ++(-0.1,-0.15);
      }
      \node at (-0.55,0.1) {$A$};
    \end{scope}
    \begin{scope}[shift={(4,0)}]
      \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
      \foreach \dx in {-0.2,0,0.2}{
        \draw[thick, fill=white] (\dx,-0.6) circle (0.1);
      }
      \draw[thick] (-0.5,-0.72) -- ++(1,0);
      \fill[yellow!30] (-0.5,-0.72) rectangle ++(1,-0.15);
      \foreach \x in {-0.45,-0.3,-0.15,0,0.15,0.3,0.45}{
        \draw[yellow!60!orange, thin] (\x,-0.72) -- ++(-0.1,-0.15);
      }
      \node at (-0.55,0.1) {$C$};
    \end{scope}
    \node[gray!70!black] at (-0.36,3.34) {$B$};
    \node[gray!70!black] at (-1.5,0.3) {$R$};
  \end{scope}

  \draw[black, line width=9pt, line cap=butt] (8.33,0.04) arc (0:180:4);
  \draw[magenta!60, line width=7pt, line cap=butt] (8.33,0.06) arc (0:180:4);
  \draw[dotted, thick, black] (8.33,0.04) arc (0:180:4);

  \begin{scope}[shift={(10.84,0.32)}]

    \fill[yellow!40] (0,0) -- (32.1:5.36) -- (40:5.5) -- cycle;

    \draw[dotted, thick, gray!70!black] (-0.3,0) -- (6.3,0);
    \draw[dotted, thick, gray!70!black] (0,0) -- (0,5.6);
    \draw[dotted, thick, gray!70!black] (0,0) -- (32.3:6.15);
    \draw[dotted, thick, gray!70!black] (0,0) -- (40:6.2);
    \draw[dotted, thick, gray!70!black] (0,0) -- (50:6.2);
    \draw[dotted, thick, gray!70!black] (3.54,0) -- (3.54,5.6);
    \draw[dotted, thick, gray!70!black] (4.5,0) -- (4.5,5.6);
    \draw[dotted, thick, black] (50:5.5) arc (50:90:5.5);

    \draw[black, line width=9pt, line cap=butt] (0:5.5) arc (0:50:5.5);
    \draw[magenta!60, line width=7pt, line cap=butt] (0:5.5) arc (0:50:5.5);
    \draw[dotted, thick, black] (0:5.5) arc (0:50:5.5);

    \node[blue] at (4.07,2.97) {$ds$};

    \draw[red, ->, thick] (4.5,7.2) -- (4.5,6.2);
    \node at (4.44,7.53) {$w(ds)\sin\theta$};
    \draw[gr, thick] (4.2,5.5) rectangle (4.8,6.1);
    \foreach \x in {4.3,4.5,4.7}{
      \draw[gr, ->] (\x,6.1) -- (\x,5.5);
    }

    \begin{scope}[shift={(7.1,4.85)}]
      \draw[->, thick, red] (188.19:3.89) arc (150:-150:0.25);
      \draw[blue, ->, thick] (-3.61,-0.68) -- (-4.26,-1.59);
      \draw[blue, ->, thick] (-4.51,0.13) -- (-3.6,-0.59);
    \end{scope}
    \node at (2.47,4.45) {$N$};
    \node[blue] at (3.95,4.6) {$M$};
    \node[blue] at (2.59,3.66) {$v$};

    \node[blue] at (0.6,4.69) {$(ds)\sin q$};
    \fill[blue!20] (0.25,4.25) -- (0.95,4.25) -- (0.95,3.15) -- cycle;
    \fill[blue!20] (4.07,3.47) -- (4.5,3.47) -- (4.54,2.84) -- cycle;
    \draw[green, very thick] (0.25,4.25) -- (0.95,3.15);
    \draw[green, very thick] (4.07,3.47) -- (4.54,2.84);
    \node[blue] at (0.39,3.61) {$ds$};

    \begin{scope}[shift={(0.95,3.15)}]
      \draw[blue, ->, thick] (0,0.45) arc (90:122.5:0.45);
    \end{scope}
    \node[blue] at (0.79,3.85) {$q$};

    \draw[blue, ->, thick] (1.3,0) arc (0:35:1.2);
    \draw[blue, ->, thick] (0.8,0) arc (0:50:0.8);
    \node[blue] at (1.3,0.95) {$d q$};
    \node[blue] at (1.54,0.27) {$q$};
    \node at (0.97,0.28) {$\Theta$};

    \draw[<->, thick] (0,-1.0) -- (3.54,-1.0);
    \node at (1.71,-0.74) {$R\cos\Theta$};
    \draw[<->, thick] (0,-1.7) -- (4.5,-1.7);
    \node at (2.25,-1.46) {$Rcosq$};
    \draw[dotted, thick, gray!70!black] (3.54,0) -- (3.54,-1.7);
    \draw[dotted, thick, gray!70!black] (4.5,0) -- (4.5,-1.7);

    \begin{scope}[shift={(5.5,0)}]
      \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
      \foreach \dx in {-0.2,0,0.2}{
        \draw[thick, fill=white] (\dx,-0.6) circle (0.1);
      }
      \draw[thick] (-0.5,-0.72) -- ++(1,0);
      \fill[yellow!30] (-0.5,-0.72) rectangle ++(1,-0.15);
      \foreach \x in {-0.45,-0.3,-0.15,0,0.15,0.3,0.45}{
        \draw[yellow!60!orange, thin] (\x,-0.72) -- ++(-0.1,-0.15);
      }
      \node at (-0.55,0.15) {$C$};
      \draw[red, ->, thick] (0,-1.9) -- (0,-0.9);
      \node[red] at (0.52,-1.37) {$R_C$};
    \end{scope}

  \end{scope}

\end{tikzpicture}
</script>

Figura 4: Diferencial de carga vertical en un arco.

El cálculo de las reacciones en este tipo de estructuras requiere tomar en cuenta que las cargas distribuidas gravitacionales mantienen su dirección hacia el centro de la tierra, por lo que la integración de estas debe tomar en cuenta esta característica. En el ejemplo anterior, nos interesa el cálculo de las fuerzas internas en la sección Ω, por lo que se deberá tomar momentos respecto de este punto.

Pero al tener una carga distribuida, esta esta variando dentro del arco, desde cero hasta θ, de acuerdo con la coordenada angular establecida.

Esta condición nos obliga a establecer una nueva coordenada angular auxiliar (q) dentro de la coordenada auxiliar establecida originalmente (θ), y las integrales deberán establecerse en esta nueva coordenada. Por ejemplo, la diferencial de fuerza vertical y de momento vendrían dadas por las siguientes expresiones.

$$
dF = w\,sen(q)\,ds
\quad \rightarrow \quad
F = \int_0^{s_0} w\,sen(q)\,ds
$$

$$
dM = wR\,sen(q)(\cos(q)-\cos(\theta))\,ds
$$

$$
M = \int_0^{s_0} wR\,sen(q)(\cos(q)-\cos(\theta))\,ds
$$

Estas expresiones se establecen directamente del grafico Figura 10, integrando las cargas verticales y tomando momentos respecto del punto Ω, respectivamente. Además, considerando coordenada angular en lugar de coordenada de arco, se tiene:

$$
ds = R\,dq
$$

$$
F(\theta) = \int_0^\theta wR\,sen(q)\,dq
= wR\int_0^\theta sen(q)\,dq
$$

$$
F(\theta) = wR(1-\cos\theta)
$$

Los momentos flectores también pueden expresarse en función de la coordenada angular.

$$
M(\theta) = \int_0^\theta wR^2\,sen(q)(\cos(q)-\cos(\theta))\,dq
$$

$$
M(\theta) = wR^2\int_0^\theta sen(q)(\cos(q)-\cos(\theta))\,dq
$$

$$
M(\theta) = wR^2
\left[
\int_0^\theta sen(q)\cos(q)\,dq
-
\cos(\theta)\int_0^\theta sen(q)\,dq
\right]
$$

$$
M(\theta) = wR^2
\left[
\frac{1}{4}(1-\cos\theta)^2
-
\cos(\theta)(1-\cos\theta)
\right]
$$

$$
M(\theta) = \frac{wR^2}{4}
\left(1-5\cos\theta+4\cos^2\theta\right)
$$




## 4. Cálculo de las fuerzas internas

Si se considera el equilibrio del arco mas pequeño existen cuatro fuerzas, pero la resultante gravitacional y la reacción Rc son colineales por lo que solo existen tres fuerzas no colineales. El equilibrio exige que las fuerzas actuantes formen un polígono cerrado, en este caso un triángulo cerrado.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\normalsize, scale=0.95]

  \colorlet{gr}{green!50!black}
  \draw[dotted, thick, gray!70!black] (0,0) -- (8.0,0);
  \draw[dotted, thick, gray!70!black] (0,0) -- (0,8.0);
  \draw[dotted, thick, gray!70!black] (0,0) -- (50:6.5);
  \draw[dotted, thick, gray!70!black] (5.5,-0.05) -- (5.5,8.18);
  \draw[dotted, thick, gray!70!black] (3.54,0) -- (3.59,8.18);
  \draw[dotted, thick, black] (50:5.5) arc (50:90:5.5);
  \draw[black, line width=9pt, line cap=butt] (0:5.5) arc (0:50:5.5);
  \draw[magenta!60, line width=7pt, line cap=butt] (0:5.5) arc (0:50:5.5);
  \draw[dotted, thick, black] (0:5.5) arc (0:50:5.5);
  \draw[blue, thick, fill=white] (3.54,4.21) circle (0.25);
  \fill[blue] (3.54,4.21) circle (1.5pt);
  \draw[blue, ->, thick] (3.54,4.21) -- (2.7,3.2);
  \draw[blue, ->, thick] (5.5,6.97) -- (5.5,6.36);
  \draw[blue, ->, thick] (5.2,6.97) -- (5.2,6.36);
  \draw[blue, ->, thick] (4.83,6.97) -- (4.83,6.36);
  \draw[blue, ->, thick] (4.5,6.97) -- (4.5,6.36);
  \draw[blue, ->, thick] (3.83,7) -- (3.83,6.39);
  \draw[blue, ->, thick] (4.17,6.97) -- (4.17,6.36);
  \draw[blue, ->, thick] (3.59,6.97) -- (3.59,6.36);
  \node[blue] at (3.15,5.06) {$N$};
  \node[blue] at (4.17,4.66) {$M$};
  \node[blue] at (2.73,3.83) {$v$};
  \draw[thick, blue] (3.59,6.39) rectangle (5.48,7.01);
  \draw[red, ->, thick] (4.54,8.33) -- (4.54,7.23);
  \draw[blue, ->, thick] (1.2,0) arc (0:50:1.2);
  \node[red, font=\itshape\Large] at (4.56,8.8) {$\int w\,\mathrm{sen}\,q\,ds$};
  \node at (1.44,0.63) {$\Theta$};
  \draw[<->, thick] (0,-1) -- (3.59,-1);
  \node at (1.8,-0.58) {$R\cos\Theta$};
  \draw[<->, thick] (0,-1.8) -- (5.5,-1.8);
  \node at (2.8,-1.45) {$R$};
  \draw[dotted, thick, gray!70!black] (3.54,0) -- (3.54,-1);
  \draw[dotted, thick, gray!70!black] (5.5,0) -- (5.5,-1.8);
  \begin{scope}[shift={(5.5,0)}]
    \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
    \foreach \dx in {-0.2,0,0.2}{
      \draw[thick, fill=white] (\dx,-0.6) circle (0.1);
    }
    \draw[thick] (-0.5,-0.72) -- ++(1,0);
    \fill[yellow!30] (-0.5,-0.72) rectangle ++(1,-0.15);
    \foreach \x in {-0.45,-0.3,-0.15,0,0.15,0.3,0.45}{
      \draw[yellow!60!orange, thin] (\x,-0.72) -- ++(-0.1,-0.15);
    }
    \node at (-0.55,0.15) {$C$};
    \draw[red, ->, thick] (0,-1.87) -- (0,-0.87);
    \node[red] at (0.64,-1.45) {$R_c$};
  \end{scope}
  \begin{scope}[shift={(-7.58,0.49)}]
    \fill[yellow!50] (3.0,7.0) -- (3.0,1.0) -- (5.87,3.56) -- cycle;
    \draw[red, ->, thick] (3.0,1.0) -- (3.0,7.0);
    \draw[blue, ->, thick] (3.0,7.0) -- (5.87,3.56);
    \draw[blue, ->, thick] (5.87,3.56) -- (3,0.96);
    \node[blue] at (5,5.33) {$N$};
    \node[blue] at (4.89,2.12) {$v$};
    \node[blue] at (3.45,5.7) {$\Theta$};
    \node[red, font=\itshape\Large, rotate=90] at (2.2,4.0) {$R_c-\int w\,\mathrm{sen}\,q\,ds$};
  \end{scope}

  \draw[->, thick, red] (52.53:5.46) arc (150:-150:0.25);

  \draw[blue, ->, thick] (2.58,4.98) -- (3.49,4.26);

\end{tikzpicture}
</script>

Figura 5: Diagrama de carga libre de arco con carga gravitacional distribuida.

Del triángulo mostrado se pueden encontrar relaciones directas para las fuerzas normales y cortantes. Las expresiones más generales serian:

$$
N_{(\theta)} =
\left(
R_c-\int_0^\theta wR\,sen(q)\,dq
\right)\cos\theta
$$

$$
V_{(\theta)} =
\left(
R_c-\int_0^\theta wR\,sen(q)\,dq
\right)\,sen\theta
$$

Para el calculo del momento flector se tomarán momentos respecto del punto de corte Ω, encontrado la siguiente expresión:

$$
M+wR^2\int_0^\theta sen(q)(cos(q)-cos(\theta))\,dq
=R_c(1-\cos\theta)
$$

$$
M+\frac{wR^2}{4}
(1-5\cos\theta+4\cos^2\theta)
=R_c(1-\cos\theta)
$$




## 5. Semiarco sujeto a carga transversal P

Un arco semicircular de radio R se encuentra sujeto a una carga puntual P en su cúspide, tal como se muestra en la siguiente figura. Con base en las condiciones de contorno a) defina si se trata de un sistema isostático o hiperestático, b) Calcule las reacciones del arco y encuentre las funciones de fuerzas internas para la fuerza axial, fuerza cortante y momento flector y c) grafique estos sobre el arco con las reglas de la mecánica de materiales.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\normalsize, scale=1]

  \colorlet{gr}{green!50!black}
  \begin{scope}[xshift=4.34cm]
    \draw[dotted, thick, gray!70!black] (-4.8,0) -- (4.8,0);
    \draw[dotted, thick, gray!70!black] (0,0) -- (0.01,4);
    \begin{scope}[shift={(-4,0)}]
      \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
      \draw[thick] (-0.5,-0.5) -- (0.5,-0.5);
      \fill[yellow!30] (-0.5,-0.5) rectangle (0.5,-0.65);
      \foreach \x in {-0.45,-0.3,-0.15,0,0.15,0.3,0.45}{
        \draw[yellow!60!orange, thin] (\x,-0.5) -- ++(-0.1,-0.15);
      }
      \node at (-0.55,0.1) {$A$};
    \end{scope}
    \begin{scope}[shift={(4,0)}]
      \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
      \foreach \dx in {-0.2,0,0.2}{
        \draw[thick, fill=white] (\dx,-0.6) circle (0.1);
      }
      \draw[thick] (-0.5,-0.72) -- ++(1,0);
      \fill[yellow!30] (-0.5,-0.72) rectangle ++(1,-0.15);
      \foreach \x in {-0.45,-0.3,-0.15,0,0.15,0.3,0.45}{
        \draw[yellow!60!orange, thin] (\x,-0.72) -- ++(-0.1,-0.15);
      }
      \node at (-0.55,0.1) {$C$};
    \end{scope}
    \node[gray!70!black] at (-0.36,3.34) {$B$};
    \node[gray!70!black] at (-1.88,0.33) {$R$};
  \end{scope}

  \draw[black, line width=9pt, line cap=butt] (8.33,0.04) arc (0:180:4);
  \draw[magenta!60, line width=7pt, line cap=butt] (8.33,0.06) arc (0:180:4);
  \draw[dotted, thick, black] (8.33,0.04) arc (0:180:4);

  \node[blue] at (4.67,5) {$P$};
  \draw[blue, ->, thick] (4.33,5.13) -- (4.33,4.33);

\end{tikzpicture}
</script>

Figura 6: Semiarco con carga puntual en la cúspide.

**Solución:**

Por la simetría del problema se deduce que las reacciones son fuerzas verticales e iguales a P/2.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=0.95]

  \colorlet{gr}{green!50!black}

  \draw[dotted, thick, gray!70!black] (-5.7,0) -- (5.2,0);
  \draw[dotted, thick, gray!70!black] (0,0) -- (0,6.0);
  \draw[dotted, thick, gray!70!black] (0,0) -- (40:6.0);
  \draw[dotted, thick, gray!70!black] (0,0) -- (150:6.4);

  \draw[black, line width=9pt, line cap=butt] (40:5) arc (40:180:5);
  \draw[magenta!60, line width=7pt, line cap=butt] (40:5) arc (40:180:5);
  \draw[dotted, thick, black] (40:5) arc (40:180:5);

  \draw[gr, ->, thick] (0,6.17) -- (0,5.32);
  \node[gr] at (0.56,5.83) {$P$};
  \node[gray!70!black] at (-0.5,4.24) {$B$};

  \draw[thick, fill=white] (-5,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
  \draw[thick] (-5.5,-0.5) -- (-4.5,-0.5);
  \fill[yellow!30] (-5.5,-0.5) rectangle (-4.5,-0.65);
  \foreach \x in {-5.4,-5.2,-5.0,-4.8,-4.6}{
    \draw[yellow!60!orange, thin] (\x,-0.5) -- ++(-0.1,-0.15);
  }
  \node[gray!70!black] at (-5.6,0.35) {$A$};
  \draw[red, ->, thick] (-5,-1.75) -- (-5,-0.65);
  \node[red] at (-4.0,-1.4) {$P/2$};

  \node[gray!70!black] at (-2.6,0.3) {$R$};

  \begin{scope}[shift={(3.83,3.21)}]
    \draw[blue, ->, thick] (0,-0.04) -- (-0.8,0.79);
    \draw[blue, ->, thick] (0,0) -- (0.85,0.7);
    \draw[->, thick, red] (110:0.4) arc (110:340:0.4);
    \node[blue] at (-0.22,1.2) {$N$};
    \node[blue] at (1.14,0.38) {$v$};
    \node[blue] at (-0.67,-0.58) {$M$};
  \end{scope}

  \draw[gr, ->, thick] (1.5,0) arc (0:150:1.5);
  \node[blue] at (0.04,1.94) {$\Theta$};
  \draw[gr, ->, thick] (1.1,0) arc (0:40:1.1);
  \node[blue] at (1.93,0.59) {$\Theta$};

  \begin{scope}[shift={(7.4,0)}]

    \draw[dotted, thick, gray!70!black] (-0.3,0) -- (5.6,0);
    \draw[dotted, thick, gray!70!black] (0,0) -- (40:5.9);
    \draw[dotted, thick, gray!70!black] (3.83,-1.2) -- (3.83,4.2);

    \draw[black, line width=9pt, line cap=butt] (5,0) arc (0:40:5);
    \draw[magenta!60, line width=7pt, line cap=butt] (5,0) arc (0:40:5);
    \draw[dotted, thick, black] (5,0) arc (0:40:5);

    \fill[yellow!50] (0.17,2.18) -- (0.17,4.48) -- (1.3,3.12) -- cycle;
    \draw[red, ->, thick] (0.17,2.18) -- (0.17,4.48);
    \draw[blue, ->, thick] (0.2,4.48) -- (1.33,3.12);
    \draw[blue, ->, thick] (1.3,3.08) -- (0.17,2.14);
    \node[red] at (-0.67,3.09) {$P/2$};
    \node[blue] at (1.11,4.17) {$N$};
    \node[blue] at (1.11,2.41) {$v$};

    \begin{scope}[shift={(0.17,4.48)}]
      \draw[gr, ->, thick] (270:0.7) arc (270:310:0.7);
    \end{scope}
    \node[blue] at (0.5,3.46) {$\Theta$};

    \draw[gr, ->, thick] (1.1,0) arc (0:40:1.1);
    \node[blue] at (1.6,0.55) {$\Theta$};

    \begin{scope}[shift={(3.83,3.21)}]
      \draw[blue, ->, thick] (-0.71,0.84) -- (0,0);
      \draw[blue, ->, thick] (0,0.04) -- (-0.77,-0.64);
      \draw[<-, thick, red] (110:0.35) arc (110:340:0.35);
      \node[blue] at (-0.7,1.2) {$N$};
      \node[blue] at (-1.1,-0.5) {$v$};
      \node[blue] at (0.46,0.44) {$M$};
    \end{scope}

    \draw[dotted, thick, gray!70!black] (0,0) -- (0,-1.8);
    \draw[dotted, thick, gray!70!black] (5,-0.9) -- (5,-1.8);

    \draw[<->, thick] (0,-1.2) -- (3.83,-1.2);
    \node[fill=white, inner sep=1pt] at (1.9,-1.2) {$R\cos\Theta$};
    \draw[<->, thick] (3.83,-1.2) -- (5,-1.2);
    \node[fill=white, inner sep=1pt] at (4.4,-1.2) {$d$};
    \draw[<->, thick] (0,-1.8) -- (5,-1.8);
    \node[fill=white, inner sep=1pt] at (2.5,-1.8) {$R$};

    \draw[thick, fill=white] (5,0) -- ++(-0.2,-0.45) -- ++(0.4,0) -- cycle;
    \foreach \dx in {-0.2,0,0.2}{
      \draw[thick, fill=white] (5+\dx,-0.55) circle (0.1);
    }
    \draw[thick] (4.6,-0.67) -- (5.4,-0.67);
    \fill[yellow!30] (4.6,-0.67) rectangle (5.4,-0.8);
    \node[gray!70!black] at (4.29,0.07) {$C$};

    \draw[red, ->, thick] (5,-2.5) -- (5,-0.75);
    \node[red] at (4.21,-2.45) {$P/2$};

  \end{scope}

\end{tikzpicture}
</script>

Figura 7: Diagrama de cuerpo libre de arco seccionado a un ángulo θ.

El calculo de las fuerzas internas requiere de la consideración de dos dominios, uno antes de la aplicación de la fuerza P, y otro después de la fuerza P. Considerando el primer dominio, se realiza un corte general a un ángulo θ y se toma la parte derecha del corte. En estas condiciones existen exactamente tres fuerzas actuando sobre el elemento aislado y ya que el arco se encuentra en equilibrio estos deben formar un polígono cerrado, en este caso un triángulo, tal como se muestra en la figura.

$$
V = \frac{P}{2}\,sen\theta
\qquad y \qquad
N = \frac{P}{2}\,cos\theta
$$

El cálculo del momento flector se hace tomando momentos en el punto de corte, esto elimina el efecto de la normal y del cortante, dándonos el resultado siguiente:

$$
M = \frac{PR}{2}(1-\cos\theta)
$$

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=0.95]

  \colorlet{gr}{green!50!black}

  \draw[thick, gray!70!black, dotted] (-0.8,0) -- (6.6,0);
  \draw[thick, gray!70!black, dotted] (0.955,-1.3) -- (0.955,2.94);

  \begin{scope}[shift={(5,0)}]
    \draw[thick, gray!70!black, dotted] (0,0) -- (143.83:4.91);
    \draw[black, line width=9pt, line cap=butt] (144:5) arc (144:180:5);
    \draw[magenta!60, line width=7pt, line cap=butt] (144:5) arc (144:180:5);
    \draw[dotted, thick, black] (144:5) arc (144:180:5);
    \draw[gr, ->, thick] (1.3,0) arc (0:144:1.3);
    \node[blue] at (0.83,1.59) {$\Theta$};
  \end{scope}

  \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
  \draw[thick] (-0.5,-0.5) -- (0.5,-0.5);
  \fill[yellow!30] (-0.5,-0.5) rectangle (0.5,-0.65);
  \foreach \x in {-0.45,-0.3,-0.15,0,0.15,0.3,0.45}{
    \draw[yellow!60!orange, thin] (\x,-0.5) -- ++(-0.1,-0.15);
  }
  \node[gray!70!black] at (-0.6,0.3) {$A$};
  \draw[red, ->, thick] (0,-2.3) -- (0,-0.7);
  \node[red] at (-1.0,-1.8) {$P/2$};

  \node[gray!70!black] at (2.5,0.3) {$R$};

  \begin{scope}[shift={(0.955,2.94)}]
    \draw[blue, ->, thick] (0,0) -- (54:0.9);
    \draw[blue, ->, thick] (0,0) -- (324:0.9);
    \draw[blue, ->, thick] (200:0.35) arc (200:490:0.35);
    \node[blue] at (0.95,0.75) {$N$};
    \node[blue] at (0.46,-0.82) {$v$};
    \node[blue] at (-0.29,0.99) {$M$};
  \end{scope}

  \fill[yellow!50] (4.72,2.6) -- (4.72,5) -- (3.62,3.4) -- cycle;
  \draw[red, ->, thick] (4.72,2.6) -- (4.72,5);
  \draw[blue, ->, thick] (4.68,4.93) -- (3.58,3.33);
  \draw[blue, ->, thick] (3.58,3.4) -- (4.68,2.6);
  \draw[gr, ->, thick] (4.42,4.58) -- (4.72,4.36);
  \node[blue] at (3.64,4.17) {$N$};
  \node[blue] at (3.8,2.65) {$v$};
  \node[blue,fill=white, inner sep=1pt] at (5.2,3.99) {$180-\Theta$};

  \draw[<->, thick] (0.955,-1.2) -- (5,-1.2);
  \node[fill=white, inner sep=1pt] at (2.8,-1.12) {$-R\cos\Theta$};
  \draw[<->, thick] (0,-2) -- (5,-2);
  \node[fill=white, inner sep=1pt] at (2.44,-1.96) {$R$};
  \draw[dotted, thick, gray!70!black] (5,0) -- (5,-1.96);
  \draw[dotted, thick, gray!70!black] (0,-0.7) -- (0,-1.7);

  \begin{scope}[shift={(12.5,0)}]

    \draw[thick, gray!70!black, dotted] (0,0) -- (5,0);
    \draw[thick, gray!70!black, dotted] (0,0) -- (0,5.6);
    \draw[thick, gray!70!black, dotted] (0,0) -- (145:5.6);

    \draw[black, line width=9pt, line cap=butt] (5,0) arc (0:145:5);
    \draw[magenta!60, line width=7pt, line cap=butt] (5,0) arc (0:145:5);
    \draw[dotted, thick, black] (5,0) arc (0:145:5);

    \draw[gr, ->, thick] (0,6.3) -- (0,5.4);
    \node[gr] at (0.5,6.0) {$P$};
    \node[gray!70!black] at (-0.5,5.9) {$B$};
    \node[gray!70!black] at (-2.24,2.12) {$R$};

    \draw[thick, fill=white] (5,0) -- ++(-0.2,-0.45) -- ++(0.4,0) -- cycle;
    \foreach \dx in {-0.2,0,0.2}{
      \draw[thick, fill=white] (5+\dx,-0.55) circle (0.1);
    }
    \draw[thick] (4.5,-0.67) -- (5.5,-0.67);
    \fill[yellow!30] (4.5,-0.67) rectangle (5.5,-0.82);
    \node[gray!70!black] at (4.23,0.42) {$C$};
    \draw[red, ->, thick] (5,-2.07) -- (5,-0.67);
    \node[red] at (5.79,-1.65) {$P/2$};

  \end{scope}

\end{tikzpicture}
</script>

Figura 8: Diagrama de cuerpo libre de arco seccionado a un ángulo θ en el segundo dominio.

Los cálculos necesarios en el segundo dominio se hacen de forma idéntica al caso presentado para el primer dominio, la cortante y la norma presentan las siguientes expresiones:

$$
V = \frac{P}{2}\,sen(180-\theta)
\qquad y \qquad
N = \frac{P}{2}\,cos(180-\theta)
$$

$$
M = \frac{PR}{2}(1-\cos\theta)
$$



**Convención para los diagramas.** Se mide $\theta$ desde el apoyo derecho $C$ hacia el izquierdo $A$. La tracción axial es positiva y las ordenadas positivas de $N$ y $V$ se dibujan hacia afuera del arco. El momento se dibuja del lado de la fibra traccionada, hacia el interior en este caso.

**Verificación por equilibrio.** Cada apoyo aporta una reacción vertical $P/2$ y la reacción horizontal es nula. Con $P>0$ aplicado hacia abajo, las proyecciones de las reacciones, expresadas con la convención de los diagramas, dan

$$
N=-\frac{P}{2}|\cos\theta|,
\qquad
V=\begin{cases}
+\frac{P}{2}\sin\theta, & 0^\circ\leq\theta<90^\circ,\\
-\frac{P}{2}\sin\theta, & 90^\circ<\theta\leq180^\circ.
\end{cases}
$$

Para el momento se emplea el brazo horizontal de la reacción del apoyo del tramo correspondiente. La expresión original del segundo tramo daría $M=PR$ en $A$, donde el momento debe ser cero. El brazo obtenido por equilibrio en ese tramo es $R(1+\cos\theta)$. Así, el diagrama usa

$$
M=\frac{PR}{2}\bigl(1-|\cos\theta|\bigr).
$$

<div class="diagramas-semiarco">

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,font=\itshape\normalsize,scale=1.15]
\path (-4.95,0) -- (4.95,0);
\foreach \x in {0,1,...,180} {\draw[red!15,line width=2pt,line cap=butt] (\x:4) -- (\x:{4+(-0.9*abs(cos(\x)))});}
\foreach \x in {0,5,...,180} {\draw[red!60!black,very thin] (\x:4) -- (\x:{4+(-0.9*abs(cos(\x)))});}
\draw[red!60!black,thin] plot[domain=180:0,samples=61] (\x:{4+(-0.9*abs(cos(\x)))});
\draw[violet!80!black,very thick] (4,0) arc (0:180:4);
\draw[thin,fill=white] (-4,0)--(-4.22,-.4)--(-3.78,-.4)--cycle;
\draw[thin] (-4.35,-.4)--(-3.65,-.4);
\draw[thin,fill=white] (4,0)--(3.78,-.4)--(4.22,-.4)--cycle;
\foreach \x in {3.88,4.12}{\draw[thin] (\x,-.48) circle (.08);}
\draw[thin] (3.65,-.56)--(4.35,-.56);
\node[font=\itshape\normalsize] at (-4.5,0.3) {$-\frac{P}{2}$};
\node[font=\itshape\normalsize] at (4.5,0.3) {$-\frac{P}{2}$};
\node[font=\itshape\normalsize] at (0,3.8) {$N=0$};
\end{tikzpicture}
</script>

Figura 8a: Diagrama de fuerza normal. La compresión máxima es $N=-P/2$ en ambos apoyos y el máximo algebraico es $N=0$ en la cúspide.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,font=\itshape\normalsize,scale=1.15]
\path (-4.95,0) -- (4.95,0);
\foreach \x in {0,1,...,90} {\draw[blue!15,line width=2pt,line cap=butt] (\x:4) -- (\x:{4+(0.9*sin(\x))});}
\foreach \x in {0,5,...,90} {\draw[blue!60!black,very thin] (\x:4) -- (\x:{4+(0.9*sin(\x))});}
\draw[blue!60!black,thin] plot[domain=90:0,samples=61] (\x:{4+(0.9*sin(\x))});
\foreach \x in {90,91,...,180} {\draw[blue!15,line width=2pt,line cap=butt] (\x:4) -- (\x:{4+(-(0.9*sin(\x)))});}
\foreach \x in {90,95,...,180} {\draw[blue!60!black,very thin] (\x:4) -- (\x:{4+(-(0.9*sin(\x)))});}
\draw[blue!60!black,thin] plot[domain=180:90,samples=61] (\x:{4+(-(0.9*sin(\x)))});
\draw[violet!80!black,very thick] (4,0) arc (0:180:4);
\draw[thin,fill=white] (-4,0)--(-4.22,-.4)--(-3.78,-.4)--cycle;
\draw[thin] (-4.35,-.4)--(-3.65,-.4);
\draw[thin,fill=white] (4,0)--(3.78,-.4)--(4.22,-.4)--cycle;
\foreach \x in {3.88,4.12}{\draw[thin] (\x,-.48) circle (.08);}
\draw[thin] (3.65,-.56)--(4.35,-.56);
\node[font=\itshape\normalsize] at (-0.65,2.8) {$-\frac{P}{2}$};
\node[font=\itshape\normalsize] at (0.7,4.65) {$+\frac{P}{2}$};
\node[font=\itshape\normalsize] at (-4.4,0.3) {$0$};
\node[font=\itshape\normalsize] at (4.4,0.3) {$0$};
\end{tikzpicture}
</script>

Figura 8b: Diagrama de fuerza cortante. El cortante es nulo en ambos apoyos y sus límites en la cúspide son $+P/2$ por el lado de $C$ y $-P/2$ por el lado de $A$, con un salto de $-P$ al recorrer el arco de $C$ a $A$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,font=\itshape\normalsize,scale=1.15]
\path (-4.95,0) -- (4.95,0);
\foreach \x in {0,1,...,180} {\draw[green!20,line width=2pt,line cap=butt] (\x:4) -- (\x:{4+(-1.2*(1-abs(cos(\x))))});}
\foreach \x in {0,5,...,180} {\draw[green!50!black,very thin] (\x:4) -- (\x:{4+(-1.2*(1-abs(cos(\x))))});}
\draw[green!50!black,thin] plot[domain=180:0,samples=61] (\x:{4+(-1.2*(1-abs(cos(\x))))});
\draw[violet!80!black,very thick] (4,0) arc (0:180:4);
\draw[thin,fill=white] (-4,0)--(-4.22,-.4)--(-3.78,-.4)--cycle;
\draw[thin] (-4.35,-.4)--(-3.65,-.4);
\draw[thin,fill=white] (4,0)--(3.78,-.4)--(4.22,-.4)--cycle;
\foreach \x in {3.88,4.12}{\draw[thin] (\x,-.48) circle (.08);}
\draw[thin] (3.65,-.56)--(4.35,-.56);
\node[font=\itshape\normalsize] at (0,2.15) {$+\frac{PR}{2}$};
\node[font=\itshape\normalsize] at (-4.4,0.3) {$0$};
\node[font=\itshape\normalsize] at (4.4,0.3) {$0$};
\end{tikzpicture}
</script>

Figura 8c: Diagrama de momento flector. El mínimo es $M=0$ en ambos apoyos y el máximo es $M=PR/2$ en la cúspide.

</div>

## 6. Semiarco sujeto a carga distribuida uniforme

Un arco semicircular de radio R se encuentra sujeto a una carga distribuida P, tal como se muestra en la siguiente figura. Calcule las reacciones del arco y encuentre las funciones de fuerzas internas para la fuerza axial, fuerza cortante y momento flector. Después grafique estos sobre el arco con las reglas de la mecánica de materiales.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\normalsize, scale=1]

  \begin{scope}[xshift=4.34cm]
    \draw[dotted, thick, gray!70!black] (-4.8,0) -- (4.8,0);
    \draw[dotted, thick, gray!70!black] (0,0) -- (0.01,4);
    \begin{scope}[shift={(-4,0)}]
      \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
      \draw[thick] (-0.5,-0.5) -- (0.5,-0.5);
      \fill[yellow!30] (-0.5,-0.5) rectangle (0.5,-0.65);
      \foreach \x in {-0.45,-0.3,-0.15,0,0.15,0.3,0.45}{
        \draw[yellow!60!orange, thin] (\x,-0.5) -- ++(-0.1,-0.15);
      }
      \node at (-0.55,0.1) {$A$};
    \end{scope}
    \begin{scope}[shift={(4,0)}]
      \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
      \foreach \dx in {-0.2,0,0.2}{
        \draw[thick, fill=white] (\dx,-0.6) circle (0.1);
      }
      \draw[thick] (-0.5,-0.72) -- ++(1,0);
      \fill[yellow!30] (-0.5,-0.72) rectangle ++(1,-0.15);
      \foreach \x in {-0.45,-0.3,-0.15,0,0.15,0.3,0.45}{
        \draw[yellow!60!orange, thin] (\x,-0.72) -- ++(-0.1,-0.15);
      }
      \node at (-0.55,0.1) {$C$};
    \end{scope}
    \node[gray!70!black] at (-0.36,3.34) {$B$};
    \node[gray!70!black] at (-1.88,0.33) {$R$};
  \end{scope}

  \draw[black, line width=9pt, line cap=butt] (8.33,0.04) arc (0:180:4);
  \draw[magenta!60, line width=7pt, line cap=butt] (8.33,0.06) arc (0:180:4);
  \draw[dotted, thick, black] (8.33,0.04) arc (0:180:4);

  \node[blue] at (4.33,5.67) {$P$};
  \foreach \i in {0,...,24}{
    \draw[blue, ->, thick] ({0.33+\i*0.3333},5.31) -- ({0.33+\i*0.3333},4.51);
  }
  \draw[thick, blue] (0.33,4.51) rectangle (8.33,5.33);

\end{tikzpicture}
</script>

Figura 9: Diagrama de carga libre de arco con carga gravitacional distribuida.

**Solución:**

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=0.95]

  \colorlet{gr}{green!50!black}

  \draw[thick, gray!70!black, dotted] (0,0) -- (5.3,0);
  \draw[thick, gray!70!black, dotted] (0,0) -- (0,5.0);
  \draw[thick, gray!70!black, dotted] (0,0) -- (50:5.0);
  \draw[thick, gray!70!black, dotted] (3.214,0) -- (3.214,5.2);
  \draw[thick, gray!70!black, dotted] (5,0) -- (5,5.2);
  \draw[thick, gray!70!black, dotted] (0,5) arc (90:50:5);

  \draw[black, line width=9pt, line cap=butt] (5,0) arc (0:50:5);
  \draw[magenta!60, line width=7pt, line cap=butt] (5,0) arc (0:50:5);
  \draw[dotted, thick, black] (5,0) arc (0:50:5);

  \draw[gr, thick] (3.214,5.2) -- (5,5.2) -- (5,4.3) -- (3.214,4.3) -- cycle;
  \foreach \x in {3.3,3.5,3.7,3.9,4.1,4.3,4.5,4.7,4.9}{
    \draw[gr, ->, thick] (\x,5.2) -- (\x,4.3);
  }
  \draw[red, ->, thick] (4.1,5.7) -- (4.1,5.25);
  \node[red, font=\itshape\Large] at (4.17,6.07) {$PR(1-\cos\Theta)$};

  \draw[blue, ->, thick] (2.59,4.3) -- (3.21,3.83);
  \draw[blue, ->, thick] (3.214,3.83) -- (2.7,3.2);
  \begin{scope}[shift={(3.214,3.83)}]
    \draw[blue, ->, thick] (110:0.4) arc (110:-150:0.4);
  \end{scope}
  \node[blue] at (2.28,4.54) {$N$};
  \node[blue] at (2.41,3.41) {$v$};
  \node[blue] at (4.03,3.8) {$M$};

  \draw[gr, ->, thick] (1.2,0) arc (0:50:1.2);
  \node[blue, fill=white, inner sep=1pt] at (0.6,0.25) {$\Theta$};

  \node[gray!70!black] at (4.33,0.33) {$C$};

  \draw[thick, fill=white] (5,0) -- (4.7,-0.5) -- (5.3,-0.5) -- cycle;
  \foreach \dx in {-0.4,0,0.4}{
    \draw[thick, fill=white] (5+\dx,-0.72) circle (0.2);
  }
  \draw[thick] (4.4,-0.95) -- (5.6,-0.95);
  \fill[yellow!30] (4.4,-0.95) rectangle (5.6,-1.12);
  \foreach \x in {4.5,4.7,4.9,5.1,5.3,5.5}{
    \draw[yellow!60!orange, thin] (\x,-0.95) -- ++(-0.1,-0.17);
  }
  \draw[red, ->, thick] (5,-2.1) -- (5,-1.15);
  \node[red, font=\itshape\Large] at (5.7,-1.8) {$PR$};

  \draw[<->, thick] (0,-1.0) -- (3.214,-1.0);
  \node at (1.66,-0.59) {$R\cos\Theta$};
  \draw[<->, thick] (0,-1.8) -- (5,-1.8);
  \node at (2.5,-1.43) {$R$};
  \draw[dotted, thick, gray!70!black] (0,0) -- (0,-1.8);
  \draw[dotted, thick, gray!70!black] (3.214,0) -- (3.214,-1.0);

  \fill[yellow!50] (-1.04,5.1) -- (-1.04,0.55) -- (1.2,2.43) -- cycle;
  \draw[red, ->, thick] (-1.04,0.55) -- (-1.04,5.1);
  \draw[blue, ->, thick] (-1.04,5.1) -- (1.2,2.43);
  \draw[blue, ->, thick] (1.2,2.43) -- (-1.04,0.55);
  \begin{scope}[shift={(-1.04,5.1)}]
    \draw[gr, ->, thick] (270:0.8) arc (270:310:0.8);
  \end{scope}
  \node[blue, inner sep=1pt] at (-0.58,3.83) {$\Theta$};
  \node[blue] at (0.5,4.2) {$N$};
  \node[blue] at (-0.1,1.82) {$v$};
  \node[red, font=\itshape\Large, rotate=90] at (-1.5,2.9) {$PR\cos\Theta$};

\end{tikzpicture}
</script>

Figura 10: Diagrama de carga libre de arco con carga gravitacional distribuida.

**Determinación de las reacciones.**

El apoyo articulado A y el apoyo móvil C generan tres componentes de reacción independientes. El sistema es isostático. La intensidad $P$ corresponde a una carga por unidad de longitud horizontal. La carga total es $P(2R)=2PR$ y actúa a una distancia $R$ de A.

$$
\begin{gathered}
\sum F_x=0 \quad\Rightarrow\quad A_x=0\\
\sum M_A=0 \quad\Rightarrow\quad C_y(2R)-(2PR)R=0 Rightarrow C_y=PR\\
\sum F_y=0 \quad\Rightarrow\quad A_y+PR-2PR=0 Rightarrow A_y=C_y=PR
\end{gathered}
$$

**Cálculo de las fuerzas internas.**

Según la Figura 10, se aísla el segmento derecho mediante un corte a un ángulo $\theta$ medido desde la horizontal que pasa por C. La longitud horizontal cargada es $R-R\cos\theta$. Por lo tanto, la resultante distribuida, dirigida hacia abajo, es:

$$
P(R-R\cos\theta)=PR(1-\cos\theta).
$$

Esta resultante actúa a una distancia horizontal $(R-R\cos\theta)/2$ del corte. Al combinarla con la reacción vertical $PR$ del apoyo C se obtiene:

$$
\begin{gathered}
PR-PR(1-\cos\theta)\\
=PR-PR+PR\cos\theta=PR\cos\theta.
\end{gathered}
$$

**Fuerza normal.** Proyectando sobre la tangente al arco y considerando positiva la tracción:

$$
\begin{gathered}
N+(PR\cos\theta)\cos\theta=0\\
\Rightarrow N=-PR\cos\theta\cos\theta \quad\Rightarrow\quad N=-PR\cos^2\theta
\end{gathered}
$$

La fuerza normal es de compresión salvo en la cúspide, donde se anula.

**Fuerza cortante.** Proyectando sobre la dirección radial, con la convención de signos de los diagramas, y usando $\operatorname{sen} 2\theta=2\operatorname{sen}\theta\cos\theta$:

$$
\begin{gathered}
v-(PR\cos\theta)\operatorname{sen}\theta=0\\
\Rightarrow v=PR\cos\theta\operatorname{sen}\theta \quad\Rightarrow\quad v=\frac{PR}{2}\operatorname{sen} 2\theta
\end{gathered}
$$

**Momento flector.** Tomando momentos respecto al corte, las fuerzas internas $N$ y $v$ no producen momento. El brazo de la reacción $PR$ es $R-R\cos\theta$ y el de la carga distribuida es $(R-R\cos\theta)/2$.

$$
\begin{gathered}
\begin{aligned}
-M+PR(R-R\cos\theta)&\\
{}-PR(1-\cos\theta)\frac{R-R\cos\theta}{2}&=0
\end{aligned}\\
\Rightarrow M=PR^2(1-\cos\theta)-\frac{PR^2}{2}(1-\cos\theta)^2\\
=\frac{PR^2}{2}\bigl[2(1-\cos\theta)-(1-\cos\theta)^2\bigr]\\
=\frac{PR^2}{2}
[2-2\cos\theta-1+2\cos\theta-\cos^2\theta]\\
=\frac{PR^2}{2}(1-\cos^2\theta) \quad\Rightarrow\quad M=\frac{PR^2}{2}\operatorname{sen}^2\theta
\end{gathered}
$$

Las funciones son válidas para $0^\circ\leq\theta\leq180^\circ$. No existe discontinuidad de las fuerzas internas en la cúspide, pues no hay carga puntual allí.

**Determinación de los valores extremos.** Las derivadas se toman respecto al ángulo en radianes.

$$
\frac{dN}{d\theta}=PR\operatorname{sen} 2\theta=0 \quad\Rightarrow\quad \theta\in\{0^\circ,90^\circ,180^\circ\}.
$$

Los puntos estacionarios y extremos del intervalo son $0^\circ$, $90^\circ$ y $180^\circ$. En los apoyos $N=-PR$ (máxima compresión); en la cúspide $N=0$.

$$
\frac{dv}{d\theta}=PR\cos 2\theta=0 \quad\Rightarrow\quad \theta\in\{45^\circ,135^\circ\}.
$$

Al sustituir ambos ángulos en la expresión de $v$ se obtienen sus extremos.

$$
v_{\max}=PR/2,\qquad v_{\min}=-PR/2.
$$

Para el momento, la condición estacionaria interior corresponde a $\theta=90^\circ$, donde $v=0$. En ambos apoyos el momento se anula.

$$
\begin{gathered}
\frac{dM}{d\theta}=PR^2\operatorname{sen}\theta\cos\theta=Rv\\
\Rightarrow \left.\frac{dM}{d\theta}\right|_{\theta=90^\circ}=0
\Rightarrow M_{\max}=PR^2/2\quad(\theta=90^\circ)
\end{gathered}
$$

**Valores para construir los diagramas.** Las ordenadas se normalizan con $PR$ para fuerzas y $PR^2$ para momentos.

| $\theta$ | $N/(PR)$ | $v/(PR)$ | $M/(PR^2)$ |
|---|---:|---:|---:|
| 0° | -1.000 | 0 | 0 |
| 15° | -0.933 | 0.250 | 0.033 |
| 30° | -0.750 | 0.433 | 0.125 |
| 45° | -0.500 | 0.500 | 0.250 |
| 60° | -0.250 | 0.433 | 0.375 |
| 75° | -0.067 | 0.250 | 0.467 |
| 90° | 0 | 0 | 0.500 |
| 105° | -0.067 | -0.250 | 0.467 |
| 120° | -0.250 | -0.433 | 0.375 |
| 135° | -0.500 | -0.500 | 0.250 |
| 150° | -0.750 | -0.433 | 0.125 |
| 165° | -0.933 | -0.250 | 0.033 |
| 180° | -1.000 | 0 | 0 |

**Diagramas de fuerzas internas.** Se representan mediante ordenadas radiales. Las ordenadas negativas de $N$ se dibujan hacia dentro, las positivas de $v$ hacia fuera y el momento del lado de la fibra traccionada por flexión.

<div class="diagramas-semiarco">

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,font=\itshape\normalsize,scale=1.15]
\path (-4.95,0) -- (4.95,0);
\foreach \x in {0,1,...,180} {\draw[red!15,line width=2pt,line cap=butt] (\x:4) -- (\x:{4-0.95*(cos(\x))^2});}
\foreach \x in {0,5,...,180} {\draw[red!60!black,very thin] (\x:4) -- (\x:{4-0.95*(cos(\x))^2});}
\draw[red!60!black,thin] plot[domain=0:180,samples=91] (\x:{4-0.95*(cos(\x))^2});
\draw[violet!80!black,very thick] (4,0) arc (0:180:4);
\draw[thin,fill=white] (-4,0)--(-4.22,-.4)--(-3.78,-.4)--cycle;
\draw[thin] (-4.35,-.4)--(-3.65,-.4);
\draw[thin,fill=white] (4,0)--(3.78,-.4)--(4.22,-.4)--cycle;
\foreach \x in {3.88,4.12}{\draw[thin] (\x,-.48) circle (.08);}
\draw[thin] (3.65,-.56)--(4.35,-.56);
\node at (-4.55,0.15) {$-PR$};
\node at (4.55,0.15) {$-PR$};
\node at (0,4.25) {$N=0$};
\end{tikzpicture}
</script>

Figura 10a: Diagrama de fuerza normal (D.F.N.).

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,font=\itshape\normalsize,scale=1.15]
\path (-4.95,0) -- (4.95,0);
\foreach \x in {0,1,...,180} {\draw[blue!15,line width=2pt,line cap=butt] (\x:4) -- (\x:{4+(0.95*sin(2*\x))});}
\foreach \x in {0,5,...,180} {\draw[blue!60!black,very thin] (\x:4) -- (\x:{4+(0.95*sin(2*\x))});}
\draw[blue!60!black,thin] plot[domain=0:180,samples=91] (\x:{4+(0.95*sin(2*\x))});
\draw[violet!80!black,very thick] (4,0) arc (0:180:4);
\draw[thin,fill=white] (-4,0)--(-4.22,-.4)--(-3.78,-.4)--cycle;
\draw[thin] (-4.35,-.4)--(-3.65,-.4);
\draw[thin,fill=white] (4,0)--(3.78,-.4)--(4.22,-.4)--cycle;
\foreach \x in {3.88,4.12}{\draw[thin] (\x,-.48) circle (.08);}
\draw[thin] (3.65,-.56)--(4.35,-.56);
\node at (-2.1,2.1) {$-PR/2$};
\node at (3.8,3.8) {$+PR/2$};
\node at (0,4.25) {$v=0$};
\node at (-4.35,0.15) {$0$};
\node at (4.35,0.15) {$0$};
\end{tikzpicture}
</script>

Figura 10b: Diagrama de fuerza cortante (D.F.C.).

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,font=\itshape\normalsize,scale=1.15]
\path (-4.95,0) -- (4.95,0);
\foreach \x in {0,1,...,180} {\draw[green!20,line width=2pt,line cap=butt] (\x:4) -- (\x:{4-0.95*(sin(\x))^2});}
\foreach \x in {0,5,...,180} {\draw[green!50!black,very thin] (\x:4) -- (\x:{4-0.95*(sin(\x))^2});}
\draw[green!50!black,thin] plot[domain=0:180,samples=91] (\x:{4-0.95*(sin(\x))^2});
\draw[violet!80!black,very thick] (4,0) arc (0:180:4);
\draw[thin,fill=white] (-4,0)--(-4.22,-.4)--(-3.78,-.4)--cycle;
\draw[thin] (-4.35,-.4)--(-3.65,-.4);
\draw[thin,fill=white] (4,0)--(3.78,-.4)--(4.22,-.4)--cycle;
\foreach \x in {3.88,4.12}{\draw[thin] (\x,-.48) circle (.08);}
\draw[thin] (3.65,-.56)--(4.35,-.56);
\node at (0,2.7) {$PR^2/2$};
\node at (-4.35,0.15) {$0$};
\node at (4.35,0.15) {$0$};
\end{tikzpicture}
</script>

Figura 10c: Diagrama de momento flector (D.M.F.).

</div>

La máxima compresión es $N=-PR$ en ambos apoyos. El cortante alcanza sus extremos $\pm PR/2$ a $45^\circ$ y $135^\circ$. El momento flector máximo es $PR^2/2$ en la cúspide, con tracción por flexión en la fibra interior.

## 7. Arco sujeto a carga radial distribuida

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\Large, scale=0.95]

  \colorlet{gr}{green!60!black}

  \draw[dashed, thick, gray!70!black] (0,0) -- (5,0);
  \draw[dashed, thick, gray!70!black] (5,0) -- (5,5.2);

  \draw[gr, thin] (-1.2,0) -- (0,0);
  \draw[gr, thin] (-1.2,0) arc (180:90:6.2);
  \draw[gr, thin] (5,6.2) -- (5,5.6);

  \begin{scope}[shift={(5,0)}]
    \foreach \a in {180,170,160,150,140,130,120,110,100}{
      \draw[gr, ->] (\a:6.2) -- (\a:5.1);
    }
    \draw[black, line width=7pt, line cap=butt] (180:5) arc (180:90:5);
    \draw[magenta!60, line width=5pt, line cap=butt] (180:5) arc (180:90:5);
    \draw[dotted, thick, black] (180:5) arc (180:90:5);
  \end{scope}

  \fill[yellow!30] (5,4.6) rectangle (5.4,5.4);
  \draw[thick] (5,4.6) -- (5,5.4);

  \node at (0.63,0.41) {$A$};
  \node at (4.6,4.6) {$B$};
  \node at (-0.32,3.95) {$q$};

  \draw[gr, ->] (5,5.77) -- (5,5.16);

\end{tikzpicture}
</script>

Figura 11: Diagrama de carga libre de arco con carga gravitacional distribuida.



## 8. Arco sujeto a carga tangencial distribuida

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\Large, scale=1]

  \colorlet{gr}{green!50!black}

  \draw[dashed, thick, gray!70!black] (-5.3,0) -- (5.3,0);
  \draw[dashed, thick, gray!70!black] (0,0) -- (0,5.2);

  \draw[black, line width=11pt, line cap=butt] (5,0) arc (0:180:5);
  \draw[magenta!60, line width=9pt, line cap=butt] (5,0) arc (0:180:5);
  \draw[dotted, thick, black] (5,0) arc (0:180:5);

  \foreach \a in {180,170,160,150,140,130,120,110,100,90,80,70,60,50,40,30,20,10,0}{
    \draw[gr, ->, thick] (\a:5.25) -- ++(\a-90:1.0);
  }

  \begin{scope}[shift={(-5,0)}]
    \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
    \draw[thick] (-0.5,-0.5) -- (0.5,-0.5);
    \fill[yellow!30] (-0.5,-0.5) rectangle (0.5,-0.65);
    \foreach \x in {-0.45,-0.3,-0.15,0,0.15,0.3,0.45}{
      \draw[yellow!60!orange, thin] (\x,-0.5) -- ++(-0.1,-0.15);
    }
    \node at (-0.45,0.3) {$A$};
  \end{scope}

  \begin{scope}[shift={(5,0)}]
    \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
    \foreach \dx in {-0.2,0,0.2}{
      \draw[thick, fill=white] (\dx,-0.6) circle (0.1);
    }
    \draw[thick] (-0.5,-0.72) -- ++(1,0);
    \fill[yellow!30] (-0.5,-0.72) rectangle ++(1,-0.15);
    \foreach \x in {-0.45,-0.3,-0.15,0,0.15,0.3,0.45}{
      \draw[yellow!60!orange, thin] (\x,-0.72) -- ++(-0.1,-0.15);
    }
    \node at (-0.45,0.3) {$C$};
  \end{scope}

  \node at (-2.5,0.3) {$R$};
  \node at (0.3,5.5) {$B$};
  \node at (-1.2,5.9) {$q$};

\end{tikzpicture}
</script>
Figura 12: Diagrama de carga libre de arco con carga gravitacional distribuida.

A continuación se muestran los ejes centroidales de un sistema estructural en equilibrio, formado por un arco de sección rectangular de 30 cm50 cm y una viga de eje recto de 30 cm70 cm.

- Dibuje los diagramas de fuerzas axiales, cortantes y momentos flectores de todo el sistema.
- Encuentre el máximo momento flector y su ubicación.
- Encuentre el esfuerzo de compresión y tracción en esa sección y dibuje la distribución de esfuerzos.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\normalsize, scale=0.6]
  \colorlet{gr}{green!50!black}
  \draw[dotted, thick, gray!70!black] (0,0) -- (-0.0,-5);
  \draw[dotted, thick, gray!70!black] (5,0) -- (5,-6.4);
  \draw[dotted, thick, gray!70!black] (12,-0.8) -- (12,-6.4);
  \draw[dotted, thick, gray!70!black] (0,0) -- (-0,-6.4);
  \draw[dashed, gray!70!black] (0,0) -- (-50:5);
  \node[gray!70!black] at (0.7,-2.5) {R=5 m};
  \foreach \x in {0,1,2,3,4,5,6,7,8,9,10,11,12}{
    \draw[gr, ->] (\x,0.9) -- (\x,0.1);
  }
  \draw[gr, thick] (0,0.9) -- (12,0.9);
  \node[gr] at (10.5,1.4) {13 kN/m};
  \draw[red, ->, very thick] (0,2.6) -- (0,0.15);
  \node[red] at (0.2,3.0) {20 kN};
  \draw[red, ->, very thick] (15.5,0) -- (12.3,0);
  \node[red] at (14.6,0.5) {30 kN};
  \draw[very thick, violet!80!black] (0,0) -- (12,0);
  \draw[very thick, violet!80!black] (0,-5) arc (-90:0:5);
  \draw[thick, fill=white] (0,-5) -- (-0.25,-5.5) -- (0.25,-5.5) -- cycle;
  \draw[thick] (-0.5,-5.5) -- (0.5,-5.5);
  \fill[yellow!30] (-0.5,-5.5) rectangle (0.5,-5.7);
  \draw[thick, fill=white] (12,0) -- (11.75,-0.5) -- (12.25,-0.5) -- cycle;
  \foreach \dx in {-0.15,0.15}{
    \draw[thick, fill=white] (12+\dx,-0.58) circle (0.08);
  }
  \draw[thick] (11.5,-0.75) -- (12.5,-0.75);
  \fill[yellow!30] (11.5,-0.75) rectangle (12.5,-0.95);
  \draw[<->, thick] (0,-6.1) -- (5,-6.1);
  \draw[<->, thick] (5,-6.1) -- (12,-6.1);
  \node at (2.5,-6.6) {5 m};
  \node at (8.5,-6.6) {7 m};
  \node at (-0.45,0.4) {O};
  \node at (5.3,0.4) {J};
  \node at (12.5,0.45) {B};
  \node at (-0.5,-4.7) {A};
  \node[violet!80!black, font=\itshape\small] at (7.6,-3.2) {Arco 3050 cm};
  \node[violet!80!black, font=\itshape\small] at (8.0,-0.7) {Viga 3070 cm};
\end{tikzpicture}
</script>

*Figura 8.1 — Geometría y cargas del sistema.*

Se coloca el origen O en el extremo izquierdo de la viga, que es también el centro del arco (R=5 m). La viga va de x=0 m a x=12 m. El arco nace en el apoyo fijo A(0;-5) y se une rígidamente a la viga en J(5;0).

**Cargas:**

- Carga puntual de 20 kN hacia abajo en x=0.
- Carga distribuida de 13 kN/m sobre toda la viga (resultante de 156 kN en x=6 m).
- Carga puntual de 30 kN horizontal hacia la izquierda en B.

Son 3 reacciones y no hay contornos cerrados, por lo tanto el sistema es **isostático**.

### 8.1 Análisis de reacciones

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\normalsize, scale=0.6]
  \colorlet{gr}{green!50!black}
  \draw[dotted, thick, gray!70!black] (0,0) -- (0,-5);
  \draw[dashed, gray!70!black] (0,0) -- (-55:5);
  \fill (2.87,-4.1) circle (2pt);
  \node at (3.7,-4.4) {P()};
  \draw[->, thick, gray!70!black] (0,-1.3) arc (-90:-55:1.3);
  \node at (0.55,-1.9) {};
  \node[font=\itshape\small] at (2.2,-2.0) {090};
  \foreach \x in {0,1,2,3,4,5,6,7,8,9,10,11,12}{
    \draw[gr, ->] (\x,0.9) -- (\x,0.1);
  }
  \draw[gr, thick] (0,0.9) -- (12,0.9);
  \node[gr] at (10.5,1.4) {13 kN/m};
  \draw[red, ->, very thick] (0,2.6) -- (0,0.15);
  \node[red] at (0.2,3.0) {20 kN};
  \draw[red, ->, very thick] (15.5,0) -- (12.3,0);
  \node[red] at (14.6,0.5) {30 kN};
  \draw[very thick, violet!80!black] (0,0) -- (12,0);
  \draw[very thick, violet!80!black] (0,-5) arc (-90:0:5);
  \draw[thick, fill=white] (0,-5) -- (-0.25,-5.5) -- (0.25,-5.5) -- cycle;
  \draw[thick] (-0.5,-5.5) -- (0.5,-5.5);
  \fill[yellow!30] (-0.5,-5.5) rectangle (0.5,-5.7);
  \draw[thick, fill=white] (12,0) -- (11.75,-0.5) -- (12.25,-0.5) -- cycle;
  \foreach \dx in {-0.15,0.15}{
    \draw[thick, fill=white] (12+\dx,-0.58) circle (0.08);
  }
  \draw[thick] (11.5,-0.75) -- (12.5,-0.75);
  \fill[yellow!30] (11.5,-0.75) rectangle (12.5,-0.95);
  \draw[blue, ->, very thick] (-2.6,-5.0) -- (-0.4,-5.0);
  \node[blue] at (-1.6,-4.5) {Ax};
  \draw[blue, ->, very thick] (0,-7.6) -- (0,-5.9);
  \node[blue] at (0.7,-7.0) {Ay};
  \draw[blue, ->, very thick] (12,-3.4) -- (12,-1.1);
  \node[blue] at (12.8,-2.6) {By};
  \node at (-0.45,0.4) {O};
  \node at (5.3,0.4) {J};
  \node at (12.5,0.45) {B};
  \node at (-0.5,-4.6) {A};
\end{tikzpicture}
</script>

*Figura 8.2 — Diagrama de cuerpo libre.*

| Fx=0 | MA=0 | Fy=0 |
|:---:|:---:|:---:|
| Ax-30=0 | 12By+30(5)-156(6)-20(0)=0 | Ay+65.5-20-156=0 |
| Ax=30 kN () | By=65.5 kN () | Ay=110.5 kN () |

**Resultados:**

$$
\boxed{A_x=30\ \text{kN}\ (\rightarrow),\qquad A_y=110.5\ \text{kN}\ (\uparrow),\qquad B_y=65.5\ \text{kN}\ (\uparrow)}
$$

### 8.2 Fuerzas internas por tramos

#### 8.2.1 Tramo 1 — Voladizo OJ (0x5 m), cuerpo libre a la izquierda del corte

$$
N(x)=0,\qquad V(x)=-20-13x,\qquad M(x)=-20x-6.5x^2
$$

V y M se dibujaron en el sentido positivo de la convención. Un valor negativo indica que la dirección supuesta era la contraria.

**En J (x=5 m):**

$$
V(5)=-20-13(5)=-85\ \text{kN}
$$

$$
M(5)=-20(5)-6.5(25)=-262.5\ \text{kN}\cdot\text{m}
$$

*(Tracción en la fibra superior).*

#### 8.2.2 Tramo 2 — Viga JB (5x12 m), cuerpo libre a la derecha del corte (u=12-x)

$$
N=-30\ \text{kN}\ \text{(compresión)},\qquad V(u)=13u-65.5,\qquad M(u)=65.5u-6.5u^2
$$

**En J (u=7 m):**

$$
V(7)=13(7)-65.5=+25.5\ \text{kN}
$$

$$
M(7)=65.5(7)-6.5(49)=+140\ \text{kN}\cdot\text{m}
$$

**En B (u=0):** V=-65.5 kN y M=0.

El cortante se anula cuando:

$$
13u-65.5=0\quad\Rightarrow\quad u=\frac{65.5}{13}\quad\Rightarrow\quad x=12-\frac{65.5}{13}\approx6.96\ \text{m}
$$

Ahí el momento de la viga es máximo:

$$
M_{\max,\text{viga}}=\frac{65.5^2}{2(13)}=165\ \text{kN}\cdot\text{m}\qquad(x=6.96\ \text{m})
$$

#### 8.2.3 Tramo 3 — Arco AJ (090)

Un punto P del arco tiene coordenadas (R;-R). Respecto de A, P está desplazado R en horizontal y R(1-) en vertical.

Sobre el tramo AP solo actúan las reacciones de A, porque el arco no lleva carga. Entonces:

$$
N(\varphi)=-A_x\cos\varphi-A_y\sin\varphi=-30\cos\varphi-110.5\sin\varphi
$$

$$
V(\varphi)=A_y\cos\varphi-A_x\sin\varphi=110.5\cos\varphi-30\sin\varphi
$$

$$
M(\varphi)=A_yR\sin\varphi-A_xR(1-\cos\varphi)=552.5\sin\varphi-150(1-\cos\varphi)
$$

**Comprobación del nudo J:** los momentos que llegan al nudo deben equilibrarse.

$$
262.5\ (\text{voladizo})+140\ (\text{viga }JB)=402.5\ \text{kN}\cdot\text{m}=M(90^\circ)\ \text{del arco}\ \checkmark
$$

En fuerzas, el arco entrega 110.5 kN vertical =85+25.5 (cortantes de la viga), y los 30 kN horizontales son la compresión de la viga JB.

**Resumen de fuerzas internas:**

| Sección | Coordenada | N (kN) | V (kN) | M (kN·m) |
|:---|:---:|---:|---:|---:|
| O (extremo libre) | x=0 | 0 | -20 | 0 |
| J (lado voladizo) | x=5 m | 0 | -85 | -262.5 |
| J (lado viga JB) | x=5 m | -30 | +25.5 | +140.0 |
| Máx. en viga | x=6.96 m | -30 | 0 | +165.0 |
| B | x=12 m | -30 | -65.5 | 0 |
| A (arco) | =0 | -30 | +110.5 | 0 |
| Máx. en arco | =74.81 | -114.5 | 0 | +422.5 |
| J (arco) | =90 | -110.5 | -30 | +402.5 |

#### 8.2.4 Diagramas

**Convención de dibujo:** en los diagramas N y V, las ordenadas positivas se dibujan hacia arriba en la viga y hacia afuera en el arco. El diagrama M se dibuja del lado de la fibra traccionada.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\normalsize, scale=0.6]
  \filldraw[fill=red!15, draw=red!60!black, thin] (5,0) -- (5.5,0) -- (6,0) -- (6.5,0) -- (7,0) -- (7.5,0) -- (8,0) -- (8.5,0) -- (9,0) -- (9.5,0) -- (10,0) -- (10.5,0) -- (11,0) -- (11.5,0) -- (12,0) -- (12,-0.6) -- (11.5,-0.6) -- (11,-0.6) -- (10.5,-0.6) -- (10,-0.6) -- (9.5,-0.6) -- (9,-0.6) -- (8.5,-0.6) -- (8,-0.6) -- (7.5,-0.6) -- (7,-0.6) -- (6.5,-0.6) -- (6,-0.6) -- (5.5,-0.6) -- (5,-0.6) -- cycle;
  \filldraw[fill=red!15, draw=red!60!black, thin] (0,-5) -- (0.44,-4.98) -- (0.87,-4.92) -- (1.29,-4.83) -- (1.71,-4.7) -- (2.11,-4.53) -- (2.5,-4.33) -- (2.87,-4.1) -- (3.21,-3.83) -- (3.54,-3.54) -- (3.83,-3.21) -- (4.1,-2.87) -- (4.33,-2.5) -- (4.53,-2.11) -- (4.7,-1.71) -- (4.83,-1.29) -- (4.92,-0.87) -- (4.98,-0.44) -- (5,0) -- (2.79,0) -- (2.74,-0.24) -- (2.68,-0.47) -- (2.62,-0.7) -- (2.55,-0.93) -- (2.49,-1.16) -- (2.41,-1.39) -- (2.33,-1.63) -- (2.24,-1.88) -- (2.13,-2.13) -- (2.01,-2.39) -- (1.86,-2.65) -- (1.69,-2.92) -- (1.49,-3.19) -- (1.26,-3.46) -- (1,-3.72) -- (0.7,-3.96) -- (0.37,-4.19) -- (0,-4.4) -- cycle;
  \draw[red!60!black, very thin] (5,0) -- (5,-0.6) (5.5,0) -- (5.5,-0.6) (6,0) -- (6,-0.6) (6.5,0) -- (6.5,-0.6) (7,0) -- (7,-0.6) (7.5,0) -- (7.5,-0.6) (8,0) -- (8,-0.6) (8.5,0) -- (8.5,-0.6) (9,0) -- (9,-0.6) (9.5,0) -- (9.5,-0.6) (10,0) -- (10,-0.6) (10.5,0) -- (10.5,-0.6) (11,0) -- (11,-0.6) (11.5,0) -- (11.5,-0.6) (12,0) -- (12,-0.6) (0,-5) -- (0,-4.4) (0.44,-4.98) -- (0.37,-4.19) (0.87,-4.92) -- (0.7,-3.96) (1.29,-4.83) -- (1,-3.72) (1.71,-4.7) -- (1.26,-3.46) (2.11,-4.53) -- (1.49,-3.19) (2.5,-4.33) -- (1.69,-2.92) (2.87,-4.1) -- (1.86,-2.65) (3.21,-3.83) -- (2.01,-2.39) (3.54,-3.54) -- (2.13,-2.13) (3.83,-3.21) -- (2.24,-1.88) (4.1,-2.87) -- (2.33,-1.63) (4.33,-2.5) -- (2.41,-1.39) (4.53,-2.11) -- (2.49,-1.16) (4.7,-1.71) -- (2.55,-0.93) (4.83,-1.29) -- (2.62,-0.7) (4.92,-0.87) -- (2.68,-0.47) (4.98,-0.44) -- (2.74,-0.24) (5,0) -- (2.79,0);
  \draw[very thick, violet!80!black] (0,0) -- (12,0);
  \draw[very thick, violet!80!black] (0,-5) arc (-90:0:5);
  \draw[thick, fill=white] (0,-5) -- (-0.25,-5.5) -- (0.25,-5.5) -- cycle;
  \draw[thick] (-0.5,-5.5) -- (0.5,-5.5);
  \draw[thick, fill=white] (12,0) -- (11.75,-0.5) -- (12.25,-0.5) -- cycle;
  \foreach \dx in {-0.15,0.15}{ \draw[thick, fill=white] (12+\dx,-0.58) circle (0.08); }
  \draw[thick] (11.5,-0.75) -- (12.5,-0.75);
  \node[black, font=\itshape\small] at (2.5,0.6) {N=0};
  \node[black, font=\itshape\small] at (8.5,-1.1) {-30};
  \node[black, font=\itshape\small] at (4.3,-1) {-110.5};
  \node[black, font=\itshape\small] at (1.3,-3.6) {-114.5};
  \node[black, font=\itshape\small] at (-1,-5) {-30};
\end{tikzpicture}
</script>

*Figura 8.3 — Diagrama de fuerza normal (D.F.N.).*

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\normalsize, scale=0.6]
  \filldraw[fill=blue!15, draw=blue!60!black, thin] (0,0) -- (0.5,0) -- (1,0) -- (1.5,0) -- (2,0) -- (2.5,0) -- (3,0) -- (3.5,0) -- (4,0) -- (4.5,0) -- (5,0) -- (5,-1.7) -- (4.5,-1.57) -- (4,-1.44) -- (3.5,-1.31) -- (3,-1.18) -- (2.5,-1.05) -- (2,-0.92) -- (1.5,-0.79) -- (1,-0.66) -- (0.5,-0.53) -- (0,-0.4) -- cycle;
  \filldraw[fill=blue!15, draw=blue!60!black, thin] (5,0) -- (5.5,0) -- (6,0) -- (6.5,0) -- (6.96,0) -- (7,0) -- (7.5,0) -- (8,0) -- (8.5,0) -- (9,0) -- (9.5,0) -- (10,0) -- (10.5,0) -- (11,0) -- (11.5,0) -- (12,0) -- (12,-1.31) -- (11.5,-1.18) -- (11,-1.05) -- (10.5,-0.92) -- (10,-0.79) -- (9.5,-0.66) -- (9,-0.53) -- (8.5,-0.4) -- (8,-0.27) -- (7.5,-0.14) -- (7,-0.01) -- (6.96,0) -- (6.5,0.12) -- (6,0.25) -- (5.5,0.38) -- (5,0.51) -- cycle;
  \filldraw[fill=blue!15, draw=blue!60!black, thin] (0,-5) -- (0.44,-4.98) -- (0.87,-4.92) -- (1.29,-4.83) -- (1.71,-4.7) -- (2.11,-4.53) -- (2.5,-4.33) -- (2.87,-4.1) -- (3.21,-3.83) -- (3.54,-3.54) -- (3.83,-3.21) -- (4.1,-2.87) -- (4.33,-2.5) -- (4.53,-2.11) -- (4.7,-1.71) -- (4.83,-1.31) -- (4.83,-1.29) -- (4.92,-0.87) -- (4.98,-0.44) -- (5,0) -- (4.4,0) -- (4.58,-0.4) -- (4.72,-0.83) -- (4.82,-1.29) -- (4.83,-1.31) -- (4.88,-1.78) -- (4.89,-2.28) -- (4.84,-2.79) -- (4.73,-3.31) -- (4.57,-3.83) -- (4.34,-4.34) -- (4.05,-4.83) -- (3.71,-5.3) -- (3.31,-5.73) -- (2.85,-6.12) -- (2.35,-6.46) -- (1.81,-6.74) -- (1.23,-6.96) -- (0.62,-7.12) -- (0,-7.21) -- cycle;
  \draw[blue!60!black, very thin] (0,0) -- (0,-0.4) (0.5,0) -- (0.5,-0.53) (1,0) -- (1,-0.66) (1.5,0) -- (1.5,-0.79) (2,0) -- (2,-0.92) (2.5,0) -- (2.5,-1.05) (3,0) -- (3,-1.18) (3.5,0) -- (3.5,-1.31) (4,0) -- (4,-1.44) (4.5,0) -- (4.5,-1.57) (5,0) -- (5,-1.7) (5,0) -- (5,0.51) (5.5,0) -- (5.5,0.38) (6,0) -- (6,0.25) (6.5,0) -- (6.5,0.12) (7,0) -- (7,-0.01) (7.5,0) -- (7.5,-0.14) (8,0) -- (8,-0.27) (8.5,0) -- (8.5,-0.4) (9,0) -- (9,-0.53) (9.5,0) -- (9.5,-0.66) (10,0) -- (10,-0.79) (10.5,0) -- (10.5,-0.92) (11,0) -- (11,-1.05) (11.5,0) -- (11.5,-1.18) (12,0) -- (12,-1.31) (0,-5) -- (0,-7.21) (0.44,-4.98) -- (0.62,-7.12) (0.87,-4.92) -- (1.23,-6.96) (1.29,-4.83) -- (1.81,-6.74) (1.71,-4.7) -- (2.35,-6.46) (2.11,-4.53) -- (2.85,-6.12) (2.5,-4.33) -- (3.31,-5.73) (2.87,-4.1) -- (3.71,-5.3) (3.21,-3.83) -- (4.05,-4.83) (3.54,-3.54) -- (4.34,-4.34) (3.83,-3.21) -- (4.57,-3.83) (4.1,-2.87) -- (4.73,-3.31) (4.33,-2.5) -- (4.84,-2.79) (4.53,-2.11) -- (4.89,-2.28) (4.7,-1.71) -- (4.88,-1.78) (4.92,-0.87) -- (4.72,-0.83) (4.98,-0.44) -- (4.58,-0.4) (5,0) -- (4.4,0);
  \draw[very thick, violet!80!black] (0,0) -- (12,0);
  \draw[very thick, violet!80!black] (0,-5) arc (-90:0:5);
  \draw[thick, fill=white] (0,-5) -- (-0.25,-5.5) -- (0.25,-5.5) -- cycle;
  \draw[thick] (-0.5,-5.5) -- (0.5,-5.5);
  \draw[thick, fill=white] (12,0) -- (11.75,-0.5) -- (12.25,-0.5) -- cycle;
  \foreach \dx in {-0.15,0.15}{ \draw[thick, fill=white] (12+\dx,-0.58) circle (0.08); }
  \draw[thick] (11.5,-0.75) -- (12.5,-0.75);
  \node[black, font=\itshape\small] at (-0.7,-0.5) {-20};
  \node[black, font=\itshape\small] at (4.2,-2.1) {-85};
  \node[black, font=\itshape\small] at (5.7,0.8) {+25.5};
  \node[black, font=\itshape\small] at (12.9,-1.3) {-65.5};
  \node[black, font=\itshape\small] at (7,0.5) {V=0};
  \node[black, font=\itshape\small] at (-1.2,-7) {+110.5};
\end{tikzpicture}
</script>

*Figura 8.4 — Diagrama de fuerza cortante (D.F.C.).*

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\normalsize, scale=0.6]
  \filldraw[fill=green!20, draw=green!50!black, thin] (0,0) -- (0.5,0) -- (1,0) -- (1.5,0) -- (2,0) -- (2.5,0) -- (3,0) -- (3.5,0) -- (4,0) -- (4.5,0) -- (5,0) -- (5,1.31) -- (4.5,1.11) -- (4,0.92) -- (3.5,0.75) -- (3,0.59) -- (2.5,0.45) -- (2,0.33) -- (1.5,0.22) -- (1,0.13) -- (0.5,0.06) -- (0,0) -- cycle;
  \filldraw[fill=green!20, draw=green!50!black, thin] (5,0) -- (5.5,0) -- (6,0) -- (6.5,0) -- (7,0) -- (7.5,0) -- (8,0) -- (8.5,0) -- (9,0) -- (9.5,0) -- (10,0) -- (10.5,0) -- (11,0) -- (11.5,0) -- (12,0) -- (12,0) -- (11.5,-0.16) -- (11,-0.29) -- (10.5,-0.42) -- (10,-0.53) -- (9.5,-0.62) -- (9,-0.69) -- (8.5,-0.75) -- (8,-0.79) -- (7.5,-0.82) -- (7,-0.83) -- (6.5,-0.82) -- (6,-0.8) -- (5.5,-0.76) -- (5,-0.7) -- cycle;
  \filldraw[fill=green!20, draw=green!50!black, thin] (0,-5) -- (0.44,-4.98) -- (0.87,-4.92) -- (1.29,-4.83) -- (1.71,-4.7) -- (2.11,-4.53) -- (2.5,-4.33) -- (2.87,-4.1) -- (3.21,-3.83) -- (3.54,-3.54) -- (3.83,-3.21) -- (4.1,-2.87) -- (4.33,-2.5) -- (4.53,-2.11) -- (4.7,-1.71) -- (4.83,-1.31) -- (4.83,-1.29) -- (4.92,-0.87) -- (4.98,-0.44) -- (5,0) -- (7.01,0) -- (7.04,-0.62) -- (6.99,-1.23) -- (6.87,-1.84) -- (6.86,-1.86) -- (6.67,-2.43) -- (6.41,-2.99) -- (6.08,-3.51) -- (5.69,-3.98) -- (5.25,-4.4) -- (4.76,-4.76) -- (4.24,-5.06) -- (3.7,-5.28) -- (3.14,-5.44) -- (2.58,-5.53) -- (2.02,-5.54) -- (1.47,-5.5) -- (0.95,-5.39) -- (0.46,-5.22) -- (0,-5) -- cycle;
  \draw[green!50!black, very thin] (0.5,0) -- (0.5,0.06) (1,0) -- (1,0.13) (1.5,0) -- (1.5,0.22) (2,0) -- (2,0.33) (2.5,0) -- (2.5,0.45) (3,0) -- (3,0.59) (3.5,0) -- (3.5,0.75) (4,0) -- (4,0.92) (4.5,0) -- (4.5,1.11) (5,0) -- (5,1.31) (5,0) -- (5,-0.7) (5.5,0) -- (5.5,-0.76) (6,0) -- (6,-0.8) (6.5,0) -- (6.5,-0.82) (7,0) -- (7,-0.83) (7.5,0) -- (7.5,-0.82) (8,0) -- (8,-0.79) (8.5,0) -- (8.5,-0.75) (9,0) -- (9,-0.69) (9.5,0) -- (9.5,-0.62) (10,0) -- (10,-0.53) (10.5,0) -- (10.5,-0.42) (11,0) -- (11,-0.29) (11.5,0) -- (11.5,-0.16) (0.44,-4.98) -- (0.46,-5.22) (0.87,-4.92) -- (0.95,-5.39) (1.29,-4.83) -- (1.47,-5.5) (1.71,-4.7) -- (2.02,-5.54) (2.11,-4.53) -- (2.58,-5.53) (2.5,-4.33) -- (3.14,-5.44) (2.87,-4.1) -- (3.7,-5.28) (3.21,-3.83) -- (4.24,-5.06) (3.54,-3.54) -- (4.76,-4.76) (3.83,-3.21) -- (5.25,-4.4) (4.1,-2.87) -- (5.69,-3.98) (4.33,-2.5) -- (6.08,-3.51) (4.53,-2.11) -- (6.41,-2.99) (4.7,-1.71) -- (6.67,-2.43) (4.83,-1.31) -- (6.86,-1.86) (4.92,-0.87) -- (6.99,-1.23) (4.98,-0.44) -- (7.04,-0.62) (5,0) -- (7.01,0);
  \draw[very thick, violet!80!black] (0,0) -- (12,0);
  \draw[very thick, violet!80!black] (0,-5) arc (-90:0:5);
  \draw[thick, fill=white] (0,-5) -- (-0.25,-5.5) -- (0.25,-5.5) -- cycle;
  \draw[thick] (-0.5,-5.5) -- (0.5,-5.5);
  \draw[thick, fill=white] (12,0) -- (11.75,-0.5) -- (12.25,-0.5) -- cycle;
  \foreach \dx in {-0.15,0.15}{ \draw[thick, fill=white] (12+\dx,-0.58) circle (0.08); }
  \draw[thick] (11.5,-0.75) -- (12.5,-0.75);
  \node[black, font=\itshape\small] at (4,1.9) {-262.5};
  \node[black, font=\itshape\small] at (5.5,-0.9) {+140};
  \node[black, font=\itshape\small] at (7.9,-1.2) {+165};
  \node[black, font=\itshape\small] at (5.9,-2.9) {+422.5};
\end{tikzpicture}
</script>

*Figura 8.5 — Diagrama de momento flector (D.M.F.)*

### 8.3 Máximo momento flector y su ubicación

En el arco, dM/d=0 equivale a V=0:

$$
\frac{dM}{d\varphi}=552.5\cos\varphi-150\sin\varphi=0
\quad\Rightarrow\quad
\tan\varphi=\frac{A_y}{A_x}=\frac{110.5}{30}
\quad\Rightarrow\quad
\varphi=74.81^\circ
$$

$$
M_{\max}=R\sqrt{A_x^2+A_y^2}-A_xR=5(114.5)-150
$$

$$
\boxed{M_{\max}=422.5\ \text{kN}\cdot\text{m}\quad\text{en}\quad\varphi=74.81^\circ}
$$

**Ubicación:** en el arco, a =74.81 medidos desde la vertical OA. Es decir, a 4.825 m a la derecha de A y 1.310 m por debajo del eje de la viga. Es mayor que los máximos de la viga (262.5 y 165.0 kN·m).

En esa sección V=0 y N=-114.5 kN, porque la resultante de las reacciones en A (114.5 kN) es tangente al arco. El momento tracciona la fibra exterior del arco.

### 8.4 Esfuerzos de tracción y compresión en la sección crítica

Sección rectangular del arco: b=0.30 m, h=0.50 m, de donde:

$$
A=0.15\ \text{m}^2,\qquad \bar r=5\ \text{m},\qquad r_1=4.75\ \text{m (interior)},\qquad r_2=5.25\ \text{m (exterior)}
$$

Como R/h=10, se aplica la fórmula de viga curva.

**Radio del eje neutro y excentricidad:**

$$
r_n=\frac{h}{\ln(r_2/r_1)}=\frac{0.50}{\ln(5.25/4.75)}=4.99583\ \text{m},\qquad e=5-4.99583=0.004169\ \text{m}
$$

**Esfuerzo normal promedio:**

$$
\frac{N}{A}=\frac{-114.5}{0.15}=-763.3\ \text{kPa}=-0.763\ \text{MPa}
$$

**Fibra exterior (r=5.25 m) — tracción por flexión:**

$$
\sigma_{\text{exterior}}=-0.763+\frac{422.5\,(5.25-4.99583)}{0.15\,(0.004169)\,(5.25)}=-0.763+32.706=+31.94\ \text{MPa}
$$

**Fibra interior (r=4.75 m) — compresión por flexión:**

$$
\sigma_{\text{interior}}=-0.763-\frac{422.5\,(4.99583-4.75)}{0.15\,(0.004169)\,(4.75)}=-0.763-34.962=-35.73\ \text{MPa}
$$

$$
\boxed{\sigma_{\text{tracción}}=31.94\ \text{MPa}\ \text{(fibra exterior)},\qquad \sigma_{\text{compresión}}=35.73\ \text{MPa}\ \text{(fibra interior)}}
$$

**Referencia con viga recta:** con $I=\dfrac{bh^3}{12}=0.003125\ \text{m}^4$,

$$
\sigma=\frac{Mc}{I}=\frac{422.5(0.25)}{0.003125}=33.8\ \text{MPa}
$$

La viga curva concentra más esfuerzo en la fibra interior (35.73 MPa) que la viga recta. La compresión axial (N=-114.5 kN) aumenta la compresión interior y reduce la tracción exterior.

**Distribución de esfuerzos:**

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\normalsize, scale=0.7]
  \fill[blue!10] (-0.9,-2) rectangle (0.9,2);
  \draw[thick] (-0.9,-2) rectangle (0.9,2);
  \draw[dashed, gray!70!black] (-1.3,-0.03) -- (6.3,-0.03);
  \node[gray!70!black, font=\itshape\small] at (-2.0,-0.3) {E.N.};
  \fill[red!15] plot[domain=4.75:5.25, samples=11] ({0.08*(-0.763+675.6*(\x-4.99583)/\x)+4.0}, {8*(\x-5)}) -- (4.0,2) -- (4.0,-2) -- cycle;
  \draw[red!60!black, thick] plot[domain=4.75:5.25, samples=11] ({0.08*(-0.763+675.6*(\x-4.99583)/\x)+4.0}, {8*(\x-5)});
  \draw[->, thick] (4.0,-2.6) -- (4.0,2.6);
  \draw[thin] (1.3,2) -- (6.8,2);
  \draw[thin] (1.3,-2) -- (6.8,-2);
  \node at (-2.0,2) {r2=5.25};
  \node at (-2.0,-2) {r1=4.75};
  \node[font=\itshape\small] at (6.6,2.45) {+31.94 MPa};
  \node[font=\itshape\small] at (1.6,-2.45) {-35.73 MPa};
  \node[font=\itshape\small] at (6.2,-0.5) {};
\end{tikzpicture}
</script>

*Figura 8.6 — Distribución de esfuerzos en la sección =74.81 (curva: viga curva; línea discontinua: viga recta ).



## 9. Esfuerzos de flexión en elementos curvos

Geometría inicial de una viga curva con radio de curvatura constante. Además, el eje neutro se localizará a una distancia R del centro de curvatura, como se muestra.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=0.95]

  \colorlet{rd}{red!50!black}

  \draw[rd, ->] (0,-1.4) -- (0,9.8);
  \node at (-0.4,9.8) {$y$};
  \draw[rd, ->] (0,0) -- (6.8,0);
  \node at (7.2,0) {$x$};

  \begin{scope}[shift={(0,7)}]

    \draw[rd] (240:6) arc (240:300:6);
    \draw[rd] (240:8) arc (240:300:8);
    \draw[rd] (240:6) -- (240:8);
    \draw[rd] (300:6) -- (300:8);
    \draw[rd] (240:7) arc (240:300:7);
    \draw[blue, dashed] (240:6.4) arc (240:300:6.4);
    \draw[rd, dashed] (0,0) -- (240:6);
    \draw[rd, dashed] (0,0) -- (300:6);
    \fill[rd] (0,0) circle (1.5pt);
    \node at (0,0.6) {$C$};
    \draw[rd, <->] (240:1.2) arc (240:300:1.2);
    \node at (0,-0.75) {$\theta$};
    \begin{scope}[rotate=240]
      \draw[rd] (0,0.2) -- (0,-1.5);
      \draw[rd] (7,0.2) -- (7,-1.5);
      \draw[rd, <->] (0,-1.2) -- (7,-1.2);
    \end{scope}
    \node[fill=white, inner sep=1pt] at (-2.79,-2.43) {$R$};
    \begin{scope}[rotate=300]
      \draw[rd] (0,-0.2) -- (0,1.5);
      \draw[rd] (6.4,-0.2) -- (6.4,1.5);
      \draw[rd] (7,-0.2) -- (7,1.5);
      \draw[rd, <->] (0,1.2) -- (6.4,1.2);
      \draw[rd, <->] (6.4,1.2) -- (7,1.2);
    \end{scope}
    \node[fill=white, inner sep=1pt] at (2.99,-1.97) {$r$};
    \node at (4.82,-4.95) {$y$};
    \node[anchor=south east] at (240:6) {$A$};
    \node[anchor=east] at (240:6.5) {$J$};
    \node[anchor=east] at (239.99:7.26) {$D$};
    \node[anchor=north east] at (240:8) {$F$};
    \node[anchor=south west] at (300:6) {$B$};
    \node[anchor=west] at (300:6.5) {$K$};
    \node[anchor=west] at (300.16:7.18) {$E$};
    \node[anchor=north west] at (300:8) {$G$};

  \end{scope}

  \begin{scope}[shift={(11,0)}]

    \draw[rd, ->] (0,-1.4) -- (0,9.8);
    \node at (-0.4,9.8) {$y$};
    \draw[rd] (-2,7) -- (2,7);
    \fill[rd] (0,7) circle (1.5pt);
    \node at (0.4,7.5) {$C$};

    \draw[rd] (-1.0,1) -- (1.0,1) -- (1.25,-1) -- (-1.25,-1) -- cycle;
    \draw[blue] (-2.2,0) -- (3.6,0);
    \node at (-2.7,0) {$z$};
    \node[font=\normalsize] at (4.4,0) {N. A.};

    \draw[rd, <->] (-1.6,0) -- (-1.6,7);
    \node[fill=white, inner sep=1pt] at (-1.6,3.5) {$R$};

    \draw[rd, <->] (1.8,0.6) -- (1.8,7);
    \node[fill=white, inner sep=1pt] at (1.8,3.8) {$r$};
    \draw[rd, <->] (1.8,0) -- (1.8,0.6);
    \draw[rd] (1.4,0.6) -- (2.2,0.6);
    \node at (2.42,0.32) {$y$};

  \end{scope}

\end{tikzpicture}
</script>

Geometría deformada del elemento producto de la aplicación del momento flexionante M. Como se puede apreciar, el centro de curvatura ha cambiado de posición, así como el radio de curvatura; además, el ángulo central se ha incrementado.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=0.95]

  \colorlet{rd}{red!50!black}

  \draw[rd, ->] (0,0) -- (0,2.46);
  \node at (-0.46,2.14) {$y$};
  \draw[rd, ->] (0,0) -- (7.0,0);
  \node at (7.3,0) {$x$};

  \begin{scope}[shift={(0,7)}]

    \draw[rd] (240:6) arc (240:300:6);
    \draw[rd] (240:8) arc (240:300:8);
    \draw[rd] (240:6) -- (240:8);
    \draw[rd] (300:6) -- (300:8);
    \draw[rd] (240:7) arc (240:300:7);
    \draw[blue, dashed] (240:6.4) arc (240:300:6.4);
    \draw[rd, dashed] (0,0) -- (240:6);
    \draw[rd, dashed] (0,0) -- (300:6);

    \fill[rd] (0,0) circle (1.5pt);
    \node at (0,0.6) {$C'$};

    \draw[rd, <->] (245:1.2) arc (245:295:1.2);
    \node at (0,-2) {$\theta'=\theta+\Delta\theta$};

    \begin{scope}[rotate=240]
      \draw[rd] (0,0.2) -- (0,-1.5);
      \draw[rd] (7,0.2) -- (7,-1.5);
      \draw[rd, <->] (0,-1.2) -- (7,-1.2);
    \end{scope}
    \node[fill=white, inner sep=1pt] at (-3.22,-1.97) {$R'$};

    \begin{scope}[rotate=300]
      \draw[rd] (0,-0.2) -- (0,1.5);
      \draw[rd] (6.4,-0.2) -- (6.4,1.5);
      \draw[rd] (7,-0.2) -- (7,1.5);
      \draw[rd, <->] (0,1.2) -- (6.4,1.2);
      \draw[rd, <->] (6.4,1.2) -- (7,1.2);
    \end{scope}
    \node[fill=white, inner sep=1pt] at (3.12,-1.97) {$r'$};
    \node at (4.82,-4.95) {$y$};

    \node[anchor=south east] at (241.83:5.64) {$A'$};
    \node[anchor=east] at (240.92:6.37) {$J'$};
    \node[anchor=east] at (240.04:7.25) {$D'$};
    \node[anchor=north east] at (241.41:7.88) {$F'$};
    \node[anchor=south west] at (298.84:5.68) {$B'$};
    \node[anchor=west, inner sep=2pt] at (300.4:6.48) {$K'$};
    \node[anchor=west] at (300.16:7.18) {$E'$};
    \node[anchor=north west] at (297.58:7.81) {$G'$};

  \end{scope}

  \begin{scope}[shift={(5.52,1.21)}]
    \draw[blue!60!black, ->, very thick] (0,0) arc (-60:150:0.9);
  \end{scope}
  \node[blue!60!black] at (-6.04,3.35) {$M'$};

  \begin{scope}[shift={(-5.52,1.18)}]
    \draw[blue!60!black, ->, very thick] (0,0) arc (240:30:0.9);
  \end{scope}
  \node[blue!60!black] at (6.11,3.06) {$M$};

\end{tikzpicture}
</script>

El eje neutro ubicado antes de la deformación provocada por el momento flexionante a una distancia radial R, no cambia su longitud después de ocurrida la deformación, es decir:

$$
R\theta=R'\theta'
$$

El cambio de longitud de una fibra ubicada a una distancia y del eje neutro, se puede obtener restando la longitud final de la longitud inicial, de la siguiente forma:

$$
\Delta L=(R'-y)\theta'-(R-y)\theta
=-y(\theta'-\theta)
$$

$$
\Delta L=-y\Delta\theta
$$

A partir de esto es posible obtener la deformación unitaria de la fibra, simplemente dividiendo el cambio de longitud por la longitud inicial. Obteniéndose lo siguiente.

$$
\varepsilon=\frac{\Delta L}{L}
=\frac{-y\Delta\theta}{(R-y)\theta}
$$

$$
\varepsilon=-\frac{\Delta\theta}{\theta}
\frac{y}{R-y}
$$

Note que también es posible expresar esto en función de la coordenada radial de la fibra analizada, en ese caso se obtiene lo siguiente:

$$
\varepsilon=-\frac{\Delta\theta}{\theta}
\frac{R-r}{r}
=-\frac{\Delta\theta}{\theta}
\left(\frac{R}{r}-1\right)
$$

Conocida la distribución de deformaciones unitarias a través de la sección transversal analizada, es posible encontrar la distribución de esfuerzos recordando la ley de Hooke, así tenemos lo siguiente:

$$
\sigma=E\varepsilon
=-E\frac{\Delta\theta}{\theta}
\frac{y}{R-y}
$$

$$
\sigma=E\varepsilon
=-E\frac{\Delta\theta}{\theta}
\left(\frac{R}{r}-1\right)
$$

Finalmente, como el elemento analizado se encuentra en flexión pura, la sumatoria de fuerzas axiales deberá ser igual a cero, es decir:

$$
F=\int_A\sigma\,dA
=\int_A -E\frac{\Delta\theta}{\theta}
\frac{y}{R-y}\,dA=0
$$

$$
\int_A\frac{y}{R-y}\,dA=0
$$

Usando el sistema de coordenadas alternativo, se tiene lo siguiente:

$$
\int_A -E\frac{\Delta\theta}{\theta}
\left(\frac{R}{r}-1\right)dA
=
-E\frac{\Delta\theta}{\theta}
\int_A\left(\frac{R}{r}-1\right)dA=0
$$

$$
\int_A\frac{R}{r}\,dA-\int_A dA=0
$$

Finalmente se obtiene la fórmula para el cálculo de la posición del eje neutro de la sección analizada.

$$
\boxed{
R=\frac{A}{\displaystyle\int_A\frac{dA}{r}}
}
$$

Con esta ecuación es posible el cálculo de la posición del eje neutro de una viga curva, todo recae en el cálculo de la integral mostrada, que dependerá de las características de la sección. A continuación, se muestran estos valores para secciones conocidas.

**Rectángulo**

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=0.9]

  \draw[thick] (-2.2,6) -- (2.2,6);
  \fill (0,6) circle (2.5pt);
  \node at (0,6.45) {$C$};

  \fill[blue!15] (-0.7,0.5) rectangle (0.7,3.0);
  \draw[thick] (-0.7,0.5) rectangle (0.7,3.0);

  \draw[thick, dashed] (0,6) -- (0,0);

  \draw[thick] (-2.2,3.0) -- (-0.9,3.0);
  \draw[thick] (-2.2,0.5) -- (-0.9,0.5);
  \draw[thick] (0.9,0.5) -- (2.2,0.5);

  \draw[<->, thick] (-1.8,6) -- (-1.8,3.0);
  \node at (-2.2,4.5) {$r_1$};

  \draw[<->, thick] (-1.8,3.0) -- (-1.8,0.5);
  \node at (-2.2,1.75) {$h$};

  \draw[<->, thick] (1.8,6) -- (1.8,0.5);
  \node at (2.25,3.5) {$r_2$};

  \draw[<->, thick] (-0.7,-0.2) -- (0.7,-0.2);
  \draw[thick] (-0.7,0.5) -- (-0.7,-0.4);
  \draw[thick] (0.7,0.5) -- (0.7,-0.4);
  \node at (0,-0.65) {$b$};

\end{tikzpicture}
</script>

$$
R=\frac{h}{\ln\left(\frac{r_2}{r_1}\right)}
$$

**Círculo**

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=0.9]

  \draw[thick] (-2.4,6) -- (2.4,6);
  \fill (0,6) circle (2.5pt);
  \node at (0,6.45) {$C$};

  \fill[blue!15] (0,1.5) circle (1.1);
  \draw[thick] (0,1.5) circle (1.1);

  \draw[thick, dashed] (0,6) -- (0,1.5);

  \fill (0,1.5) circle (2pt);
  \draw[->, thick] (0,1.5) -- (0.78,1.78);
  \node at (0.55,1.95) {$c$};

  \draw[thick] (1.5,1.5) -- (2.4,1.5);
  \draw[<->, thick] (2.0,6) -- (2.0,1.5);
  \node at (1.65,3.8) {$\bar{r}$};

\end{tikzpicture}
</script>

$$
R=\frac{1}{2}
\left(\bar r+\sqrt{\bar r^2-c^2}\right)
$$

**Triángulo**

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=0.9]

  \draw[thick] (-2.4,6) -- (2.4,6);
  \fill (0,6) circle (2.5pt);
  \node at (0,6.45) {$C$};

  \fill[blue!15] (-0.8,3.0) -- (0.8,3.0) -- (0,0.5) -- cycle;
  \draw[thick] (-0.8,3.0) -- (0.8,3.0) -- (0,0.5) -- cycle;

  \draw[thick, dashed] (0,6) -- (0,0.2);

  \draw[thick] (-2.4,3.0) -- (-1.0,3.0);
  \draw[thick] (-2.4,0.5) -- (-1.0,0.5);
  \draw[thick] (0.3,0.5) -- (2.4,0.5);

  \draw[<->, thick] (-1.9,6) -- (-1.9,3.0);
  \node at (-2.3,4.5) {$r_1$};

  \draw[<->, thick] (-1.9,3.0) -- (-1.9,0.5);
  \node at (-2.3,1.75) {$h$};

  \draw[<->, thick] (1.9,6) -- (1.9,0.5);
  \node at (2.35,3.3) {$r_2$};

  \draw[<->, thick] (-0.8,3.5) -- (0.8,3.5);
  \draw[thick] (-0.8,3.0) -- (-0.8,3.7);
  \draw[thick] (0.8,3.0) -- (0.8,3.7);
  \node at (0.28,3.89) {$b$};

\end{tikzpicture}
</script>


$$
R=
\frac{\frac{1}{2}h}
{\frac{r_2}{h}\ln\left(\frac{r_2}{r_1}\right)-1}
$$

**Trapecio**

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=0.9]

  \draw[thick] (-2.6,6) -- (2.6,6);
  \fill (0,6) circle (2.5pt);
  \node at (0,6.45) {$C$};

  \fill[blue!15] (-1.1,3.0) -- (1.1,3.0) -- (0.75,0.5) -- (-0.75,0.5) -- cycle;
  \draw[thick] (-1.1,3.0) -- (1.1,3.0) -- (0.75,0.5) -- (-0.75,0.5) -- cycle;

  \draw[thick, dashed] (0,6) -- (0,0.2);

  \draw[thick] (-2.6,3.0) -- (-1.3,3.0);
  \draw[thick] (-2.6,0.5) -- (-1.0,0.5);
  \draw[thick] (1.0,0.5) -- (2.6,0.5);

  \draw[<->, thick] (-2.1,6) -- (-2.1,3.0);
  \node at (-2.5,4.5) {$r_1$};

  \draw[<->, thick] (-2.1,3.0) -- (-2.1,0.5);
  \node at (-2.5,1.75) {$h$};

  \draw[<->, thick] (2.1,6) -- (2.1,0.5);
  \node at (2.5,3.3) {$r_2$};

  \draw[<->, thick] (-1.1,3.6) -- (1.1,3.6);
  \draw[thick] (-1.1,3.0) -- (-1.1,3.8);
  \draw[thick] (1.1,3.0) -- (1.1,3.8);
  \node at (0.35,3.95) {$b_1$};

  \draw[<->, thick] (-0.75,-0.2) -- (0.75,-0.2);
  \draw[thick] (-0.75,0.5) -- (-0.75,-0.4);
  \draw[thick] (0.75,0.5) -- (0.75,-0.4);
  \node at (0.35,-0.65) {$b_2$};

\end{tikzpicture}
</script>

$$
R=
\frac{\frac{1}{2}h^2(b_1+b_2)}
{(b_1r_2-b_2r_1)\ln\left(\frac{r_2}{r_1}\right)-h(b_1-b_2)}
$$

La integral de los momentos que generan los diferenciales de área a través de la sección deberá ser igual, necesariamente, al momento externo aplicado M, es decir:

$$
M=\int_A E\frac{\Delta\theta}{\theta}
\frac{y^2}{R-y}\,dA
=
E\frac{\Delta\theta}{\theta}
\int_A\frac{y^2}{R-y}\,dA
$$

$$
M=E\frac{\Delta\theta}{\theta}
\int_A\frac{(R-r)^2}{r}\,dA
$$

Desarrollando la ecuación obtenida, se obtiene la siguiente expresión:

$$
M=E\frac{\Delta\theta}{\theta}
\int_A\left(\frac{R^2}{r}+r-2R\right)dA
$$

$$
M=E\frac{\Delta\theta}{\theta}
\left[
R^2\int_A\frac{dA}{r}
+\int_A r\,dA
-2RA
\right]
$$

$$
M=E\frac{\Delta\theta}{\theta}
\left[
R^2\frac{A}{R}
+\int_A r\,dA
-2RA
\right]
$$

$$
M=E\frac{\Delta\theta}{\theta}
\left[rA-RA\right]
$$

$$
\boxed{
E\frac{\Delta\theta}{\theta}
=\frac{M}{A(\bar r-R)}
}
$$

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=0.9]

  \draw[thick] (0,-1.2) -- (0,8.0);
  \node at (-0.4,8.0) {$y$};

  \draw[thick] (-3.0,6.8) -- (3.0,6.8);
  \fill (0,6.8) circle (2.5pt);
  \node at (0.4,7.15) {$C$};

  \fill[blue!15] (-0.8,2.5) -- (0.8,2.5) -- (1.2,0.5) -- (-1.2,0.5) -- cycle;
  \draw[thick] (-0.8,2.5) -- (0.8,2.5) -- (1.2,0.5) -- (-1.2,0.5) -- cycle;

  \draw[blue, thick] (-2.03,1.44) -- (2.11,1.44);
  \node[font=\normalsize] at (-1.58,1.67) {N. A.};

  \draw[thick, dashed] (0,1.2) -- (2.46,1.2);
  \fill (0,1.2) circle (2pt);

  \draw[thick] (-2.58,1.44) -- (-2.18,1.44);
  \node at (-3.3,1.2) {$z$};

  \draw[<->, thick] (-2.4,6.8) -- (-2.4,1.45);
  \node at (-2.0,4.2) {$R$};

  \draw[<->, thick] (2.4,6.8) -- (2.4,1.2);
  \node at (2.0,4.0) {$\bar{r}$};

  \draw[->, thick] (2.0,1.9) -- (2.0,1.47);
  \draw[->, thick] (2.0,0.75) -- (2.0,1.18);
  \node at (2.35,0.7) {$e$};

  \draw[->, thick] (-1.0,-0.6) -- (-0.05,1.15);
  \node[font=\normalsize] at (-1.2,-1.0) {Centroide};

\end{tikzpicture}
</script>

Finalmente, sustituyendo en las ecuaciones de esfuerzos, se obtiene la distribución de esfuerzos.

$$
\sigma=E\varepsilon
=-\frac{M}{A(\bar r-R)}
\left(\frac{R}{r}-1\right)
$$

Considerando la diferencia entre la posición del eje neutro y el centroide de la sección como e, se tiene la siguiente expresión:

$$
\sigma=E\varepsilon
=-\frac{M}{Ae r}(R-r)
$$

En el sistema de coordenadas alternativo, se tiene:

$$
\sigma=E\varepsilon
=-\frac{My}{Ae(R-y)}
$$

Ahora, se calculará el cambio del radio de curvatura resultante producto de la aplicación del momento externo M. Para esto se deberá recordar la siguiente expresión:

$$
R=\frac{\theta'}{\theta}R'
=\left(1+\frac{\Delta\theta}{\theta}\right)R'
$$

$$
\frac{1}{R'}=
\frac{1}{R}\left(1+\frac{\Delta\theta}{\theta}\right)
$$

$$
\frac{1}{R'}=
\frac{1}{R}
\left(1+\frac{M}{EA(\bar r-R)}\right)
=
\frac{1}{R}
\left(1+\frac{M}{eEA}\right)
$$