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

Por equilibrio, la carga total $2PR$ actúa a una distancia $R$ del apoyo $A$.

$$
\sum F_x=0,\qquad A_x=0
$$

$$
\sum M_A=0,\qquad C_y(2R)-(2PR)R=0
$$

$$
\sum F_y=0,\qquad A_y+C_y-2PR=0
$$

$$
A_y=C_y=PR
$$

En el tramo derecho de la Figura 10, el equilibrio vertical y las proyecciones dan

$$
PR-PR(1-\cos\theta)=PR\cos\theta
$$

$$
N=-PR\cos^2\theta,\qquad
v=PR\cos\theta\,\operatorname{sen}\theta
$$

Tomando momentos respecto al corte se obtiene

$$
\begin{gathered}
M=PR^2(1-\cos\theta)-\frac{PR^2}{2}(1-\cos\theta)^2\\
=\frac{PR^2}{2}\operatorname{sen}^2\theta
\end{gathered}
$$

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

Figura 10a: Diagrama de fuerza normal.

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

Figura 10b: Diagrama de fuerza cortante.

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

Figura 10c: Diagrama de momento flector.

</div>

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

<style>
.latex-content .aplicaciones-elementos-curvos > .tikz-figure {
    width: 100%;
    margin: 2em 0 1.2em;
}
.latex-content .aplicaciones-elementos-curvos > .tikz-figure svg {
    display: block;
    width: 80%;
    max-width: 100%;
    height: auto;
    margin: 0 auto;
}
.latex-content .aplicaciones-elementos-curvos > .tikz-figure + .article-caption {
    width: 80%;
    margin: 0.6em auto 2.1em;
    text-align: center;
}
.latex-content .aplicaciones-elementos-curvos .math-equation {
    margin: 0.85em auto;
}
.latex-content .aplicaciones-elementos-curvos .math-equation mjx-container[jax="SVG"] > svg {
    max-width: 100%;
    height: auto;
}
</style>

<div class="aplicaciones-elementos-curvos">

### Ejercicio de aplicación 1: análisis de un sistema arco-viga

Se muestran los ejes centroidales de un sistema estructural en equilibrio, formado por un arco de sección rectangular de $30\times50\,\text{cm}$ y una viga de eje recto de $30\times70\,\text{cm}$.

- Dibuje los diagramas de fuerzas axiales, cortantes y momentos flectores.
- Determine el máximo momento flector y su ubicación.
- Determine los esfuerzos de compresión y tracción en dicha sección y grafique su distribución.

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[violet!80!black,very thick] (0,0)--(8.4,0);
\draw[violet!80!black,very thick] (0,-3.5) arc[start angle=-90,end angle=0,radius=3.5];
\foreach \x/\y in {0/-3.5,8.4/0}{\draw (\x,\y)--++(-.16,-.25)--++(.32,0)--cycle;}
\draw (-.25,-3.77)--(.25,-3.77);
\foreach \x in {8.31,8.49}{\draw (\x,-.31) circle (.055);}
\draw (8.1,-.38)--(8.7,-.38);
\draw[green!60!black] (0,.55)--(8.4,.55);
\foreach \x in {0,.7,...,8.4}{\draw[->,green!60!black] (\x,.55)--(\x,.04);}
\node[green!50!black,above] at (6.7,.55) {$13\,\mathrm{kN/m}$};
\draw[red,->,thick] (0,1.45)--(0,.04) node[pos=0,above] {$20\,\mathrm{kN}$};
\draw[red,->,thick] (10,0)--(8.45,0) node[pos=0,above] {$30\,\mathrm{kN}$};
\node[left] at (0,0) {$O$};\node[above right] at (3.5,0) {$J$};\node[above right] at (8.4,0) {$B$};\node[left] at (0,-3.5) {$A$};
\draw[dashed,gray] (0,0)--(0,-3.5) (0,0)--(2.475,-2.475);
\node[above right] at (1.2,-1.2) {$R=5\,\mathrm{m}$};
\node[below] at (5.9,-.1) {$30\times70\,\mathrm{cm}$};
\node at (3.7,-2.6) {$30\times50\,\mathrm{cm}$};
\draw[<->] (0,-4.1)--(3.5,-4.1) node[midway,below] {$5\,\mathrm{m}$};
\draw[<->] (3.5,-4.1)--(8.4,-4.1) node[midway,below] {$7\,\mathrm{m}$};
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.1.1 — Geometría y cargas del sistema.</figcaption>

</figure>

El origen $O$ coincide con el centro del arco de radio $R=5\,\text{m}$. El sistema es isostático: presenta tres reacciones independientes.

#### 8.1.1 Análisis de reacciones

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[violet!80!black,very thick] (0,0)--(8.4,0);
\draw[violet!80!black,very thick] (0,-3.5) arc[start angle=-90,end angle=0,radius=3.5];
\foreach \x/\y in {0/-3.5,8.4/0}{\draw (\x,\y)--++(-.16,-.25)--++(.32,0)--cycle;}
\draw (-.25,-3.77)--(.25,-3.77);
\foreach \x in {8.31,8.49}{\draw (\x,-.31) circle (.055);}
\draw (8.1,-.38)--(8.7,-.38);
\draw[green!60!black] (0,.55)--(8.4,.55);
\foreach \x in {0,.7,...,8.4}{\draw[->,green!60!black] (\x,.55)--(\x,.04);}
\node[green!50!black,above] at (6.7,.55) {$13\,\mathrm{kN/m}$};
\draw[red,->,thick] (0,1.45)--(0,.04) node[pos=0,above] {$20\,\mathrm{kN}$};
\draw[red,->,thick] (10,0)--(8.45,0) node[pos=0,above] {$30\,\mathrm{kN}$};
\node[left] at (0,0) {$O$};\node[above right] at (3.5,0) {$J$};\node[above right] at (8.4,0) {$B$};\node[above left,yshift=3pt] at (0,-3.5) {$A$};
\draw[blue,->,thick] (-1.4,-3.5)--(-.05,-3.5) node[pos=0,above] {$A_x$};
\draw[blue,->,thick] (0,-4.8)--(0,-3.85) node[pos=0,right] {$A_y$};
\draw[blue,->,thick] (8.4,-1.5)--(8.4,-.45) node[pos=0,right] {$B_y$};
\draw[dashed,gray] (0,0)--(0,-3.5) (0,0)--(2.475,-2.475);
\draw[->] (0,-.85) arc[start angle=-90,end angle=-45,radius=.85];\node at (.4,-1.05) {$\varphi$};\node[right] at (2.475,-2.475) {$P(\varphi)$};
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.1.2 — Diagrama de cuerpo libre.</figcaption>

</figure>

| $\sum F_x=0$ | $\sum M_A=0$ | $\sum F_y=0$ |
|---|---|---|
| $A_x-30=0$ | $12B_y+30(5)-156(6)=0$ | $A_y+65.5-20-156=0$ |
| $A_x=30\,\text{kN}\;(\rightarrow)$ | $B_y=65.5\,\text{kN}\;(\uparrow)$ | $A_y=110.5\,\text{kN}\;(\uparrow)$ |

#### 8.1.2 Fuerzas internas por tramos

**8.1.2.1 Tramo OJ** ($0\leq x\leq5\,\text{m}$)

$$N=0,\qquad V(x)=-20-13x,\qquad M(x)=-20x-6.5x^2.$$

**8.1.2.2 Tramo JB** ($5\leq x\leq12\,\text{m}$), con $u=12-x$.

$$N=-30,\qquad V(u)=13u-65.5,\qquad M(u)=65.5u-6.5u^2.$$

**8.1.2.3 Tramo AJ** ($0^\circ\leq\varphi\leq90^\circ$)

$$N(\varphi)=-30\cos\varphi-110.5\sin\varphi.$$

$$V(\varphi)=110.5\cos\varphi-30\sin\varphi.$$

$$M(\varphi)=552.5\sin\varphi-150(1-\cos\varphi).$$

En el nudo J: $262.5+140=402.5\,\text{kN}\cdot\text{m}$.

| Sección | Coordenada | $N$ (kN) | $V$ (kN) | $M$ (kN·m) |
|---|---|---:|---:|---:|
| O | $x=0$ | $0$ | $-20$ | $0$ |
| J (OJ) | $x=5\,\text{m}$ | $0$ | $-85$ | $-262.5$ |
| J (JB) | $x=5\,\text{m}$ | $-30$ | $+25.5$ | $+140$ |
| Máx. en JB | $x=6.96\,\text{m}$ | $-30$ | $0$ | $+165.0$ |
| B | $x=12\,\text{m}$ | $-30$ | $-65.5$ | $0$ |
| A | $\varphi=0^\circ$ | $-30$ | $+110.5$ | $0$ |
| Máx. en AJ | $\varphi=74.81^\circ$ | $-114.5$ | $0$ | $+422.5$ |
| J (AJ) | $\varphi=90^\circ$ | $-110.5$ | $-30$ | $+402.5$ |

**8.1.2.4 Diagramas**

Las ordenadas positivas de $N$ y $V$ se dibujan hacia arriba en la viga y hacia afuera en el arco. El momento se dibuja del lado de la fibra traccionada.

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]

\draw[red,thin] (0.0000,0.0000)--(0.0450,0.0000)--(0.0900,0.0000)--(0.1350,0.0000)--(0.1800,0.0000)--(0.2250,0.0000)--(0.2700,0.0000)--(0.3150,0.0000)--(0.3600,0.0000)--(0.4050,0.0000)--(0.4500,0.0000)--(0.4950,0.0000)--(0.5400,0.0000)--(0.5850,0.0000)--(0.6300,0.0000)--(0.6750,0.0000)--(0.7200,0.0000)--(0.7650,0.0000)--(0.8100,0.0000)--(0.8550,0.0000)--(0.9000,0.0000)--(0.9450,0.0000)--(0.9900,0.0000)--(1.0350,0.0000)--(1.0800,0.0000)--(1.1250,0.0000)--(1.1700,0.0000)--(1.2150,0.0000)--(1.2600,0.0000)--(1.3050,0.0000)--(1.3500,0.0000)--(1.3950,0.0000)--(1.4400,0.0000)--(1.4850,0.0000)--(1.5300,0.0000)--(1.5750,0.0000)--(1.6200,0.0000)--(1.6650,0.0000)--(1.7100,0.0000)--(1.7550,0.0000)--(1.8000,0.0000)--(1.8450,0.0000)--(1.8900,0.0000)--(1.9350,0.0000)--(1.9800,0.0000)--(2.0250,0.0000)--(2.0700,0.0000)--(2.1150,0.0000)--(2.1600,0.0000)--(2.2050,0.0000)--(2.2500,0.0000)--(2.2950,0.0000)--(2.3400,0.0000)--(2.3850,0.0000)--(2.4300,0.0000)--(2.4750,0.0000)--(2.5200,0.0000)--(2.5650,0.0000)--(2.6100,0.0000)--(2.6550,0.0000)--(2.7000,0.0000)--(2.7450,0.0000)--(2.7900,0.0000)--(2.8350,0.0000)--(2.8800,0.0000)--(2.9250,0.0000)--(2.9700,0.0000)--(3.0150,0.0000)--(3.0600,0.0000)--(3.1050,0.0000)--(3.1500,0.0000)--(3.1950,0.0000)--(3.2400,0.0000)--(3.2850,0.0000)--(3.3300,0.0000)--(3.3750,0.0000)--(3.4200,0.0000)--(3.4650,0.0000)--(3.5100,0.0000)--(3.5550,0.0000)--(3.6000,0.0000);
\draw[red!55,thin] (0.0000,0.0000)--(0.0000,0.0000);
\draw[red!55,thin] (0.1895,0.0000)--(0.1895,0.0000);
\draw[red!55,thin] (0.3789,0.0000)--(0.3789,0.0000);
\draw[red!55,thin] (0.5684,0.0000)--(0.5684,0.0000);
\draw[red!55,thin] (0.7579,0.0000)--(0.7579,0.0000);
\draw[red!55,thin] (0.9474,0.0000)--(0.9474,0.0000);
\draw[red!55,thin] (1.1368,0.0000)--(1.1368,0.0000);
\draw[red!55,thin] (1.3263,0.0000)--(1.3263,0.0000);
\draw[red!55,thin] (1.5158,0.0000)--(1.5158,0.0000);
\draw[red!55,thin] (1.7053,0.0000)--(1.7053,0.0000);
\draw[red!55,thin] (1.8947,0.0000)--(1.8947,0.0000);
\draw[red!55,thin] (2.0842,0.0000)--(2.0842,0.0000);
\draw[red!55,thin] (2.2737,0.0000)--(2.2737,0.0000);
\draw[red!55,thin] (2.4632,0.0000)--(2.4632,0.0000);
\draw[red!55,thin] (2.6526,0.0000)--(2.6526,0.0000);
\draw[red!55,thin] (2.8421,0.0000)--(2.8421,0.0000);
\draw[red!55,thin] (3.0316,0.0000)--(3.0316,0.0000);
\draw[red!55,thin] (3.2211,0.0000)--(3.2211,0.0000);
\draw[red!55,thin] (3.4105,0.0000)--(3.4105,0.0000);
\draw[red!55,thin] (3.6000,0.0000)--(3.6000,0.0000);
\node[left,font=\normalsize] at (0.0000,0.0000) {$0$};
\node[above left,font=\normalsize] at (3.6000,0.0000) {$0$};
\draw[red!16,line width=3pt,line cap=butt] (3.6000,0.0000)--(3.6000,-0.3275)
  (3.6630,0.0000)--(3.6630,-0.3275)
  (3.7260,0.0000)--(3.7260,-0.3275)
  (3.7890,0.0000)--(3.7890,-0.3275)
  (3.8520,0.0000)--(3.8520,-0.3275)
  (3.9150,0.0000)--(3.9150,-0.3275)
  (3.9780,0.0000)--(3.9780,-0.3275)
  (4.0410,0.0000)--(4.0410,-0.3275)
  (4.1040,0.0000)--(4.1040,-0.3275)
  (4.1670,0.0000)--(4.1670,-0.3275)
  (4.2300,0.0000)--(4.2300,-0.3275)
  (4.2930,0.0000)--(4.2930,-0.3275)
  (4.3560,0.0000)--(4.3560,-0.3275)
  (4.4190,0.0000)--(4.4190,-0.3275)
  (4.4820,0.0000)--(4.4820,-0.3275)
  (4.5450,0.0000)--(4.5450,-0.3275)
  (4.6080,0.0000)--(4.6080,-0.3275)
  (4.6710,0.0000)--(4.6710,-0.3275)
  (4.7340,0.0000)--(4.7340,-0.3275)
  (4.7970,0.0000)--(4.7970,-0.3275)
  (4.8600,0.0000)--(4.8600,-0.3275)
  (4.9230,0.0000)--(4.9230,-0.3275)
  (4.9860,0.0000)--(4.9860,-0.3275)
  (5.0490,0.0000)--(5.0490,-0.3275)
  (5.1120,0.0000)--(5.1120,-0.3275)
  (5.1750,0.0000)--(5.1750,-0.3275)
  (5.2380,0.0000)--(5.2380,-0.3275)
  (5.3010,0.0000)--(5.3010,-0.3275)
  (5.3640,0.0000)--(5.3640,-0.3275)
  (5.4270,0.0000)--(5.4270,-0.3275)
  (5.4900,0.0000)--(5.4900,-0.3275)
  (5.5530,0.0000)--(5.5530,-0.3275)
  (5.6160,0.0000)--(5.6160,-0.3275)
  (5.6790,0.0000)--(5.6790,-0.3275)
  (5.7420,0.0000)--(5.7420,-0.3275)
  (5.8050,0.0000)--(5.8050,-0.3275)
  (5.8680,0.0000)--(5.8680,-0.3275)
  (5.9310,0.0000)--(5.9310,-0.3275)
  (5.9940,0.0000)--(5.9940,-0.3275)
  (6.0570,0.0000)--(6.0570,-0.3275)
  (6.1200,0.0000)--(6.1200,-0.3275)
  (6.1830,0.0000)--(6.1830,-0.3275)
  (6.2460,0.0000)--(6.2460,-0.3275)
  (6.3090,0.0000)--(6.3090,-0.3275)
  (6.3720,0.0000)--(6.3720,-0.3275)
  (6.4350,0.0000)--(6.4350,-0.3275)
  (6.4980,0.0000)--(6.4980,-0.3275)
  (6.5610,0.0000)--(6.5610,-0.3275)
  (6.6240,0.0000)--(6.6240,-0.3275)
  (6.6870,0.0000)--(6.6870,-0.3275)
  (6.7500,0.0000)--(6.7500,-0.3275)
  (6.8130,0.0000)--(6.8130,-0.3275)
  (6.8760,0.0000)--(6.8760,-0.3275)
  (6.9390,0.0000)--(6.9390,-0.3275)
  (7.0020,0.0000)--(7.0020,-0.3275)
  (7.0650,0.0000)--(7.0650,-0.3275)
  (7.1280,0.0000)--(7.1280,-0.3275)
  (7.1910,0.0000)--(7.1910,-0.3275)
  (7.2540,0.0000)--(7.2540,-0.3275)
  (7.3170,0.0000)--(7.3170,-0.3275)
  (7.3800,0.0000)--(7.3800,-0.3275)
  (7.4430,0.0000)--(7.4430,-0.3275)
  (7.5060,0.0000)--(7.5060,-0.3275)
  (7.5690,0.0000)--(7.5690,-0.3275)
  (7.6320,0.0000)--(7.6320,-0.3275)
  (7.6950,0.0000)--(7.6950,-0.3275)
  (7.7580,0.0000)--(7.7580,-0.3275)
  (7.8210,0.0000)--(7.8210,-0.3275)
  (7.8840,0.0000)--(7.8840,-0.3275)
  (7.9470,0.0000)--(7.9470,-0.3275)
  (8.0100,0.0000)--(8.0100,-0.3275)
  (8.0730,0.0000)--(8.0730,-0.3275)
  (8.1360,0.0000)--(8.1360,-0.3275)
  (8.1990,0.0000)--(8.1990,-0.3275)
  (8.2620,0.0000)--(8.2620,-0.3275)
  (8.3250,0.0000)--(8.3250,-0.3275)
  (8.3880,0.0000)--(8.3880,-0.3275)
  (8.4510,0.0000)--(8.4510,-0.3275)
  (8.5140,0.0000)--(8.5140,-0.3275)
  (8.5770,0.0000)--(8.5770,-0.3275)
  (8.6400,0.0000)--(8.6400,-0.3275);
\draw[red,thin] (3.6000,-0.3275)--(3.6630,-0.3275)--(3.7260,-0.3275)--(3.7890,-0.3275)--(3.8520,-0.3275)--(3.9150,-0.3275)--(3.9780,-0.3275)--(4.0410,-0.3275)--(4.1040,-0.3275)--(4.1670,-0.3275)--(4.2300,-0.3275)--(4.2930,-0.3275)--(4.3560,-0.3275)--(4.4190,-0.3275)--(4.4820,-0.3275)--(4.5450,-0.3275)--(4.6080,-0.3275)--(4.6710,-0.3275)--(4.7340,-0.3275)--(4.7970,-0.3275)--(4.8600,-0.3275)--(4.9230,-0.3275)--(4.9860,-0.3275)--(5.0490,-0.3275)--(5.1120,-0.3275)--(5.1750,-0.3275)--(5.2380,-0.3275)--(5.3010,-0.3275)--(5.3640,-0.3275)--(5.4270,-0.3275)--(5.4900,-0.3275)--(5.5530,-0.3275)--(5.6160,-0.3275)--(5.6790,-0.3275)--(5.7420,-0.3275)--(5.8050,-0.3275)--(5.8680,-0.3275)--(5.9310,-0.3275)--(5.9940,-0.3275)--(6.0570,-0.3275)--(6.1200,-0.3275)--(6.1830,-0.3275)--(6.2460,-0.3275)--(6.3090,-0.3275)--(6.3720,-0.3275)--(6.4350,-0.3275)--(6.4980,-0.3275)--(6.5610,-0.3275)--(6.6240,-0.3275)--(6.6870,-0.3275)--(6.7500,-0.3275)--(6.8130,-0.3275)--(6.8760,-0.3275)--(6.9390,-0.3275)--(7.0020,-0.3275)--(7.0650,-0.3275)--(7.1280,-0.3275)--(7.1910,-0.3275)--(7.2540,-0.3275)--(7.3170,-0.3275)--(7.3800,-0.3275)--(7.4430,-0.3275)--(7.5060,-0.3275)--(7.5690,-0.3275)--(7.6320,-0.3275)--(7.6950,-0.3275)--(7.7580,-0.3275)--(7.8210,-0.3275)--(7.8840,-0.3275)--(7.9470,-0.3275)--(8.0100,-0.3275)--(8.0730,-0.3275)--(8.1360,-0.3275)--(8.1990,-0.3275)--(8.2620,-0.3275)--(8.3250,-0.3275)--(8.3880,-0.3275)--(8.4510,-0.3275)--(8.5140,-0.3275)--(8.5770,-0.3275)--(8.6400,-0.3275);
\draw[red!55,thin] (3.6000,0.0000)--(3.6000,-0.3275);
\draw[red!55,thin] (3.8653,0.0000)--(3.8653,-0.3275);
\draw[red!55,thin] (4.1305,0.0000)--(4.1305,-0.3275);
\draw[red!55,thin] (4.3958,0.0000)--(4.3958,-0.3275);
\draw[red!55,thin] (4.6611,0.0000)--(4.6611,-0.3275);
\draw[red!55,thin] (4.9263,0.0000)--(4.9263,-0.3275);
\draw[red!55,thin] (5.1916,0.0000)--(5.1916,-0.3275);
\draw[red!55,thin] (5.4568,0.0000)--(5.4568,-0.3275);
\draw[red!55,thin] (5.7221,0.0000)--(5.7221,-0.3275);
\draw[red!55,thin] (5.9874,0.0000)--(5.9874,-0.3275);
\draw[red!55,thin] (6.2526,0.0000)--(6.2526,-0.3275);
\draw[red!55,thin] (6.5179,0.0000)--(6.5179,-0.3275);
\draw[red!55,thin] (6.7832,0.0000)--(6.7832,-0.3275);
\draw[red!55,thin] (7.0484,0.0000)--(7.0484,-0.3275);
\draw[red!55,thin] (7.3137,0.0000)--(7.3137,-0.3275);
\draw[red!55,thin] (7.5789,0.0000)--(7.5789,-0.3275);
\draw[red!55,thin] (7.8442,0.0000)--(7.8442,-0.3275);
\draw[red!55,thin] (8.1095,0.0000)--(8.1095,-0.3275);
\draw[red!55,thin] (8.3747,0.0000)--(8.3747,-0.3275);
\draw[red!55,thin] (8.6400,0.0000)--(8.6400,-0.3275);
\node[above,font=\normalsize] at (4.12,0) {$-30$};
\node[right,font=\normalsize] at (8.86,-.48) {$-30$};
\node[below,font=\normalsize] at (5.0123,-0.3275) {$-30$};
\draw[red!16,line width=3pt,line cap=butt] (0.0000,-3.6000)--(0.0000,-3.2725)
  (0.0707,-3.5993)--(0.0638,-3.2482)
  (0.1413,-3.5972)--(0.1266,-3.2229)
  (0.2119,-3.5938)--(0.1885,-3.1965)
  (0.2825,-3.5889)--(0.2494,-3.1691)
  (0.3529,-3.5827)--(0.3093,-3.1406)
  (0.4231,-3.5750)--(0.3682,-3.1113)
  (0.4932,-3.5660)--(0.4261,-3.0810)
  (0.5632,-3.5557)--(0.4830,-3.0498)
  (0.6329,-3.5439)--(0.5389,-3.0178)
  (0.7023,-3.5308)--(0.5937,-2.9850)
  (0.7715,-3.5164)--(0.6475,-2.9514)
  (0.8404,-3.5005)--(0.7003,-2.9170)
  (0.9090,-3.4834)--(0.7520,-2.8820)
  (0.9772,-3.4648)--(0.8027,-2.8463)
  (1.0450,-3.4450)--(0.8524,-2.8100)
  (1.1125,-3.4238)--(0.9010,-2.7730)
  (1.1795,-3.4013)--(0.9486,-2.7355)
  (1.2460,-3.3775)--(0.9952,-2.6975)
  (1.3121,-3.3524)--(1.0407,-2.6589)
  (1.3777,-3.3260)--(1.0852,-2.6199)
  (1.4427,-3.2983)--(1.1287,-2.5804)
  (1.5072,-3.2693)--(1.1712,-2.5406)
  (1.5711,-3.2391)--(1.2127,-2.5003)
  (1.6344,-3.2076)--(1.2533,-2.4596)
  (1.6970,-3.1749)--(1.2928,-2.4187)
  (1.7590,-3.1410)--(1.3314,-2.3774)
  (1.8204,-3.1058)--(1.3690,-2.3358)
  (1.8810,-3.0695)--(1.4058,-2.2940)
  (1.9409,-3.0320)--(1.4415,-2.2519)
  (2.0001,-2.9933)--(1.4764,-2.2096)
  (2.0584,-2.9534)--(1.5104,-2.1671)
  (2.1160,-2.9125)--(1.5435,-2.1245)
  (2.1728,-2.8704)--(1.5758,-2.0816)
  (2.2287,-2.8271)--(1.6071,-2.0387)
  (2.2838,-2.7828)--(1.6377,-1.9956)
  (2.3380,-2.7375)--(1.6675,-1.9523)
  (2.3913,-2.6910)--(1.6964,-1.9090)
  (2.4437,-2.6436)--(1.7246,-1.8656)
  (2.4951,-2.5951)--(1.7520,-1.8222)
  (2.5456,-2.5456)--(1.7787,-1.7787)
  (2.5951,-2.4951)--(1.8046,-1.7351)
  (2.6436,-2.4437)--(1.8298,-1.6915)
  (2.6910,-2.3913)--(1.8543,-1.6478)
  (2.7375,-2.3380)--(1.8782,-1.6041)
  (2.7828,-2.2838)--(1.9014,-1.5604)
  (2.8271,-2.2287)--(1.9239,-1.5167)
  (2.8704,-2.1728)--(1.9459,-1.4730)
  (2.9125,-2.1160)--(1.9672,-1.4292)
  (2.9534,-2.0584)--(1.9879,-1.3855)
  (2.9933,-2.0001)--(2.0080,-1.3417)
  (3.0320,-1.9409)--(2.0276,-1.2979)
  (3.0695,-1.8810)--(2.0466,-1.2542)
  (3.1058,-1.8204)--(2.0651,-1.2104)
  (3.1410,-1.7590)--(2.0830,-1.1666)
  (3.1749,-1.6970)--(2.1005,-1.1227)
  (3.2076,-1.6344)--(2.1174,-1.0789)
  (3.2391,-1.5711)--(2.1339,-1.0350)
  (3.2693,-1.5072)--(2.1499,-0.9911)
  (3.2983,-1.4427)--(2.1654,-0.9472)
  (3.3260,-1.3777)--(2.1805,-0.9032)
  (3.3524,-1.3121)--(2.1951,-0.8592)
  (3.3775,-1.2460)--(2.2093,-0.8151)
  (3.4013,-1.1795)--(2.2231,-0.7709)
  (3.4238,-1.1125)--(2.2364,-0.7267)
  (3.4450,-1.0450)--(2.2493,-0.6823)
  (3.4648,-0.9772)--(2.2618,-0.6379)
  (3.4834,-0.9090)--(2.2739,-0.5934)
  (3.5005,-0.8404)--(2.2856,-0.5487)
  (3.5164,-0.7715)--(2.2969,-0.5039)
  (3.5308,-0.7023)--(2.3077,-0.4590)
  (3.5439,-0.6329)--(2.3182,-0.4140)
  (3.5557,-0.5632)--(2.3283,-0.3688)
  (3.5660,-0.4932)--(2.3379,-0.3234)
  (3.5750,-0.4231)--(2.3471,-0.2778)
  (3.5827,-0.3529)--(2.3560,-0.2320)
  (3.5889,-0.2825)--(2.3644,-0.1861)
  (3.5938,-0.2119)--(2.3724,-0.1399)
  (3.5972,-0.1413)--(2.3799,-0.0935)
  (3.5993,-0.0707)--(2.3870,-0.0469)
  (3.6000,0.0000)--(2.3937,0.0000);
\draw[red,thin] (0.0000,-3.2725)--(0.0638,-3.2482)--(0.1266,-3.2229)--(0.1885,-3.1965)--(0.2494,-3.1691)--(0.3093,-3.1406)--(0.3682,-3.1113)--(0.4261,-3.0810)--(0.4830,-3.0498)--(0.5389,-3.0178)--(0.5937,-2.9850)--(0.6475,-2.9514)--(0.7003,-2.9170)--(0.7520,-2.8820)--(0.8027,-2.8463)--(0.8524,-2.8100)--(0.9010,-2.7730)--(0.9486,-2.7355)--(0.9952,-2.6975)--(1.0407,-2.6589)--(1.0852,-2.6199)--(1.1287,-2.5804)--(1.1712,-2.5406)--(1.2127,-2.5003)--(1.2533,-2.4596)--(1.2928,-2.4187)--(1.3314,-2.3774)--(1.3690,-2.3358)--(1.4058,-2.2940)--(1.4415,-2.2519)--(1.4764,-2.2096)--(1.5104,-2.1671)--(1.5435,-2.1245)--(1.5758,-2.0816)--(1.6071,-2.0387)--(1.6377,-1.9956)--(1.6675,-1.9523)--(1.6964,-1.9090)--(1.7246,-1.8656)--(1.7520,-1.8222)--(1.7787,-1.7787)--(1.8046,-1.7351)--(1.8298,-1.6915)--(1.8543,-1.6478)--(1.8782,-1.6041)--(1.9014,-1.5604)--(1.9239,-1.5167)--(1.9459,-1.4730)--(1.9672,-1.4292)--(1.9879,-1.3855)--(2.0080,-1.3417)--(2.0276,-1.2979)--(2.0466,-1.2542)--(2.0651,-1.2104)--(2.0830,-1.1666)--(2.1005,-1.1227)--(2.1174,-1.0789)--(2.1339,-1.0350)--(2.1499,-0.9911)--(2.1654,-0.9472)--(2.1805,-0.9032)--(2.1951,-0.8592)--(2.2093,-0.8151)--(2.2231,-0.7709)--(2.2364,-0.7267)--(2.2493,-0.6823)--(2.2618,-0.6379)--(2.2739,-0.5934)--(2.2856,-0.5487)--(2.2969,-0.5039)--(2.3077,-0.4590)--(2.3182,-0.4140)--(2.3283,-0.3688)--(2.3379,-0.3234)--(2.3471,-0.2778)--(2.3560,-0.2320)--(2.3644,-0.1861)--(2.3724,-0.1399)--(2.3799,-0.0935)--(2.3870,-0.0469)--(2.3937,0.0000);
\draw[red!55,thin] (0.0000,-3.6000)--(0.0000,-3.2725);
\draw[red!55,thin] (0.2973,-3.5877)--(0.2621,-3.1631);
\draw[red!55,thin] (0.5925,-3.5509)--(0.5067,-3.0364);
\draw[red!55,thin] (0.8837,-3.4898)--(0.7331,-2.8950);
\draw[red!55,thin] (1.1689,-3.4049)--(0.9412,-2.7415);
\draw[red!55,thin] (1.4461,-3.2968)--(1.1310,-2.5784);
\draw[red!55,thin] (1.7134,-3.1661)--(1.3031,-2.4078);
\draw[red!55,thin] (1.9690,-3.0138)--(1.4582,-2.2319);
\draw[red!55,thin] (2.2112,-2.8409)--(1.5973,-2.0522);
\draw[red!55,thin] (2.4382,-2.6486)--(1.7217,-1.8702);
\draw[red!55,thin] (2.6486,-2.4382)--(1.8324,-1.6869);
\draw[red!55,thin] (2.8409,-2.2112)--(1.9309,-1.5029);
\draw[red!55,thin] (3.0138,-1.9690)--(2.0184,-1.3187);
\draw[red!55,thin] (3.1661,-1.7134)--(2.0959,-1.1343);
\draw[red!55,thin] (3.2968,-1.4461)--(2.1646,-0.9495);
\draw[red!55,thin] (3.4049,-1.1689)--(2.2252,-0.7639);
\draw[red!55,thin] (3.4898,-0.8837)--(2.2783,-0.5769);
\draw[red!55,thin] (3.5509,-0.5925)--(2.3241,-0.3878);
\draw[red!55,thin] (3.5877,-0.2973)--(2.3626,-0.1958);
\draw[red!55,thin] (3.6000,0.0000)--(2.3937,0.0000);
\node[left,font=\normalsize] at (0.0000,-3.2725) {$-30$};
\node[below left,font=\normalsize] at (2.3937,0.0000) {$-110.5$};
\node[left,font=\normalsize] at (2.18,-.72) {$-114.5$};
\draw[violet!80!black,very thick] (0.0000,0.0000)--(0.0562,0.0000)--(0.1125,0.0000)--(0.1687,0.0000)--(0.2250,0.0000)--(0.2812,0.0000)--(0.3375,0.0000)--(0.3937,0.0000)--(0.4500,0.0000)--(0.5062,0.0000)--(0.5625,0.0000)--(0.6188,0.0000)--(0.6750,0.0000)--(0.7312,0.0000)--(0.7875,0.0000)--(0.8438,0.0000)--(0.9000,0.0000)--(0.9562,0.0000)--(1.0125,0.0000)--(1.0687,0.0000)--(1.1250,0.0000)--(1.1812,0.0000)--(1.2375,0.0000)--(1.2937,0.0000)--(1.3500,0.0000)--(1.4062,0.0000)--(1.4625,0.0000)--(1.5188,0.0000)--(1.5750,0.0000)--(1.6312,0.0000)--(1.6875,0.0000)--(1.7437,0.0000)--(1.8000,0.0000)--(1.8562,0.0000)--(1.9125,0.0000)--(1.9688,0.0000)--(2.0250,0.0000)--(2.0812,0.0000)--(2.1375,0.0000)--(2.1938,0.0000)--(2.2500,0.0000)--(2.3062,0.0000)--(2.3625,0.0000)--(2.4187,0.0000)--(2.4750,0.0000)--(2.5312,0.0000)--(2.5875,0.0000)--(2.6437,0.0000)--(2.7000,0.0000)--(2.7563,0.0000)--(2.8125,0.0000)--(2.8687,0.0000)--(2.9250,0.0000)--(2.9812,0.0000)--(3.0375,0.0000)--(3.0938,0.0000)--(3.1500,0.0000)--(3.2062,0.0000)--(3.2625,0.0000)--(3.3188,0.0000)--(3.3750,0.0000)--(3.4312,0.0000)--(3.4875,0.0000)--(3.5437,0.0000)--(3.6000,0.0000);
\draw[violet!80!black,very thick] (3.6000,0.0000)--(3.6787,0.0000)--(3.7575,0.0000)--(3.8362,0.0000)--(3.9150,0.0000)--(3.9937,0.0000)--(4.0725,0.0000)--(4.1513,0.0000)--(4.2300,0.0000)--(4.3087,0.0000)--(4.3875,0.0000)--(4.4662,0.0000)--(4.5450,0.0000)--(4.6238,0.0000)--(4.7025,0.0000)--(4.7812,0.0000)--(4.8600,0.0000)--(4.9387,0.0000)--(5.0175,0.0000)--(5.0962,0.0000)--(5.1750,0.0000)--(5.2538,0.0000)--(5.3325,0.0000)--(5.4112,0.0000)--(5.4900,0.0000)--(5.5687,0.0000)--(5.6475,0.0000)--(5.7262,0.0000)--(5.8050,0.0000)--(5.8838,0.0000)--(5.9625,0.0000)--(6.0412,0.0000)--(6.1200,0.0000)--(6.1987,0.0000)--(6.2775,0.0000)--(6.3563,0.0000)--(6.4350,0.0000)--(6.5137,0.0000)--(6.5925,0.0000)--(6.6712,0.0000)--(6.7500,0.0000)--(6.8287,0.0000)--(6.9075,0.0000)--(6.9863,0.0000)--(7.0650,0.0000)--(7.1437,0.0000)--(7.2225,0.0000)--(7.3012,0.0000)--(7.3800,0.0000)--(7.4587,0.0000)--(7.5375,0.0000)--(7.6162,0.0000)--(7.6950,0.0000)--(7.7737,0.0000)--(7.8525,0.0000)--(7.9312,0.0000)--(8.0100,0.0000)--(8.0887,0.0000)--(8.1675,0.0000)--(8.2462,0.0000)--(8.3250,0.0000)--(8.4038,0.0000)--(8.4825,0.0000)--(8.5612,0.0000)--(8.6400,0.0000);
\draw[violet!80!black,very thick] (0.0000,-3.6000)--(0.0883,-3.5989)--(0.1766,-3.5957)--(0.2648,-3.5902)--(0.3529,-3.5827)--(0.4407,-3.5729)--(0.5282,-3.5610)--(0.6155,-3.5470)--(0.7023,-3.5308)--(0.7888,-3.5125)--(0.8747,-3.4921)--(0.9602,-3.4696)--(1.0450,-3.4450)--(1.1293,-3.4183)--(1.2128,-3.3896)--(1.2956,-3.3588)--(1.3777,-3.3260)--(1.4589,-3.2912)--(1.5392,-3.2544)--(1.6186,-3.2156)--(1.6970,-3.1749)--(1.7744,-3.1323)--(1.8508,-3.0878)--(1.9260,-3.0415)--(2.0001,-2.9933)--(2.0729,-2.9433)--(2.1445,-2.8915)--(2.2148,-2.8380)--(2.2838,-2.7828)--(2.3514,-2.7260)--(2.4176,-2.6674)--(2.4823,-2.6073)--(2.5456,-2.5456)--(2.6073,-2.4823)--(2.6674,-2.4176)--(2.7260,-2.3514)--(2.7828,-2.2838)--(2.8380,-2.2148)--(2.8915,-2.1445)--(2.9433,-2.0729)--(2.9933,-2.0001)--(3.0415,-1.9260)--(3.0878,-1.8508)--(3.1323,-1.7744)--(3.1749,-1.6970)--(3.2156,-1.6186)--(3.2544,-1.5392)--(3.2912,-1.4589)--(3.3260,-1.3777)--(3.3588,-1.2956)--(3.3896,-1.2128)--(3.4183,-1.1293)--(3.4450,-1.0450)--(3.4696,-0.9602)--(3.4921,-0.8747)--(3.5125,-0.7888)--(3.5308,-0.7023)--(3.5470,-0.6155)--(3.5610,-0.5282)--(3.5729,-0.4407)--(3.5827,-0.3529)--(3.5902,-0.2648)--(3.5957,-0.1766)--(3.5989,-0.0883)--(3.6000,0.0000);
\draw[black] (0.0000,-3.6000)--(-0.1600,-3.8600)--(0.1600,-3.8600)--(0.0000,-3.6000);
\draw (-0.2800,-3.8600)--(0.2800,-3.8600);
\draw[black] (8.6400,0.0000)--(8.4800,-0.2600)--(8.8000,-0.2600)--(8.6400,0.0000);
\draw (8.5500,-0.3300) circle (.055);
\draw (8.7300,-0.3300) circle (.055);
\draw (8.3600,-0.4000)--(8.9200,-0.4000);
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.1.3 — Diagrama de fuerza normal.</figcaption>

</figure>

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[blue!16,line width=3pt,line cap=butt] (0.0000,0.0000)--(0.0000,-0.2262)
  (0.0450,0.0000)--(0.0450,-0.2354)
  (0.0900,0.0000)--(0.0900,-0.2446)
  (0.1350,0.0000)--(0.1350,-0.2538)
  (0.1800,0.0000)--(0.1800,-0.2630)
  (0.2250,0.0000)--(0.2250,-0.2722)
  (0.2700,0.0000)--(0.2700,-0.2814)
  (0.3150,0.0000)--(0.3150,-0.2906)
  (0.3600,0.0000)--(0.3600,-0.2998)
  (0.4050,0.0000)--(0.4050,-0.3090)
  (0.4500,0.0000)--(0.4500,-0.3182)
  (0.4950,0.0000)--(0.4950,-0.3273)
  (0.5400,0.0000)--(0.5400,-0.3365)
  (0.5850,0.0000)--(0.5850,-0.3457)
  (0.6300,0.0000)--(0.6300,-0.3549)
  (0.6750,0.0000)--(0.6750,-0.3641)
  (0.7200,0.0000)--(0.7200,-0.3733)
  (0.7650,0.0000)--(0.7650,-0.3825)
  (0.8100,0.0000)--(0.8100,-0.3917)
  (0.8550,0.0000)--(0.8550,-0.4009)
  (0.9000,0.0000)--(0.9000,-0.4101)
  (0.9450,0.0000)--(0.9450,-0.4193)
  (0.9900,0.0000)--(0.9900,-0.4285)
  (1.0350,0.0000)--(1.0350,-0.4376)
  (1.0800,0.0000)--(1.0800,-0.4468)
  (1.1250,0.0000)--(1.1250,-0.4560)
  (1.1700,0.0000)--(1.1700,-0.4652)
  (1.2150,0.0000)--(1.2150,-0.4744)
  (1.2600,0.0000)--(1.2600,-0.4836)
  (1.3050,0.0000)--(1.3050,-0.4928)
  (1.3500,0.0000)--(1.3500,-0.5020)
  (1.3950,0.0000)--(1.3950,-0.5112)
  (1.4400,0.0000)--(1.4400,-0.5204)
  (1.4850,0.0000)--(1.4850,-0.5296)
  (1.5300,0.0000)--(1.5300,-0.5387)
  (1.5750,0.0000)--(1.5750,-0.5479)
  (1.6200,0.0000)--(1.6200,-0.5571)
  (1.6650,0.0000)--(1.6650,-0.5663)
  (1.7100,0.0000)--(1.7100,-0.5755)
  (1.7550,0.0000)--(1.7550,-0.5847)
  (1.8000,0.0000)--(1.8000,-0.5939)
  (1.8450,0.0000)--(1.8450,-0.6031)
  (1.8900,0.0000)--(1.8900,-0.6123)
  (1.9350,0.0000)--(1.9350,-0.6215)
  (1.9800,0.0000)--(1.9800,-0.6307)
  (2.0250,0.0000)--(2.0250,-0.6398)
  (2.0700,0.0000)--(2.0700,-0.6490)
  (2.1150,0.0000)--(2.1150,-0.6582)
  (2.1600,0.0000)--(2.1600,-0.6674)
  (2.2050,0.0000)--(2.2050,-0.6766)
  (2.2500,0.0000)--(2.2500,-0.6858)
  (2.2950,0.0000)--(2.2950,-0.6950)
  (2.3400,0.0000)--(2.3400,-0.7042)
  (2.3850,0.0000)--(2.3850,-0.7134)
  (2.4300,0.0000)--(2.4300,-0.7226)
  (2.4750,0.0000)--(2.4750,-0.7318)
  (2.5200,0.0000)--(2.5200,-0.7410)
  (2.5650,0.0000)--(2.5650,-0.7501)
  (2.6100,0.0000)--(2.6100,-0.7593)
  (2.6550,0.0000)--(2.6550,-0.7685)
  (2.7000,0.0000)--(2.7000,-0.7777)
  (2.7450,0.0000)--(2.7450,-0.7869)
  (2.7900,0.0000)--(2.7900,-0.7961)
  (2.8350,0.0000)--(2.8350,-0.8053)
  (2.8800,0.0000)--(2.8800,-0.8145)
  (2.9250,0.0000)--(2.9250,-0.8237)
  (2.9700,0.0000)--(2.9700,-0.8329)
  (3.0150,0.0000)--(3.0150,-0.8421)
  (3.0600,0.0000)--(3.0600,-0.8512)
  (3.1050,0.0000)--(3.1050,-0.8604)
  (3.1500,0.0000)--(3.1500,-0.8696)
  (3.1950,0.0000)--(3.1950,-0.8788)
  (3.2400,0.0000)--(3.2400,-0.8880)
  (3.2850,0.0000)--(3.2850,-0.8972)
  (3.3300,0.0000)--(3.3300,-0.9064)
  (3.3750,0.0000)--(3.3750,-0.9156)
  (3.4200,0.0000)--(3.4200,-0.9248)
  (3.4650,0.0000)--(3.4650,-0.9340)
  (3.5100,0.0000)--(3.5100,-0.9432)
  (3.5550,0.0000)--(3.5550,-0.9523)
  (3.6000,0.0000)--(3.6000,-0.9615);
\draw[blue,thin] (0.0000,-0.2262)--(0.0450,-0.2354)--(0.0900,-0.2446)--(0.1350,-0.2538)--(0.1800,-0.2630)--(0.2250,-0.2722)--(0.2700,-0.2814)--(0.3150,-0.2906)--(0.3600,-0.2998)--(0.4050,-0.3090)--(0.4500,-0.3182)--(0.4950,-0.3273)--(0.5400,-0.3365)--(0.5850,-0.3457)--(0.6300,-0.3549)--(0.6750,-0.3641)--(0.7200,-0.3733)--(0.7650,-0.3825)--(0.8100,-0.3917)--(0.8550,-0.4009)--(0.9000,-0.4101)--(0.9450,-0.4193)--(0.9900,-0.4285)--(1.0350,-0.4376)--(1.0800,-0.4468)--(1.1250,-0.4560)--(1.1700,-0.4652)--(1.2150,-0.4744)--(1.2600,-0.4836)--(1.3050,-0.4928)--(1.3500,-0.5020)--(1.3950,-0.5112)--(1.4400,-0.5204)--(1.4850,-0.5296)--(1.5300,-0.5387)--(1.5750,-0.5479)--(1.6200,-0.5571)--(1.6650,-0.5663)--(1.7100,-0.5755)--(1.7550,-0.5847)--(1.8000,-0.5939)--(1.8450,-0.6031)--(1.8900,-0.6123)--(1.9350,-0.6215)--(1.9800,-0.6307)--(2.0250,-0.6398)--(2.0700,-0.6490)--(2.1150,-0.6582)--(2.1600,-0.6674)--(2.2050,-0.6766)--(2.2500,-0.6858)--(2.2950,-0.6950)--(2.3400,-0.7042)--(2.3850,-0.7134)--(2.4300,-0.7226)--(2.4750,-0.7318)--(2.5200,-0.7410)--(2.5650,-0.7501)--(2.6100,-0.7593)--(2.6550,-0.7685)--(2.7000,-0.7777)--(2.7450,-0.7869)--(2.7900,-0.7961)--(2.8350,-0.8053)--(2.8800,-0.8145)--(2.9250,-0.8237)--(2.9700,-0.8329)--(3.0150,-0.8421)--(3.0600,-0.8512)--(3.1050,-0.8604)--(3.1500,-0.8696)--(3.1950,-0.8788)--(3.2400,-0.8880)--(3.2850,-0.8972)--(3.3300,-0.9064)--(3.3750,-0.9156)--(3.4200,-0.9248)--(3.4650,-0.9340)--(3.5100,-0.9432)--(3.5550,-0.9523)--(3.6000,-0.9615);
\draw[blue!55,thin] (0.0000,0.0000)--(0.0000,-0.2262);
\draw[blue!55,thin] (0.1895,0.0000)--(0.1895,-0.2649);
\draw[blue!55,thin] (0.3789,0.0000)--(0.3789,-0.3036);
\draw[blue!55,thin] (0.5684,0.0000)--(0.5684,-0.3423);
\draw[blue!55,thin] (0.7579,0.0000)--(0.7579,-0.3810);
\draw[blue!55,thin] (0.9474,0.0000)--(0.9474,-0.4197);
\draw[blue!55,thin] (1.1368,0.0000)--(1.1368,-0.4584);
\draw[blue!55,thin] (1.3263,0.0000)--(1.3263,-0.4971);
\draw[blue!55,thin] (1.5158,0.0000)--(1.5158,-0.5358);
\draw[blue!55,thin] (1.7053,0.0000)--(1.7053,-0.5745);
\draw[blue!55,thin] (1.8947,0.0000)--(1.8947,-0.6132);
\draw[blue!55,thin] (2.0842,0.0000)--(2.0842,-0.6519);
\draw[blue!55,thin] (2.2737,0.0000)--(2.2737,-0.6906);
\draw[blue!55,thin] (2.4632,0.0000)--(2.4632,-0.7293);
\draw[blue!55,thin] (2.6526,0.0000)--(2.6526,-0.7680);
\draw[blue!55,thin] (2.8421,0.0000)--(2.8421,-0.8067);
\draw[blue!55,thin] (3.0316,0.0000)--(3.0316,-0.8454);
\draw[blue!55,thin] (3.2211,0.0000)--(3.2211,-0.8841);
\draw[blue!55,thin] (3.4105,0.0000)--(3.4105,-0.9228);
\draw[blue!55,thin] (3.6000,0.0000)--(3.6000,-0.9615);
\node[left,font=\normalsize] at (0.0000,-0.2262) {$-20$};
\node[below,font=\normalsize] at (2.96,-.92) {$-85$};
\draw[blue!16,line width=3pt,line cap=butt] (3.6000,0.0000)--(3.6000,0.2885)
  (3.6630,0.0000)--(3.6630,0.2756)
  (3.7260,0.0000)--(3.7260,0.2627)
  (3.7890,0.0000)--(3.7890,0.2499)
  (3.8520,0.0000)--(3.8520,0.2370)
  (3.9150,0.0000)--(3.9150,0.2241)
  (3.9780,0.0000)--(3.9780,0.2113)
  (4.0410,0.0000)--(4.0410,0.1984)
  (4.1040,0.0000)--(4.1040,0.1855)
  (4.1670,0.0000)--(4.1670,0.1727)
  (4.2300,0.0000)--(4.2300,0.1598)
  (4.2930,0.0000)--(4.2930,0.1469)
  (4.3560,0.0000)--(4.3560,0.1340)
  (4.4190,0.0000)--(4.4190,0.1212)
  (4.4820,0.0000)--(4.4820,0.1083)
  (4.5450,0.0000)--(4.5450,0.0954)
  (4.6080,0.0000)--(4.6080,0.0826)
  (4.6710,0.0000)--(4.6710,0.0697)
  (4.7340,0.0000)--(4.7340,0.0568)
  (4.7970,0.0000)--(4.7970,0.0440)
  (4.8600,0.0000)--(4.8600,0.0311)
  (4.9230,0.0000)--(4.9230,0.0182)
  (4.9860,0.0000)--(4.9860,0.0054)
  (5.0490,0.0000)--(5.0490,-0.0075)
  (5.1120,0.0000)--(5.1120,-0.0204)
  (5.1750,0.0000)--(5.1750,-0.0332)
  (5.2380,0.0000)--(5.2380,-0.0461)
  (5.3010,0.0000)--(5.3010,-0.0590)
  (5.3640,0.0000)--(5.3640,-0.0718)
  (5.4270,0.0000)--(5.4270,-0.0847)
  (5.4900,0.0000)--(5.4900,-0.0976)
  (5.5530,0.0000)--(5.5530,-0.1104)
  (5.6160,0.0000)--(5.6160,-0.1233)
  (5.6790,0.0000)--(5.6790,-0.1362)
  (5.7420,0.0000)--(5.7420,-0.1490)
  (5.8050,0.0000)--(5.8050,-0.1619)
  (5.8680,0.0000)--(5.8680,-0.1748)
  (5.9310,0.0000)--(5.9310,-0.1876)
  (5.9940,0.0000)--(5.9940,-0.2005)
  (6.0570,0.0000)--(6.0570,-0.2134)
  (6.1200,0.0000)--(6.1200,-0.2262)
  (6.1830,0.0000)--(6.1830,-0.2391)
  (6.2460,0.0000)--(6.2460,-0.2520)
  (6.3090,0.0000)--(6.3090,-0.2648)
  (6.3720,0.0000)--(6.3720,-0.2777)
  (6.4350,0.0000)--(6.4350,-0.2906)
  (6.4980,0.0000)--(6.4980,-0.3035)
  (6.5610,0.0000)--(6.5610,-0.3163)
  (6.6240,0.0000)--(6.6240,-0.3292)
  (6.6870,0.0000)--(6.6870,-0.3421)
  (6.7500,0.0000)--(6.7500,-0.3549)
  (6.8130,0.0000)--(6.8130,-0.3678)
  (6.8760,0.0000)--(6.8760,-0.3807)
  (6.9390,0.0000)--(6.9390,-0.3935)
  (7.0020,0.0000)--(7.0020,-0.4064)
  (7.0650,0.0000)--(7.0650,-0.4193)
  (7.1280,0.0000)--(7.1280,-0.4321)
  (7.1910,0.0000)--(7.1910,-0.4450)
  (7.2540,0.0000)--(7.2540,-0.4579)
  (7.3170,0.0000)--(7.3170,-0.4707)
  (7.3800,0.0000)--(7.3800,-0.4836)
  (7.4430,0.0000)--(7.4430,-0.4965)
  (7.5060,0.0000)--(7.5060,-0.5093)
  (7.5690,0.0000)--(7.5690,-0.5222)
  (7.6320,0.0000)--(7.6320,-0.5351)
  (7.6950,0.0000)--(7.6950,-0.5479)
  (7.7580,0.0000)--(7.7580,-0.5608)
  (7.8210,0.0000)--(7.8210,-0.5737)
  (7.8840,0.0000)--(7.8840,-0.5865)
  (7.9470,0.0000)--(7.9470,-0.5994)
  (8.0100,0.0000)--(8.0100,-0.6123)
  (8.0730,0.0000)--(8.0730,-0.6251)
  (8.1360,0.0000)--(8.1360,-0.6380)
  (8.1990,0.0000)--(8.1990,-0.6509)
  (8.2620,0.0000)--(8.2620,-0.6637)
  (8.3250,0.0000)--(8.3250,-0.6766)
  (8.3880,0.0000)--(8.3880,-0.6895)
  (8.4510,0.0000)--(8.4510,-0.7023)
  (8.5140,0.0000)--(8.5140,-0.7152)
  (8.5770,0.0000)--(8.5770,-0.7281)
  (8.6400,0.0000)--(8.6400,-0.7410);
\draw[blue,thin] (3.6000,0.2885)--(3.6630,0.2756)--(3.7260,0.2627)--(3.7890,0.2499)--(3.8520,0.2370)--(3.9150,0.2241)--(3.9780,0.2113)--(4.0410,0.1984)--(4.1040,0.1855)--(4.1670,0.1727)--(4.2300,0.1598)--(4.2930,0.1469)--(4.3560,0.1340)--(4.4190,0.1212)--(4.4820,0.1083)--(4.5450,0.0954)--(4.6080,0.0826)--(4.6710,0.0697)--(4.7340,0.0568)--(4.7970,0.0440)--(4.8600,0.0311)--(4.9230,0.0182)--(4.9860,0.0054)--(5.0490,-0.0075)--(5.1120,-0.0204)--(5.1750,-0.0332)--(5.2380,-0.0461)--(5.3010,-0.0590)--(5.3640,-0.0718)--(5.4270,-0.0847)--(5.4900,-0.0976)--(5.5530,-0.1104)--(5.6160,-0.1233)--(5.6790,-0.1362)--(5.7420,-0.1490)--(5.8050,-0.1619)--(5.8680,-0.1748)--(5.9310,-0.1876)--(5.9940,-0.2005)--(6.0570,-0.2134)--(6.1200,-0.2262)--(6.1830,-0.2391)--(6.2460,-0.2520)--(6.3090,-0.2648)--(6.3720,-0.2777)--(6.4350,-0.2906)--(6.4980,-0.3035)--(6.5610,-0.3163)--(6.6240,-0.3292)--(6.6870,-0.3421)--(6.7500,-0.3549)--(6.8130,-0.3678)--(6.8760,-0.3807)--(6.9390,-0.3935)--(7.0020,-0.4064)--(7.0650,-0.4193)--(7.1280,-0.4321)--(7.1910,-0.4450)--(7.2540,-0.4579)--(7.3170,-0.4707)--(7.3800,-0.4836)--(7.4430,-0.4965)--(7.5060,-0.5093)--(7.5690,-0.5222)--(7.6320,-0.5351)--(7.6950,-0.5479)--(7.7580,-0.5608)--(7.8210,-0.5737)--(7.8840,-0.5865)--(7.9470,-0.5994)--(8.0100,-0.6123)--(8.0730,-0.6251)--(8.1360,-0.6380)--(8.1990,-0.6509)--(8.2620,-0.6637)--(8.3250,-0.6766)--(8.3880,-0.6895)--(8.4510,-0.7023)--(8.5140,-0.7152)--(8.5770,-0.7281)--(8.6400,-0.7410);
\draw[blue!55,thin] (3.6000,0.0000)--(3.6000,0.2885);
\draw[blue!55,thin] (3.8653,0.0000)--(3.8653,0.2343);
\draw[blue!55,thin] (4.1305,0.0000)--(4.1305,0.1801);
\draw[blue!55,thin] (4.3958,0.0000)--(4.3958,0.1259);
\draw[blue!55,thin] (4.6611,0.0000)--(4.6611,0.0717);
\draw[blue!55,thin] (4.9263,0.0000)--(4.9263,0.0176);
\draw[blue!55,thin] (5.1916,0.0000)--(5.1916,-0.0366);
\draw[blue!55,thin] (5.4568,0.0000)--(5.4568,-0.0908);
\draw[blue!55,thin] (5.7221,0.0000)--(5.7221,-0.1450);
\draw[blue!55,thin] (5.9874,0.0000)--(5.9874,-0.1992);
\draw[blue!55,thin] (6.2526,0.0000)--(6.2526,-0.2533);
\draw[blue!55,thin] (6.5179,0.0000)--(6.5179,-0.3075);
\draw[blue!55,thin] (6.7832,0.0000)--(6.7832,-0.3617);
\draw[blue!55,thin] (7.0484,0.0000)--(7.0484,-0.4159);
\draw[blue!55,thin] (7.3137,0.0000)--(7.3137,-0.4701);
\draw[blue!55,thin] (7.5789,0.0000)--(7.5789,-0.5242);
\draw[blue!55,thin] (7.8442,0.0000)--(7.8442,-0.5784);
\draw[blue!55,thin] (8.1095,0.0000)--(8.1095,-0.6326);
\draw[blue!55,thin] (8.3747,0.0000)--(8.3747,-0.6868);
\draw[blue!55,thin] (8.6400,0.0000)--(8.6400,-0.7410);
\node[above right,font=\normalsize] at (3.6000,0.2885) {$+25.5$};
\node[right,font=\normalsize] at (8.6400,-0.7410) {$-65.5$};
\node[below,font=\normalsize] at (5.0123,0.0000) {$0$};
\draw[blue!16,line width=3pt,line cap=butt] (0.0000,-3.6000)--(0.0000,-4.8500)
  (0.0707,-3.5993)--(0.0951,-4.8422)
  (0.1413,-3.5972)--(0.1898,-4.8320)
  (0.2119,-3.5938)--(0.2842,-4.8195)
  (0.2825,-3.5889)--(0.3781,-4.8047)
  (0.3529,-3.5827)--(0.4715,-4.7876)
  (0.4231,-3.5750)--(0.5643,-4.7682)
  (0.4932,-3.5660)--(0.6565,-4.7465)
  (0.5632,-3.5557)--(0.7480,-4.7227)
  (0.6329,-3.5439)--(0.8387,-4.6966)
  (0.7023,-3.5308)--(0.9286,-4.6683)
  (0.7715,-3.5164)--(1.0176,-4.6379)
  (0.8404,-3.5005)--(1.1057,-4.6054)
  (0.9090,-3.4834)--(1.1927,-4.5708)
  (0.9772,-3.4648)--(1.2787,-4.5341)
  (1.0450,-3.4450)--(1.3637,-4.4954)
  (1.1125,-3.4238)--(1.4474,-4.4547)
  (1.1795,-3.4013)--(1.5300,-4.4121)
  (1.2460,-3.3775)--(1.6113,-4.3675)
  (1.3121,-3.3524)--(1.6913,-4.3211)
  (1.3777,-3.3260)--(1.7699,-4.2729)
  (1.4427,-3.2983)--(1.8471,-4.2229)
  (1.5072,-3.2693)--(1.9229,-4.1712)
  (1.5711,-3.2391)--(1.9973,-4.1178)
  (1.6344,-3.2076)--(2.0701,-4.0627)
  (1.6970,-3.1749)--(2.1413,-4.0061)
  (1.7590,-3.1410)--(2.2109,-3.9479)
  (1.8204,-3.1058)--(2.2789,-3.8882)
  (1.8810,-3.0695)--(2.3452,-3.8271)
  (1.9409,-3.0320)--(2.4098,-3.7645)
  (2.0001,-2.9933)--(2.4727,-3.7007)
  (2.0584,-2.9534)--(2.5339,-3.6356)
  (2.1160,-2.9125)--(2.5932,-3.5692)
  (2.1728,-2.8704)--(2.6507,-3.5017)
  (2.2287,-2.8271)--(2.7064,-3.4330)
  (2.2838,-2.7828)--(2.7602,-3.3633)
  (2.3380,-2.7375)--(2.8122,-3.2926)
  (2.3913,-2.6910)--(2.8622,-3.2210)
  (2.4437,-2.6436)--(2.9104,-3.1484)
  (2.4951,-2.5951)--(2.9566,-3.0751)
  (2.5456,-2.5456)--(3.0009,-3.0009)
  (2.5951,-2.4951)--(3.0432,-2.9260)
  (2.6436,-2.4437)--(3.0836,-2.8505)
  (2.6910,-2.3913)--(3.1221,-2.7743)
  (2.7375,-2.3380)--(3.1585,-2.6976)
  (2.7828,-2.2838)--(3.1930,-2.6205)
  (2.8271,-2.2287)--(3.2256,-2.5428)
  (2.8704,-2.1728)--(3.2561,-2.4648)
  (2.9125,-2.1160)--(3.2848,-2.3865)
  (2.9534,-2.0584)--(3.3114,-2.3079)
  (2.9933,-2.0001)--(3.3361,-2.2291)
  (3.0320,-1.9409)--(3.3588,-2.1501)
  (3.0695,-1.8810)--(3.3797,-2.0711)
  (3.1058,-1.8204)--(3.3986,-1.9919)
  (3.1410,-1.7590)--(3.4155,-1.9128)
  (3.1749,-1.6970)--(3.4306,-1.8337)
  (3.2076,-1.6344)--(3.4438,-1.7547)
  (3.2391,-1.5711)--(3.4552,-1.6759)
  (3.2693,-1.5072)--(3.4647,-1.5972)
  (3.2983,-1.4427)--(3.4724,-1.5188)
  (3.3260,-1.3777)--(3.4782,-1.4407)
  (3.3524,-1.3121)--(3.4823,-1.3630)
  (3.3775,-1.2460)--(3.4847,-1.2856)
  (3.4013,-1.1795)--(3.4853,-1.2086)
  (3.4238,-1.1125)--(3.4842,-1.1321)
  (3.4450,-1.0450)--(3.4814,-1.0561)
  (3.4648,-0.9772)--(3.4770,-0.9806)
  (3.4834,-0.9090)--(3.4710,-0.9057)
  (3.5005,-0.8404)--(3.4634,-0.8315)
  (3.5164,-0.7715)--(3.4542,-0.7579)
  (3.5308,-0.7023)--(3.4436,-0.6850)
  (3.5439,-0.6329)--(3.4314,-0.6128)
  (3.5557,-0.5632)--(3.4178,-0.5413)
  (3.5660,-0.4932)--(3.4027,-0.4707)
  (3.5750,-0.4231)--(3.3863,-0.4008)
  (3.5827,-0.3529)--(3.3685,-0.3318)
  (3.5889,-0.2825)--(3.3494,-0.2636)
  (3.5938,-0.2119)--(3.3290,-0.1963)
  (3.5972,-0.1413)--(3.3074,-0.1299)
  (3.5993,-0.0707)--(3.2846,-0.0645)
  (3.6000,0.0000)--(3.2606,0.0000);
\draw[blue,thin] (0.0000,-4.8500)--(0.0951,-4.8422)--(0.1898,-4.8320)--(0.2842,-4.8195)--(0.3781,-4.8047)--(0.4715,-4.7876)--(0.5643,-4.7682)--(0.6565,-4.7465)--(0.7480,-4.7227)--(0.8387,-4.6966)--(0.9286,-4.6683)--(1.0176,-4.6379)--(1.1057,-4.6054)--(1.1927,-4.5708)--(1.2787,-4.5341)--(1.3637,-4.4954)--(1.4474,-4.4547)--(1.5300,-4.4121)--(1.6113,-4.3675)--(1.6913,-4.3211)--(1.7699,-4.2729)--(1.8471,-4.2229)--(1.9229,-4.1712)--(1.9973,-4.1178)--(2.0701,-4.0627)--(2.1413,-4.0061)--(2.2109,-3.9479)--(2.2789,-3.8882)--(2.3452,-3.8271)--(2.4098,-3.7645)--(2.4727,-3.7007)--(2.5339,-3.6356)--(2.5932,-3.5692)--(2.6507,-3.5017)--(2.7064,-3.4330)--(2.7602,-3.3633)--(2.8122,-3.2926)--(2.8622,-3.2210)--(2.9104,-3.1484)--(2.9566,-3.0751)--(3.0009,-3.0009)--(3.0432,-2.9260)--(3.0836,-2.8505)--(3.1221,-2.7743)--(3.1585,-2.6976)--(3.1930,-2.6205)--(3.2256,-2.5428)--(3.2561,-2.4648)--(3.2848,-2.3865)--(3.3114,-2.3079)--(3.3361,-2.2291)--(3.3588,-2.1501)--(3.3797,-2.0711)--(3.3986,-1.9919)--(3.4155,-1.9128)--(3.4306,-1.8337)--(3.4438,-1.7547)--(3.4552,-1.6759)--(3.4647,-1.5972)--(3.4724,-1.5188)--(3.4782,-1.4407)--(3.4823,-1.3630)--(3.4847,-1.2856)--(3.4853,-1.2086)--(3.4842,-1.1321)--(3.4814,-1.0561)--(3.4770,-0.9806)--(3.4710,-0.9057)--(3.4634,-0.8315)--(3.4542,-0.7579)--(3.4436,-0.6850)--(3.4314,-0.6128)--(3.4178,-0.5413)--(3.4027,-0.4707)--(3.3863,-0.4008)--(3.3685,-0.3318)--(3.3494,-0.2636)--(3.3290,-0.1963)--(3.3074,-0.1299)--(3.2846,-0.0645)--(3.2606,0.0000);
\draw[blue!55,thin] (0.0000,-3.6000)--(0.0000,-4.8500);
\draw[blue!55,thin] (0.2973,-3.5877)--(0.3978,-4.8013);
\draw[blue!55,thin] (0.5925,-3.5509)--(0.7863,-4.7119);
\draw[blue!55,thin] (0.8837,-3.4898)--(1.1608,-4.5838);
\draw[blue!55,thin] (1.1689,-3.4049)--(1.5170,-4.4189);
\draw[blue!55,thin] (1.4461,-3.2968)--(1.8512,-4.2202);
\draw[blue!55,thin] (1.7134,-3.1661)--(2.1598,-3.9909);
\draw[blue!55,thin] (1.9690,-3.0138)--(2.4398,-3.7345);
\draw[blue!55,thin] (2.2112,-2.8409)--(2.6890,-3.4548);
\draw[blue!55,thin] (2.4382,-2.6486)--(2.9054,-3.1561);
\draw[blue!55,thin] (2.6486,-2.4382)--(3.0878,-2.8425);
\draw[blue!55,thin] (2.8409,-2.2112)--(3.2354,-2.5182);
\draw[blue!55,thin] (3.0138,-1.9690)--(3.3483,-2.1876);
\draw[blue!55,thin] (3.1661,-1.7134)--(3.4268,-1.8545);
\draw[blue!55,thin] (3.2968,-1.4461)--(3.4720,-1.5230);
\draw[blue!55,thin] (3.4049,-1.1689)--(3.4852,-1.1965);
\draw[blue!55,thin] (3.4898,-0.8837)--(3.4684,-0.8783);
\draw[blue!55,thin] (3.5509,-0.5925)--(3.4237,-0.5713);
\draw[blue!55,thin] (3.5877,-0.2973)--(3.3535,-0.2779);
\draw[blue!55,thin] (3.6000,0.0000)--(3.2606,0.0000);
\node[left,font=\normalsize] at (0.0000,-4.8500) {$+110.5$};
\node[above,font=\normalsize] at (3.18,0) {$-30$};
\node[right,font=\normalsize] at (3.68,-.97) {$0$};
\draw[violet!80!black,very thick] (0.0000,0.0000)--(0.0562,0.0000)--(0.1125,0.0000)--(0.1687,0.0000)--(0.2250,0.0000)--(0.2812,0.0000)--(0.3375,0.0000)--(0.3937,0.0000)--(0.4500,0.0000)--(0.5062,0.0000)--(0.5625,0.0000)--(0.6188,0.0000)--(0.6750,0.0000)--(0.7312,0.0000)--(0.7875,0.0000)--(0.8438,0.0000)--(0.9000,0.0000)--(0.9562,0.0000)--(1.0125,0.0000)--(1.0687,0.0000)--(1.1250,0.0000)--(1.1812,0.0000)--(1.2375,0.0000)--(1.2937,0.0000)--(1.3500,0.0000)--(1.4062,0.0000)--(1.4625,0.0000)--(1.5188,0.0000)--(1.5750,0.0000)--(1.6312,0.0000)--(1.6875,0.0000)--(1.7437,0.0000)--(1.8000,0.0000)--(1.8562,0.0000)--(1.9125,0.0000)--(1.9688,0.0000)--(2.0250,0.0000)--(2.0812,0.0000)--(2.1375,0.0000)--(2.1938,0.0000)--(2.2500,0.0000)--(2.3062,0.0000)--(2.3625,0.0000)--(2.4187,0.0000)--(2.4750,0.0000)--(2.5312,0.0000)--(2.5875,0.0000)--(2.6437,0.0000)--(2.7000,0.0000)--(2.7563,0.0000)--(2.8125,0.0000)--(2.8687,0.0000)--(2.9250,0.0000)--(2.9812,0.0000)--(3.0375,0.0000)--(3.0938,0.0000)--(3.1500,0.0000)--(3.2062,0.0000)--(3.2625,0.0000)--(3.3188,0.0000)--(3.3750,0.0000)--(3.4312,0.0000)--(3.4875,0.0000)--(3.5437,0.0000)--(3.6000,0.0000);
\draw[violet!80!black,very thick] (3.6000,0.0000)--(3.6787,0.0000)--(3.7575,0.0000)--(3.8362,0.0000)--(3.9150,0.0000)--(3.9937,0.0000)--(4.0725,0.0000)--(4.1513,0.0000)--(4.2300,0.0000)--(4.3087,0.0000)--(4.3875,0.0000)--(4.4662,0.0000)--(4.5450,0.0000)--(4.6238,0.0000)--(4.7025,0.0000)--(4.7812,0.0000)--(4.8600,0.0000)--(4.9387,0.0000)--(5.0175,0.0000)--(5.0962,0.0000)--(5.1750,0.0000)--(5.2538,0.0000)--(5.3325,0.0000)--(5.4112,0.0000)--(5.4900,0.0000)--(5.5687,0.0000)--(5.6475,0.0000)--(5.7262,0.0000)--(5.8050,0.0000)--(5.8838,0.0000)--(5.9625,0.0000)--(6.0412,0.0000)--(6.1200,0.0000)--(6.1987,0.0000)--(6.2775,0.0000)--(6.3563,0.0000)--(6.4350,0.0000)--(6.5137,0.0000)--(6.5925,0.0000)--(6.6712,0.0000)--(6.7500,0.0000)--(6.8287,0.0000)--(6.9075,0.0000)--(6.9863,0.0000)--(7.0650,0.0000)--(7.1437,0.0000)--(7.2225,0.0000)--(7.3012,0.0000)--(7.3800,0.0000)--(7.4587,0.0000)--(7.5375,0.0000)--(7.6162,0.0000)--(7.6950,0.0000)--(7.7737,0.0000)--(7.8525,0.0000)--(7.9312,0.0000)--(8.0100,0.0000)--(8.0887,0.0000)--(8.1675,0.0000)--(8.2462,0.0000)--(8.3250,0.0000)--(8.4038,0.0000)--(8.4825,0.0000)--(8.5612,0.0000)--(8.6400,0.0000);
\draw[violet!80!black,very thick] (0.0000,-3.6000)--(0.0883,-3.5989)--(0.1766,-3.5957)--(0.2648,-3.5902)--(0.3529,-3.5827)--(0.4407,-3.5729)--(0.5282,-3.5610)--(0.6155,-3.5470)--(0.7023,-3.5308)--(0.7888,-3.5125)--(0.8747,-3.4921)--(0.9602,-3.4696)--(1.0450,-3.4450)--(1.1293,-3.4183)--(1.2128,-3.3896)--(1.2956,-3.3588)--(1.3777,-3.3260)--(1.4589,-3.2912)--(1.5392,-3.2544)--(1.6186,-3.2156)--(1.6970,-3.1749)--(1.7744,-3.1323)--(1.8508,-3.0878)--(1.9260,-3.0415)--(2.0001,-2.9933)--(2.0729,-2.9433)--(2.1445,-2.8915)--(2.2148,-2.8380)--(2.2838,-2.7828)--(2.3514,-2.7260)--(2.4176,-2.6674)--(2.4823,-2.6073)--(2.5456,-2.5456)--(2.6073,-2.4823)--(2.6674,-2.4176)--(2.7260,-2.3514)--(2.7828,-2.2838)--(2.8380,-2.2148)--(2.8915,-2.1445)--(2.9433,-2.0729)--(2.9933,-2.0001)--(3.0415,-1.9260)--(3.0878,-1.8508)--(3.1323,-1.7744)--(3.1749,-1.6970)--(3.2156,-1.6186)--(3.2544,-1.5392)--(3.2912,-1.4589)--(3.3260,-1.3777)--(3.3588,-1.2956)--(3.3896,-1.2128)--(3.4183,-1.1293)--(3.4450,-1.0450)--(3.4696,-0.9602)--(3.4921,-0.8747)--(3.5125,-0.7888)--(3.5308,-0.7023)--(3.5470,-0.6155)--(3.5610,-0.5282)--(3.5729,-0.4407)--(3.5827,-0.3529)--(3.5902,-0.2648)--(3.5957,-0.1766)--(3.5989,-0.0883)--(3.6000,0.0000);
\draw[black] (0.0000,-3.6000)--(-0.1600,-3.8600)--(0.1600,-3.8600)--(0.0000,-3.6000);
\draw (-0.2800,-3.8600)--(0.2800,-3.8600);
\draw[black] (8.6400,0.0000)--(8.4800,-0.2600)--(8.8000,-0.2600)--(8.6400,0.0000);
\draw (8.5500,-0.3300) circle (.055);
\draw (8.7300,-0.3300) circle (.055);
\draw (8.3600,-0.4000)--(8.9200,-0.4000);
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.1.4 — Diagrama de fuerza cortante.</figcaption>

</figure>

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[green!16,line width=3pt,line cap=butt] (0.0450,0.0000)--(0.0450,0.0038)
  (0.0900,0.0000)--(0.0900,0.0077)
  (0.1350,0.0000)--(0.1350,0.0118)
  (0.1800,0.0000)--(0.1800,0.0160)
  (0.2250,0.0000)--(0.2250,0.0204)
  (0.2700,0.0000)--(0.2700,0.0249)
  (0.3150,0.0000)--(0.3150,0.0296)
  (0.3600,0.0000)--(0.3600,0.0344)
  (0.4050,0.0000)--(0.4050,0.0394)
  (0.4500,0.0000)--(0.4500,0.0445)
  (0.4950,0.0000)--(0.4950,0.0498)
  (0.5400,0.0000)--(0.5400,0.0552)
  (0.5850,0.0000)--(0.5850,0.0608)
  (0.6300,0.0000)--(0.6300,0.0665)
  (0.6750,0.0000)--(0.6750,0.0724)
  (0.7200,0.0000)--(0.7200,0.0784)
  (0.7650,0.0000)--(0.7650,0.0846)
  (0.8100,0.0000)--(0.8100,0.0909)
  (0.8550,0.0000)--(0.8550,0.0974)
  (0.9000,0.0000)--(0.9000,0.1040)
  (0.9450,0.0000)--(0.9450,0.1108)
  (0.9900,0.0000)--(0.9900,0.1177)
  (1.0350,0.0000)--(1.0350,0.1248)
  (1.0800,0.0000)--(1.0800,0.1320)
  (1.1250,0.0000)--(1.1250,0.1394)
  (1.1700,0.0000)--(1.1700,0.1469)
  (1.2150,0.0000)--(1.2150,0.1546)
  (1.2600,0.0000)--(1.2600,0.1624)
  (1.3050,0.0000)--(1.3050,0.1704)
  (1.3500,0.0000)--(1.3500,0.1786)
  (1.3950,0.0000)--(1.3950,0.1868)
  (1.4400,0.0000)--(1.4400,0.1953)
  (1.4850,0.0000)--(1.4850,0.2038)
  (1.5300,0.0000)--(1.5300,0.2126)
  (1.5750,0.0000)--(1.5750,0.2215)
  (1.6200,0.0000)--(1.6200,0.2305)
  (1.6650,0.0000)--(1.6650,0.2397)
  (1.7100,0.0000)--(1.7100,0.2490)
  (1.7550,0.0000)--(1.7550,0.2585)
  (1.8000,0.0000)--(1.8000,0.2681)
  (1.8450,0.0000)--(1.8450,0.2779)
  (1.8900,0.0000)--(1.8900,0.2878)
  (1.9350,0.0000)--(1.9350,0.2979)
  (1.9800,0.0000)--(1.9800,0.3082)
  (2.0250,0.0000)--(2.0250,0.3185)
  (2.0700,0.0000)--(2.0700,0.3291)
  (2.1150,0.0000)--(2.1150,0.3398)
  (2.1600,0.0000)--(2.1600,0.3506)
  (2.2050,0.0000)--(2.2050,0.3616)
  (2.2500,0.0000)--(2.2500,0.3727)
  (2.2950,0.0000)--(2.2950,0.3840)
  (2.3400,0.0000)--(2.3400,0.3954)
  (2.3850,0.0000)--(2.3850,0.4070)
  (2.4300,0.0000)--(2.4300,0.4188)
  (2.4750,0.0000)--(2.4750,0.4306)
  (2.5200,0.0000)--(2.5200,0.4427)
  (2.5650,0.0000)--(2.5650,0.4549)
  (2.6100,0.0000)--(2.6100,0.4672)
  (2.6550,0.0000)--(2.6550,0.4797)
  (2.7000,0.0000)--(2.7000,0.4923)
  (2.7450,0.0000)--(2.7450,0.5051)
  (2.7900,0.0000)--(2.7900,0.5181)
  (2.8350,0.0000)--(2.8350,0.5311)
  (2.8800,0.0000)--(2.8800,0.5444)
  (2.9250,0.0000)--(2.9250,0.5578)
  (2.9700,0.0000)--(2.9700,0.5713)
  (3.0150,0.0000)--(3.0150,0.5850)
  (3.0600,0.0000)--(3.0600,0.5988)
  (3.1050,0.0000)--(3.1050,0.6128)
  (3.1500,0.0000)--(3.1500,0.6270)
  (3.1950,0.0000)--(3.1950,0.6413)
  (3.2400,0.0000)--(3.2400,0.6557)
  (3.2850,0.0000)--(3.2850,0.6703)
  (3.3300,0.0000)--(3.3300,0.6850)
  (3.3750,0.0000)--(3.3750,0.6999)
  (3.4200,0.0000)--(3.4200,0.7150)
  (3.4650,0.0000)--(3.4650,0.7302)
  (3.5100,0.0000)--(3.5100,0.7455)
  (3.5550,0.0000)--(3.5550,0.7610)
  (3.6000,0.0000)--(3.6000,0.7766);
\draw[green!65!black,thin] (0.0000,0.0000)--(0.0450,0.0038)--(0.0900,0.0077)--(0.1350,0.0118)--(0.1800,0.0160)--(0.2250,0.0204)--(0.2700,0.0249)--(0.3150,0.0296)--(0.3600,0.0344)--(0.4050,0.0394)--(0.4500,0.0445)--(0.4950,0.0498)--(0.5400,0.0552)--(0.5850,0.0608)--(0.6300,0.0665)--(0.6750,0.0724)--(0.7200,0.0784)--(0.7650,0.0846)--(0.8100,0.0909)--(0.8550,0.0974)--(0.9000,0.1040)--(0.9450,0.1108)--(0.9900,0.1177)--(1.0350,0.1248)--(1.0800,0.1320)--(1.1250,0.1394)--(1.1700,0.1469)--(1.2150,0.1546)--(1.2600,0.1624)--(1.3050,0.1704)--(1.3500,0.1786)--(1.3950,0.1868)--(1.4400,0.1953)--(1.4850,0.2038)--(1.5300,0.2126)--(1.5750,0.2215)--(1.6200,0.2305)--(1.6650,0.2397)--(1.7100,0.2490)--(1.7550,0.2585)--(1.8000,0.2681)--(1.8450,0.2779)--(1.8900,0.2878)--(1.9350,0.2979)--(1.9800,0.3082)--(2.0250,0.3185)--(2.0700,0.3291)--(2.1150,0.3398)--(2.1600,0.3506)--(2.2050,0.3616)--(2.2500,0.3727)--(2.2950,0.3840)--(2.3400,0.3954)--(2.3850,0.4070)--(2.4300,0.4188)--(2.4750,0.4306)--(2.5200,0.4427)--(2.5650,0.4549)--(2.6100,0.4672)--(2.6550,0.4797)--(2.7000,0.4923)--(2.7450,0.5051)--(2.7900,0.5181)--(2.8350,0.5311)--(2.8800,0.5444)--(2.9250,0.5578)--(2.9700,0.5713)--(3.0150,0.5850)--(3.0600,0.5988)--(3.1050,0.6128)--(3.1500,0.6270)--(3.1950,0.6413)--(3.2400,0.6557)--(3.2850,0.6703)--(3.3300,0.6850)--(3.3750,0.6999)--(3.4200,0.7150)--(3.4650,0.7302)--(3.5100,0.7455)--(3.5550,0.7610)--(3.6000,0.7766);
\draw[green!55!black,thin] (0.0000,0.0000)--(0.0000,0.0000);
\draw[green!55!black,thin] (0.1895,0.0000)--(0.1895,0.0169);
\draw[green!55!black,thin] (0.3789,0.0000)--(0.3789,0.0365);
\draw[green!55!black,thin] (0.5684,0.0000)--(0.5684,0.0587);
\draw[green!55!black,thin] (0.7579,0.0000)--(0.7579,0.0836);
\draw[green!55!black,thin] (0.9474,0.0000)--(0.9474,0.1112);
\draw[green!55!black,thin] (1.1368,0.0000)--(1.1368,0.1414);
\draw[green!55!black,thin] (1.3263,0.0000)--(1.3263,0.1743);
\draw[green!55!black,thin] (1.5158,0.0000)--(1.5158,0.2098);
\draw[green!55!black,thin] (1.7053,0.0000)--(1.7053,0.2480);
\draw[green!55!black,thin] (1.8947,0.0000)--(1.8947,0.2889);
\draw[green!55!black,thin] (2.0842,0.0000)--(2.0842,0.3324);
\draw[green!55!black,thin] (2.2737,0.0000)--(2.2737,0.3786);
\draw[green!55!black,thin] (2.4632,0.0000)--(2.4632,0.4275);
\draw[green!55!black,thin] (2.6526,0.0000)--(2.6526,0.4790);
\draw[green!55!black,thin] (2.8421,0.0000)--(2.8421,0.5332);
\draw[green!55!black,thin] (3.0316,0.0000)--(3.0316,0.5901);
\draw[green!55!black,thin] (3.2211,0.0000)--(3.2211,0.6496);
\draw[green!55!black,thin] (3.4105,0.0000)--(3.4105,0.7118);
\draw[green!55!black,thin] (3.6000,0.0000)--(3.6000,0.7766);
\node[left,font=\normalsize] at (0.0000,0.0000) {$0$};
\node[above left,font=\normalsize] at (3.6000,0.7766) {$-262.5$};
\draw[green!16,line width=3pt,line cap=butt] (3.6000,0.0000)--(3.6000,-0.4142)
  (3.6630,0.0000)--(3.6630,-0.4207)
  (3.7260,0.0000)--(3.7260,-0.4268)
  (3.7890,0.0000)--(3.7890,-0.4327)
  (3.8520,0.0000)--(3.8520,-0.4383)
  (3.9150,0.0000)--(3.9150,-0.4435)
  (3.9780,0.0000)--(3.9780,-0.4485)
  (4.0410,0.0000)--(4.0410,-0.4532)
  (4.1040,0.0000)--(4.1040,-0.4576)
  (4.1670,0.0000)--(4.1670,-0.4617)
  (4.2300,0.0000)--(4.2300,-0.4655)
  (4.2930,0.0000)--(4.2930,-0.4690)
  (4.3560,0.0000)--(4.3560,-0.4722)
  (4.4190,0.0000)--(4.4190,-0.4751)
  (4.4820,0.0000)--(4.4820,-0.4778)
  (4.5450,0.0000)--(4.5450,-0.4801)
  (4.6080,0.0000)--(4.6080,-0.4821)
  (4.6710,0.0000)--(4.6710,-0.4839)
  (4.7340,0.0000)--(4.7340,-0.4853)
  (4.7970,0.0000)--(4.7970,-0.4865)
  (4.8600,0.0000)--(4.8600,-0.4873)
  (4.9230,0.0000)--(4.9230,-0.4879)
  (4.9860,0.0000)--(4.9860,-0.4882)
  (5.0490,0.0000)--(5.0490,-0.4881)
  (5.1120,0.0000)--(5.1120,-0.4878)
  (5.1750,0.0000)--(5.1750,-0.4872)
  (5.2380,0.0000)--(5.2380,-0.4863)
  (5.3010,0.0000)--(5.3010,-0.4851)
  (5.3640,0.0000)--(5.3640,-0.4836)
  (5.4270,0.0000)--(5.4270,-0.4818)
  (5.4900,0.0000)--(5.4900,-0.4797)
  (5.5530,0.0000)--(5.5530,-0.4774)
  (5.6160,0.0000)--(5.6160,-0.4747)
  (5.6790,0.0000)--(5.6790,-0.4717)
  (5.7420,0.0000)--(5.7420,-0.4684)
  (5.8050,0.0000)--(5.8050,-0.4649)
  (5.8680,0.0000)--(5.8680,-0.4610)
  (5.9310,0.0000)--(5.9310,-0.4569)
  (5.9940,0.0000)--(5.9940,-0.4524)
  (6.0570,0.0000)--(6.0570,-0.4477)
  (6.1200,0.0000)--(6.1200,-0.4427)
  (6.1830,0.0000)--(6.1830,-0.4374)
  (6.2460,0.0000)--(6.2460,-0.4317)
  (6.3090,0.0000)--(6.3090,-0.4258)
  (6.3720,0.0000)--(6.3720,-0.4196)
  (6.4350,0.0000)--(6.4350,-0.4131)
  (6.4980,0.0000)--(6.4980,-0.4063)
  (6.5610,0.0000)--(6.5610,-0.3992)
  (6.6240,0.0000)--(6.6240,-0.3918)
  (6.6870,0.0000)--(6.6870,-0.3842)
  (6.7500,0.0000)--(6.7500,-0.3762)
  (6.8130,0.0000)--(6.8130,-0.3679)
  (6.8760,0.0000)--(6.8760,-0.3593)
  (6.9390,0.0000)--(6.9390,-0.3505)
  (7.0020,0.0000)--(7.0020,-0.3413)
  (7.0650,0.0000)--(7.0650,-0.3319)
  (7.1280,0.0000)--(7.1280,-0.3221)
  (7.1910,0.0000)--(7.1910,-0.3121)
  (7.2540,0.0000)--(7.2540,-0.3018)
  (7.3170,0.0000)--(7.3170,-0.2912)
  (7.3800,0.0000)--(7.3800,-0.2802)
  (7.4430,0.0000)--(7.4430,-0.2690)
  (7.5060,0.0000)--(7.5060,-0.2575)
  (7.5690,0.0000)--(7.5690,-0.2457)
  (7.6320,0.0000)--(7.6320,-0.2336)
  (7.6950,0.0000)--(7.6950,-0.2212)
  (7.7580,0.0000)--(7.7580,-0.2085)
  (7.8210,0.0000)--(7.8210,-0.1956)
  (7.8840,0.0000)--(7.8840,-0.1823)
  (7.9470,0.0000)--(7.9470,-0.1687)
  (8.0100,0.0000)--(8.0100,-0.1548)
  (8.0730,0.0000)--(8.0730,-0.1407)
  (8.1360,0.0000)--(8.1360,-0.1262)
  (8.1990,0.0000)--(8.1990,-0.1115)
  (8.2620,0.0000)--(8.2620,-0.0964)
  (8.3250,0.0000)--(8.3250,-0.0811)
  (8.3880,0.0000)--(8.3880,-0.0655)
  (8.4510,0.0000)--(8.4510,-0.0495)
  (8.5140,0.0000)--(8.5140,-0.0333)
  (8.5770,0.0000)--(8.5770,-0.0168);
\draw[green!65!black,thin] (3.6000,-0.4142)--(3.6630,-0.4207)--(3.7260,-0.4268)--(3.7890,-0.4327)--(3.8520,-0.4383)--(3.9150,-0.4435)--(3.9780,-0.4485)--(4.0410,-0.4532)--(4.1040,-0.4576)--(4.1670,-0.4617)--(4.2300,-0.4655)--(4.2930,-0.4690)--(4.3560,-0.4722)--(4.4190,-0.4751)--(4.4820,-0.4778)--(4.5450,-0.4801)--(4.6080,-0.4821)--(4.6710,-0.4839)--(4.7340,-0.4853)--(4.7970,-0.4865)--(4.8600,-0.4873)--(4.9230,-0.4879)--(4.9860,-0.4882)--(5.0490,-0.4881)--(5.1120,-0.4878)--(5.1750,-0.4872)--(5.2380,-0.4863)--(5.3010,-0.4851)--(5.3640,-0.4836)--(5.4270,-0.4818)--(5.4900,-0.4797)--(5.5530,-0.4774)--(5.6160,-0.4747)--(5.6790,-0.4717)--(5.7420,-0.4684)--(5.8050,-0.4649)--(5.8680,-0.4610)--(5.9310,-0.4569)--(5.9940,-0.4524)--(6.0570,-0.4477)--(6.1200,-0.4427)--(6.1830,-0.4374)--(6.2460,-0.4317)--(6.3090,-0.4258)--(6.3720,-0.4196)--(6.4350,-0.4131)--(6.4980,-0.4063)--(6.5610,-0.3992)--(6.6240,-0.3918)--(6.6870,-0.3842)--(6.7500,-0.3762)--(6.8130,-0.3679)--(6.8760,-0.3593)--(6.9390,-0.3505)--(7.0020,-0.3413)--(7.0650,-0.3319)--(7.1280,-0.3221)--(7.1910,-0.3121)--(7.2540,-0.3018)--(7.3170,-0.2912)--(7.3800,-0.2802)--(7.4430,-0.2690)--(7.5060,-0.2575)--(7.5690,-0.2457)--(7.6320,-0.2336)--(7.6950,-0.2212)--(7.7580,-0.2085)--(7.8210,-0.1956)--(7.8840,-0.1823)--(7.9470,-0.1687)--(8.0100,-0.1548)--(8.0730,-0.1407)--(8.1360,-0.1262)--(8.1990,-0.1115)--(8.2620,-0.0964)--(8.3250,-0.0811)--(8.3880,-0.0655)--(8.4510,-0.0495)--(8.5140,-0.0333)--(8.5770,-0.0168)--(8.6400,0.0000);
\draw[green!55!black,thin] (3.6000,0.0000)--(3.6000,-0.4142);
\draw[green!55!black,thin] (3.8653,0.0000)--(3.8653,-0.4394);
\draw[green!55!black,thin] (4.1305,0.0000)--(4.1305,-0.4594);
\draw[green!55!black,thin] (4.3958,0.0000)--(4.3958,-0.4741);
\draw[green!55!black,thin] (4.6611,0.0000)--(4.6611,-0.4836);
\draw[green!55!black,thin] (4.9263,0.0000)--(4.9263,-0.4879);
\draw[green!55!black,thin] (5.1916,0.0000)--(5.1916,-0.4870);
\draw[green!55!black,thin] (5.4568,0.0000)--(5.4568,-0.4809);
\draw[green!55!black,thin] (5.7221,0.0000)--(5.7221,-0.4695);
\draw[green!55!black,thin] (5.9874,0.0000)--(5.9874,-0.4529);
\draw[green!55!black,thin] (6.2526,0.0000)--(6.2526,-0.4311);
\draw[green!55!black,thin] (6.5179,0.0000)--(6.5179,-0.4041);
\draw[green!55!black,thin] (6.7832,0.0000)--(6.7832,-0.3719);
\draw[green!55!black,thin] (7.0484,0.0000)--(7.0484,-0.3344);
\draw[green!55!black,thin] (7.3137,0.0000)--(7.3137,-0.2917);
\draw[green!55!black,thin] (7.5789,0.0000)--(7.5789,-0.2438);
\draw[green!55!black,thin] (7.8442,0.0000)--(7.8442,-0.1907);
\draw[green!55!black,thin] (8.1095,0.0000)--(8.1095,-0.1323);
\draw[green!55!black,thin] (8.3747,0.0000)--(8.3747,-0.0688);
\draw[green!55!black,thin] (8.6400,0.0000)--(8.6400,0.0000);
\node[above,font=\normalsize] at (4.44,0) {$+140$};
\node[right,font=\normalsize] at (8.6400,0.0000) {$0$};
\node[below,font=\normalsize] at (5.65,-.54) {$+165.01$};
\draw[green!16,line width=3pt,line cap=butt] (0.0707,-3.5993)--(0.0713,-3.6313)
  (0.1413,-3.5972)--(0.1438,-3.6610)
  (0.2119,-3.5938)--(0.2176,-3.6891)
  (0.2825,-3.5889)--(0.2924,-3.7154)
  (0.3529,-3.5827)--(0.3684,-3.7400)
  (0.4231,-3.5750)--(0.4454,-3.7628)
  (0.4932,-3.5660)--(0.5234,-3.7838)
  (0.5632,-3.5557)--(0.6023,-3.8028)
  (0.6329,-3.5439)--(0.6822,-3.8200)
  (0.7023,-3.5308)--(0.7629,-3.8352)
  (0.7715,-3.5164)--(0.8444,-3.8485)
  (0.8404,-3.5005)--(0.9266,-3.8597)
  (0.9090,-3.4834)--(1.0095,-3.8688)
  (0.9772,-3.4648)--(1.0931,-3.8758)
  (1.0450,-3.4450)--(1.1772,-3.8808)
  (1.1125,-3.4238)--(1.2618,-3.8835)
  (1.1795,-3.4013)--(1.3469,-3.8842)
  (1.2460,-3.3775)--(1.4323,-3.8826)
  (1.3121,-3.3524)--(1.5181,-3.8787)
  (1.3777,-3.3260)--(1.6041,-3.8727)
  (1.4427,-3.2983)--(1.6903,-3.8644)
  (1.5072,-3.2693)--(1.7766,-3.8538)
  (1.5711,-3.2391)--(1.8630,-3.8409)
  (1.6344,-3.2076)--(1.9493,-3.8257)
  (1.6970,-3.1749)--(2.0356,-3.8083)
  (1.7590,-3.1410)--(2.1217,-3.7885)
  (1.8204,-3.1058)--(2.2075,-3.7664)
  (1.8810,-3.0695)--(2.2931,-3.7420)
  (1.9409,-3.0320)--(2.3783,-3.7152)
  (2.0001,-2.9933)--(2.4630,-3.6862)
  (2.0584,-2.9534)--(2.5473,-3.6548)
  (2.1160,-2.9125)--(2.6310,-3.6212)
  (2.1728,-2.8704)--(2.7140,-3.5853)
  (2.2287,-2.8271)--(2.7963,-3.5470)
  (2.2838,-2.7828)--(2.8778,-3.5066)
  (2.3380,-2.7375)--(2.9584,-3.4639)
  (2.3913,-2.6910)--(3.0381,-3.4189)
  (2.4437,-2.6436)--(3.1168,-3.3718)
  (2.4951,-2.5951)--(3.1945,-3.3225)
  (2.5456,-2.5456)--(3.2710,-3.2710)
  (2.5951,-2.4951)--(3.3463,-3.2174)
  (2.6436,-2.4437)--(3.4203,-3.1617)
  (2.6910,-2.3913)--(3.4930,-3.1040)
  (2.7375,-2.3380)--(3.5643,-3.0442)
  (2.7828,-2.2838)--(3.6342,-2.9825)
  (2.8271,-2.2287)--(3.7025,-2.9188)
  (2.8704,-2.1728)--(3.7692,-2.8532)
  (2.9125,-2.1160)--(3.8343,-2.7858)
  (2.9534,-2.0584)--(3.8977,-2.7166)
  (2.9933,-2.0001)--(3.9594,-2.6456)
  (3.0320,-1.9409)--(4.0192,-2.5729)
  (3.0695,-1.8810)--(4.0772,-2.4985)
  (3.1058,-1.8204)--(4.1332,-2.4225)
  (3.1410,-1.7590)--(4.1873,-2.3450)
  (3.1749,-1.6970)--(4.2394,-2.2660)
  (3.2076,-1.6344)--(4.2894,-2.1856)
  (3.2391,-1.5711)--(4.3374,-2.1038)
  (3.2693,-1.5072)--(4.3831,-2.0207)
  (3.2983,-1.4427)--(4.4267,-1.9363)
  (3.3260,-1.3777)--(4.4681,-1.8507)
  (3.3524,-1.3121)--(4.5072,-1.7641)
  (3.3775,-1.2460)--(4.5440,-1.6764)
  (3.4013,-1.1795)--(4.5785,-1.5877)
  (3.4238,-1.1125)--(4.6107,-1.4981)
  (3.4450,-1.0450)--(4.6405,-1.4077)
  (3.4648,-0.9772)--(4.6678,-1.3165)
  (3.4834,-0.9090)--(4.6928,-1.2246)
  (3.5005,-0.8404)--(4.7153,-1.1320)
  (3.5164,-0.7715)--(4.7353,-1.0390)
  (3.5308,-0.7023)--(4.7529,-0.9454)
  (3.5439,-0.6329)--(4.7680,-0.8515)
  (3.5557,-0.5632)--(4.7805,-0.7572)
  (3.5660,-0.4932)--(4.7906,-0.6626)
  (3.5750,-0.4231)--(4.7982,-0.5679)
  (3.5827,-0.3529)--(4.8032,-0.4731)
  (3.5889,-0.2825)--(4.8058,-0.3782)
  (3.5938,-0.2119)--(4.8058,-0.2834)
  (3.5972,-0.1413)--(4.8033,-0.1887)
  (3.5993,-0.0707)--(4.7983,-0.0942)
  (3.6000,0.0000)--(4.7908,0.0000);
\draw[green!65!black,thin] (0.0000,-3.6000)--(0.0713,-3.6313)--(0.1438,-3.6610)--(0.2176,-3.6891)--(0.2924,-3.7154)--(0.3684,-3.7400)--(0.4454,-3.7628)--(0.5234,-3.7838)--(0.6023,-3.8028)--(0.6822,-3.8200)--(0.7629,-3.8352)--(0.8444,-3.8485)--(0.9266,-3.8597)--(1.0095,-3.8688)--(1.0931,-3.8758)--(1.1772,-3.8808)--(1.2618,-3.8835)--(1.3469,-3.8842)--(1.4323,-3.8826)--(1.5181,-3.8787)--(1.6041,-3.8727)--(1.6903,-3.8644)--(1.7766,-3.8538)--(1.8630,-3.8409)--(1.9493,-3.8257)--(2.0356,-3.8083)--(2.1217,-3.7885)--(2.2075,-3.7664)--(2.2931,-3.7420)--(2.3783,-3.7152)--(2.4630,-3.6862)--(2.5473,-3.6548)--(2.6310,-3.6212)--(2.7140,-3.5853)--(2.7963,-3.5470)--(2.8778,-3.5066)--(2.9584,-3.4639)--(3.0381,-3.4189)--(3.1168,-3.3718)--(3.1945,-3.3225)--(3.2710,-3.2710)--(3.3463,-3.2174)--(3.4203,-3.1617)--(3.4930,-3.1040)--(3.5643,-3.0442)--(3.6342,-2.9825)--(3.7025,-2.9188)--(3.7692,-2.8532)--(3.8343,-2.7858)--(3.8977,-2.7166)--(3.9594,-2.6456)--(4.0192,-2.5729)--(4.0772,-2.4985)--(4.1332,-2.4225)--(4.1873,-2.3450)--(4.2394,-2.2660)--(4.2894,-2.1856)--(4.3374,-2.1038)--(4.3831,-2.0207)--(4.4267,-1.9363)--(4.4681,-1.8507)--(4.5072,-1.7641)--(4.5440,-1.6764)--(4.5785,-1.5877)--(4.6107,-1.4981)--(4.6405,-1.4077)--(4.6678,-1.3165)--(4.6928,-1.2246)--(4.7153,-1.1320)--(4.7353,-1.0390)--(4.7529,-0.9454)--(4.7680,-0.8515)--(4.7805,-0.7572)--(4.7906,-0.6626)--(4.7982,-0.5679)--(4.8032,-0.4731)--(4.8058,-0.3782)--(4.8058,-0.2834)--(4.8033,-0.1887)--(4.7983,-0.0942)--(4.7908,0.0000);
\draw[green!55!black,thin] (0.0000,-3.6000)--(0.0000,-3.6000);
\draw[green!55!black,thin] (0.2973,-3.5877)--(0.3083,-3.7207);
\draw[green!55!black,thin] (0.5925,-3.5509)--(0.6358,-3.8103);
\draw[green!55!black,thin] (0.8837,-3.4898)--(0.9789,-3.8657);
\draw[green!55!black,thin] (1.1689,-3.4049)--(1.3334,-3.8842);
\draw[green!55!black,thin] (1.4461,-3.2968)--(1.6948,-3.8639);
\draw[green!55!black,thin] (1.7134,-3.1661)--(2.0582,-3.8033);
\draw[green!55!black,thin] (1.9690,-3.0138)--(2.4185,-3.7018);
\draw[green!55!black,thin] (2.2112,-2.8409)--(2.7704,-3.5594);
\draw[green!55!black,thin] (2.4382,-2.6486)--(3.1086,-3.3768);
\draw[green!55!black,thin] (2.6486,-2.4382)--(3.4280,-3.1557);
\draw[green!55!black,thin] (2.8409,-2.2112)--(3.7237,-2.8983);
\draw[green!55!black,thin] (3.0138,-1.9690)--(3.9911,-2.6075);
\draw[green!55!black,thin] (3.1661,-1.7134)--(4.2259,-2.2869);
\draw[green!55!black,thin] (3.2968,-1.4461)--(4.4245,-1.9408);
\draw[green!55!black,thin] (3.4049,-1.1689)--(4.5838,-1.5736);
\draw[green!55!black,thin] (3.4898,-0.8837)--(4.7014,-1.1905);
\draw[green!55!black,thin] (3.5509,-0.5925)--(4.7755,-0.7969);
\draw[green!55!black,thin] (3.5877,-0.2973)--(4.8054,-0.3982);
\draw[green!55!black,thin] (3.6000,0.0000)--(4.7908,0.0000);
\node[left,font=\normalsize] at (0.0000,-3.6000) {$0$};
\node[left,font=\normalsize] at (3.40,-.44) {$+402.5$};
\node[right,font=\normalsize] at (4.6806,-1.2707) {$+422.5$};
\draw[violet!80!black,very thick] (0.0000,0.0000)--(0.0562,0.0000)--(0.1125,0.0000)--(0.1687,0.0000)--(0.2250,0.0000)--(0.2812,0.0000)--(0.3375,0.0000)--(0.3937,0.0000)--(0.4500,0.0000)--(0.5062,0.0000)--(0.5625,0.0000)--(0.6188,0.0000)--(0.6750,0.0000)--(0.7312,0.0000)--(0.7875,0.0000)--(0.8438,0.0000)--(0.9000,0.0000)--(0.9562,0.0000)--(1.0125,0.0000)--(1.0687,0.0000)--(1.1250,0.0000)--(1.1812,0.0000)--(1.2375,0.0000)--(1.2937,0.0000)--(1.3500,0.0000)--(1.4062,0.0000)--(1.4625,0.0000)--(1.5188,0.0000)--(1.5750,0.0000)--(1.6312,0.0000)--(1.6875,0.0000)--(1.7437,0.0000)--(1.8000,0.0000)--(1.8562,0.0000)--(1.9125,0.0000)--(1.9688,0.0000)--(2.0250,0.0000)--(2.0812,0.0000)--(2.1375,0.0000)--(2.1938,0.0000)--(2.2500,0.0000)--(2.3062,0.0000)--(2.3625,0.0000)--(2.4187,0.0000)--(2.4750,0.0000)--(2.5312,0.0000)--(2.5875,0.0000)--(2.6437,0.0000)--(2.7000,0.0000)--(2.7563,0.0000)--(2.8125,0.0000)--(2.8687,0.0000)--(2.9250,0.0000)--(2.9812,0.0000)--(3.0375,0.0000)--(3.0938,0.0000)--(3.1500,0.0000)--(3.2062,0.0000)--(3.2625,0.0000)--(3.3188,0.0000)--(3.3750,0.0000)--(3.4312,0.0000)--(3.4875,0.0000)--(3.5437,0.0000)--(3.6000,0.0000);
\draw[violet!80!black,very thick] (3.6000,0.0000)--(3.6787,0.0000)--(3.7575,0.0000)--(3.8362,0.0000)--(3.9150,0.0000)--(3.9937,0.0000)--(4.0725,0.0000)--(4.1513,0.0000)--(4.2300,0.0000)--(4.3087,0.0000)--(4.3875,0.0000)--(4.4662,0.0000)--(4.5450,0.0000)--(4.6238,0.0000)--(4.7025,0.0000)--(4.7812,0.0000)--(4.8600,0.0000)--(4.9387,0.0000)--(5.0175,0.0000)--(5.0962,0.0000)--(5.1750,0.0000)--(5.2538,0.0000)--(5.3325,0.0000)--(5.4112,0.0000)--(5.4900,0.0000)--(5.5687,0.0000)--(5.6475,0.0000)--(5.7262,0.0000)--(5.8050,0.0000)--(5.8838,0.0000)--(5.9625,0.0000)--(6.0412,0.0000)--(6.1200,0.0000)--(6.1987,0.0000)--(6.2775,0.0000)--(6.3563,0.0000)--(6.4350,0.0000)--(6.5137,0.0000)--(6.5925,0.0000)--(6.6712,0.0000)--(6.7500,0.0000)--(6.8287,0.0000)--(6.9075,0.0000)--(6.9863,0.0000)--(7.0650,0.0000)--(7.1437,0.0000)--(7.2225,0.0000)--(7.3012,0.0000)--(7.3800,0.0000)--(7.4587,0.0000)--(7.5375,0.0000)--(7.6162,0.0000)--(7.6950,0.0000)--(7.7737,0.0000)--(7.8525,0.0000)--(7.9312,0.0000)--(8.0100,0.0000)--(8.0887,0.0000)--(8.1675,0.0000)--(8.2462,0.0000)--(8.3250,0.0000)--(8.4038,0.0000)--(8.4825,0.0000)--(8.5612,0.0000)--(8.6400,0.0000);
\draw[violet!80!black,very thick] (0.0000,-3.6000)--(0.0883,-3.5989)--(0.1766,-3.5957)--(0.2648,-3.5902)--(0.3529,-3.5827)--(0.4407,-3.5729)--(0.5282,-3.5610)--(0.6155,-3.5470)--(0.7023,-3.5308)--(0.7888,-3.5125)--(0.8747,-3.4921)--(0.9602,-3.4696)--(1.0450,-3.4450)--(1.1293,-3.4183)--(1.2128,-3.3896)--(1.2956,-3.3588)--(1.3777,-3.3260)--(1.4589,-3.2912)--(1.5392,-3.2544)--(1.6186,-3.2156)--(1.6970,-3.1749)--(1.7744,-3.1323)--(1.8508,-3.0878)--(1.9260,-3.0415)--(2.0001,-2.9933)--(2.0729,-2.9433)--(2.1445,-2.8915)--(2.2148,-2.8380)--(2.2838,-2.7828)--(2.3514,-2.7260)--(2.4176,-2.6674)--(2.4823,-2.6073)--(2.5456,-2.5456)--(2.6073,-2.4823)--(2.6674,-2.4176)--(2.7260,-2.3514)--(2.7828,-2.2838)--(2.8380,-2.2148)--(2.8915,-2.1445)--(2.9433,-2.0729)--(2.9933,-2.0001)--(3.0415,-1.9260)--(3.0878,-1.8508)--(3.1323,-1.7744)--(3.1749,-1.6970)--(3.2156,-1.6186)--(3.2544,-1.5392)--(3.2912,-1.4589)--(3.3260,-1.3777)--(3.3588,-1.2956)--(3.3896,-1.2128)--(3.4183,-1.1293)--(3.4450,-1.0450)--(3.4696,-0.9602)--(3.4921,-0.8747)--(3.5125,-0.7888)--(3.5308,-0.7023)--(3.5470,-0.6155)--(3.5610,-0.5282)--(3.5729,-0.4407)--(3.5827,-0.3529)--(3.5902,-0.2648)--(3.5957,-0.1766)--(3.5989,-0.0883)--(3.6000,0.0000);
\draw[black] (0.0000,-3.6000)--(-0.1600,-3.8600)--(0.1600,-3.8600)--(0.0000,-3.6000);
\draw (-0.2800,-3.8600)--(0.2800,-3.8600);
\draw[black] (8.6400,0.0000)--(8.4800,-0.2600)--(8.8000,-0.2600)--(8.6400,0.0000);
\draw (8.5500,-0.3300) circle (.055);
\draw (8.7300,-0.3300) circle (.055);
\draw (8.3600,-0.4000)--(8.9200,-0.4000);
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.1.5 — Diagrama de momento flector.</figcaption>

</figure>

#### 8.1.3 Máximo momento flector y su ubicación

$$\frac{dM}{d\varphi}=552.5\cos\varphi-150\sin\varphi=0.$$

$$\tan\varphi=\frac{110.5}{30},\qquad \varphi=74.81^\circ.$$

$$M_{\max}=5\sqrt{30^2+110.5^2}-150=422.5\,\text{kN}\cdot\text{m}.$$

En esta sección, $N=-114.5\,\text{kN}$ y $V=0$. El momento tracciona la fibra exterior.

#### 8.1.4 Esfuerzos de tracción y compresión

$$A=0.30(0.50)=0.15\,\text{m}^2,\qquad r_1=4.75\,\text{m},\qquad r_2=5.25\,\text{m}.$$

$$r_n=\frac{0.50}{\ln(5.25/4.75)}=4.99583\,\text{m},\qquad e=0.00416945\,\text{m}.$$

$$\sigma(r)=\frac{N}{A}+\frac{M(r-r_n)}{Aer}.$$

$$\sigma_{\text{exterior}}=+31.94\,\text{MPa},\qquad \sigma_{\text{interior}}=-35.73\,\text{MPa}.$$

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.4750)--(-2.9687,-2.4750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.4250)--(-2.9060,-2.4250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.3750)--(-2.8435,-2.3750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.3250)--(-2.7810,-2.3250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.2750)--(-2.7187,-2.2750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.2250)--(-2.6566,-2.2250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.1750)--(-2.5946,-2.1750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.1250)--(-2.5327,-2.1250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.0750)--(-2.4710,-2.0750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.0250)--(-2.4093,-2.0250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.9750)--(-2.3478,-1.9750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.9250)--(-2.2864,-1.9250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.8750)--(-2.2252,-1.8750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.8250)--(-2.1641,-1.8250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.7750)--(-2.1031,-1.7750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.7250)--(-2.0422,-1.7250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.6750)--(-1.9815,-1.6750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.6250)--(-1.9208,-1.6250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.5750)--(-1.8603,-1.5750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.5250)--(-1.8000,-1.5250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.4750)--(-1.7397,-1.4750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.4250)--(-1.6796,-1.4250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.3750)--(-1.6196,-1.3750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.3250)--(-1.5597,-1.3250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.2750)--(-1.5000,-1.2750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.2250)--(-1.4404,-1.2250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.1750)--(-1.3809,-1.1750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.1250)--(-1.3215,-1.1250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.0750)--(-1.2622,-1.0750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.0250)--(-1.2031,-1.0250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.9750)--(-1.1441,-0.9750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.9250)--(-1.0852,-0.9250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.8750)--(-1.0264,-0.8750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.8250)--(-0.9677,-0.8250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.7750)--(-0.9092,-0.7750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.7250)--(-0.8508,-0.7250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.6750)--(-0.7925,-0.6750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.6250)--(-0.7343,-0.6250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.5750)--(-0.6762,-0.5750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.5250)--(-0.6183,-0.5250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.4750)--(-0.5605,-0.4750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.4250)--(-0.5028,-0.4250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.3750)--(-0.4452,-0.3750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.3250)--(-0.3877,-0.3250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.2750)--(-0.3303,-0.2750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.2250)--(-0.2730,-0.2250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.1750)--(-0.2159,-0.1750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.1250)--(-0.1589,-0.1250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.0750)--(-0.1020,-0.0750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.0250)--(-0.0452,-0.0250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.0250)--(0.0115,0.0250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.0750)--(0.0681,0.0750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.1250)--(0.1245,0.1250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.1750)--(0.1809,0.1750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.2250)--(0.2371,0.2250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.2750)--(0.2933,0.2750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.3250)--(0.3493,0.3250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.3750)--(0.4052,0.3750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.4250)--(0.4610,0.4250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.4750)--(0.5166,0.4750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.5250)--(0.5722,0.5250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.5750)--(0.6276,0.5750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.6250)--(0.6830,0.6250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.6750)--(0.7382,0.6750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.7250)--(0.7934,0.7250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.7750)--(0.8484,0.7750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.8250)--(0.9033,0.8250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.8750)--(0.9581,0.8750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.9250)--(1.0128,0.9250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.9750)--(1.0674,0.9750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.0250)--(1.1218,1.0250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.0750)--(1.1762,1.0750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.1250)--(1.2305,1.1250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.1750)--(1.2847,1.1750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.2250)--(1.3387,1.2250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.2750)--(1.3927,1.2750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.3250)--(1.4465,1.3250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.3750)--(1.5002,1.3750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.4250)--(1.5538,1.4250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.4750)--(1.6074,1.4750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.5250)--(1.6608,1.5250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.5750)--(1.7142,1.5750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.6250)--(1.7674,1.6250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.6750)--(1.8205,1.6750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.7250)--(1.8735,1.7250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.7750)--(1.9264,1.7750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.8250)--(1.9792,1.8250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.8750)--(2.0319,1.8750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.9250)--(2.0845,1.9250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.9750)--(2.1370,1.9750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.0250)--(2.1894,2.0250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.0750)--(2.2417,2.0750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.1250)--(2.2939,2.1250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.1750)--(2.3461,2.1750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.2250)--(2.3981,2.2250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.2750)--(2.4500,2.2750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.3250)--(2.5018,2.3250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.3750)--(2.5535,2.3750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.4250)--(2.6051,2.4250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.4750)--(2.6566,2.4750);
\draw[->] (-3.6,0)--(3.6,0) node[right] {$\sigma$ (MPa)};
\draw[->] (0,-2.8)--(0,2.9) node[above] {$r-R$ (cm)};
\draw[thick] (-3.0000,-2.5000)--(-2.9373,-2.4500)--(-2.8747,-2.4000)--(-2.8122,-2.3500)--(-2.7498,-2.3000)--(-2.6876,-2.2500)--(-2.6255,-2.2000)--(-2.5636,-2.1500)--(-2.5018,-2.1000)--(-2.4401,-2.0500)--(-2.3785,-2.0000)--(-2.3171,-1.9500)--(-2.2557,-1.9000)--(-2.1946,-1.8500)--(-2.1335,-1.8000)--(-2.0726,-1.7500)--(-2.0118,-1.7000)--(-1.9511,-1.6500)--(-1.8905,-1.6000)--(-1.8301,-1.5500)--(-1.7698,-1.5000)--(-1.7096,-1.4500)--(-1.6496,-1.4000)--(-1.5896,-1.3500)--(-1.5298,-1.3000)--(-1.4702,-1.2500)--(-1.4106,-1.2000)--(-1.3511,-1.1500)--(-1.2918,-1.1000)--(-1.2326,-1.0500)--(-1.1735,-1.0000)--(-1.1146,-0.9500)--(-1.0558,-0.9000)--(-0.9970,-0.8500)--(-0.9384,-0.8000)--(-0.8800,-0.7500)--(-0.8216,-0.7000)--(-0.7634,-0.6500)--(-0.7052,-0.6000)--(-0.6472,-0.5500)--(-0.5893,-0.5000)--(-0.5316,-0.4500)--(-0.4739,-0.4000)--(-0.4164,-0.3500)--(-0.3589,-0.3000)--(-0.3016,-0.2500)--(-0.2444,-0.2000)--(-0.1873,-0.1500)--(-0.1304,-0.1000)--(-0.0735,-0.0500)--(-0.0168,0.0000)--(0.0398,0.0500)--(0.0963,0.1000)--(0.1527,0.1500)--(0.2090,0.2000)--(0.2652,0.2500)--(0.3213,0.3000)--(0.3772,0.3500)--(0.4331,0.4000)--(0.4888,0.4500)--(0.5444,0.5000)--(0.5999,0.5500)--(0.6553,0.6000)--(0.7106,0.6500)--(0.7658,0.7000)--(0.8209,0.7500)--(0.8758,0.8000)--(0.9307,0.8500)--(0.9854,0.9000)--(1.0401,0.9500)--(1.0946,1.0000)--(1.1490,1.0500)--(1.2033,1.1000)--(1.2576,1.1500)--(1.3117,1.2000)--(1.3657,1.2500)--(1.4196,1.3000)--(1.4734,1.3500)--(1.5270,1.4000)--(1.5806,1.4500)--(1.6341,1.5000)--(1.6875,1.5500)--(1.7408,1.6000)--(1.7939,1.6500)--(1.8470,1.7000)--(1.9000,1.7500)--(1.9528,1.8000)--(2.0056,1.8500)--(2.0582,1.9000)--(2.1108,1.9500)--(2.1632,2.0000)--(2.2156,2.0500)--(2.2678,2.1000)--(2.3200,2.1500)--(2.3721,2.2000)--(2.4240,2.2500)--(2.4759,2.3000)--(2.5276,2.3500)--(2.5793,2.4000)--(2.6308,2.4500)--(2.6823,2.5000);
\node[below] at (-3.0000,-2.5000) {$-35.73$};
\node[above] at (2.6823,2.5000) {$+31.94$};
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.1.6 — Distribución de esfuerzos en la sección crítica.</figcaption>

</figure>



### Ejercicio de aplicación 2: tramo recto y arco bajo carga distribuida

El sistema está formado por el tramo recto AT, inclinado $45^\circ$, y el arco circular TC de radio $R=7\,\text{m}$ y abertura de $90^\circ$. La sección es circular de diámetro $d=0.50\,\text{m}$. Determine las reacciones, los diagramas de fuerzas internas, el máximo momento flector y los esfuerzos en la sección crítica.

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[violet!80!black,very thick] (-6.5337,0.0000)--(-6.4826,0.0510)--(-6.4316,0.1021)--(-6.3805,0.1531)--(-6.3295,0.2042)--(-6.2784,0.2552)--(-6.2274,0.3063)--(-6.1764,0.3573)--(-6.1253,0.4084)--(-6.0743,0.4594)--(-6.0232,0.5104)--(-5.9722,0.5615)--(-5.9211,0.6125)--(-5.8701,0.6636)--(-5.8190,0.7146)--(-5.7680,0.7657)--(-5.7170,0.8167)--(-5.6659,0.8678)--(-5.6149,0.9188)--(-5.5638,0.9698)--(-5.5128,1.0209)--(-5.4617,1.0719)--(-5.4107,1.1230)--(-5.3596,1.1740)--(-5.3086,1.2251)--(-5.2576,1.2761)--(-5.2065,1.3272)--(-5.1555,1.3782)--(-5.1044,1.4292)--(-5.0534,1.4803)--(-5.0023,1.5313)--(-4.9513,1.5824)--(-4.9002,1.6334)--(-4.8492,1.6845)--(-4.7982,1.7355)--(-4.7471,1.7865)--(-4.6961,1.8376)--(-4.6450,1.8886)--(-4.5940,1.9397)--(-4.5429,1.9907)--(-4.4919,2.0418)--(-4.4409,2.0928)--(-4.3898,2.1439)--(-4.3388,2.1949)--(-4.2877,2.2459)--(-4.2367,2.2970)--(-4.1856,2.3480)--(-4.1346,2.3991)--(-4.0835,2.4501)--(-4.0325,2.5012)--(-3.9815,2.5522)--(-3.9304,2.6033)--(-3.8794,2.6543)--(-3.8283,2.7053)--(-3.7773,2.7564)--(-3.7262,2.8074)--(-3.6752,2.8585)--(-3.6241,2.9095)--(-3.5731,2.9606)--(-3.5221,3.0116)--(-3.4710,3.0627)--(-3.4200,3.1137)--(-3.3689,3.1647)--(-3.3179,3.2158)--(-3.2668,3.2668);
\draw[violet!80!black,very thick] (-3.2668,3.2668)--(-3.1857,3.3460)--(-3.1026,3.4232)--(-3.0177,3.4983)--(-2.9309,3.5713)--(-2.8424,3.6422)--(-2.7521,3.7108)--(-2.6602,3.7772)--(-2.5667,3.8414)--(-2.4717,3.9032)--(-2.3752,3.9627)--(-2.2772,4.0198)--(-2.1779,4.0745)--(-2.0772,4.1267)--(-1.9753,4.1764)--(-1.8722,4.2236)--(-1.7680,4.2683)--(-1.6627,4.3104)--(-1.5564,4.3499)--(-1.4492,4.3868)--(-1.3411,4.4211)--(-1.2322,4.4526)--(-1.1226,4.4815)--(-1.0122,4.5077)--(-0.9013,4.5312)--(-0.7898,4.5520)--(-0.6779,4.5700)--(-0.5655,4.5853)--(-0.4528,4.5978)--(-0.3399,4.6075)--(-0.2267,4.6144)--(-0.1134,4.6186)--(0.0000,4.6200)--(0.1134,4.6186)--(0.2267,4.6144)--(0.3399,4.6075)--(0.4528,4.5978)--(0.5655,4.5853)--(0.6779,4.5700)--(0.7898,4.5520)--(0.9013,4.5312)--(1.0122,4.5077)--(1.1226,4.4815)--(1.2322,4.4526)--(1.3411,4.4211)--(1.4492,4.3868)--(1.5564,4.3499)--(1.6627,4.3104)--(1.7680,4.2683)--(1.8722,4.2236)--(1.9753,4.1764)--(2.0772,4.1267)--(2.1779,4.0745)--(2.2772,4.0198)--(2.3752,3.9627)--(2.4717,3.9032)--(2.5667,3.8414)--(2.6602,3.7772)--(2.7521,3.7108)--(2.8424,3.6422)--(2.9309,3.5713)--(3.0177,3.4983)--(3.1026,3.4232)--(3.1857,3.3460)--(3.2668,3.2668);
\draw[black] (-6.5337,0.0000)--(-6.6937,-0.2600)--(-6.3737,-0.2600)--(-6.5337,0.0000);
\draw (-6.8137,-0.2600)--(-6.2537,-0.2600);
\draw[black] (3.2668,3.2668)--(3.1068,3.0068)--(3.4268,3.0068)--(3.2668,3.2668);
\draw (3.1768,2.9368) circle (.055);
\draw (3.3568,2.9368) circle (.055);
\draw (2.9868,2.8668)--(3.5468,2.8668);
\draw[green!60!black] (-6.5337,0.5500)--(-6.2614,0.8222)--(-5.9892,1.0945)--(-5.7170,1.3667)--(-5.4447,1.6389)--(-5.1725,1.9112)--(-4.9002,2.1834)--(-4.6280,2.4557)--(-4.3558,2.7279)--(-4.0835,3.0001)--(-3.8113,3.2724)--(-3.5391,3.5446)--(-3.2668,3.8168);
\draw[->,thick,green!60!black] (-6.5337,0.5500)--(-6.5337,0.0000);
\draw[->,thick,green!60!black] (-6.2614,0.8222)--(-6.2614,0.2722);
\draw[->,thick,green!60!black] (-5.9892,1.0945)--(-5.9892,0.5445);
\draw[->,thick,green!60!black] (-5.7170,1.3667)--(-5.7170,0.8167);
\draw[->,thick,green!60!black] (-5.4447,1.6389)--(-5.4447,1.0889);
\draw[->,thick,green!60!black] (-5.1725,1.9112)--(-5.1725,1.3612);
\draw[->,thick,green!60!black] (-4.9002,2.1834)--(-4.9002,1.6334);
\draw[->,thick,green!60!black] (-4.6280,2.4557)--(-4.6280,1.9057);
\draw[->,thick,green!60!black] (-4.3558,2.7279)--(-4.3558,2.1779);
\draw[->,thick,green!60!black] (-4.0835,3.0001)--(-4.0835,2.4501);
\draw[->,thick,green!60!black] (-3.8113,3.2724)--(-3.8113,2.7224);
\draw[->,thick,green!60!black] (-3.5391,3.5446)--(-3.5391,2.9946);
\draw[->,thick,green!60!black] (-3.2668,3.8168)--(-3.2668,3.2668);
\draw[green!60!black] (-3.2668,3.8168)--(-2.8125,4.2153)--(-2.3100,4.5510)--(-1.7680,4.8183)--(-1.1957,5.0126)--(-0.6030,5.1305)--(0.0000,5.1700)--(0.6030,5.1305)--(1.1957,5.0126)--(1.7680,4.8183)--(2.3100,4.5510)--(2.8125,4.2153)--(3.2668,3.8168);
\draw[->,thick,green!60!black] (-3.2668,3.8168)--(-3.2668,3.2668);
\draw[->,thick,green!60!black] (-2.8125,4.2153)--(-2.8125,3.6653);
\draw[->,thick,green!60!black] (-2.3100,4.5510)--(-2.3100,4.0010);
\draw[->,thick,green!60!black] (-1.7680,4.8183)--(-1.7680,4.2683);
\draw[->,thick,green!60!black] (-1.1957,5.0126)--(-1.1957,4.4626);
\draw[->,thick,green!60!black] (-0.6030,5.1305)--(-0.6030,4.5805);
\draw[->,thick,green!60!black] (0.0000,5.1700)--(0.0000,4.6200);
\draw[->,thick,green!60!black] (0.6030,5.1305)--(0.6030,4.5805);
\draw[->,thick,green!60!black] (1.1957,5.0126)--(1.1957,4.4626);
\draw[->,thick,green!60!black] (1.7680,4.8183)--(1.7680,4.2683);
\draw[->,thick,green!60!black] (2.3100,4.5510)--(2.3100,4.0010);
\draw[->,thick,green!60!black] (2.8125,4.2153)--(2.8125,3.6653);
\draw[->,thick,green!60!black] (3.2668,3.8168)--(3.2668,3.2668);
\node[above] at (0.0000,5.4200) {$q=15\,\mathrm{kN/m}$};
\node[left] at (-6.67,0) {$A$};
\node[below right] at (-3.22,3.22) {$T$};
\node[left] at (3.08,2.98) {$C$};
\draw[dashed,gray] (0,0)--(-3.2668,3.2668);
\draw[dashed,gray] (0,0)--(3.2668,3.2668);
\node[below] at (0.0000,0.0000) {$O$};
\node[above] at (-1.0000,1.4000) {$R=7\,\mathrm{m}$};
\node[above] at (-5.60,.1) {$45^\circ$};
\node[below] at (0,-.36) {$d=0.50\,\mathrm{m}$};
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.2.1 — Geometría y cargas.</figcaption>

</figure>

Se adopta una carga vertical uniforme $q=15\,\text{kN/m}$ por unidad de proyección horizontal, como hipótesis de cálculo. Si la intensidad se define por longitud del eje, los resultados cambian; el enunciado no especifica esta distinción. El origen O se encuentra en el centro del arco.

$$A=(-7\sqrt{2},0),\qquad T=(-7/\sqrt{2},7/\sqrt{2}),\qquad C=(7/\sqrt{2},7/\sqrt{2}).$$

#### 8.2.1 Análisis de reacciones

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[violet!80!black,very thick] (-6.5337,0.0000)--(-6.4826,0.0510)--(-6.4316,0.1021)--(-6.3805,0.1531)--(-6.3295,0.2042)--(-6.2784,0.2552)--(-6.2274,0.3063)--(-6.1764,0.3573)--(-6.1253,0.4084)--(-6.0743,0.4594)--(-6.0232,0.5104)--(-5.9722,0.5615)--(-5.9211,0.6125)--(-5.8701,0.6636)--(-5.8190,0.7146)--(-5.7680,0.7657)--(-5.7170,0.8167)--(-5.6659,0.8678)--(-5.6149,0.9188)--(-5.5638,0.9698)--(-5.5128,1.0209)--(-5.4617,1.0719)--(-5.4107,1.1230)--(-5.3596,1.1740)--(-5.3086,1.2251)--(-5.2576,1.2761)--(-5.2065,1.3272)--(-5.1555,1.3782)--(-5.1044,1.4292)--(-5.0534,1.4803)--(-5.0023,1.5313)--(-4.9513,1.5824)--(-4.9002,1.6334)--(-4.8492,1.6845)--(-4.7982,1.7355)--(-4.7471,1.7865)--(-4.6961,1.8376)--(-4.6450,1.8886)--(-4.5940,1.9397)--(-4.5429,1.9907)--(-4.4919,2.0418)--(-4.4409,2.0928)--(-4.3898,2.1439)--(-4.3388,2.1949)--(-4.2877,2.2459)--(-4.2367,2.2970)--(-4.1856,2.3480)--(-4.1346,2.3991)--(-4.0835,2.4501)--(-4.0325,2.5012)--(-3.9815,2.5522)--(-3.9304,2.6033)--(-3.8794,2.6543)--(-3.8283,2.7053)--(-3.7773,2.7564)--(-3.7262,2.8074)--(-3.6752,2.8585)--(-3.6241,2.9095)--(-3.5731,2.9606)--(-3.5221,3.0116)--(-3.4710,3.0627)--(-3.4200,3.1137)--(-3.3689,3.1647)--(-3.3179,3.2158)--(-3.2668,3.2668);
\draw[violet!80!black,very thick] (-3.2668,3.2668)--(-3.1857,3.3460)--(-3.1026,3.4232)--(-3.0177,3.4983)--(-2.9309,3.5713)--(-2.8424,3.6422)--(-2.7521,3.7108)--(-2.6602,3.7772)--(-2.5667,3.8414)--(-2.4717,3.9032)--(-2.3752,3.9627)--(-2.2772,4.0198)--(-2.1779,4.0745)--(-2.0772,4.1267)--(-1.9753,4.1764)--(-1.8722,4.2236)--(-1.7680,4.2683)--(-1.6627,4.3104)--(-1.5564,4.3499)--(-1.4492,4.3868)--(-1.3411,4.4211)--(-1.2322,4.4526)--(-1.1226,4.4815)--(-1.0122,4.5077)--(-0.9013,4.5312)--(-0.7898,4.5520)--(-0.6779,4.5700)--(-0.5655,4.5853)--(-0.4528,4.5978)--(-0.3399,4.6075)--(-0.2267,4.6144)--(-0.1134,4.6186)--(0.0000,4.6200)--(0.1134,4.6186)--(0.2267,4.6144)--(0.3399,4.6075)--(0.4528,4.5978)--(0.5655,4.5853)--(0.6779,4.5700)--(0.7898,4.5520)--(0.9013,4.5312)--(1.0122,4.5077)--(1.1226,4.4815)--(1.2322,4.4526)--(1.3411,4.4211)--(1.4492,4.3868)--(1.5564,4.3499)--(1.6627,4.3104)--(1.7680,4.2683)--(1.8722,4.2236)--(1.9753,4.1764)--(2.0772,4.1267)--(2.1779,4.0745)--(2.2772,4.0198)--(2.3752,3.9627)--(2.4717,3.9032)--(2.5667,3.8414)--(2.6602,3.7772)--(2.7521,3.7108)--(2.8424,3.6422)--(2.9309,3.5713)--(3.0177,3.4983)--(3.1026,3.4232)--(3.1857,3.3460)--(3.2668,3.2668);
\draw[black] (-6.5337,0.0000)--(-6.6937,-0.2600)--(-6.3737,-0.2600)--(-6.5337,0.0000);
\draw (-6.8137,-0.2600)--(-6.2537,-0.2600);
\draw[black] (3.2668,3.2668)--(3.1068,3.0068)--(3.4268,3.0068)--(3.2668,3.2668);
\draw (3.1768,2.9368) circle (.055);
\draw (3.3568,2.9368) circle (.055);
\draw (2.9868,2.8668)--(3.5468,2.8668);
\draw[green!60!black] (-6.5337,0.5500)--(-6.2614,0.8222)--(-5.9892,1.0945)--(-5.7170,1.3667)--(-5.4447,1.6389)--(-5.1725,1.9112)--(-4.9002,2.1834)--(-4.6280,2.4557)--(-4.3558,2.7279)--(-4.0835,3.0001)--(-3.8113,3.2724)--(-3.5391,3.5446)--(-3.2668,3.8168);
\draw[->,thick,green!60!black] (-6.5337,0.5500)--(-6.5337,0.0000);
\draw[->,thick,green!60!black] (-6.2614,0.8222)--(-6.2614,0.2722);
\draw[->,thick,green!60!black] (-5.9892,1.0945)--(-5.9892,0.5445);
\draw[->,thick,green!60!black] (-5.7170,1.3667)--(-5.7170,0.8167);
\draw[->,thick,green!60!black] (-5.4447,1.6389)--(-5.4447,1.0889);
\draw[->,thick,green!60!black] (-5.1725,1.9112)--(-5.1725,1.3612);
\draw[->,thick,green!60!black] (-4.9002,2.1834)--(-4.9002,1.6334);
\draw[->,thick,green!60!black] (-4.6280,2.4557)--(-4.6280,1.9057);
\draw[->,thick,green!60!black] (-4.3558,2.7279)--(-4.3558,2.1779);
\draw[->,thick,green!60!black] (-4.0835,3.0001)--(-4.0835,2.4501);
\draw[->,thick,green!60!black] (-3.8113,3.2724)--(-3.8113,2.7224);
\draw[->,thick,green!60!black] (-3.5391,3.5446)--(-3.5391,2.9946);
\draw[->,thick,green!60!black] (-3.2668,3.8168)--(-3.2668,3.2668);
\draw[green!60!black] (-3.2668,3.8168)--(-2.8125,4.2153)--(-2.3100,4.5510)--(-1.7680,4.8183)--(-1.1957,5.0126)--(-0.6030,5.1305)--(0.0000,5.1700)--(0.6030,5.1305)--(1.1957,5.0126)--(1.7680,4.8183)--(2.3100,4.5510)--(2.8125,4.2153)--(3.2668,3.8168);
\draw[->,thick,green!60!black] (-3.2668,3.8168)--(-3.2668,3.2668);
\draw[->,thick,green!60!black] (-2.8125,4.2153)--(-2.8125,3.6653);
\draw[->,thick,green!60!black] (-2.3100,4.5510)--(-2.3100,4.0010);
\draw[->,thick,green!60!black] (-1.7680,4.8183)--(-1.7680,4.2683);
\draw[->,thick,green!60!black] (-1.1957,5.0126)--(-1.1957,4.4626);
\draw[->,thick,green!60!black] (-0.6030,5.1305)--(-0.6030,4.5805);
\draw[->,thick,green!60!black] (0.0000,5.1700)--(0.0000,4.6200);
\draw[->,thick,green!60!black] (0.6030,5.1305)--(0.6030,4.5805);
\draw[->,thick,green!60!black] (1.1957,5.0126)--(1.1957,4.4626);
\draw[->,thick,green!60!black] (1.7680,4.8183)--(1.7680,4.2683);
\draw[->,thick,green!60!black] (2.3100,4.5510)--(2.3100,4.0010);
\draw[->,thick,green!60!black] (2.8125,4.2153)--(2.8125,3.6653);
\draw[->,thick,green!60!black] (3.2668,3.8168)--(3.2668,3.2668);
\node[above] at (0.0000,5.4200) {$q=15\,\mathrm{kN/m}$};
\node[below left] at (-6.68,-.13) {$A$};
\node[below right] at (-3.22,3.22) {$T$};
\node[left] at (3.08,2.98) {$C$};
\draw[dashed,gray] (0,0)--(-3.2668,3.2668);
\draw[dashed,gray] (0,0)--(3.2668,3.2668);
\node[below] at (0.0000,0.0000) {$O$};
\node[above] at (-1.0000,1.4000) {$R=7\,\mathrm{m}$};
\node[above] at (-5.60,.1) {$45^\circ$};
\node[below] at (0,-.36) {$d=0.50\,\mathrm{m}$};
\draw[->,thick,blue] (-6.5337,-1.0000)--(-6.5337,-0.4200);
\node[blue,right] at (-6.5337,-1.0000) {$A_y$};
\draw[->,thick,blue] (3.2668,2.2668)--(3.2668,2.8468);
\node[blue,right] at (3.2668,2.2668) {$C_y$};
\draw[->,thick,blue] (-7.5337,0.0000)--(-6.5737,0.0000);
\node[blue,above] at (-7.5337,0.0000) {$A_x$};
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.2.2 — Diagrama de cuerpo libre.</figcaption>

</figure>

El sistema es isostático. La longitud horizontal cargada es $L=21/\sqrt{2}$ m y la resultante $qL$ actúa en el punto medio de dicha proyección.

$$\sum F_x=0\qquad A_x=0.$$

$$\sum M_A=0\qquad C_yL-qL\frac{L}{2}=0.$$

$$\sum F_y=0\qquad A_y+C_y-qL=0.$$

$$A_y=C_y=\frac{qL}{2}=111.37\,\text{kN}.$$

#### 8.2.2 Fuerzas internas por tramos

**Tramo AT.** Se mide $s$ desde A, con $0\leq s\leq7\,\text{m}$. La distancia horizontal al corte es $s/\sqrt{2}$. Se proyecta la fuerza vertical neta sobre la tangente y la normal exterior.

$$N=-\frac{A_y-qs/\sqrt{2}}{\sqrt{2}},\qquad V=\frac{A_y-qs/\sqrt{2}}{\sqrt{2}}.$$

$$M=A_y\frac{s}{\sqrt{2}}-\frac{qs^2}{4}.$$

**Tramo TC.** Se mide $\psi$ desde T hacia C, con $0\leq\psi\leq90^\circ$. La distancia horizontal desde A hasta el corte es

$$l=7\sqrt{2}-7\cos(45^\circ+\psi).$$

La inclinación de la tangente es $45^\circ-\psi$. Por equilibrio del segmento izquierdo:

$$N=-(A_y-ql)\sin(45^\circ-\psi),\qquad V=(A_y-ql)\cos(45^\circ-\psi).$$

$$M=A_yl-\frac{ql^2}{2}.$$

Las fuerzas y el momento son continuos en T; el momento es nulo en A y C.

| Sección | Coordenada | $N$ (kN) | $V$ (kN) | $M$ (kN·m) |
|---|---|---:|---:|---:|
| A | $s=0$ | $-78.75$ | $78.75$ | $0.00$ |
| T | $s=7$ | $-26.25$ | $26.25$ | $367.50$ |
| Máximo | $\psi=24.30^\circ$ | $-0.00$ | $0.00$ | $413.44$ |
| Clave | $\psi=45^\circ$ | $0.00$ | $-37.12$ | $367.50$ |
| C | $\psi=90^\circ$ | $-78.75$ | $-78.75$ | $0.00$ |

#### 8.2.3 Diagramas

Tracción positiva para N; las ordenadas positivas de N y V se representan hacia la normal exterior. M se dibuja del lado de la fibra traccionada.

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[red!16,line width=3pt,line cap=butt] (-6.5337,0.0000)--(-5.6498,-0.8839)
  (-6.4928,0.0408)--(-5.6163,-0.8357)
  (-6.4520,0.0817)--(-5.5828,-0.7875)
  (-6.4112,0.1225)--(-5.5494,-0.7393)
  (-6.3703,0.1633)--(-5.5159,-0.6911)
  (-6.3295,0.2042)--(-5.4824,-0.6429)
  (-6.2887,0.2450)--(-5.4490,-0.5947)
  (-6.2478,0.2858)--(-5.4155,-0.5465)
  (-6.2070,0.3267)--(-5.3820,-0.4983)
  (-6.1661,0.3675)--(-5.3486,-0.4501)
  (-6.1253,0.4084)--(-5.3151,-0.4019)
  (-6.0845,0.4492)--(-5.2816,-0.3537)
  (-6.0436,0.4900)--(-5.2481,-0.3055)
  (-6.0028,0.5309)--(-5.2147,-0.2573)
  (-5.9620,0.5717)--(-5.1812,-0.2091)
  (-5.9211,0.6125)--(-5.1477,-0.1609)
  (-5.8803,0.6534)--(-5.1143,-0.1127)
  (-5.8395,0.6942)--(-5.0808,-0.0645)
  (-5.7986,0.7350)--(-5.0473,-0.0163)
  (-5.7578,0.7759)--(-5.0139,0.0319)
  (-5.7170,0.8167)--(-4.9804,0.0801)
  (-5.6761,0.8575)--(-4.9469,0.1283)
  (-5.6353,0.8984)--(-4.9134,0.1765)
  (-5.5945,0.9392)--(-4.8800,0.2247)
  (-5.5536,0.9800)--(-4.8465,0.2729)
  (-5.5128,1.0209)--(-4.8130,0.3211)
  (-5.4719,1.0617)--(-4.7796,0.3693)
  (-5.4311,1.1026)--(-4.7461,0.4175)
  (-5.3903,1.1434)--(-4.7126,0.4657)
  (-5.3494,1.1842)--(-4.6792,0.5139)
  (-5.3086,1.2251)--(-4.6457,0.5621)
  (-5.2678,1.2659)--(-4.6122,0.6104)
  (-5.2269,1.3067)--(-4.5788,0.6586)
  (-5.1861,1.3476)--(-4.5453,0.7068)
  (-5.1453,1.3884)--(-4.5118,0.7550)
  (-5.1044,1.4292)--(-4.4783,0.8032)
  (-5.0636,1.4701)--(-4.4449,0.8514)
  (-5.0228,1.5109)--(-4.4114,0.8996)
  (-4.9819,1.5517)--(-4.3779,0.9478)
  (-4.9411,1.5926)--(-4.3445,0.9960)
  (-4.9002,1.6334)--(-4.3110,1.0442)
  (-4.8594,1.6743)--(-4.2775,1.0924)
  (-4.8186,1.7151)--(-4.2441,1.1406)
  (-4.7777,1.7559)--(-4.2106,1.1888)
  (-4.7369,1.7968)--(-4.1771,1.2370)
  (-4.6961,1.8376)--(-4.1436,1.2852)
  (-4.6552,1.8784)--(-4.1102,1.3334)
  (-4.6144,1.9193)--(-4.0767,1.3816)
  (-4.5736,1.9601)--(-4.0432,1.4298)
  (-4.5327,2.0009)--(-4.0098,1.4780)
  (-4.4919,2.0418)--(-3.9763,1.5262)
  (-4.4511,2.0826)--(-3.9428,1.5744)
  (-4.4102,2.1234)--(-3.9094,1.6226)
  (-4.3694,2.1643)--(-3.8759,1.6708)
  (-4.3286,2.2051)--(-3.8424,1.7190)
  (-4.2877,2.2459)--(-3.8089,1.7672)
  (-4.2469,2.2868)--(-3.7755,1.8154)
  (-4.2060,2.3276)--(-3.7420,1.8636)
  (-4.1652,2.3685)--(-3.7085,1.9118)
  (-4.1244,2.4093)--(-3.6751,1.9600)
  (-4.0835,2.4501)--(-3.6416,2.0082)
  (-4.0427,2.4910)--(-3.6081,2.0564)
  (-4.0019,2.5318)--(-3.5747,2.1046)
  (-3.9610,2.5726)--(-3.5412,2.1528)
  (-3.9202,2.6135)--(-3.5077,2.2010)
  (-3.8794,2.6543)--(-3.4743,2.2492)
  (-3.8385,2.6951)--(-3.4408,2.2974)
  (-3.7977,2.7360)--(-3.4073,2.3456)
  (-3.7569,2.7768)--(-3.3738,2.3938)
  (-3.7160,2.8176)--(-3.3404,2.4420)
  (-3.6752,2.8585)--(-3.3069,2.4902)
  (-3.6344,2.8993)--(-3.2734,2.5384)
  (-3.5935,2.9401)--(-3.2400,2.5866)
  (-3.5527,2.9810)--(-3.2065,2.6348)
  (-3.5118,3.0218)--(-3.1730,2.6830)
  (-3.4710,3.0627)--(-3.1396,2.7312)
  (-3.4302,3.1035)--(-3.1061,2.7794)
  (-3.3893,3.1443)--(-3.0726,2.8276)
  (-3.3485,3.1852)--(-3.0391,2.8758)
  (-3.3077,3.2260)--(-3.0057,2.9240)
  (-3.2668,3.2668)--(-2.9722,2.9722);
\draw[red,thin] (-5.6498,-0.8839)--(-5.6163,-0.8357)--(-5.5828,-0.7875)--(-5.5494,-0.7393)--(-5.5159,-0.6911)--(-5.4824,-0.6429)--(-5.4490,-0.5947)--(-5.4155,-0.5465)--(-5.3820,-0.4983)--(-5.3486,-0.4501)--(-5.3151,-0.4019)--(-5.2816,-0.3537)--(-5.2481,-0.3055)--(-5.2147,-0.2573)--(-5.1812,-0.2091)--(-5.1477,-0.1609)--(-5.1143,-0.1127)--(-5.0808,-0.0645)--(-5.0473,-0.0163)--(-5.0139,0.0319)--(-4.9804,0.0801)--(-4.9469,0.1283)--(-4.9134,0.1765)--(-4.8800,0.2247)--(-4.8465,0.2729)--(-4.8130,0.3211)--(-4.7796,0.3693)--(-4.7461,0.4175)--(-4.7126,0.4657)--(-4.6792,0.5139)--(-4.6457,0.5621)--(-4.6122,0.6104)--(-4.5788,0.6586)--(-4.5453,0.7068)--(-4.5118,0.7550)--(-4.4783,0.8032)--(-4.4449,0.8514)--(-4.4114,0.8996)--(-4.3779,0.9478)--(-4.3445,0.9960)--(-4.3110,1.0442)--(-4.2775,1.0924)--(-4.2441,1.1406)--(-4.2106,1.1888)--(-4.1771,1.2370)--(-4.1436,1.2852)--(-4.1102,1.3334)--(-4.0767,1.3816)--(-4.0432,1.4298)--(-4.0098,1.4780)--(-3.9763,1.5262)--(-3.9428,1.5744)--(-3.9094,1.6226)--(-3.8759,1.6708)--(-3.8424,1.7190)--(-3.8089,1.7672)--(-3.7755,1.8154)--(-3.7420,1.8636)--(-3.7085,1.9118)--(-3.6751,1.9600)--(-3.6416,2.0082)--(-3.6081,2.0564)--(-3.5747,2.1046)--(-3.5412,2.1528)--(-3.5077,2.2010)--(-3.4743,2.2492)--(-3.4408,2.2974)--(-3.4073,2.3456)--(-3.3738,2.3938)--(-3.3404,2.4420)--(-3.3069,2.4902)--(-3.2734,2.5384)--(-3.2400,2.5866)--(-3.2065,2.6348)--(-3.1730,2.6830)--(-3.1396,2.7312)--(-3.1061,2.7794)--(-3.0726,2.8276)--(-3.0391,2.8758)--(-3.0057,2.9240)--(-2.9722,2.9722);
\draw[red!55,thin] (-6.5337,0.0000)--(-5.6498,-0.8839);
\draw[red!55,thin] (-6.3617,0.1719)--(-5.5089,-0.6809);
\draw[red!55,thin] (-6.1898,0.3439)--(-5.3679,-0.4780);
\draw[red!55,thin] (-6.0179,0.5158)--(-5.2270,-0.2750);
\draw[red!55,thin] (-5.8459,0.6878)--(-5.0861,-0.0721);
\draw[red!55,thin] (-5.6740,0.8597)--(-4.9452,0.1309);
\draw[red!55,thin] (-5.5020,1.0316)--(-4.8042,0.3338);
\draw[red!55,thin] (-5.3301,1.2036)--(-4.6633,0.5368);
\draw[red!55,thin] (-5.1582,1.3755)--(-4.5224,0.7397);
\draw[red!55,thin] (-4.9862,1.5474)--(-4.3815,0.9427);
\draw[red!55,thin] (-4.8143,1.7194)--(-4.2405,1.1456);
\draw[red!55,thin] (-4.6423,1.8913)--(-4.0996,1.3486);
\draw[red!55,thin] (-4.4704,2.0633)--(-3.9587,1.5515);
\draw[red!55,thin] (-4.2985,2.2352)--(-3.8178,1.7545);
\draw[red!55,thin] (-4.1265,2.4071)--(-3.6768,1.9574);
\draw[red!55,thin] (-3.9546,2.5791)--(-3.5359,2.1604);
\draw[red!55,thin] (-3.7826,2.7510)--(-3.3950,2.3633);
\draw[red!55,thin] (-3.6107,2.9230)--(-3.2541,2.5663);
\draw[red!55,thin] (-3.4388,3.0949)--(-3.1131,2.7693);
\draw[red!55,thin] (-3.2668,3.2668)--(-2.9722,2.9722);
\node[left,font=\normalsize] at (-5.6498,-0.8839) {$-78.75$};
\node[left,font=\normalsize] at (-3.42,3.27) {$-26.25$};
\draw[red!16,line width=3pt,line cap=butt] (-3.2668,3.2668)--(-2.9722,2.9722)
  (-3.2021,3.3303)--(-2.9302,3.0476)
  (-3.1361,3.3926)--(-2.8863,3.1224)
  (-3.0688,3.4535)--(-2.8404,3.1964)
  (-3.0004,3.5131)--(-2.7924,3.2695)
  (-2.9309,3.5713)--(-2.7425,3.3418)
  (-2.8602,3.6282)--(-2.6906,3.4130)
  (-2.7884,3.6836)--(-2.6366,3.4831)
  (-2.7156,3.7377)--(-2.5807,3.5520)
  (-2.6417,3.7903)--(-2.5227,3.6196)
  (-2.5667,3.8414)--(-2.4628,3.6859)
  (-2.4908,3.8910)--(-2.4009,3.7506)
  (-2.4139,3.9392)--(-2.3371,3.8138)
  (-2.3361,3.9858)--(-2.2713,3.8752)
  (-2.2574,4.0309)--(-2.2037,3.9350)
  (-2.1779,4.0745)--(-2.1342,3.9928)
  (-2.0974,4.1165)--(-2.0629,4.0487)
  (-2.0162,4.1568)--(-1.9899,4.1026)
  (-1.9342,4.1956)--(-1.9152,4.1544)
  (-1.8515,4.2328)--(-1.8388,4.2039)
  (-1.7680,4.2683)--(-1.7609,4.2512)
  (-1.6839,4.3022)--(-1.6814,4.2960)
  (-1.5991,4.3344)--(-1.6005,4.3385)
  (-1.5137,4.3650)--(-1.5183,4.3784)
  (-1.4277,4.3939)--(-1.4347,4.4157)
  (-1.3411,4.4211)--(-1.3500,4.4504)
  (-1.2541,4.4465)--(-1.2641,4.4823)
  (-1.1665,4.4703)--(-1.1772,4.5115)
  (-1.0785,4.4923)--(-1.0894,4.5378)
  (-0.9901,4.5127)--(-1.0008,4.5612)
  (-0.9013,4.5312)--(-0.9114,4.5818)
  (-0.8122,4.5481)--(-0.8213,4.5993)
  (-0.7227,4.5631)--(-0.7308,4.6139)
  (-0.6330,4.5764)--(-0.6398,4.6254)
  (-0.5430,4.5880)--(-0.5485,4.6339)
  (-0.4528,4.5978)--(-0.4569,4.6393)
  (-0.3625,4.6058)--(-0.3653,4.6416)
  (-0.2720,4.6120)--(-0.2737,4.6409)
  (-0.1814,4.6164)--(-0.1822,4.6370)
  (-0.0907,4.6191)--(-0.0909,4.6300)
  (0.0907,4.6191)--(0.0905,4.6069)
  (0.1814,4.6164)--(0.1804,4.5908)
  (0.2720,4.6120)--(0.2696,4.5716)
  (0.3625,4.6058)--(0.3580,4.5494)
  (0.4528,4.5978)--(0.4456,4.5243)
  (0.5430,4.5880)--(0.5322,4.4963)
  (0.6330,4.5764)--(0.6176,4.4655)
  (0.7227,4.5631)--(0.7019,4.4318)
  (0.8122,4.5481)--(0.7849,4.3954)
  (0.9013,4.5312)--(0.8665,4.3563)
  (0.9901,4.5127)--(0.9466,4.3145)
  (1.0785,4.4923)--(1.0252,4.2703)
  (1.1665,4.4703)--(1.1021,4.2235)
  (1.2541,4.4465)--(1.1773,4.1744)
  (1.3411,4.4211)--(1.2507,4.1230)
  (1.4277,4.3939)--(1.3222,4.0693)
  (1.5137,4.3650)--(1.3918,4.0136)
  (1.5991,4.3344)--(1.4594,3.9558)
  (1.6839,4.3022)--(1.5249,3.8961)
  (1.7680,4.2683)--(1.5883,3.8345)
  (1.8515,4.2328)--(1.6496,3.7712)
  (1.9342,4.1956)--(1.7086,3.7063)
  (2.0162,4.1568)--(1.7655,3.6399)
  (2.0974,4.1165)--(1.8200,3.5720)
  (2.1779,4.0745)--(1.8723,3.5029)
  (2.2574,4.0309)--(1.9223,3.4325)
  (2.3361,3.9858)--(1.9700,3.3611)
  (2.4139,3.9392)--(2.0153,3.2887)
  (2.4908,3.8910)--(2.0584,3.2155)
  (2.5667,3.8414)--(2.0991,3.1415)
  (2.6417,3.7903)--(2.1374,3.0668)
  (2.7156,3.7377)--(2.1735,2.9916)
  (2.7884,3.6836)--(2.2073,2.9160)
  (2.8602,3.6282)--(2.2389,2.8400)
  (2.9309,3.5713)--(2.2682,2.7638)
  (3.0004,3.5131)--(2.2954,2.6875)
  (3.0688,3.4535)--(2.3204,2.6112)
  (3.1361,3.3926)--(2.3433,2.5349)
  (3.2021,3.3303)--(2.3641,2.4588)
  (3.2668,3.2668)--(2.3829,2.3829);
\draw[red,thin] (-2.9722,2.9722)--(-2.9302,3.0476)--(-2.8863,3.1224)--(-2.8404,3.1964)--(-2.7924,3.2695)--(-2.7425,3.3418)--(-2.6906,3.4130)--(-2.6366,3.4831)--(-2.5807,3.5520)--(-2.5227,3.6196)--(-2.4628,3.6859)--(-2.4009,3.7506)--(-2.3371,3.8138)--(-2.2713,3.8752)--(-2.2037,3.9350)--(-2.1342,3.9928)--(-2.0629,4.0487)--(-1.9899,4.1026)--(-1.9152,4.1544)--(-1.8388,4.2039)--(-1.7609,4.2512)--(-1.6814,4.2960)--(-1.6005,4.3385)--(-1.5183,4.3784)--(-1.4347,4.4157)--(-1.3500,4.4504)--(-1.2641,4.4823)--(-1.1772,4.5115)--(-1.0894,4.5378)--(-1.0008,4.5612)--(-0.9114,4.5818)--(-0.8213,4.5993)--(-0.7308,4.6139)--(-0.6398,4.6254)--(-0.5485,4.6339)--(-0.4569,4.6393)--(-0.3653,4.6416)--(-0.2737,4.6409)--(-0.1822,4.6370)--(-0.0909,4.6300)--(0.0000,4.6200)--(0.0905,4.6069)--(0.1804,4.5908)--(0.2696,4.5716)--(0.3580,4.5494)--(0.4456,4.5243)--(0.5322,4.4963)--(0.6176,4.4655)--(0.7019,4.4318)--(0.7849,4.3954)--(0.8665,4.3563)--(0.9466,4.3145)--(1.0252,4.2703)--(1.1021,4.2235)--(1.1773,4.1744)--(1.2507,4.1230)--(1.3222,4.0693)--(1.3918,4.0136)--(1.4594,3.9558)--(1.5249,3.8961)--(1.5883,3.8345)--(1.6496,3.7712)--(1.7086,3.7063)--(1.7655,3.6399)--(1.8200,3.5720)--(1.8723,3.5029)--(1.9223,3.4325)--(1.9700,3.3611)--(2.0153,3.2887)--(2.0584,3.2155)--(2.0991,3.1415)--(2.1374,3.0668)--(2.1735,2.9916)--(2.2073,2.9160)--(2.2389,2.8400)--(2.2682,2.7638)--(2.2954,2.6875)--(2.3204,2.6112)--(2.3433,2.5349)--(2.3641,2.4588)--(2.3829,2.3829);
\draw[red!55,thin] (-3.2668,3.2668)--(-2.9722,2.9722);
\draw[red!55,thin] (-2.9859,3.5254)--(-2.7821,3.2848);
\draw[red!55,thin] (-2.6846,3.7600)--(-2.5565,3.5807);
\draw[red!55,thin] (-2.3649,3.9688)--(-2.2958,3.8528);
\draw[red!55,thin] (-2.0291,4.1506)--(-2.0016,4.0942);
\draw[red!55,thin] (-1.6794,4.3040)--(-1.6772,4.2983);
\draw[red!55,thin] (-1.3183,4.4279)--(-1.3275,4.4590);
\draw[red!55,thin] (-0.9481,4.5217)--(-0.9585,4.5713);
\draw[red!55,thin] (-0.5715,4.5845)--(-0.5773,4.6315);
\draw[red!55,thin] (-0.1909,4.6161)--(-0.1918,4.6375);
\draw[red!55,thin] (0.1909,4.6161)--(0.1898,4.5889);
\draw[red!55,thin] (0.5715,4.5845)--(0.5593,4.4869);
\draw[red!55,thin] (0.9481,4.5217)--(0.9089,4.3346);
\draw[red!55,thin] (1.3183,4.4279)--(1.2316,4.1367);
\draw[red!55,thin] (1.6794,4.3040)--(1.5215,3.8992);
\draw[red!55,thin] (2.0291,4.1506)--(1.7742,3.6292);
\draw[red!55,thin] (2.3649,3.9688)--(1.9870,3.3346);
\draw[red!55,thin] (2.6846,3.7600)--(2.1586,3.0233);
\draw[red!55,thin] (2.9859,3.5254)--(2.2898,2.7036);
\draw[red!55,thin] (3.2668,3.2668)--(2.3829,2.3829);
\node[below,font=\normalsize] at (-1.6334,4.3216) {$0$};
\node[above,font=\normalsize] at (0.0000,4.6200) {$0$};
\node[right,font=\normalsize] at (2.3829,2.3829) {$-78.75$};
\draw[violet!80!black,very thick] (-6.5337,0.0000)--(-6.4826,0.0510)--(-6.4316,0.1021)--(-6.3805,0.1531)--(-6.3295,0.2042)--(-6.2784,0.2552)--(-6.2274,0.3063)--(-6.1764,0.3573)--(-6.1253,0.4084)--(-6.0743,0.4594)--(-6.0232,0.5104)--(-5.9722,0.5615)--(-5.9211,0.6125)--(-5.8701,0.6636)--(-5.8190,0.7146)--(-5.7680,0.7657)--(-5.7170,0.8167)--(-5.6659,0.8678)--(-5.6149,0.9188)--(-5.5638,0.9698)--(-5.5128,1.0209)--(-5.4617,1.0719)--(-5.4107,1.1230)--(-5.3596,1.1740)--(-5.3086,1.2251)--(-5.2576,1.2761)--(-5.2065,1.3272)--(-5.1555,1.3782)--(-5.1044,1.4292)--(-5.0534,1.4803)--(-5.0023,1.5313)--(-4.9513,1.5824)--(-4.9002,1.6334)--(-4.8492,1.6845)--(-4.7982,1.7355)--(-4.7471,1.7865)--(-4.6961,1.8376)--(-4.6450,1.8886)--(-4.5940,1.9397)--(-4.5429,1.9907)--(-4.4919,2.0418)--(-4.4409,2.0928)--(-4.3898,2.1439)--(-4.3388,2.1949)--(-4.2877,2.2459)--(-4.2367,2.2970)--(-4.1856,2.3480)--(-4.1346,2.3991)--(-4.0835,2.4501)--(-4.0325,2.5012)--(-3.9815,2.5522)--(-3.9304,2.6033)--(-3.8794,2.6543)--(-3.8283,2.7053)--(-3.7773,2.7564)--(-3.7262,2.8074)--(-3.6752,2.8585)--(-3.6241,2.9095)--(-3.5731,2.9606)--(-3.5221,3.0116)--(-3.4710,3.0627)--(-3.4200,3.1137)--(-3.3689,3.1647)--(-3.3179,3.2158)--(-3.2668,3.2668);
\draw[violet!80!black,very thick] (-3.2668,3.2668)--(-3.1857,3.3460)--(-3.1026,3.4232)--(-3.0177,3.4983)--(-2.9309,3.5713)--(-2.8424,3.6422)--(-2.7521,3.7108)--(-2.6602,3.7772)--(-2.5667,3.8414)--(-2.4717,3.9032)--(-2.3752,3.9627)--(-2.2772,4.0198)--(-2.1779,4.0745)--(-2.0772,4.1267)--(-1.9753,4.1764)--(-1.8722,4.2236)--(-1.7680,4.2683)--(-1.6627,4.3104)--(-1.5564,4.3499)--(-1.4492,4.3868)--(-1.3411,4.4211)--(-1.2322,4.4526)--(-1.1226,4.4815)--(-1.0122,4.5077)--(-0.9013,4.5312)--(-0.7898,4.5520)--(-0.6779,4.5700)--(-0.5655,4.5853)--(-0.4528,4.5978)--(-0.3399,4.6075)--(-0.2267,4.6144)--(-0.1134,4.6186)--(0.0000,4.6200)--(0.1134,4.6186)--(0.2267,4.6144)--(0.3399,4.6075)--(0.4528,4.5978)--(0.5655,4.5853)--(0.6779,4.5700)--(0.7898,4.5520)--(0.9013,4.5312)--(1.0122,4.5077)--(1.1226,4.4815)--(1.2322,4.4526)--(1.3411,4.4211)--(1.4492,4.3868)--(1.5564,4.3499)--(1.6627,4.3104)--(1.7680,4.2683)--(1.8722,4.2236)--(1.9753,4.1764)--(2.0772,4.1267)--(2.1779,4.0745)--(2.2772,4.0198)--(2.3752,3.9627)--(2.4717,3.9032)--(2.5667,3.8414)--(2.6602,3.7772)--(2.7521,3.7108)--(2.8424,3.6422)--(2.9309,3.5713)--(3.0177,3.4983)--(3.1026,3.4232)--(3.1857,3.3460)--(3.2668,3.2668);
\draw[black] (-6.5337,0.0000)--(-6.6937,-0.2600)--(-6.3737,-0.2600)--(-6.5337,0.0000);
\draw (-6.8137,-0.2600)--(-6.2537,-0.2600);
\draw[black] (3.2668,3.2668)--(3.1068,3.0068)--(3.4268,3.0068)--(3.2668,3.2668);
\draw (3.1768,2.9368) circle (.055);
\draw (3.3568,2.9368) circle (.055);
\draw (2.9868,2.8668)--(3.5468,2.8668);
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.2.3 — Diagrama de fuerza normal.</figcaption>

</figure>

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[blue!16,line width=3pt,line cap=butt] (-6.5337,0.0000)--(-7.4015,0.8678)
  (-6.4928,0.0408)--(-7.3534,0.9014)
  (-6.4520,0.0817)--(-7.3054,0.9350)
  (-6.4112,0.1225)--(-7.2573,0.9686)
  (-6.3703,0.1633)--(-7.2092,1.0022)
  (-6.3295,0.2042)--(-7.1612,1.0358)
  (-6.2887,0.2450)--(-7.1131,1.0694)
  (-6.2478,0.2858)--(-7.0650,1.1030)
  (-6.2070,0.3267)--(-7.0169,1.1366)
  (-6.1661,0.3675)--(-6.9689,1.1703)
  (-6.1253,0.4084)--(-6.9208,1.2039)
  (-6.0845,0.4492)--(-6.8727,1.2375)
  (-6.0436,0.4900)--(-6.8247,1.2711)
  (-6.0028,0.5309)--(-6.7766,1.3047)
  (-5.9620,0.5717)--(-6.7285,1.3383)
  (-5.9211,0.6125)--(-6.6805,1.3719)
  (-5.8803,0.6534)--(-6.6324,1.4055)
  (-5.8395,0.6942)--(-6.5843,1.4391)
  (-5.7986,0.7350)--(-6.5363,1.4727)
  (-5.7578,0.7759)--(-6.4882,1.5063)
  (-5.7170,0.8167)--(-6.4401,1.5399)
  (-5.6761,0.8575)--(-6.3921,1.5735)
  (-5.6353,0.8984)--(-6.3440,1.6071)
  (-5.5945,0.9392)--(-6.2959,1.6407)
  (-5.5536,0.9800)--(-6.2479,1.6743)
  (-5.5128,1.0209)--(-6.1998,1.7079)
  (-5.4719,1.0617)--(-6.1517,1.7415)
  (-5.4311,1.1026)--(-6.1037,1.7751)
  (-5.3903,1.1434)--(-6.0556,1.8087)
  (-5.3494,1.1842)--(-6.0075,1.8423)
  (-5.3086,1.2251)--(-5.9595,1.8759)
  (-5.2678,1.2659)--(-5.9114,1.9095)
  (-5.2269,1.3067)--(-5.8633,1.9431)
  (-5.1861,1.3476)--(-5.8153,1.9767)
  (-5.1453,1.3884)--(-5.7672,2.0103)
  (-5.1044,1.4292)--(-5.7191,2.0439)
  (-5.0636,1.4701)--(-5.6711,2.0775)
  (-5.0228,1.5109)--(-5.6230,2.1112)
  (-4.9819,1.5517)--(-5.5749,2.1448)
  (-4.9411,1.5926)--(-5.5269,2.1784)
  (-4.9002,1.6334)--(-5.4788,2.2120)
  (-4.8594,1.6743)--(-5.4307,2.2456)
  (-4.8186,1.7151)--(-5.3827,2.2792)
  (-4.7777,1.7559)--(-5.3346,2.3128)
  (-4.7369,1.7968)--(-5.2865,2.3464)
  (-4.6961,1.8376)--(-5.2385,2.3800)
  (-4.6552,1.8784)--(-5.1904,2.4136)
  (-4.6144,1.9193)--(-5.1423,2.4472)
  (-4.5736,1.9601)--(-5.0943,2.4808)
  (-4.5327,2.0009)--(-5.0462,2.5144)
  (-4.4919,2.0418)--(-4.9981,2.5480)
  (-4.4511,2.0826)--(-4.9501,2.5816)
  (-4.4102,2.1234)--(-4.9020,2.6152)
  (-4.3694,2.1643)--(-4.8539,2.6488)
  (-4.3286,2.2051)--(-4.8059,2.6824)
  (-4.2877,2.2459)--(-4.7578,2.7160)
  (-4.2469,2.2868)--(-4.7097,2.7496)
  (-4.2060,2.3276)--(-4.6617,2.7832)
  (-4.1652,2.3685)--(-4.6136,2.8168)
  (-4.1244,2.4093)--(-4.5655,2.8504)
  (-4.0835,2.4501)--(-4.5175,2.8840)
  (-4.0427,2.4910)--(-4.4694,2.9176)
  (-4.0019,2.5318)--(-4.4213,2.9512)
  (-3.9610,2.5726)--(-4.3733,2.9848)
  (-3.9202,2.6135)--(-4.3252,3.0184)
  (-3.8794,2.6543)--(-4.2771,3.0521)
  (-3.8385,2.6951)--(-4.2290,3.0857)
  (-3.7977,2.7360)--(-4.1810,3.1193)
  (-3.7569,2.7768)--(-4.1329,3.1529)
  (-3.7160,2.8176)--(-4.0848,3.1865)
  (-3.6752,2.8585)--(-4.0368,3.2201)
  (-3.6344,2.8993)--(-3.9887,3.2537)
  (-3.5935,2.9401)--(-3.9406,3.2873)
  (-3.5527,2.9810)--(-3.8926,3.3209)
  (-3.5118,3.0218)--(-3.8445,3.3545)
  (-3.4710,3.0627)--(-3.7964,3.3881)
  (-3.4302,3.1035)--(-3.7484,3.4217)
  (-3.3893,3.1443)--(-3.7003,3.4553)
  (-3.3485,3.1852)--(-3.6522,3.4889)
  (-3.3077,3.2260)--(-3.6042,3.5225)
  (-3.2668,3.2668)--(-3.5561,3.5561);
\draw[blue,thin] (-7.4015,0.8678)--(-7.3534,0.9014)--(-7.3054,0.9350)--(-7.2573,0.9686)--(-7.2092,1.0022)--(-7.1612,1.0358)--(-7.1131,1.0694)--(-7.0650,1.1030)--(-7.0169,1.1366)--(-6.9689,1.1703)--(-6.9208,1.2039)--(-6.8727,1.2375)--(-6.8247,1.2711)--(-6.7766,1.3047)--(-6.7285,1.3383)--(-6.6805,1.3719)--(-6.6324,1.4055)--(-6.5843,1.4391)--(-6.5363,1.4727)--(-6.4882,1.5063)--(-6.4401,1.5399)--(-6.3921,1.5735)--(-6.3440,1.6071)--(-6.2959,1.6407)--(-6.2479,1.6743)--(-6.1998,1.7079)--(-6.1517,1.7415)--(-6.1037,1.7751)--(-6.0556,1.8087)--(-6.0075,1.8423)--(-5.9595,1.8759)--(-5.9114,1.9095)--(-5.8633,1.9431)--(-5.8153,1.9767)--(-5.7672,2.0103)--(-5.7191,2.0439)--(-5.6711,2.0775)--(-5.6230,2.1112)--(-5.5749,2.1448)--(-5.5269,2.1784)--(-5.4788,2.2120)--(-5.4307,2.2456)--(-5.3827,2.2792)--(-5.3346,2.3128)--(-5.2865,2.3464)--(-5.2385,2.3800)--(-5.1904,2.4136)--(-5.1423,2.4472)--(-5.0943,2.4808)--(-5.0462,2.5144)--(-4.9981,2.5480)--(-4.9501,2.5816)--(-4.9020,2.6152)--(-4.8539,2.6488)--(-4.8059,2.6824)--(-4.7578,2.7160)--(-4.7097,2.7496)--(-4.6617,2.7832)--(-4.6136,2.8168)--(-4.5655,2.8504)--(-4.5175,2.8840)--(-4.4694,2.9176)--(-4.4213,2.9512)--(-4.3733,2.9848)--(-4.3252,3.0184)--(-4.2771,3.0521)--(-4.2290,3.0857)--(-4.1810,3.1193)--(-4.1329,3.1529)--(-4.0848,3.1865)--(-4.0368,3.2201)--(-3.9887,3.2537)--(-3.9406,3.2873)--(-3.8926,3.3209)--(-3.8445,3.3545)--(-3.7964,3.3881)--(-3.7484,3.4217)--(-3.7003,3.4553)--(-3.6522,3.4889)--(-3.6042,3.5225)--(-3.5561,3.5561);
\draw[blue!55,thin] (-6.5337,0.0000)--(-7.4015,0.8678);
\draw[blue!55,thin] (-6.3617,0.1719)--(-7.1991,1.0093);
\draw[blue!55,thin] (-6.1898,0.3439)--(-6.9967,1.1508);
\draw[blue!55,thin] (-6.0179,0.5158)--(-6.7943,1.2923);
\draw[blue!55,thin] (-5.8459,0.6878)--(-6.5919,1.4338);
\draw[blue!55,thin] (-5.6740,0.8597)--(-6.3895,1.5753);
\draw[blue!55,thin] (-5.5020,1.0316)--(-6.1872,1.7168);
\draw[blue!55,thin] (-5.3301,1.2036)--(-5.9848,1.8582);
\draw[blue!55,thin] (-5.1582,1.3755)--(-5.7824,1.9997);
\draw[blue!55,thin] (-4.9862,1.5474)--(-5.5800,2.1412);
\draw[blue!55,thin] (-4.8143,1.7194)--(-5.3776,2.2827);
\draw[blue!55,thin] (-4.6423,1.8913)--(-5.1752,2.4242);
\draw[blue!55,thin] (-4.4704,2.0633)--(-4.9728,2.5657);
\draw[blue!55,thin] (-4.2985,2.2352)--(-4.7704,2.7072);
\draw[blue!55,thin] (-4.1265,2.4071)--(-4.5680,2.8487);
\draw[blue!55,thin] (-3.9546,2.5791)--(-4.3657,2.9902);
\draw[blue!55,thin] (-3.7826,2.7510)--(-4.1633,3.1316);
\draw[blue!55,thin] (-3.6107,2.9230)--(-3.9609,3.2731);
\draw[blue!55,thin] (-3.4388,3.0949)--(-3.7585,3.4146);
\draw[blue!55,thin] (-3.2668,3.2668)--(-3.5561,3.5561);
\node[left,font=\normalsize] at (-7.4015,0.8678) {$+78.75$};
\node[above left,font=\normalsize] at (-3.5561,3.5561) {$+26.25$};
\draw[blue!16,line width=3pt,line cap=butt] (-3.2668,3.2668)--(-3.5561,3.5561)
  (-3.2021,3.3303)--(-3.4797,3.6191)
  (-3.1361,3.3926)--(-3.4014,3.6796)
  (-3.0688,3.4535)--(-3.3213,3.7376)
  (-3.0004,3.5131)--(-3.2396,3.7930)
  (-2.9309,3.5713)--(-3.1563,3.8459)
  (-2.8602,3.6282)--(-3.0715,3.8961)
  (-2.7884,3.6836)--(-2.9853,3.9437)
  (-2.7156,3.7377)--(-2.8978,3.9885)
  (-2.6417,3.7903)--(-2.8092,4.0306)
  (-2.5667,3.8414)--(-2.7194,4.0699)
  (-2.4908,3.8910)--(-2.6287,4.1065)
  (-2.4139,3.9392)--(-2.5371,4.1402)
  (-2.3361,3.9858)--(-2.4447,4.1711)
  (-2.2574,4.0309)--(-2.3517,4.1992)
  (-2.1779,4.0745)--(-2.2580,4.2245)
  (-2.0974,4.1165)--(-2.1639,4.2469)
  (-2.0162,4.1568)--(-2.0694,4.2666)
  (-1.9342,4.1956)--(-1.9747,4.2835)
  (-1.8515,4.2328)--(-1.8798,4.2976)
  (-1.7680,4.2683)--(-1.7849,4.3090)
  (-1.6839,4.3022)--(-1.6899,4.3177)
  (-1.5991,4.3344)--(-1.5951,4.3237)
  (-1.5137,4.3650)--(-1.5005,4.3271)
  (-1.4277,4.3939)--(-1.4062,4.3280)
  (-1.3411,4.4211)--(-1.3124,4.3263)
  (-1.2541,4.4465)--(-1.2190,4.3221)
  (-1.1665,4.4703)--(-1.1261,4.3155)
  (-1.0785,4.4923)--(-1.0339,4.3065)
  (-0.9901,4.5127)--(-0.9424,4.2953)
  (-0.9013,4.5312)--(-0.8517,4.2818)
  (-0.8122,4.5481)--(-0.7618,4.2662)
  (-0.7227,4.5631)--(-0.6729,4.2485)
  (-0.6330,4.5764)--(-0.5849,4.2287)
  (-0.5430,4.5880)--(-0.4979,4.2071)
  (-0.4528,4.5978)--(-0.4121,4.1836)
  (-0.3625,4.6058)--(-0.3273,4.1584)
  (-0.2720,4.6120)--(-0.2436,4.1314)
  (-0.1814,4.6164)--(-0.1612,4.1029)
  (-0.0907,4.6191)--(-0.0800,4.0729)
  (0.0000,4.6200)--(0.0000,4.0415)
  (0.0907,4.6191)--(0.0787,4.0087)
  (0.1814,4.6164)--(0.1562,3.9746)
  (0.2720,4.6120)--(0.2323,3.9394)
  (0.3625,4.6058)--(0.3072,3.9032)
  (0.4528,4.5978)--(0.3808,3.8659)
  (0.5430,4.5880)--(0.4530,3.8277)
  (0.6330,4.5764)--(0.5240,3.7887)
  (0.7227,4.5631)--(0.5938,3.7490)
  (0.8122,4.5481)--(0.6623,3.7086)
  (0.9013,4.5312)--(0.7295,3.6676)
  (0.9901,4.5127)--(0.7956,3.6261)
  (1.0785,4.4923)--(0.8605,3.5841)
  (1.1665,4.4703)--(0.9242,3.5418)
  (1.2541,4.4465)--(0.9869,3.4992)
  (1.3411,4.4211)--(1.0485,3.4563)
  (1.4277,4.3939)--(1.1090,3.4132)
  (1.5137,4.3650)--(1.1686,3.3700)
  (1.5991,4.3344)--(1.2273,3.3267)
  (1.6839,4.3022)--(1.2851,3.2833)
  (1.7680,4.2683)--(1.3420,3.2400)
  (1.8515,4.2328)--(1.3983,3.1967)
  (1.9342,4.1956)--(1.4538,3.1535)
  (2.0162,4.1568)--(1.5086,3.1104)
  (2.0974,4.1165)--(1.5629,3.0674)
  (2.1779,4.0745)--(1.6166,3.0245)
  (2.2574,4.0309)--(1.6699,2.9818)
  (2.3361,3.9858)--(1.7228,2.9393)
  (2.4139,3.9392)--(1.7753,2.8970)
  (2.4908,3.8910)--(1.8275,2.8549)
  (2.5667,3.8414)--(1.8795,2.8129)
  (2.6417,3.7903)--(1.9314,2.7711)
  (2.7156,3.7377)--(1.9831,2.7295)
  (2.7884,3.6836)--(2.0347,2.6880)
  (2.8602,3.6282)--(2.0864,2.6466)
  (2.9309,3.5713)--(2.1381,2.6053)
  (3.0004,3.5131)--(2.1899,2.5641)
  (3.0688,3.4535)--(2.2419,2.5229)
  (3.1361,3.3926)--(2.2940,2.4816)
  (3.2021,3.3303)--(2.3464,2.4404)
  (3.2668,3.2668)--(2.3990,2.3990);
\draw[blue,thin] (-3.5561,3.5561)--(-3.4797,3.6191)--(-3.4014,3.6796)--(-3.3213,3.7376)--(-3.2396,3.7930)--(-3.1563,3.8459)--(-3.0715,3.8961)--(-2.9853,3.9437)--(-2.8978,3.9885)--(-2.8092,4.0306)--(-2.7194,4.0699)--(-2.6287,4.1065)--(-2.5371,4.1402)--(-2.4447,4.1711)--(-2.3517,4.1992)--(-2.2580,4.2245)--(-2.1639,4.2469)--(-2.0694,4.2666)--(-1.9747,4.2835)--(-1.8798,4.2976)--(-1.7849,4.3090)--(-1.6899,4.3177)--(-1.5951,4.3237)--(-1.5005,4.3271)--(-1.4062,4.3280)--(-1.3124,4.3263)--(-1.2190,4.3221)--(-1.1261,4.3155)--(-1.0339,4.3065)--(-0.9424,4.2953)--(-0.8517,4.2818)--(-0.7618,4.2662)--(-0.6729,4.2485)--(-0.5849,4.2287)--(-0.4979,4.2071)--(-0.4121,4.1836)--(-0.3273,4.1584)--(-0.2436,4.1314)--(-0.1612,4.1029)--(-0.0800,4.0729)--(0.0000,4.0415)--(0.0787,4.0087)--(0.1562,3.9746)--(0.2323,3.9394)--(0.3072,3.9032)--(0.3808,3.8659)--(0.4530,3.8277)--(0.5240,3.7887)--(0.5938,3.7490)--(0.6623,3.7086)--(0.7295,3.6676)--(0.7956,3.6261)--(0.8605,3.5841)--(0.9242,3.5418)--(0.9869,3.4992)--(1.0485,3.4563)--(1.1090,3.4132)--(1.1686,3.3700)--(1.2273,3.3267)--(1.2851,3.2833)--(1.3420,3.2400)--(1.3983,3.1967)--(1.4538,3.1535)--(1.5086,3.1104)--(1.5629,3.0674)--(1.6166,3.0245)--(1.6699,2.9818)--(1.7228,2.9393)--(1.7753,2.8970)--(1.8275,2.8549)--(1.8795,2.8129)--(1.9314,2.7711)--(1.9831,2.7295)--(2.0347,2.6880)--(2.0864,2.6466)--(2.1381,2.6053)--(2.1899,2.5641)--(2.2419,2.5229)--(2.2940,2.4816)--(2.3464,2.4404)--(2.3990,2.3990);
\draw[blue!55,thin] (-3.2668,3.2668)--(-3.5561,3.5561);
\draw[blue!55,thin] (-2.9859,3.5254)--(-3.2222,3.8044);
\draw[blue!55,thin] (-2.6846,3.7600)--(-2.8606,4.0066);
\draw[blue!55,thin] (-2.3649,3.9688)--(-2.4788,4.1600);
\draw[blue!55,thin] (-2.0291,4.1506)--(-2.0844,4.2637);
\draw[blue!55,thin] (-1.6794,4.3040)--(-1.6849,4.3181);
\draw[blue!55,thin] (-1.3183,4.4279)--(-1.2877,4.3254);
\draw[blue!55,thin] (-0.9481,4.5217)--(-0.8993,4.2892);
\draw[blue!55,thin] (-0.5715,4.5845)--(-0.5253,4.2141);
\draw[blue!55,thin] (-0.1909,4.6161)--(-0.1698,4.1060);
\draw[blue!55,thin] (0.1909,4.6161)--(0.1642,3.9710);
\draw[blue!55,thin] (0.5715,4.5845)--(0.4756,3.8155);
\draw[blue!55,thin] (0.9481,4.5217)--(0.7644,3.6458);
\draw[blue!55,thin] (1.3183,4.4279)--(1.0323,3.4676);
\draw[blue!55,thin] (1.6794,4.3040)--(1.2821,3.2856);
\draw[blue!55,thin] (2.0291,4.1506)--(1.5172,3.1036);
\draw[blue!55,thin] (2.3649,3.9688)--(1.7422,2.9237);
\draw[blue!55,thin] (2.6846,3.7600)--(1.9613,2.7470);
\draw[blue!55,thin] (2.9859,3.5254)--(2.1790,2.5727);
\draw[blue!55,thin] (3.2668,3.2668)--(2.3990,2.3990);
\node[below,font=\normalsize] at (-1.6334,4.3216) {$0$};
\node[below,font=\normalsize] at (0,3.94) {$-37.12$};
\node[right,font=\normalsize] at (2.3990,2.3990) {$-78.75$};
\draw[violet!80!black,very thick] (-6.5337,0.0000)--(-6.4826,0.0510)--(-6.4316,0.1021)--(-6.3805,0.1531)--(-6.3295,0.2042)--(-6.2784,0.2552)--(-6.2274,0.3063)--(-6.1764,0.3573)--(-6.1253,0.4084)--(-6.0743,0.4594)--(-6.0232,0.5104)--(-5.9722,0.5615)--(-5.9211,0.6125)--(-5.8701,0.6636)--(-5.8190,0.7146)--(-5.7680,0.7657)--(-5.7170,0.8167)--(-5.6659,0.8678)--(-5.6149,0.9188)--(-5.5638,0.9698)--(-5.5128,1.0209)--(-5.4617,1.0719)--(-5.4107,1.1230)--(-5.3596,1.1740)--(-5.3086,1.2251)--(-5.2576,1.2761)--(-5.2065,1.3272)--(-5.1555,1.3782)--(-5.1044,1.4292)--(-5.0534,1.4803)--(-5.0023,1.5313)--(-4.9513,1.5824)--(-4.9002,1.6334)--(-4.8492,1.6845)--(-4.7982,1.7355)--(-4.7471,1.7865)--(-4.6961,1.8376)--(-4.6450,1.8886)--(-4.5940,1.9397)--(-4.5429,1.9907)--(-4.4919,2.0418)--(-4.4409,2.0928)--(-4.3898,2.1439)--(-4.3388,2.1949)--(-4.2877,2.2459)--(-4.2367,2.2970)--(-4.1856,2.3480)--(-4.1346,2.3991)--(-4.0835,2.4501)--(-4.0325,2.5012)--(-3.9815,2.5522)--(-3.9304,2.6033)--(-3.8794,2.6543)--(-3.8283,2.7053)--(-3.7773,2.7564)--(-3.7262,2.8074)--(-3.6752,2.8585)--(-3.6241,2.9095)--(-3.5731,2.9606)--(-3.5221,3.0116)--(-3.4710,3.0627)--(-3.4200,3.1137)--(-3.3689,3.1647)--(-3.3179,3.2158)--(-3.2668,3.2668);
\draw[violet!80!black,very thick] (-3.2668,3.2668)--(-3.1857,3.3460)--(-3.1026,3.4232)--(-3.0177,3.4983)--(-2.9309,3.5713)--(-2.8424,3.6422)--(-2.7521,3.7108)--(-2.6602,3.7772)--(-2.5667,3.8414)--(-2.4717,3.9032)--(-2.3752,3.9627)--(-2.2772,4.0198)--(-2.1779,4.0745)--(-2.0772,4.1267)--(-1.9753,4.1764)--(-1.8722,4.2236)--(-1.7680,4.2683)--(-1.6627,4.3104)--(-1.5564,4.3499)--(-1.4492,4.3868)--(-1.3411,4.4211)--(-1.2322,4.4526)--(-1.1226,4.4815)--(-1.0122,4.5077)--(-0.9013,4.5312)--(-0.7898,4.5520)--(-0.6779,4.5700)--(-0.5655,4.5853)--(-0.4528,4.5978)--(-0.3399,4.6075)--(-0.2267,4.6144)--(-0.1134,4.6186)--(0.0000,4.6200)--(0.1134,4.6186)--(0.2267,4.6144)--(0.3399,4.6075)--(0.4528,4.5978)--(0.5655,4.5853)--(0.6779,4.5700)--(0.7898,4.5520)--(0.9013,4.5312)--(1.0122,4.5077)--(1.1226,4.4815)--(1.2322,4.4526)--(1.3411,4.4211)--(1.4492,4.3868)--(1.5564,4.3499)--(1.6627,4.3104)--(1.7680,4.2683)--(1.8722,4.2236)--(1.9753,4.1764)--(2.0772,4.1267)--(2.1779,4.0745)--(2.2772,4.0198)--(2.3752,3.9627)--(2.4717,3.9032)--(2.5667,3.8414)--(2.6602,3.7772)--(2.7521,3.7108)--(2.8424,3.6422)--(2.9309,3.5713)--(3.0177,3.4983)--(3.1026,3.4232)--(3.1857,3.3460)--(3.2668,3.2668);
\draw[black] (-6.5337,0.0000)--(-6.6937,-0.2600)--(-6.3737,-0.2600)--(-6.5337,0.0000);
\draw (-6.8137,-0.2600)--(-6.2537,-0.2600);
\draw[black] (3.2668,3.2668)--(3.1068,3.0068)--(3.4268,3.0068)--(3.2668,3.2668);
\draw (3.1768,2.9368) circle (.055);
\draw (3.3568,2.9368) circle (.055);
\draw (2.9868,2.8668)--(3.5468,2.8668);
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.2.4 — Diagrama de fuerza cortante.</figcaption>

</figure>

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[green!16,line width=3pt,line cap=butt] (-6.4928,0.0408)--(-6.4782,0.0262)
  (-6.4520,0.0817)--(-6.4228,0.0525)
  (-6.4112,0.1225)--(-6.3675,0.0789)
  (-6.3703,0.1633)--(-6.3124,0.1054)
  (-6.3295,0.2042)--(-6.2574,0.1321)
  (-6.2887,0.2450)--(-6.2025,0.1588)
  (-6.2478,0.2858)--(-6.1477,0.1857)
  (-6.2070,0.3267)--(-6.0931,0.2128)
  (-6.1661,0.3675)--(-6.0385,0.2399)
  (-6.1253,0.4084)--(-5.9841,0.2672)
  (-6.0845,0.4492)--(-5.9299,0.2946)
  (-6.0436,0.4900)--(-5.8757,0.3221)
  (-6.0028,0.5309)--(-5.8217,0.3497)
  (-5.9620,0.5717)--(-5.7678,0.3775)
  (-5.9211,0.6125)--(-5.7140,0.4054)
  (-5.8803,0.6534)--(-5.6603,0.4334)
  (-5.8395,0.6942)--(-5.6068,0.4615)
  (-5.7986,0.7350)--(-5.5534,0.4898)
  (-5.7578,0.7759)--(-5.5001,0.5181)
  (-5.7170,0.8167)--(-5.4469,0.5466)
  (-5.6761,0.8575)--(-5.3938,0.5753)
  (-5.6353,0.8984)--(-5.3409,0.6040)
  (-5.5945,0.9392)--(-5.2881,0.6329)
  (-5.5536,0.9800)--(-5.2354,0.6619)
  (-5.5128,1.0209)--(-5.1829,0.6910)
  (-5.4719,1.0617)--(-5.1304,0.7202)
  (-5.4311,1.1026)--(-5.0781,0.7496)
  (-5.3903,1.1434)--(-5.0259,0.7790)
  (-5.3494,1.1842)--(-4.9739,0.8086)
  (-5.3086,1.2251)--(-4.9219,0.8384)
  (-5.2678,1.2659)--(-4.8701,0.8682)
  (-5.2269,1.3067)--(-4.8184,0.8982)
  (-5.1861,1.3476)--(-4.7668,0.9283)
  (-5.1453,1.3884)--(-4.7154,0.9585)
  (-5.1044,1.4292)--(-4.6640,0.9888)
  (-5.0636,1.4701)--(-4.6128,1.0193)
  (-5.0228,1.5109)--(-4.5617,1.0499)
  (-4.9819,1.5517)--(-4.5108,1.0806)
  (-4.9411,1.5926)--(-4.4599,1.1114)
  (-4.9002,1.6334)--(-4.4092,1.1424)
  (-4.8594,1.6743)--(-4.3586,1.1734)
  (-4.8186,1.7151)--(-4.3081,1.2046)
  (-4.7777,1.7559)--(-4.2578,1.2360)
  (-4.7369,1.7968)--(-4.2076,1.2674)
  (-4.6961,1.8376)--(-4.1575,1.2990)
  (-4.6552,1.8784)--(-4.1075,1.3307)
  (-4.6144,1.9193)--(-4.0576,1.3625)
  (-4.5736,1.9601)--(-4.0079,1.3944)
  (-4.5327,2.0009)--(-3.9583,1.4265)
  (-4.4919,2.0418)--(-3.9088,1.4587)
  (-4.4511,2.0826)--(-3.8594,1.4910)
  (-4.4102,2.1234)--(-3.8102,1.5234)
  (-4.3694,2.1643)--(-3.7610,1.5559)
  (-4.3286,2.2051)--(-3.7120,1.5886)
  (-4.2877,2.2459)--(-3.6632,1.6214)
  (-4.2469,2.2868)--(-3.6144,1.6543)
  (-4.2060,2.3276)--(-3.5658,1.6874)
  (-4.1652,2.3685)--(-3.5173,1.7205)
  (-4.1244,2.4093)--(-3.4689,1.7538)
  (-4.0835,2.4501)--(-3.4206,1.7872)
  (-4.0427,2.4910)--(-3.3725,1.8207)
  (-4.0019,2.5318)--(-3.3245,1.8544)
  (-3.9610,2.5726)--(-3.2766,1.8882)
  (-3.9202,2.6135)--(-3.2288,1.9221)
  (-3.8794,2.6543)--(-3.1812,1.9561)
  (-3.8385,2.6951)--(-3.1336,1.9902)
  (-3.7977,2.7360)--(-3.0862,2.0245)
  (-3.7569,2.7768)--(-3.0389,2.0589)
  (-3.7160,2.8176)--(-2.9918,2.0934)
  (-3.6752,2.8585)--(-2.9448,2.1280)
  (-3.6344,2.8993)--(-2.8978,2.1628)
  (-3.5935,2.9401)--(-2.8511,2.1977)
  (-3.5527,2.9810)--(-2.8044,2.2327)
  (-3.5118,3.0218)--(-2.7578,2.2678)
  (-3.4710,3.0627)--(-2.7114,2.3031)
  (-3.4302,3.1035)--(-2.6651,2.3384)
  (-3.3893,3.1443)--(-2.6189,2.3739)
  (-3.3485,3.1852)--(-2.5729,2.4096)
  (-3.3077,3.2260)--(-2.5270,2.4453)
  (-3.2668,3.2668)--(-2.4812,2.4812);
\draw[green!65!black,thin] (-6.5337,0.0000)--(-6.4782,0.0262)--(-6.4228,0.0525)--(-6.3675,0.0789)--(-6.3124,0.1054)--(-6.2574,0.1321)--(-6.2025,0.1588)--(-6.1477,0.1857)--(-6.0931,0.2128)--(-6.0385,0.2399)--(-5.9841,0.2672)--(-5.9299,0.2946)--(-5.8757,0.3221)--(-5.8217,0.3497)--(-5.7678,0.3775)--(-5.7140,0.4054)--(-5.6603,0.4334)--(-5.6068,0.4615)--(-5.5534,0.4898)--(-5.5001,0.5181)--(-5.4469,0.5466)--(-5.3938,0.5753)--(-5.3409,0.6040)--(-5.2881,0.6329)--(-5.2354,0.6619)--(-5.1829,0.6910)--(-5.1304,0.7202)--(-5.0781,0.7496)--(-5.0259,0.7790)--(-4.9739,0.8086)--(-4.9219,0.8384)--(-4.8701,0.8682)--(-4.8184,0.8982)--(-4.7668,0.9283)--(-4.7154,0.9585)--(-4.6640,0.9888)--(-4.6128,1.0193)--(-4.5617,1.0499)--(-4.5108,1.0806)--(-4.4599,1.1114)--(-4.4092,1.1424)--(-4.3586,1.1734)--(-4.3081,1.2046)--(-4.2578,1.2360)--(-4.2076,1.2674)--(-4.1575,1.2990)--(-4.1075,1.3307)--(-4.0576,1.3625)--(-4.0079,1.3944)--(-3.9583,1.4265)--(-3.9088,1.4587)--(-3.8594,1.4910)--(-3.8102,1.5234)--(-3.7610,1.5559)--(-3.7120,1.5886)--(-3.6632,1.6214)--(-3.6144,1.6543)--(-3.5658,1.6874)--(-3.5173,1.7205)--(-3.4689,1.7538)--(-3.4206,1.7872)--(-3.3725,1.8207)--(-3.3245,1.8544)--(-3.2766,1.8882)--(-3.2288,1.9221)--(-3.1812,1.9561)--(-3.1336,1.9902)--(-3.0862,2.0245)--(-3.0389,2.0589)--(-2.9918,2.0934)--(-2.9448,2.1280)--(-2.8978,2.1628)--(-2.8511,2.1977)--(-2.8044,2.2327)--(-2.7578,2.2678)--(-2.7114,2.3031)--(-2.6651,2.3384)--(-2.6189,2.3739)--(-2.5729,2.4096)--(-2.5270,2.4453)--(-2.4812,2.4812);
\draw[green!55!black,thin] (-6.5337,0.0000)--(-6.5337,0.0000);
\draw[green!55!black,thin] (-6.3617,0.1719)--(-6.3008,0.1110);
\draw[green!55!black,thin] (-6.1898,0.3439)--(-6.0701,0.2242);
\draw[green!55!black,thin] (-6.0179,0.5158)--(-5.8416,0.3395);
\draw[green!55!black,thin] (-5.8459,0.6878)--(-5.6152,0.4571);
\draw[green!55!black,thin] (-5.6740,0.8597)--(-5.3910,0.5768);
\draw[green!55!black,thin] (-5.5020,1.0316)--(-5.1690,0.6986);
\draw[green!55!black,thin] (-5.3301,1.2036)--(-4.9492,0.8227);
\draw[green!55!black,thin] (-5.1582,1.3755)--(-4.7316,0.9489);
\draw[green!55!black,thin] (-4.9862,1.5474)--(-4.5161,1.0773);
\draw[green!55!black,thin] (-4.8143,1.7194)--(-4.3028,1.2079);
\draw[green!55!black,thin] (-4.6423,1.8913)--(-4.0917,1.3407);
\draw[green!55!black,thin] (-4.4704,2.0633)--(-3.8828,1.4756);
\draw[green!55!black,thin] (-4.2985,2.2352)--(-3.6760,1.6128);
\draw[green!55!black,thin] (-4.1265,2.4071)--(-3.4714,1.7520);
\draw[green!55!black,thin] (-3.9546,2.5791)--(-3.2690,1.8935);
\draw[green!55!black,thin] (-3.7826,2.7510)--(-3.0688,2.0372);
\draw[green!55!black,thin] (-3.6107,2.9230)--(-2.8707,2.1830);
\draw[green!55!black,thin] (-3.4388,3.0949)--(-2.6749,2.3310);
\draw[green!55!black,thin] (-3.2668,3.2668)--(-2.4812,2.4812);
\node[left,font=\normalsize] at (-6.5337,0.0000) {$0$};
\node[above left,font=\normalsize] at (-3.26,3.27) {$+367.5$};
\draw[green!16,line width=3pt,line cap=butt] (-3.2668,3.2668)--(-2.4812,2.4812)
  (-3.2021,3.3303)--(-2.4245,2.5216)
  (-3.1361,3.3926)--(-2.3673,2.5610)
  (-3.0688,3.4535)--(-2.3098,2.5993)
  (-3.0004,3.5131)--(-2.2518,2.6365)
  (-2.9309,3.5713)--(-2.1935,2.6728)
  (-2.8602,3.6282)--(-2.1349,2.7080)
  (-2.7884,3.6836)--(-2.0759,2.7423)
  (-2.7156,3.7377)--(-2.0167,2.7757)
  (-2.6417,3.7903)--(-1.9572,2.8082)
  (-2.5667,3.8414)--(-1.8975,2.8398)
  (-2.4908,3.8910)--(-1.8375,2.8705)
  (-2.4139,3.9392)--(-1.7774,2.9004)
  (-2.3361,3.9858)--(-1.7171,2.9296)
  (-2.2574,4.0309)--(-1.6566,2.9580)
  (-2.1779,4.0745)--(-1.5959,2.9857)
  (-2.0974,4.1165)--(-1.5350,3.0127)
  (-2.0162,4.1568)--(-1.4740,3.0390)
  (-1.9342,4.1956)--(-1.4129,3.0647)
  (-1.8515,4.2328)--(-1.3515,3.0898)
  (-1.7680,4.2683)--(-1.2900,3.1143)
  (-1.6839,4.3022)--(-1.2283,3.1383)
  (-1.5991,4.3344)--(-1.1664,3.1618)
  (-1.5137,4.3650)--(-1.1044,3.1847)
  (-1.4277,4.3939)--(-1.0421,3.2072)
  (-1.3411,4.4211)--(-0.9796,3.2291)
  (-1.2541,4.4465)--(-0.9168,3.2507)
  (-1.1665,4.4703)--(-0.8538,3.2718)
  (-1.0785,4.4923)--(-0.7905,3.2925)
  (-0.9901,4.5127)--(-0.7268,3.3127)
  (-0.9013,4.5312)--(-0.6629,3.3326)
  (-0.8122,4.5481)--(-0.5986,3.3521)
  (-0.7227,4.5631)--(-0.5339,3.3712)
  (-0.6330,4.5764)--(-0.4689,3.3898)
  (-0.5430,4.5880)--(-0.4034,3.4081)
  (-0.4528,4.5978)--(-0.3374,3.4260)
  (-0.3625,4.6058)--(-0.2710,3.4434)
  (-0.2720,4.6120)--(-0.2041,3.4605)
  (-0.1814,4.6164)--(-0.1366,3.4771)
  (-0.0907,4.6191)--(-0.0686,3.4932)
  (0.0000,4.6200)--(0.0000,3.5089)
  (0.0907,4.6191)--(0.0692,3.5241)
  (0.1814,4.6164)--(0.1390,3.5387)
  (0.2720,4.6120)--(0.2095,3.5528)
  (0.3625,4.6058)--(0.2807,3.5663)
  (0.4528,4.5978)--(0.3525,3.5793)
  (0.5430,4.5880)--(0.4251,3.5915)
  (0.6330,4.5764)--(0.4984,3.6031)
  (0.7227,4.5631)--(0.5724,3.6139)
  (0.8122,4.5481)--(0.6472,3.6240)
  (0.9013,4.5312)--(0.7227,3.6333)
  (0.9901,4.5127)--(0.7990,3.6417)
  (1.0785,4.4923)--(0.8761,3.6492)
  (1.1665,4.4703)--(0.9539,3.6557)
  (1.2541,4.4465)--(1.0326,3.6612)
  (1.3411,4.4211)--(1.1120,3.6656)
  (1.4277,4.3939)--(1.1921,3.6690)
  (1.5137,4.3650)--(1.2730,3.6711)
  (1.5991,4.3344)--(1.3547,3.6720)
  (1.6839,4.3022)--(1.4370,3.6716)
  (1.7680,4.2683)--(1.5201,3.6699)
  (1.8515,4.2328)--(1.6039,3.6668)
  (1.9342,4.1956)--(1.6883,3.6622)
  (2.0162,4.1568)--(1.7733,3.6560)
  (2.0974,4.1165)--(1.8589,3.6483)
  (2.1779,4.0745)--(1.9451,3.6389)
  (2.2574,4.0309)--(2.0317,3.6279)
  (2.3361,3.9858)--(2.1188,3.6151)
  (2.4139,3.9392)--(2.2064,3.6005)
  (2.4908,3.8910)--(2.2943,3.5840)
  (2.5667,3.8414)--(2.3825,3.5656)
  (2.6417,3.7903)--(2.4709,3.5453)
  (2.7156,3.7377)--(2.5596,3.5229)
  (2.7884,3.6836)--(2.6483,3.4985)
  (2.8602,3.6282)--(2.7371,3.4720)
  (2.9309,3.5713)--(2.8259,3.4434)
  (3.0004,3.5131)--(2.9146,3.4125)
  (3.0688,3.4535)--(3.0031,3.3795)
  (3.1361,3.3926)--(3.0914,3.3442)
  (3.2021,3.3303)--(3.1793,3.3067);
\draw[green!65!black,thin] (-2.4812,2.4812)--(-2.4245,2.5216)--(-2.3673,2.5610)--(-2.3098,2.5993)--(-2.2518,2.6365)--(-2.1935,2.6728)--(-2.1349,2.7080)--(-2.0759,2.7423)--(-2.0167,2.7757)--(-1.9572,2.8082)--(-1.8975,2.8398)--(-1.8375,2.8705)--(-1.7774,2.9004)--(-1.7171,2.9296)--(-1.6566,2.9580)--(-1.5959,2.9857)--(-1.5350,3.0127)--(-1.4740,3.0390)--(-1.4129,3.0647)--(-1.3515,3.0898)--(-1.2900,3.1143)--(-1.2283,3.1383)--(-1.1664,3.1618)--(-1.1044,3.1847)--(-1.0421,3.2072)--(-0.9796,3.2291)--(-0.9168,3.2507)--(-0.8538,3.2718)--(-0.7905,3.2925)--(-0.7268,3.3127)--(-0.6629,3.3326)--(-0.5986,3.3521)--(-0.5339,3.3712)--(-0.4689,3.3898)--(-0.4034,3.4081)--(-0.3374,3.4260)--(-0.2710,3.4434)--(-0.2041,3.4605)--(-0.1366,3.4771)--(-0.0686,3.4932)--(0.0000,3.5089)--(0.0692,3.5241)--(0.1390,3.5387)--(0.2095,3.5528)--(0.2807,3.5663)--(0.3525,3.5793)--(0.4251,3.5915)--(0.4984,3.6031)--(0.5724,3.6139)--(0.6472,3.6240)--(0.7227,3.6333)--(0.7990,3.6417)--(0.8761,3.6492)--(0.9539,3.6557)--(1.0326,3.6612)--(1.1120,3.6656)--(1.1921,3.6690)--(1.2730,3.6711)--(1.3547,3.6720)--(1.4370,3.6716)--(1.5201,3.6699)--(1.6039,3.6668)--(1.6883,3.6622)--(1.7733,3.6560)--(1.8589,3.6483)--(1.9451,3.6389)--(2.0317,3.6279)--(2.1188,3.6151)--(2.2064,3.6005)--(2.2943,3.5840)--(2.3825,3.5656)--(2.4709,3.5453)--(2.5596,3.5229)--(2.6483,3.4985)--(2.7371,3.4720)--(2.8259,3.4434)--(2.9146,3.4125)--(3.0031,3.3795)--(3.0914,3.3442)--(3.1793,3.3067)--(3.2668,3.2668);
\draw[green!55!black,thin] (-3.2668,3.2668)--(-2.4812,2.4812);
\draw[green!55!black,thin] (-2.9859,3.5254)--(-2.2396,2.6443);
\draw[green!55!black,thin] (-2.6846,3.7600)--(-1.9917,2.7895);
\draw[green!55!black,thin] (-2.3649,3.9688)--(-1.7393,2.9189);
\draw[green!55!black,thin] (-2.0291,4.1506)--(-1.4837,3.0349);
\draw[green!55!black,thin] (-1.6794,4.3040)--(-1.2251,3.1396);
\draw[green!55!black,thin] (-1.3183,4.4279)--(-0.9631,3.2349);
\draw[green!55!black,thin] (-0.9481,4.5217)--(-0.6966,3.3222);
\draw[green!55!black,thin] (-0.5715,4.5845)--(-0.4241,3.4024);
\draw[green!55!black,thin] (-0.1909,4.6161)--(-0.1437,3.4753);
\draw[green!55!black,thin] (0.1909,4.6161)--(0.1464,3.5402);
\draw[green!55!black,thin] (0.5715,4.5845)--(0.4481,3.5952);
\draw[green!55!black,thin] (0.9481,4.5217)--(0.7628,3.6378);
\draw[green!55!black,thin] (1.3183,4.4279)--(1.0910,3.6646);
\draw[green!55!black,thin] (1.6794,4.3040)--(1.4327,3.6717);
\draw[green!55!black,thin] (2.0291,4.1506)--(1.7868,3.6549);
\draw[green!55!black,thin] (2.3649,3.9688)--(2.1510,3.6099);
\draw[green!55!black,thin] (2.6846,3.7600)--(2.5222,3.5326);
\draw[green!55!black,thin] (2.9859,3.5254)--(2.8959,3.4192);
\draw[green!55!black,thin] (3.2668,3.2668)--(3.2668,3.2668);
\node[below,font=\normalsize] at (-1.12,3.02) {$+413.44$};
\node[below,font=\normalsize] at (0,3.42) {$+367.5$};
\node[right,font=\normalsize] at (3.2668,3.2668) {$0$};
\draw[violet!80!black,very thick] (-6.5337,0.0000)--(-6.4826,0.0510)--(-6.4316,0.1021)--(-6.3805,0.1531)--(-6.3295,0.2042)--(-6.2784,0.2552)--(-6.2274,0.3063)--(-6.1764,0.3573)--(-6.1253,0.4084)--(-6.0743,0.4594)--(-6.0232,0.5104)--(-5.9722,0.5615)--(-5.9211,0.6125)--(-5.8701,0.6636)--(-5.8190,0.7146)--(-5.7680,0.7657)--(-5.7170,0.8167)--(-5.6659,0.8678)--(-5.6149,0.9188)--(-5.5638,0.9698)--(-5.5128,1.0209)--(-5.4617,1.0719)--(-5.4107,1.1230)--(-5.3596,1.1740)--(-5.3086,1.2251)--(-5.2576,1.2761)--(-5.2065,1.3272)--(-5.1555,1.3782)--(-5.1044,1.4292)--(-5.0534,1.4803)--(-5.0023,1.5313)--(-4.9513,1.5824)--(-4.9002,1.6334)--(-4.8492,1.6845)--(-4.7982,1.7355)--(-4.7471,1.7865)--(-4.6961,1.8376)--(-4.6450,1.8886)--(-4.5940,1.9397)--(-4.5429,1.9907)--(-4.4919,2.0418)--(-4.4409,2.0928)--(-4.3898,2.1439)--(-4.3388,2.1949)--(-4.2877,2.2459)--(-4.2367,2.2970)--(-4.1856,2.3480)--(-4.1346,2.3991)--(-4.0835,2.4501)--(-4.0325,2.5012)--(-3.9815,2.5522)--(-3.9304,2.6033)--(-3.8794,2.6543)--(-3.8283,2.7053)--(-3.7773,2.7564)--(-3.7262,2.8074)--(-3.6752,2.8585)--(-3.6241,2.9095)--(-3.5731,2.9606)--(-3.5221,3.0116)--(-3.4710,3.0627)--(-3.4200,3.1137)--(-3.3689,3.1647)--(-3.3179,3.2158)--(-3.2668,3.2668);
\draw[violet!80!black,very thick] (-3.2668,3.2668)--(-3.1857,3.3460)--(-3.1026,3.4232)--(-3.0177,3.4983)--(-2.9309,3.5713)--(-2.8424,3.6422)--(-2.7521,3.7108)--(-2.6602,3.7772)--(-2.5667,3.8414)--(-2.4717,3.9032)--(-2.3752,3.9627)--(-2.2772,4.0198)--(-2.1779,4.0745)--(-2.0772,4.1267)--(-1.9753,4.1764)--(-1.8722,4.2236)--(-1.7680,4.2683)--(-1.6627,4.3104)--(-1.5564,4.3499)--(-1.4492,4.3868)--(-1.3411,4.4211)--(-1.2322,4.4526)--(-1.1226,4.4815)--(-1.0122,4.5077)--(-0.9013,4.5312)--(-0.7898,4.5520)--(-0.6779,4.5700)--(-0.5655,4.5853)--(-0.4528,4.5978)--(-0.3399,4.6075)--(-0.2267,4.6144)--(-0.1134,4.6186)--(0.0000,4.6200)--(0.1134,4.6186)--(0.2267,4.6144)--(0.3399,4.6075)--(0.4528,4.5978)--(0.5655,4.5853)--(0.6779,4.5700)--(0.7898,4.5520)--(0.9013,4.5312)--(1.0122,4.5077)--(1.1226,4.4815)--(1.2322,4.4526)--(1.3411,4.4211)--(1.4492,4.3868)--(1.5564,4.3499)--(1.6627,4.3104)--(1.7680,4.2683)--(1.8722,4.2236)--(1.9753,4.1764)--(2.0772,4.1267)--(2.1779,4.0745)--(2.2772,4.0198)--(2.3752,3.9627)--(2.4717,3.9032)--(2.5667,3.8414)--(2.6602,3.7772)--(2.7521,3.7108)--(2.8424,3.6422)--(2.9309,3.5713)--(3.0177,3.4983)--(3.1026,3.4232)--(3.1857,3.3460)--(3.2668,3.2668);
\draw[black] (-6.5337,0.0000)--(-6.6937,-0.2600)--(-6.3737,-0.2600)--(-6.5337,0.0000);
\draw (-6.8137,-0.2600)--(-6.2537,-0.2600);
\draw[black] (3.2668,3.2668)--(3.1068,3.0068)--(3.4268,3.0068)--(3.2668,3.2668);
\draw (3.1768,2.9368) circle (.055);
\draw (3.3568,2.9368) circle (.055);
\draw (2.9868,2.8668)--(3.5468,2.8668);
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.2.5 — Diagrama de momento flector.</figcaption>

</figure>


#### 8.2.4 Máximo momento flector

Como $M=A_yl-ql^2/2$, el máximo ocurre cuando $A_y-ql=0$.

$$l=\frac{L}{2},\qquad \cos(45^\circ+\psi)=\frac{1}{2\sqrt{2}},\qquad \psi=24.30^\circ.$$

$$M_{\max}=\frac{qL^2}{8}=413.44\,\text{kN}\cdot\text{m}.$$

La sección está en el arco, a $x=-2.475$ m y $y=6.548$ m respecto a O. En ella $N=V=0$ y la fibra interior está traccionada.

#### 8.2.5 Esfuerzos en la sección crítica

$$A=\pi(0.25)^2=0.19635\,\text{m}^2,\qquad r_1=6.75\,\text{m},\qquad r_2=7.25\,\text{m}.$$

$$r_n=\frac{7+\sqrt{7^2-0.25^2}}{2}=6.997767\,\text{m},\qquad e=0.002233\,\text{m}.$$

$$\sigma(r)=\frac{N}{A}-\frac{M(r-r_n)}{Aer}.$$

$$\sigma_{\text{interior}}=+34.61\,\text{MPa},\qquad \sigma_{\text{exterior}}=-32.81\,\text{MPa}.$$

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-2.4750)--(2.9687,-2.4750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-2.4250)--(2.9060,-2.4250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-2.3750)--(2.8434,-2.3750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-2.3250)--(2.7809,-2.3250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-2.2750)--(2.7185,-2.2750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-2.2250)--(2.6562,-2.2250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-2.1750)--(2.5940,-2.1750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-2.1250)--(2.5319,-2.1250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-2.0750)--(2.4699,-2.0750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-2.0250)--(2.4080,-2.0250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.9750)--(2.3461,-1.9750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.9250)--(2.2844,-1.9250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.8750)--(2.2227,-1.8750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.8250)--(2.1611,-1.8250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.7750)--(2.0996,-1.7750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.7250)--(2.0383,-1.7250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.6750)--(1.9770,-1.6750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.6250)--(1.9157,-1.6250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.5750)--(1.8546,-1.5750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.5250)--(1.7936,-1.5250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.4750)--(1.7327,-1.4750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.4250)--(1.6718,-1.4250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.3750)--(1.6110,-1.3750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.3250)--(1.5503,-1.3250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.2750)--(1.4898,-1.2750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.2250)--(1.4293,-1.2250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.1750)--(1.3688,-1.1750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.1250)--(1.3085,-1.1250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.0750)--(1.2483,-1.0750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-1.0250)--(1.1881,-1.0250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.9750)--(1.1280,-0.9750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.9250)--(1.0681,-0.9250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.8750)--(1.0082,-0.8750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.8250)--(0.9484,-0.8250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.7750)--(0.8887,-0.7750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.7250)--(0.8290,-0.7250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.6750)--(0.7695,-0.6750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.6250)--(0.7100,-0.6250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.5750)--(0.6507,-0.5750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.5250)--(0.5914,-0.5250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.4750)--(0.5322,-0.4750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.4250)--(0.4731,-0.4250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.3750)--(0.4140,-0.3750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.3250)--(0.3551,-0.3250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.2750)--(0.2962,-0.2750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.2250)--(0.2374,-0.2250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.1750)--(0.1787,-0.1750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.1250)--(0.1201,-0.1250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.0750)--(0.0616,-0.0750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,-0.0250)--(0.0031,-0.0250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.0250)--(-0.0553,0.0250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.0750)--(-0.1135,0.0750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.1250)--(-0.1717,0.1250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.1750)--(-0.2298,0.1750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.2250)--(-0.2878,0.2250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.2750)--(-0.3458,0.2750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.3250)--(-0.4037,0.3250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.3750)--(-0.4615,0.3750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.4250)--(-0.5192,0.4250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.4750)--(-0.5768,0.4750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.5250)--(-0.6343,0.5250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.5750)--(-0.6917,0.5750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.6250)--(-0.7491,0.6250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.6750)--(-0.8064,0.6750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.7250)--(-0.8636,0.7250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.7750)--(-0.9208,0.7750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.8250)--(-0.9778,0.8250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.8750)--(-1.0348,0.8750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.9250)--(-1.0917,0.9250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.9750)--(-1.1485,0.9750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.0250)--(-1.2052,1.0250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.0750)--(-1.2618,1.0750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.1250)--(-1.3184,1.1250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.1750)--(-1.3749,1.1750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.2250)--(-1.4313,1.2250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.2750)--(-1.4877,1.2750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.3250)--(-1.5439,1.3250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.3750)--(-1.6001,1.3750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.4250)--(-1.6562,1.4250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.4750)--(-1.7122,1.4750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.5250)--(-1.7681,1.5250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.5750)--(-1.8240,1.5750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.6250)--(-1.8798,1.6250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.6750)--(-1.9355,1.6750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.7250)--(-1.9911,1.7250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.7750)--(-2.0466,1.7750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.8250)--(-2.1021,1.8250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.8750)--(-2.1575,1.8750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.9250)--(-2.2128,1.9250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,1.9750)--(-2.2680,1.9750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,2.0250)--(-2.3232,2.0250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,2.0750)--(-2.3783,2.0750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,2.1250)--(-2.4333,2.1250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,2.1750)--(-2.4883,2.1750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,2.2250)--(-2.5431,2.2250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,2.2750)--(-2.5979,2.2750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,2.3250)--(-2.6526,2.3250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,2.3750)--(-2.7072,2.3750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,2.4250)--(-2.7618,2.4250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,2.4750)--(-2.8162,2.4750);
\draw[->] (-3.6,0)--(3.6,0) node[right] {$\sigma$ (MPa)};
\draw[->] (0,-2.8)--(0,2.9) node[above] {$r-R$ (cm)};
\draw[thick] (3.0000,-2.5000)--(2.9373,-2.4500)--(2.8747,-2.4000)--(2.8121,-2.3500)--(2.7497,-2.3000)--(2.6873,-2.2500)--(2.6251,-2.2000)--(2.5629,-2.1500)--(2.5009,-2.1000)--(2.4389,-2.0500)--(2.3770,-2.0000)--(2.3152,-1.9500)--(2.2535,-1.9000)--(2.1919,-1.8500)--(2.1303,-1.8000)--(2.0689,-1.7500)--(2.0076,-1.7000)--(1.9463,-1.6500)--(1.8851,-1.6000)--(1.8241,-1.5500)--(1.7631,-1.5000)--(1.7022,-1.4500)--(1.6414,-1.4000)--(1.5806,-1.3500)--(1.5200,-1.3000)--(1.4595,-1.2500)--(1.3990,-1.2000)--(1.3386,-1.1500)--(1.2783,-1.1000)--(1.2182,-1.0500)--(1.1580,-1.0000)--(1.0980,-0.9500)--(1.0381,-0.9000)--(0.9782,-0.8500)--(0.9185,-0.8000)--(0.8588,-0.7500)--(0.7992,-0.7000)--(0.7397,-0.6500)--(0.6803,-0.6000)--(0.6210,-0.5500)--(0.5617,-0.5000)--(0.5026,-0.4500)--(0.4435,-0.4000)--(0.3845,-0.3500)--(0.3256,-0.3000)--(0.2668,-0.2500)--(0.2080,-0.2000)--(0.1494,-0.1500)--(0.0908,-0.1000)--(0.0323,-0.0500)--(-0.0261,0.0000)--(-0.0844,0.0500)--(-0.1426,0.1000)--(-0.2008,0.1500)--(-0.2588,0.2000)--(-0.3168,0.2500)--(-0.3747,0.3000)--(-0.4326,0.3500)--(-0.4903,0.4000)--(-0.5480,0.4500)--(-0.6055,0.5000)--(-0.6630,0.5500)--(-0.7204,0.6000)--(-0.7778,0.6500)--(-0.8350,0.7000)--(-0.8922,0.7500)--(-0.9493,0.8000)--(-1.0063,0.8500)--(-1.0632,0.9000)--(-1.1201,0.9500)--(-1.1768,1.0000)--(-1.2335,1.0500)--(-1.2901,1.1000)--(-1.3467,1.1500)--(-1.4031,1.2000)--(-1.4595,1.2500)--(-1.5158,1.3000)--(-1.5720,1.3500)--(-1.6281,1.4000)--(-1.6842,1.4500)--(-1.7401,1.5000)--(-1.7960,1.5500)--(-1.8519,1.6000)--(-1.9076,1.6500)--(-1.9633,1.7000)--(-2.0188,1.7500)--(-2.0744,1.8000)--(-2.1298,1.8500)--(-2.1851,1.9000)--(-2.2404,1.9500)--(-2.2956,2.0000)--(-2.3507,2.0500)--(-2.4058,2.1000)--(-2.4608,2.1500)--(-2.5157,2.2000)--(-2.5705,2.2500)--(-2.6252,2.3000)--(-2.6799,2.3500)--(-2.7345,2.4000)--(-2.7890,2.4500)--(-2.8434,2.5000);
\node[below] at (3.0000,-2.5000) {$+34.61$};
\node[above] at (-2.8434,2.5000) {$-32.81$};
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.2.6 — Distribución de esfuerzos en la sección crítica.</figcaption>

</figure>


### Ejercicio de aplicación 3: arco circular sujeto a cargas concentradas

Un arco de radio $R=6\,\text{m}$, abertura de $240^\circ$ y sección circular de diámetro $0.50\,\text{m}$ está sometido a dos cargas concentradas en C: 170 kN vertical hacia abajo y 45 kN horizontal hacia la izquierda. Determine las reacciones, las fuerzas internas, el máximo momento flector absoluto y la distribución de esfuerzos.

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[violet!80!black,very thick] (0.0000,4.5000)--(-0.1472,4.4976)--(-0.2943,4.4904)--(-0.4411,4.4783)--(-0.5874,4.4615)--(-0.7330,4.4399)--(-0.8779,4.4135)--(-1.0218,4.3824)--(-1.1647,4.3467)--(-1.3063,4.3062)--(-1.4465,4.2612)--(-1.5851,4.2116)--(-1.7221,4.1575)--(-1.8572,4.0989)--(-1.9903,4.0359)--(-2.1213,3.9686)--(-2.2500,3.8971)--(-2.3763,3.8214)--(-2.5001,3.7416)--(-2.6211,3.6578)--(-2.7394,3.5701)--(-2.8548,3.4785)--(-2.9671,3.3833)--(-3.0762,3.2844)--(-3.1820,3.1820)--(-3.2844,3.0762)--(-3.3833,2.9671)--(-3.4785,2.8548)--(-3.5701,2.7394)--(-3.6578,2.6211)--(-3.7416,2.5001)--(-3.8214,2.3763)--(-3.8971,2.2500)--(-3.9686,2.1213)--(-4.0359,1.9903)--(-4.0989,1.8572)--(-4.1575,1.7221)--(-4.2116,1.5851)--(-4.2612,1.4465)--(-4.3062,1.3063)--(-4.3467,1.1647)--(-4.3824,1.0218)--(-4.4135,0.8779)--(-4.4399,0.7330)--(-4.4615,0.5874)--(-4.4783,0.4411)--(-4.4904,0.2943)--(-4.4976,0.1472)--(-4.5000,0.0000)--(-4.4976,-0.1472)--(-4.4904,-0.2943)--(-4.4783,-0.4411)--(-4.4615,-0.5874)--(-4.4399,-0.7330)--(-4.4135,-0.8779)--(-4.3824,-1.0218)--(-4.3467,-1.1647)--(-4.3062,-1.3063)--(-4.2612,-1.4465)--(-4.2116,-1.5851)--(-4.1575,-1.7221)--(-4.0989,-1.8572)--(-4.0359,-1.9903)--(-3.9686,-2.1213)--(-3.8971,-2.2500);
\draw[violet!80!black,very thick] (3.8971,-2.2500)--(3.9686,-2.1213)--(4.0359,-1.9903)--(4.0989,-1.8572)--(4.1575,-1.7221)--(4.2116,-1.5851)--(4.2612,-1.4465)--(4.3062,-1.3063)--(4.3467,-1.1647)--(4.3824,-1.0218)--(4.4135,-0.8779)--(4.4399,-0.7330)--(4.4615,-0.5874)--(4.4783,-0.4411)--(4.4904,-0.2943)--(4.4976,-0.1472)--(4.5000,0.0000)--(4.4976,0.1472)--(4.4904,0.2943)--(4.4783,0.4411)--(4.4615,0.5874)--(4.4399,0.7330)--(4.4135,0.8779)--(4.3824,1.0218)--(4.3467,1.1647)--(4.3062,1.3063)--(4.2612,1.4465)--(4.2116,1.5851)--(4.1575,1.7221)--(4.0989,1.8572)--(4.0359,1.9903)--(3.9686,2.1213)--(3.8971,2.2500)--(3.8214,2.3763)--(3.7416,2.5001)--(3.6578,2.6211)--(3.5701,2.7394)--(3.4785,2.8548)--(3.3833,2.9671)--(3.2844,3.0762)--(3.1820,3.1820)--(3.0762,3.2844)--(2.9671,3.3833)--(2.8548,3.4785)--(2.7394,3.5701)--(2.6211,3.6578)--(2.5001,3.7416)--(2.3763,3.8214)--(2.2500,3.8971)--(2.1213,3.9686)--(1.9903,4.0359)--(1.8572,4.0989)--(1.7221,4.1575)--(1.5851,4.2116)--(1.4465,4.2612)--(1.3063,4.3062)--(1.1647,4.3467)--(1.0218,4.3824)--(0.8779,4.4135)--(0.7330,4.4399)--(0.5874,4.4615)--(0.4411,4.4783)--(0.2943,4.4904)--(0.1472,4.4976)--(0.0000,4.5000);
\draw[black] (-3.8971,-2.2500)--(-4.0571,-2.5100)--(-3.7371,-2.5100)--(-3.8971,-2.2500);
\draw (-4.1771,-2.5100)--(-3.6171,-2.5100);
\draw[black] (3.8971,-2.2500)--(3.7371,-2.5100)--(4.0571,-2.5100)--(3.8971,-2.2500);
\draw (3.8071,-2.5800) circle (.055);
\draw (3.9871,-2.5800) circle (.055);
\draw (3.6171,-2.6500)--(4.1771,-2.6500);
\node[left] at (-4.04,-2.20) {$A$};
\node[above left] at (3.8971,-2.2500) {$B$};
\node[above left] at (0.0000,4.5000) {$C$};
\node[below] at (0.0000,0.0000) {$O$};
\node[above] at (-1.0000,1.4000) {$R=6\,\mathrm{m}$};
\node[above] at (0.0000,-2.9000) {$d=0.50\,\mathrm{m}$};
\draw[dashed,gray] (0,0)--(-3.8971,-2.2500);
\draw[dashed,gray] (0,0)--(3.8971,-2.2500);
\draw[dashed,gray] (0,0)--(0.0000,4.5000);
\draw[->,thick,red] (0.0000,5.7000)--(0.0000,4.5400);
\node[red,above] at (0.0000,5.7000) {$170\,\mathrm{kN}$};
\draw[->,thick,red] (1.5000,4.5000)--(0.0400,4.5000);
\node[red,above] at (1.5000,4.5000) {$45\,\mathrm{kN}$};
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.3.1 — Geometría y cargas.</figcaption>

</figure>

Se considera el sistema de cargas mostrado en la figura, aunque el enunciado original menciona carga distribuida. El ángulo $\theta$ se mide desde la horizontal derecha.

$$A=(-3\sqrt{3},-3),\qquad B=(3\sqrt{3},-3),\qquad C=(0,6).$$

#### 8.3.1 Análisis de reacciones

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[violet!80!black,very thick] (0.0000,4.5000)--(-0.1472,4.4976)--(-0.2943,4.4904)--(-0.4411,4.4783)--(-0.5874,4.4615)--(-0.7330,4.4399)--(-0.8779,4.4135)--(-1.0218,4.3824)--(-1.1647,4.3467)--(-1.3063,4.3062)--(-1.4465,4.2612)--(-1.5851,4.2116)--(-1.7221,4.1575)--(-1.8572,4.0989)--(-1.9903,4.0359)--(-2.1213,3.9686)--(-2.2500,3.8971)--(-2.3763,3.8214)--(-2.5001,3.7416)--(-2.6211,3.6578)--(-2.7394,3.5701)--(-2.8548,3.4785)--(-2.9671,3.3833)--(-3.0762,3.2844)--(-3.1820,3.1820)--(-3.2844,3.0762)--(-3.3833,2.9671)--(-3.4785,2.8548)--(-3.5701,2.7394)--(-3.6578,2.6211)--(-3.7416,2.5001)--(-3.8214,2.3763)--(-3.8971,2.2500)--(-3.9686,2.1213)--(-4.0359,1.9903)--(-4.0989,1.8572)--(-4.1575,1.7221)--(-4.2116,1.5851)--(-4.2612,1.4465)--(-4.3062,1.3063)--(-4.3467,1.1647)--(-4.3824,1.0218)--(-4.4135,0.8779)--(-4.4399,0.7330)--(-4.4615,0.5874)--(-4.4783,0.4411)--(-4.4904,0.2943)--(-4.4976,0.1472)--(-4.5000,0.0000)--(-4.4976,-0.1472)--(-4.4904,-0.2943)--(-4.4783,-0.4411)--(-4.4615,-0.5874)--(-4.4399,-0.7330)--(-4.4135,-0.8779)--(-4.3824,-1.0218)--(-4.3467,-1.1647)--(-4.3062,-1.3063)--(-4.2612,-1.4465)--(-4.2116,-1.5851)--(-4.1575,-1.7221)--(-4.0989,-1.8572)--(-4.0359,-1.9903)--(-3.9686,-2.1213)--(-3.8971,-2.2500);
\draw[violet!80!black,very thick] (3.8971,-2.2500)--(3.9686,-2.1213)--(4.0359,-1.9903)--(4.0989,-1.8572)--(4.1575,-1.7221)--(4.2116,-1.5851)--(4.2612,-1.4465)--(4.3062,-1.3063)--(4.3467,-1.1647)--(4.3824,-1.0218)--(4.4135,-0.8779)--(4.4399,-0.7330)--(4.4615,-0.5874)--(4.4783,-0.4411)--(4.4904,-0.2943)--(4.4976,-0.1472)--(4.5000,0.0000)--(4.4976,0.1472)--(4.4904,0.2943)--(4.4783,0.4411)--(4.4615,0.5874)--(4.4399,0.7330)--(4.4135,0.8779)--(4.3824,1.0218)--(4.3467,1.1647)--(4.3062,1.3063)--(4.2612,1.4465)--(4.2116,1.5851)--(4.1575,1.7221)--(4.0989,1.8572)--(4.0359,1.9903)--(3.9686,2.1213)--(3.8971,2.2500)--(3.8214,2.3763)--(3.7416,2.5001)--(3.6578,2.6211)--(3.5701,2.7394)--(3.4785,2.8548)--(3.3833,2.9671)--(3.2844,3.0762)--(3.1820,3.1820)--(3.0762,3.2844)--(2.9671,3.3833)--(2.8548,3.4785)--(2.7394,3.5701)--(2.6211,3.6578)--(2.5001,3.7416)--(2.3763,3.8214)--(2.2500,3.8971)--(2.1213,3.9686)--(1.9903,4.0359)--(1.8572,4.0989)--(1.7221,4.1575)--(1.5851,4.2116)--(1.4465,4.2612)--(1.3063,4.3062)--(1.1647,4.3467)--(1.0218,4.3824)--(0.8779,4.4135)--(0.7330,4.4399)--(0.5874,4.4615)--(0.4411,4.4783)--(0.2943,4.4904)--(0.1472,4.4976)--(0.0000,4.5000);
\draw[black] (-3.8971,-2.2500)--(-4.0571,-2.5100)--(-3.7371,-2.5100)--(-3.8971,-2.2500);
\draw (-4.1771,-2.5100)--(-3.6171,-2.5100);
\draw[black] (3.8971,-2.2500)--(3.7371,-2.5100)--(4.0571,-2.5100)--(3.8971,-2.2500);
\draw (3.8071,-2.5800) circle (.055);
\draw (3.9871,-2.5800) circle (.055);
\draw (3.6171,-2.6500)--(4.1771,-2.6500);
\node[above left] at (-4.00,-2.18) {$A$};
\node[above left] at (3.8971,-2.2500) {$B$};
\node[above left] at (0.0000,4.5000) {$C$};
\node[below] at (0.0000,0.0000) {$O$};
\node[above] at (-1.0000,1.4000) {$R=6\,\mathrm{m}$};
\node[above] at (0.0000,-2.9000) {$d=0.50\,\mathrm{m}$};
\draw[dashed,gray] (0,0)--(-3.8971,-2.2500);
\draw[dashed,gray] (0,0)--(3.8971,-2.2500);
\draw[dashed,gray] (0,0)--(0.0000,4.5000);
\draw[->,thick,red] (0.0000,5.7000)--(0.0000,4.5400);
\node[red,above] at (0.0000,5.7000) {$170\,\mathrm{kN}$};
\draw[->,thick,red] (1.5000,4.5000)--(0.0400,4.5000);
\node[red,above] at (1.5000,4.5000) {$45\,\mathrm{kN}$};
\draw[->,thick,blue] (-3.8971,-3.2500)--(-3.8971,-2.6700);
\node[blue,right] at (-3.8971,-3.2500) {$A_y$};
\draw[->,thick,blue] (3.8971,-3.2500)--(3.8971,-2.6700);
\node[blue,right] at (3.8971,-3.2500) {$B_y$};
\draw[->,thick,blue] (-4.8971,-2.2500)--(-3.9371,-2.2500);
\node[blue,above] at (-4.8971,-2.2500) {$A_x$};
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.3.2 — Diagrama de cuerpo libre.</figcaption>

</figure>

El sistema es isostático.

$$\sum F_x=0\qquad A_x-45=0.$$

$$\sum M_A=0\qquad B_y(6\sqrt{3})-170(3\sqrt{3})+45(9)=0.$$

$$\sum F_y=0\qquad A_y+B_y-170=0.$$

$$A_x=45\,\text{kN},\qquad A_y=123.97\,\text{kN},\qquad B_y=46.03\,\text{kN}.$$

#### 8.3.2 Fuerzas internas por tramos

**Tramo AC** ($90^\circ\leq\theta\leq210^\circ$). Se aísla el segmento desde A hasta el corte y se proyectan las reacciones sobre la tangente y la normal exterior.

$$N=-A_x\sin\theta+A_y\cos\theta,\qquad V=A_y\sin\theta+A_x\cos\theta.$$

$$M=A_y(6\cos\theta+3\sqrt{3})-A_x(6\sin\theta+3).$$

**Tramo CB** ($-30^\circ\leq\theta\leq90^\circ$). Se aísla el segmento desde el corte hasta B.

$$N=-B_y\cos\theta,\qquad V=-B_y\sin\theta.$$

$$M=B_y(3\sqrt{3}-6\cos\theta).$$

El momento es continuo en C y nulo en ambos apoyos. Los saltos de N y V en C corresponden a las cargas concentradas de 45 y 170 kN.

| Sección | Coordenada | $N$ (kN) | $V$ (kN) | $M$ (kN·m) |
|---|---|---:|---:|---:|
| A | $\theta=210^\circ$ | $-84.86$ | $-100.96$ | $-0.00$ |
| Crítica | $\theta=160.05^\circ$ | $-131.89$ | $0.00$ | $-282.14$ |
| C (AC) | $\theta=90^\circ$ | $-45.00$ | $123.97$ | $239.17$ |
| C (CB) | $\theta=90^\circ$ | $-0.00$ | $-46.03$ | $239.17$ |
| Mínimo CB | $\theta=0^\circ$ | $-46.03$ | $-0.00$ | $-37.00$ |
| B | $\theta=-30^\circ$ | $-39.86$ | $23.01$ | $0.00$ |

#### 8.3.3 Diagramas

Se mantiene la convención de tracción positiva y ordenadas positivas hacia afuera para N y V. El momento se dibuja del lado traccionado.

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[red!16,line width=3pt,line cap=butt] (0.0000,4.5000)--(0.0000,4.0735)
  (-0.1178,4.4985)--(-0.1058,4.0415)
  (-0.2355,4.4938)--(-0.2100,4.0071)
  (-0.3531,4.4861)--(-0.3125,3.9703)
  (-0.4704,4.4753)--(-0.4132,3.9314)
  (-0.5874,4.4615)--(-0.5122,3.8902)
  (-0.7040,4.4446)--(-0.6093,3.8470)
  (-0.8201,4.4246)--(-0.7046,3.8018)
  (-0.9356,4.4017)--(-0.7981,3.7546)
  (-1.0505,4.3757)--(-0.8897,3.7057)
  (-1.1647,4.3467)--(-0.9793,3.6550)
  (-1.2781,4.3147)--(-1.0671,3.6026)
  (-1.3906,4.2798)--(-1.1530,3.5487)
  (-1.5021,4.2419)--(-1.2370,3.4932)
  (-1.6127,4.2011)--(-1.3191,3.4363)
  (-1.7221,4.1575)--(-1.3992,3.3780)
  (-1.8303,4.1110)--(-1.4775,3.3184)
  (-1.9373,4.0616)--(-1.5538,3.2576)
  (-2.0430,4.0095)--(-1.6283,3.1956)
  (-2.1472,3.9547)--(-1.7008,3.1326)
  (-2.2500,3.8971)--(-1.7716,3.0684)
  (-2.3512,3.8369)--(-1.8405,3.0034)
  (-2.4509,3.7740)--(-1.9075,2.9373)
  (-2.5488,3.7086)--(-1.9728,2.8704)
  (-2.6450,3.6406)--(-2.0363,2.8027)
  (-2.7394,3.5701)--(-2.0980,2.7342)
  (-2.8319,3.4972)--(-2.1580,2.6649)
  (-2.9225,3.4218)--(-2.2163,2.5950)
  (-3.0111,3.3442)--(-2.2729,2.5243)
  (-3.0976,3.2642)--(-2.3279,2.4531)
  (-3.1820,3.1820)--(-2.3812,2.3812)
  (-3.2642,3.0976)--(-2.4330,2.3088)
  (-3.3442,3.0111)--(-2.4832,2.2358)
  (-3.4218,2.9225)--(-2.5318,2.1624)
  (-3.4972,2.8319)--(-2.5789,2.0884)
  (-3.5701,2.7394)--(-2.6246,2.0139)
  (-3.6406,2.6450)--(-2.6687,1.9389)
  (-3.7086,2.5488)--(-2.7114,1.8635)
  (-3.7740,2.4509)--(-2.7527,1.7877)
  (-3.8369,2.3512)--(-2.7927,1.7113)
  (-3.8971,2.2500)--(-2.8312,1.6346)
  (-3.9547,2.1472)--(-2.8684,1.5574)
  (-4.0095,2.0430)--(-2.9042,1.4798)
  (-4.0616,1.9373)--(-2.9387,1.4017)
  (-4.1110,1.8303)--(-2.9719,1.3232)
  (-4.1575,1.7221)--(-3.0037,1.2442)
  (-4.2011,1.6127)--(-3.0343,1.1648)
  (-4.2419,1.5021)--(-3.0636,1.0849)
  (-4.2798,1.3906)--(-3.0916,1.0045)
  (-4.3147,1.2781)--(-3.1183,0.9237)
  (-4.3467,1.1647)--(-3.1438,0.8424)
  (-4.3757,1.0505)--(-3.1679,0.7605)
  (-4.4017,0.9356)--(-3.1907,0.6782)
  (-4.4246,0.8201)--(-3.2123,0.5954)
  (-4.4446,0.7040)--(-3.2325,0.5120)
  (-4.4615,0.5874)--(-3.2513,0.4280)
  (-4.4753,0.4704)--(-3.2689,0.3436)
  (-4.4861,0.3531)--(-3.2850,0.2585)
  (-4.4938,0.2355)--(-3.2998,0.1729)
  (-4.4985,0.1178)--(-3.3131,0.0868)
  (-4.5000,0.0000)--(-3.3250,0.0000)
  (-4.4985,-0.1178)--(-3.3354,-0.0873)
  (-4.4938,-0.2355)--(-3.3444,-0.1753)
  (-4.4861,-0.3531)--(-3.3517,-0.2638)
  (-4.4753,-0.4704)--(-3.3575,-0.3529)
  (-4.4615,-0.5874)--(-3.3617,-0.4426)
  (-4.4446,-0.7040)--(-3.3643,-0.5328)
  (-4.4246,-0.8201)--(-3.3651,-0.6237)
  (-4.4017,-0.9356)--(-3.3642,-0.7151)
  (-4.3757,-1.0505)--(-3.3615,-0.8070)
  (-4.3467,-1.1647)--(-3.3570,-0.8995)
  (-4.3147,-1.2781)--(-3.3506,-0.9925)
  (-4.2798,-1.3906)--(-3.3423,-1.0860)
  (-4.2419,-1.5021)--(-3.3320,-1.1799)
  (-4.2011,-1.6127)--(-3.3197,-1.2743)
  (-4.1575,-1.7221)--(-3.3053,-1.3691)
  (-4.1110,-1.8303)--(-3.2888,-1.4643)
  (-4.0616,-1.9373)--(-3.2701,-1.5598)
  (-4.0095,-2.0430)--(-3.2492,-1.6556)
  (-3.9547,-2.1472)--(-3.2261,-1.7516)
  (-3.8971,-2.2500)--(-3.2006,-1.8478);
\draw[red,thin] (0.0000,4.0735)--(-0.1058,4.0415)--(-0.2100,4.0071)--(-0.3125,3.9703)--(-0.4132,3.9314)--(-0.5122,3.8902)--(-0.6093,3.8470)--(-0.7046,3.8018)--(-0.7981,3.7546)--(-0.8897,3.7057)--(-0.9793,3.6550)--(-1.0671,3.6026)--(-1.1530,3.5487)--(-1.2370,3.4932)--(-1.3191,3.4363)--(-1.3992,3.3780)--(-1.4775,3.3184)--(-1.5538,3.2576)--(-1.6283,3.1956)--(-1.7008,3.1326)--(-1.7716,3.0684)--(-1.8405,3.0034)--(-1.9075,2.9373)--(-1.9728,2.8704)--(-2.0363,2.8027)--(-2.0980,2.7342)--(-2.1580,2.6649)--(-2.2163,2.5950)--(-2.2729,2.5243)--(-2.3279,2.4531)--(-2.3812,2.3812)--(-2.4330,2.3088)--(-2.4832,2.2358)--(-2.5318,2.1624)--(-2.5789,2.0884)--(-2.6246,2.0139)--(-2.6687,1.9389)--(-2.7114,1.8635)--(-2.7527,1.7877)--(-2.7927,1.7113)--(-2.8312,1.6346)--(-2.8684,1.5574)--(-2.9042,1.4798)--(-2.9387,1.4017)--(-2.9719,1.3232)--(-3.0037,1.2442)--(-3.0343,1.1648)--(-3.0636,1.0849)--(-3.0916,1.0045)--(-3.1183,0.9237)--(-3.1438,0.8424)--(-3.1679,0.7605)--(-3.1907,0.6782)--(-3.2123,0.5954)--(-3.2325,0.5120)--(-3.2513,0.4280)--(-3.2689,0.3436)--(-3.2850,0.2585)--(-3.2998,0.1729)--(-3.3131,0.0868)--(-3.3250,0.0000)--(-3.3354,-0.0873)--(-3.3444,-0.1753)--(-3.3517,-0.2638)--(-3.3575,-0.3529)--(-3.3617,-0.4426)--(-3.3643,-0.5328)--(-3.3651,-0.6237)--(-3.3642,-0.7151)--(-3.3615,-0.8070)--(-3.3570,-0.8995)--(-3.3506,-0.9925)--(-3.3423,-1.0860)--(-3.3320,-1.1799)--(-3.3197,-1.2743)--(-3.3053,-1.3691)--(-3.2888,-1.4643)--(-3.2701,-1.5598)--(-3.2492,-1.6556)--(-3.2261,-1.7516)--(-3.2006,-1.8478);
\draw[red!55,thin] (0.0000,4.5000)--(0.0000,4.0735);
\draw[red!55,thin] (-0.4950,4.4727)--(-0.4342,3.9229);
\draw[red!55,thin] (-0.9841,4.3911)--(-0.8369,3.7342);
\draw[red!55,thin] (-1.4611,4.2562)--(-1.2063,3.5138);
\draw[red!55,thin] (-1.9205,4.0696)--(-1.5419,3.2673);
\draw[red!55,thin] (-2.3565,3.8336)--(-1.8440,2.9999);
\draw[red!55,thin] (-2.7640,3.5511)--(-2.1140,2.7160);
\draw[red!55,thin] (-3.1378,3.2255)--(-2.3534,2.4191);
\draw[red!55,thin] (-3.4736,2.8608)--(-2.5642,2.1118);
\draw[red!55,thin] (-3.7672,2.4613)--(-2.7485,1.7957);
\draw[red!55,thin] (-4.0151,2.0319)--(-2.9079,1.4716);
\draw[red!55,thin] (-4.2143,1.5779)--(-3.0437,1.1396);
\draw[red!55,thin] (-4.3623,1.1047)--(-3.1566,0.7994);
\draw[red!55,thin] (-4.4573,0.6181)--(-3.2465,0.4502);
\draw[red!55,thin] (-4.4983,0.1240)--(-3.3124,0.0913);
\draw[red!55,thin] (-4.4846,-0.3716)--(-3.3528,-0.2778);
\draw[red!55,thin] (-4.4165,-0.8627)--(-3.3650,-0.6573);
\draw[red!55,thin] (-4.2948,-1.3433)--(-3.3461,-1.0466);
\draw[red!55,thin] (-4.1210,-1.8076)--(-3.2925,-1.4442);
\draw[red!55,thin] (-3.8971,-2.2500)--(-3.2006,-1.8478);
\node[left,font=\normalsize] at (-4.06,-1.85) {$-84.86$};
\node[left,font=\normalsize] at (-4.48,1.10) {$-131.89$};
\node[below left,font=\normalsize] at (-.10,3.82) {$-45$};
\draw[red!16,line width=3pt,line cap=butt] (3.8971,-2.2500)--(3.5699,-2.0611)
  (3.9547,-2.1472)--(3.6177,-1.9643)
  (4.0095,-2.0430)--(3.6632,-1.8665)
  (4.0616,-1.9373)--(3.7062,-1.7678)
  (4.1110,-1.8303)--(3.7469,-1.6682)
  (4.1575,-1.7221)--(3.7851,-1.5678)
  (4.2011,-1.6127)--(3.8209,-1.4667)
  (4.2419,-1.5021)--(3.8542,-1.3649)
  (4.2798,-1.3906)--(3.8852,-1.2624)
  (4.3147,-1.2781)--(3.9136,-1.1593)
  (4.3467,-1.1647)--(3.9396,-1.0556)
  (4.3757,-1.0505)--(3.9632,-0.9515)
  (4.4017,-0.9356)--(3.9843,-0.8469)
  (4.4246,-0.8201)--(4.0029,-0.7419)
  (4.4446,-0.7040)--(4.0190,-0.6365)
  (4.4615,-0.5874)--(4.0327,-0.5309)
  (4.4753,-0.4704)--(4.0439,-0.4250)
  (4.4861,-0.3531)--(4.0526,-0.3189)
  (4.4938,-0.2355)--(4.0588,-0.2127)
  (4.4985,-0.1178)--(4.0625,-0.1064)
  (4.5000,0.0000)--(4.0637,0.0000)
  (4.4985,0.1178)--(4.0625,0.1064)
  (4.4938,0.2355)--(4.0588,0.2127)
  (4.4861,0.3531)--(4.0526,0.3189)
  (4.4753,0.4704)--(4.0439,0.4250)
  (4.4615,0.5874)--(4.0327,0.5309)
  (4.4446,0.7040)--(4.0190,0.6365)
  (4.4246,0.8201)--(4.0029,0.7419)
  (4.4017,0.9356)--(3.9843,0.8469)
  (4.3757,1.0505)--(3.9632,0.9515)
  (4.3467,1.1647)--(3.9396,1.0556)
  (4.3147,1.2781)--(3.9136,1.1593)
  (4.2798,1.3906)--(3.8852,1.2624)
  (4.2419,1.5021)--(3.8542,1.3649)
  (4.2011,1.6127)--(3.8209,1.4667)
  (4.1575,1.7221)--(3.7851,1.5678)
  (4.1110,1.8303)--(3.7469,1.6682)
  (4.0616,1.9373)--(3.7062,1.7678)
  (4.0095,2.0430)--(3.6632,1.8665)
  (3.9547,2.1472)--(3.6177,1.9643)
  (3.8971,2.2500)--(3.5699,2.0611)
  (3.8369,2.3512)--(3.5197,2.1569)
  (3.7740,2.4509)--(3.4672,2.2516)
  (3.7086,2.5488)--(3.4123,2.3452)
  (3.6406,2.6450)--(3.3550,2.4376)
  (3.5701,2.7394)--(3.2955,2.5287)
  (3.4972,2.8319)--(3.2337,2.6186)
  (3.4218,2.9225)--(3.1696,2.7071)
  (3.3442,3.0111)--(3.1032,2.7942)
  (3.2642,3.0976)--(3.0346,2.8798)
  (3.1820,3.1820)--(2.9639,2.9639)
  (3.0976,3.2642)--(2.8909,3.0464)
  (3.0111,3.3442)--(2.8158,3.1272)
  (2.9225,3.4218)--(2.7385,3.2064)
  (2.8319,3.4972)--(2.6592,3.2838)
  (2.7394,3.5701)--(2.5778,3.3594)
  (2.6450,3.6406)--(2.4943,3.4331)
  (2.5488,3.7086)--(2.4089,3.5049)
  (2.4509,3.7740)--(2.3215,3.5747)
  (2.3512,3.8369)--(2.2321,3.6425)
  (2.2500,3.8971)--(2.1409,3.7082)
  (2.1472,3.9547)--(2.0479,3.7717)
  (2.0430,4.0095)--(1.9530,3.8331)
  (1.9373,4.0616)--(1.8564,3.8921)
  (1.8303,4.1110)--(1.7581,3.9489)
  (1.7221,4.1575)--(1.6582,4.0032)
  (1.6127,4.2011)--(1.5566,4.0552)
  (1.5021,4.2419)--(1.4535,4.1046)
  (1.3906,4.2798)--(1.3489,4.1515)
  (1.2781,4.3147)--(1.2429,4.1959)
  (1.1647,4.3467)--(1.1355,4.2376)
  (1.0505,4.3757)--(1.0267,4.2766)
  (0.9356,4.4017)--(0.9167,4.3129)
  (0.8201,4.4246)--(0.8056,4.3465)
  (0.7040,4.4446)--(0.6933,4.3772)
  (0.5874,4.4615)--(0.5799,4.4050)
  (0.4704,4.4753)--(0.4656,4.4300)
  (0.3531,4.4861)--(0.3504,4.4520)
  (0.2355,4.4938)--(0.2343,4.4710)
  (0.1178,4.4985)--(0.1175,4.4870);
\draw[red,thin] (3.5699,-2.0611)--(3.6177,-1.9643)--(3.6632,-1.8665)--(3.7062,-1.7678)--(3.7469,-1.6682)--(3.7851,-1.5678)--(3.8209,-1.4667)--(3.8542,-1.3649)--(3.8852,-1.2624)--(3.9136,-1.1593)--(3.9396,-1.0556)--(3.9632,-0.9515)--(3.9843,-0.8469)--(4.0029,-0.7419)--(4.0190,-0.6365)--(4.0327,-0.5309)--(4.0439,-0.4250)--(4.0526,-0.3189)--(4.0588,-0.2127)--(4.0625,-0.1064)--(4.0637,0.0000)--(4.0625,0.1064)--(4.0588,0.2127)--(4.0526,0.3189)--(4.0439,0.4250)--(4.0327,0.5309)--(4.0190,0.6365)--(4.0029,0.7419)--(3.9843,0.8469)--(3.9632,0.9515)--(3.9396,1.0556)--(3.9136,1.1593)--(3.8852,1.2624)--(3.8542,1.3649)--(3.8209,1.4667)--(3.7851,1.5678)--(3.7469,1.6682)--(3.7062,1.7678)--(3.6632,1.8665)--(3.6177,1.9643)--(3.5699,2.0611)--(3.5197,2.1569)--(3.4672,2.2516)--(3.4123,2.3452)--(3.3550,2.4376)--(3.2955,2.5287)--(3.2337,2.6186)--(3.1696,2.7071)--(3.1032,2.7942)--(3.0346,2.8798)--(2.9639,2.9639)--(2.8909,3.0464)--(2.8158,3.1272)--(2.7385,3.2064)--(2.6592,3.2838)--(2.5778,3.3594)--(2.4943,3.4331)--(2.4089,3.5049)--(2.3215,3.5747)--(2.2321,3.6425)--(2.1409,3.7082)--(2.0479,3.7717)--(1.9530,3.8331)--(1.8564,3.8921)--(1.7581,3.9489)--(1.6582,4.0032)--(1.5566,4.0552)--(1.4535,4.1046)--(1.3489,4.1515)--(1.2429,4.1959)--(1.1355,4.2376)--(1.0267,4.2766)--(0.9167,4.3129)--(0.8056,4.3465)--(0.6933,4.3772)--(0.5799,4.4050)--(0.4656,4.4300)--(0.3504,4.4520)--(0.2343,4.4710)--(0.1175,4.4870)--(0.0000,4.5000);
\draw[red!55,thin] (3.8971,-2.2500)--(3.5699,-2.0611);
\draw[red!55,thin] (4.1210,-1.8076)--(3.7551,-1.6471);
\draw[red!55,thin] (4.2948,-1.3433)--(3.8974,-1.2190);
\draw[red!55,thin] (4.4165,-0.8627)--(3.9963,-0.7806);
\draw[red!55,thin] (4.4846,-0.3716)--(4.0513,-0.3357);
\draw[red!55,thin] (4.4983,0.1240)--(4.0624,0.1120);
\draw[red!55,thin] (4.4573,0.6181)--(4.0293,0.5587);
\draw[red!55,thin] (4.3623,1.1047)--(3.9523,1.0009);
\draw[red!55,thin] (4.2143,1.5779)--(3.8317,1.4346);
\draw[red!55,thin] (4.0151,2.0319)--(3.6678,1.8561);
\draw[red!55,thin] (3.7672,2.4613)--(3.4615,2.2615);
\draw[red!55,thin] (3.4736,2.8608)--(3.2137,2.6467);
\draw[red!55,thin] (3.1378,3.2255)--(2.9257,3.0075);
\draw[red!55,thin] (2.7640,3.5511)--(2.5994,3.3397);
\draw[red!55,thin] (2.3565,3.8336)--(2.2369,3.6390);
\draw[red!55,thin] (1.9205,4.0696)--(1.8410,3.9012);
\draw[red!55,thin] (1.4611,4.2562)--(1.4152,4.1222);
\draw[red!55,thin] (0.9841,4.3911)--(0.9632,4.2980);
\draw[red!55,thin] (0.4950,4.4727)--(0.4898,4.4250);
\draw[red!55,thin] (0.0000,4.5000)--(0.0000,4.5000);
\node[above right,font=\normalsize] at (0.0000,4.5000) {$0$};
\node[right,font=\normalsize] at (4.63,0) {$-46.03$};
\node[right,font=\normalsize] at (4.09,-2.12) {$-39.86$};
\draw[violet!80!black,very thick] (0.0000,4.5000)--(-0.1472,4.4976)--(-0.2943,4.4904)--(-0.4411,4.4783)--(-0.5874,4.4615)--(-0.7330,4.4399)--(-0.8779,4.4135)--(-1.0218,4.3824)--(-1.1647,4.3467)--(-1.3063,4.3062)--(-1.4465,4.2612)--(-1.5851,4.2116)--(-1.7221,4.1575)--(-1.8572,4.0989)--(-1.9903,4.0359)--(-2.1213,3.9686)--(-2.2500,3.8971)--(-2.3763,3.8214)--(-2.5001,3.7416)--(-2.6211,3.6578)--(-2.7394,3.5701)--(-2.8548,3.4785)--(-2.9671,3.3833)--(-3.0762,3.2844)--(-3.1820,3.1820)--(-3.2844,3.0762)--(-3.3833,2.9671)--(-3.4785,2.8548)--(-3.5701,2.7394)--(-3.6578,2.6211)--(-3.7416,2.5001)--(-3.8214,2.3763)--(-3.8971,2.2500)--(-3.9686,2.1213)--(-4.0359,1.9903)--(-4.0989,1.8572)--(-4.1575,1.7221)--(-4.2116,1.5851)--(-4.2612,1.4465)--(-4.3062,1.3063)--(-4.3467,1.1647)--(-4.3824,1.0218)--(-4.4135,0.8779)--(-4.4399,0.7330)--(-4.4615,0.5874)--(-4.4783,0.4411)--(-4.4904,0.2943)--(-4.4976,0.1472)--(-4.5000,0.0000)--(-4.4976,-0.1472)--(-4.4904,-0.2943)--(-4.4783,-0.4411)--(-4.4615,-0.5874)--(-4.4399,-0.7330)--(-4.4135,-0.8779)--(-4.3824,-1.0218)--(-4.3467,-1.1647)--(-4.3062,-1.3063)--(-4.2612,-1.4465)--(-4.2116,-1.5851)--(-4.1575,-1.7221)--(-4.0989,-1.8572)--(-4.0359,-1.9903)--(-3.9686,-2.1213)--(-3.8971,-2.2500);
\draw[violet!80!black,very thick] (3.8971,-2.2500)--(3.9686,-2.1213)--(4.0359,-1.9903)--(4.0989,-1.8572)--(4.1575,-1.7221)--(4.2116,-1.5851)--(4.2612,-1.4465)--(4.3062,-1.3063)--(4.3467,-1.1647)--(4.3824,-1.0218)--(4.4135,-0.8779)--(4.4399,-0.7330)--(4.4615,-0.5874)--(4.4783,-0.4411)--(4.4904,-0.2943)--(4.4976,-0.1472)--(4.5000,0.0000)--(4.4976,0.1472)--(4.4904,0.2943)--(4.4783,0.4411)--(4.4615,0.5874)--(4.4399,0.7330)--(4.4135,0.8779)--(4.3824,1.0218)--(4.3467,1.1647)--(4.3062,1.3063)--(4.2612,1.4465)--(4.2116,1.5851)--(4.1575,1.7221)--(4.0989,1.8572)--(4.0359,1.9903)--(3.9686,2.1213)--(3.8971,2.2500)--(3.8214,2.3763)--(3.7416,2.5001)--(3.6578,2.6211)--(3.5701,2.7394)--(3.4785,2.8548)--(3.3833,2.9671)--(3.2844,3.0762)--(3.1820,3.1820)--(3.0762,3.2844)--(2.9671,3.3833)--(2.8548,3.4785)--(2.7394,3.5701)--(2.6211,3.6578)--(2.5001,3.7416)--(2.3763,3.8214)--(2.2500,3.8971)--(2.1213,3.9686)--(1.9903,4.0359)--(1.8572,4.0989)--(1.7221,4.1575)--(1.5851,4.2116)--(1.4465,4.2612)--(1.3063,4.3062)--(1.1647,4.3467)--(1.0218,4.3824)--(0.8779,4.4135)--(0.7330,4.4399)--(0.5874,4.4615)--(0.4411,4.4783)--(0.2943,4.4904)--(0.1472,4.4976)--(0.0000,4.5000);
\draw[black] (-3.8971,-2.2500)--(-4.0571,-2.5100)--(-3.7371,-2.5100)--(-3.8971,-2.2500);
\draw (-4.1771,-2.5100)--(-3.6171,-2.5100);
\draw[black] (3.8971,-2.2500)--(3.7371,-2.5100)--(4.0571,-2.5100)--(3.8971,-2.2500);
\draw (3.8071,-2.5800) circle (.055);
\draw (3.9871,-2.5800) circle (.055);
\draw (3.6171,-2.6500)--(4.1771,-2.6500);
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.3.3 — Diagrama de fuerza normal.</figcaption>

</figure>

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[blue!16,line width=3pt,line cap=butt] (0.0000,4.5000)--(0.0000,5.7500)
  (-0.1178,4.4985)--(-0.1502,5.7357)
  (-0.2355,4.4938)--(-0.2996,5.7167)
  (-0.3531,4.4861)--(-0.4480,5.6929)
  (-0.4704,4.4753)--(-0.5954,5.6645)
  (-0.5874,4.4615)--(-0.7414,5.6315)
  (-0.7040,4.4446)--(-0.8860,5.5939)
  (-0.8201,4.4246)--(-1.0290,5.5518)
  (-0.9356,4.4017)--(-1.1702,5.5054)
  (-1.0505,4.3757)--(-1.3095,5.4545)
  (-1.1647,4.3467)--(-1.4468,5.3995)
  (-1.2781,4.3147)--(-1.5819,5.3403)
  (-1.3906,4.2798)--(-1.7146,5.2770)
  (-1.5021,4.2419)--(-1.8449,5.2098)
  (-1.6127,4.2011)--(-1.9726,5.1388)
  (-1.7221,4.1575)--(-2.0976,5.0640)
  (-1.8303,4.1110)--(-2.2197,4.9856)
  (-1.9373,4.0616)--(-2.3389,4.9037)
  (-2.0430,4.0095)--(-2.4551,4.8184)
  (-2.1472,3.9547)--(-2.5681,4.7298)
  (-2.2500,3.8971)--(-2.6778,4.6381)
  (-2.3512,3.8369)--(-2.7843,4.5435)
  (-2.4509,3.7740)--(-2.8872,4.4460)
  (-2.5488,3.7086)--(-2.9868,4.3457)
  (-2.6450,3.6406)--(-3.0827,4.2429)
  (-2.7394,3.5701)--(-3.1750,4.1377)
  (-2.8319,3.4972)--(-3.2636,4.0302)
  (-2.9225,3.4218)--(-3.3484,3.9205)
  (-3.0111,3.3442)--(-3.4295,3.8089)
  (-3.0976,3.2642)--(-3.5067,3.6953)
  (-3.1820,3.1820)--(-3.5801,3.5801)
  (-3.2642,3.0976)--(-3.6496,3.4633)
  (-3.3442,3.0111)--(-3.7151,3.3451)
  (-3.4218,2.9225)--(-3.7768,3.2257)
  (-3.4972,2.8319)--(-3.8345,3.1051)
  (-3.5701,2.7394)--(-3.8882,2.9835)
  (-3.6406,2.6450)--(-3.9380,2.8611)
  (-3.7086,2.5488)--(-3.9839,2.7380)
  (-3.7740,2.4509)--(-4.0258,2.6144)
  (-3.8369,2.3512)--(-4.0639,2.4904)
  (-3.8971,2.2500)--(-4.0981,2.3660)
  (-3.9547,2.1472)--(-4.1284,2.2415)
  (-4.0095,2.0430)--(-4.1549,2.1171)
  (-4.0616,1.9373)--(-4.1777,1.9927)
  (-4.1110,1.8303)--(-4.1967,1.8685)
  (-4.1575,1.7221)--(-4.2121,1.7447)
  (-4.2011,1.6127)--(-4.2239,1.6214)
  (-4.2419,1.5021)--(-4.2320,1.4986)
  (-4.2798,1.3906)--(-4.2367,1.3766)
  (-4.3147,1.2781)--(-4.2380,1.2553)
  (-4.3467,1.1647)--(-4.2358,1.1350)
  (-4.3757,1.0505)--(-4.2304,1.0156)
  (-4.4017,0.9356)--(-4.2218,0.8974)
  (-4.4246,0.8201)--(-4.2100,0.7803)
  (-4.4446,0.7040)--(-4.1951,0.6644)
  (-4.4615,0.5874)--(-4.1773,0.5499)
  (-4.4753,0.4704)--(-4.1565,0.4369)
  (-4.4861,0.3531)--(-4.1330,0.3253)
  (-4.4938,0.2355)--(-4.1067,0.2152)
  (-4.4985,0.1178)--(-4.0777,0.1068)
  (-4.5000,0.0000)--(-4.0463,0.0000)
  (-4.4985,-0.1178)--(-4.0123,-0.1051)
  (-4.4938,-0.2355)--(-3.9760,-0.2084)
  (-4.4861,-0.3531)--(-3.9374,-0.3099)
  (-4.4753,-0.4704)--(-3.8966,-0.4096)
  (-4.4615,-0.5874)--(-3.8537,-0.5074)
  (-4.4446,-0.7040)--(-3.8088,-0.6033)
  (-4.4246,-0.8201)--(-3.7620,-0.6972)
  (-4.4017,-0.9356)--(-3.7133,-0.7893)
  (-4.3757,-1.0505)--(-3.6629,-0.8794)
  (-4.3467,-1.1647)--(-3.6108,-0.9675)
  (-4.3147,-1.2781)--(-3.5572,-1.0537)
  (-4.2798,-1.3906)--(-3.5020,-1.1379)
  (-4.2419,-1.5021)--(-3.4454,-1.2201)
  (-4.2011,-1.6127)--(-3.3874,-1.3003)
  (-4.1575,-1.7221)--(-3.3282,-1.3786)
  (-4.1110,-1.8303)--(-3.2678,-1.4549)
  (-4.0616,-1.9373)--(-3.2063,-1.5293)
  (-4.0095,-2.0430)--(-3.1437,-1.6018)
  (-3.9547,-2.1472)--(-3.0801,-1.6723)
  (-3.8971,-2.2500)--(-3.0155,-1.7410);
\draw[blue,thin] (0.0000,5.7500)--(-0.1502,5.7357)--(-0.2996,5.7167)--(-0.4480,5.6929)--(-0.5954,5.6645)--(-0.7414,5.6315)--(-0.8860,5.5939)--(-1.0290,5.5518)--(-1.1702,5.5054)--(-1.3095,5.4545)--(-1.4468,5.3995)--(-1.5819,5.3403)--(-1.7146,5.2770)--(-1.8449,5.2098)--(-1.9726,5.1388)--(-2.0976,5.0640)--(-2.2197,4.9856)--(-2.3389,4.9037)--(-2.4551,4.8184)--(-2.5681,4.7298)--(-2.6778,4.6381)--(-2.7843,4.5435)--(-2.8872,4.4460)--(-2.9868,4.3457)--(-3.0827,4.2429)--(-3.1750,4.1377)--(-3.2636,4.0302)--(-3.3484,3.9205)--(-3.4295,3.8089)--(-3.5067,3.6953)--(-3.5801,3.5801)--(-3.6496,3.4633)--(-3.7151,3.3451)--(-3.7768,3.2257)--(-3.8345,3.1051)--(-3.8882,2.9835)--(-3.9380,2.8611)--(-3.9839,2.7380)--(-4.0258,2.6144)--(-4.0639,2.4904)--(-4.0981,2.3660)--(-4.1284,2.2415)--(-4.1549,2.1171)--(-4.1777,1.9927)--(-4.1967,1.8685)--(-4.2121,1.7447)--(-4.2239,1.6214)--(-4.2320,1.4986)--(-4.2367,1.3766)--(-4.2380,1.2553)--(-4.2358,1.1350)--(-4.2304,1.0156)--(-4.2218,0.8974)--(-4.2100,0.7803)--(-4.1951,0.6644)--(-4.1773,0.5499)--(-4.1565,0.4369)--(-4.1330,0.3253)--(-4.1067,0.2152)--(-4.0777,0.1068)--(-4.0463,0.0000)--(-4.0123,-0.1051)--(-3.9760,-0.2084)--(-3.9374,-0.3099)--(-3.8966,-0.4096)--(-3.8537,-0.5074)--(-3.8088,-0.6033)--(-3.7620,-0.6972)--(-3.7133,-0.7893)--(-3.6629,-0.8794)--(-3.6108,-0.9675)--(-3.5572,-1.0537)--(-3.5020,-1.1379)--(-3.4454,-1.2201)--(-3.3874,-1.3003)--(-3.3282,-1.3786)--(-3.2678,-1.4549)--(-3.2063,-1.5293)--(-3.1437,-1.6018)--(-3.0801,-1.6723)--(-3.0155,-1.7410);
\draw[blue!55,thin] (0.0000,4.5000)--(0.0000,5.7500);
\draw[blue!55,thin] (-0.4950,4.4727)--(-0.6262,5.6579);
\draw[blue!55,thin] (-0.9841,4.3911)--(-1.2291,5.4845);
\draw[blue!55,thin] (-1.4611,4.2562)--(-1.7972,5.2350);
\draw[blue!55,thin] (-1.9205,4.0696)--(-2.3203,4.9168);
\draw[blue!55,thin] (-2.3565,3.8336)--(-2.7898,4.5384);
\draw[blue!55,thin] (-2.7640,3.5511)--(-3.1987,4.1096);
\draw[blue!55,thin] (-3.1378,3.2255)--(-3.5420,3.6410);
\draw[blue!55,thin] (-3.4736,2.8608)--(-3.8167,3.1433);
\draw[blue!55,thin] (-3.7672,2.4613)--(-4.0216,2.6274);
\draw[blue!55,thin] (-4.0151,2.0319)--(-4.1575,2.1040);
\draw[blue!55,thin] (-4.2143,1.5779)--(-4.2268,1.5826);
\draw[blue!55,thin] (-4.3623,1.1047)--(-4.2334,1.0720);
\draw[blue!55,thin] (-4.4573,0.6181)--(-4.1822,0.5799);
\draw[blue!55,thin] (-4.4983,0.1240)--(-4.0793,0.1124);
\draw[blue!55,thin] (-4.4846,-0.3716)--(-3.9311,-0.3257);
\draw[blue!55,thin] (-4.4165,-0.8627)--(-3.7443,-0.7314);
\draw[blue!55,thin] (-4.2948,-1.3433)--(-3.5254,-1.1027);
\draw[blue!55,thin] (-4.1210,-1.8076)--(-3.2806,-1.4390);
\draw[blue!55,thin] (-3.8971,-2.2500)--(-3.0155,-1.7410);
\node[left,font=\normalsize] at (-4.24,-1.78) {$-100.96$};
\node[left,font=\normalsize] at (-4.2300,1.5354) {$0$};
\node[above left,font=\normalsize] at (0.0000,5.7500) {$+123.97$};
\draw[blue!16,line width=3pt,line cap=butt] (3.8971,-2.2500)--(4.0981,-2.3660)
  (3.9547,-2.1472)--(4.1493,-2.2529)
  (4.0095,-2.0430)--(4.1973,-2.1386)
  (4.0616,-1.9373)--(4.2420,-2.0233)
  (4.1110,-1.8303)--(4.2834,-1.9071)
  (4.1575,-1.7221)--(4.3215,-1.7900)
  (4.2011,-1.6127)--(4.3564,-1.6723)
  (4.2419,-1.5021)--(4.3879,-1.5538)
  (4.2798,-1.3906)--(4.4162,-1.4349)
  (4.3147,-1.2781)--(4.4411,-1.3155)
  (4.3467,-1.1647)--(4.4627,-1.1958)
  (4.3757,-1.0505)--(4.4810,-1.0758)
  (4.4017,-0.9356)--(4.4960,-0.9557)
  (4.4246,-0.8201)--(4.5078,-0.8355)
  (4.4446,-0.7040)--(4.5163,-0.7153)
  (4.4615,-0.5874)--(4.5216,-0.5953)
  (4.4753,-0.4704)--(4.5236,-0.4754)
  (4.4861,-0.3531)--(4.5224,-0.3559)
  (4.4938,-0.2355)--(4.5181,-0.2368)
  (4.4985,-0.1178)--(4.5106,-0.1181)
  (4.4985,0.1178)--(4.4863,0.1175)
  (4.4938,0.2355)--(4.4696,0.2342)
  (4.4861,0.3531)--(4.4498,0.3502)
  (4.4753,0.4704)--(4.4271,0.4653)
  (4.4615,0.5874)--(4.4014,0.5795)
  (4.4446,0.7040)--(4.3729,0.6926)
  (4.4246,0.8201)--(4.3415,0.8046)
  (4.4017,0.9356)--(4.3073,0.9155)
  (4.3757,1.0505)--(4.2703,1.0252)
  (4.3467,1.1647)--(4.2306,1.1336)
  (4.3147,1.2781)--(4.1883,1.2406)
  (4.2798,1.3906)--(4.1434,1.3463)
  (4.2419,1.5021)--(4.0959,1.4504)
  (4.2011,1.6127)--(4.0458,1.5531)
  (4.1575,1.7221)--(3.9934,1.6541)
  (4.1110,1.8303)--(3.9385,1.7535)
  (4.0616,1.9373)--(3.8813,1.8513)
  (4.0095,2.0430)--(3.8218,1.9473)
  (3.9547,2.1472)--(3.7601,2.0415)
  (3.8971,2.2500)--(3.6961,2.1340)
  (3.8369,2.3512)--(3.6301,2.2245)
  (3.7740,2.4509)--(3.5620,2.3132)
  (3.7086,2.5488)--(3.4919,2.3999)
  (3.6406,2.6450)--(3.4199,2.4847)
  (3.5701,2.7394)--(3.3459,2.5674)
  (3.4972,2.8319)--(3.2702,2.6481)
  (3.4218,2.9225)--(3.1926,2.7268)
  (3.3442,3.0111)--(3.1134,2.8033)
  (3.2642,3.0976)--(3.0324,2.8777)
  (3.1820,3.1820)--(2.9499,2.9499)
  (3.0976,3.2642)--(2.8659,3.0200)
  (3.0111,3.3442)--(2.7803,3.0878)
  (2.9225,3.4218)--(2.6933,3.1535)
  (2.8319,3.4972)--(2.6050,3.2169)
  (2.7394,3.5701)--(2.5153,3.2780)
  (2.6450,3.6406)--(2.4243,3.3368)
  (2.5488,3.7086)--(2.3322,3.3934)
  (2.4509,3.7740)--(2.2389,3.4476)
  (2.3512,3.8369)--(2.1445,3.4995)
  (2.2500,3.8971)--(2.0490,3.5490)
  (2.1472,3.9547)--(1.9526,3.5962)
  (2.0430,4.0095)--(1.8552,3.6411)
  (1.9373,4.0616)--(1.7570,3.6835)
  (1.8303,4.1110)--(1.6579,3.7236)
  (1.7221,4.1575)--(1.5580,3.7613)
  (1.6127,4.2011)--(1.4574,3.7966)
  (1.5021,4.2419)--(1.3561,3.8295)
  (1.3906,4.2798)--(1.2542,3.8600)
  (1.2781,4.3147)--(1.1517,3.8880)
  (1.1647,4.3467)--(1.0487,3.9136)
  (1.0505,4.3757)--(0.9452,3.9368)
  (0.9356,4.4017)--(0.8412,3.9576)
  (0.8201,4.4246)--(0.7369,3.9760)
  (0.7040,4.4446)--(0.6322,3.9918)
  (0.5874,4.4615)--(0.5273,4.0053)
  (0.4704,4.4753)--(0.4221,4.0163)
  (0.3531,4.4861)--(0.3168,4.0249)
  (0.2355,4.4938)--(0.2113,4.0310)
  (0.1178,4.4985)--(0.1057,4.0347)
  (0.0000,4.5000)--(0.0000,4.0359);
\draw[blue,thin] (4.0981,-2.3660)--(4.1493,-2.2529)--(4.1973,-2.1386)--(4.2420,-2.0233)--(4.2834,-1.9071)--(4.3215,-1.7900)--(4.3564,-1.6723)--(4.3879,-1.5538)--(4.4162,-1.4349)--(4.4411,-1.3155)--(4.4627,-1.1958)--(4.4810,-1.0758)--(4.4960,-0.9557)--(4.5078,-0.8355)--(4.5163,-0.7153)--(4.5216,-0.5953)--(4.5236,-0.4754)--(4.5224,-0.3559)--(4.5181,-0.2368)--(4.5106,-0.1181)--(4.5000,0.0000)--(4.4863,0.1175)--(4.4696,0.2342)--(4.4498,0.3502)--(4.4271,0.4653)--(4.4014,0.5795)--(4.3729,0.6926)--(4.3415,0.8046)--(4.3073,0.9155)--(4.2703,1.0252)--(4.2306,1.1336)--(4.1883,1.2406)--(4.1434,1.3463)--(4.0959,1.4504)--(4.0458,1.5531)--(3.9934,1.6541)--(3.9385,1.7535)--(3.8813,1.8513)--(3.8218,1.9473)--(3.7601,2.0415)--(3.6961,2.1340)--(3.6301,2.2245)--(3.5620,2.3132)--(3.4919,2.3999)--(3.4199,2.4847)--(3.3459,2.5674)--(3.2702,2.6481)--(3.1926,2.7268)--(3.1134,2.8033)--(3.0324,2.8777)--(2.9499,2.9499)--(2.8659,3.0200)--(2.7803,3.0878)--(2.6933,3.1535)--(2.6050,3.2169)--(2.5153,3.2780)--(2.4243,3.3368)--(2.3322,3.3934)--(2.2389,3.4476)--(2.1445,3.4995)--(2.0490,3.5490)--(1.9526,3.5962)--(1.8552,3.6411)--(1.7570,3.6835)--(1.6579,3.7236)--(1.5580,3.7613)--(1.4574,3.7966)--(1.3561,3.8295)--(1.2542,3.8600)--(1.1517,3.8880)--(1.0487,3.9136)--(0.9452,3.9368)--(0.8412,3.9576)--(0.7369,3.9760)--(0.6322,3.9918)--(0.5273,4.0053)--(0.4221,4.0163)--(0.3168,4.0249)--(0.2113,4.0310)--(0.1057,4.0347)--(0.0000,4.0359);
\draw[blue!55,thin] (3.8971,-2.2500)--(4.0981,-2.3660);
\draw[blue!55,thin] (4.1210,-1.8076)--(4.2917,-1.8825);
\draw[blue!55,thin] (4.2948,-1.3433)--(4.4270,-1.3847);
\draw[blue!55,thin] (4.4165,-0.8627)--(4.5039,-0.8798);
\draw[blue!55,thin] (4.4846,-0.3716)--(4.5228,-0.3748);
\draw[blue!55,thin] (4.4983,0.1240)--(4.4855,0.1236);
\draw[blue!55,thin] (4.4573,0.6181)--(4.3942,0.6093);
\draw[blue!55,thin] (4.3623,1.1047)--(4.2519,1.0767);
\draw[blue!55,thin] (4.2143,1.5779)--(4.0619,1.5208);
\draw[blue!55,thin] (4.0151,2.0319)--(3.8282,1.9373);
\draw[blue!55,thin] (3.7672,2.4613)--(3.5547,2.3224);
\draw[blue!55,thin] (3.4736,2.8608)--(3.2459,2.6732);
\draw[blue!55,thin] (3.1378,3.2255)--(2.9059,2.9871);
\draw[blue!55,thin] (2.7640,3.5511)--(2.5390,3.2621);
\draw[blue!55,thin] (2.3565,3.8336)--(2.1495,3.4968);
\draw[blue!55,thin] (1.9205,4.0696)--(1.7414,3.6900);
\draw[blue!55,thin] (1.4611,4.2562)--(1.3186,3.8410);
\draw[blue!55,thin] (0.9841,4.3911)--(0.8850,3.9492);
\draw[blue!55,thin] (0.4950,4.4727)--(0.4443,4.0142);
\draw[blue!55,thin] (0.0000,4.5000)--(0.0000,4.0359);
\node[below right,font=\normalsize] at (.08,3.95) {$-46.03$};
\node[right,font=\normalsize] at (4.5000,0.0000) {$0$};
\node[right,font=\normalsize] at (4.0981,-2.3660) {$+23.01$};
\draw[violet!80!black,very thick] (0.0000,4.5000)--(-0.1472,4.4976)--(-0.2943,4.4904)--(-0.4411,4.4783)--(-0.5874,4.4615)--(-0.7330,4.4399)--(-0.8779,4.4135)--(-1.0218,4.3824)--(-1.1647,4.3467)--(-1.3063,4.3062)--(-1.4465,4.2612)--(-1.5851,4.2116)--(-1.7221,4.1575)--(-1.8572,4.0989)--(-1.9903,4.0359)--(-2.1213,3.9686)--(-2.2500,3.8971)--(-2.3763,3.8214)--(-2.5001,3.7416)--(-2.6211,3.6578)--(-2.7394,3.5701)--(-2.8548,3.4785)--(-2.9671,3.3833)--(-3.0762,3.2844)--(-3.1820,3.1820)--(-3.2844,3.0762)--(-3.3833,2.9671)--(-3.4785,2.8548)--(-3.5701,2.7394)--(-3.6578,2.6211)--(-3.7416,2.5001)--(-3.8214,2.3763)--(-3.8971,2.2500)--(-3.9686,2.1213)--(-4.0359,1.9903)--(-4.0989,1.8572)--(-4.1575,1.7221)--(-4.2116,1.5851)--(-4.2612,1.4465)--(-4.3062,1.3063)--(-4.3467,1.1647)--(-4.3824,1.0218)--(-4.4135,0.8779)--(-4.4399,0.7330)--(-4.4615,0.5874)--(-4.4783,0.4411)--(-4.4904,0.2943)--(-4.4976,0.1472)--(-4.5000,0.0000)--(-4.4976,-0.1472)--(-4.4904,-0.2943)--(-4.4783,-0.4411)--(-4.4615,-0.5874)--(-4.4399,-0.7330)--(-4.4135,-0.8779)--(-4.3824,-1.0218)--(-4.3467,-1.1647)--(-4.3062,-1.3063)--(-4.2612,-1.4465)--(-4.2116,-1.5851)--(-4.1575,-1.7221)--(-4.0989,-1.8572)--(-4.0359,-1.9903)--(-3.9686,-2.1213)--(-3.8971,-2.2500);
\draw[violet!80!black,very thick] (3.8971,-2.2500)--(3.9686,-2.1213)--(4.0359,-1.9903)--(4.0989,-1.8572)--(4.1575,-1.7221)--(4.2116,-1.5851)--(4.2612,-1.4465)--(4.3062,-1.3063)--(4.3467,-1.1647)--(4.3824,-1.0218)--(4.4135,-0.8779)--(4.4399,-0.7330)--(4.4615,-0.5874)--(4.4783,-0.4411)--(4.4904,-0.2943)--(4.4976,-0.1472)--(4.5000,0.0000)--(4.4976,0.1472)--(4.4904,0.2943)--(4.4783,0.4411)--(4.4615,0.5874)--(4.4399,0.7330)--(4.4135,0.8779)--(4.3824,1.0218)--(4.3467,1.1647)--(4.3062,1.3063)--(4.2612,1.4465)--(4.2116,1.5851)--(4.1575,1.7221)--(4.0989,1.8572)--(4.0359,1.9903)--(3.9686,2.1213)--(3.8971,2.2500)--(3.8214,2.3763)--(3.7416,2.5001)--(3.6578,2.6211)--(3.5701,2.7394)--(3.4785,2.8548)--(3.3833,2.9671)--(3.2844,3.0762)--(3.1820,3.1820)--(3.0762,3.2844)--(2.9671,3.3833)--(2.8548,3.4785)--(2.7394,3.5701)--(2.6211,3.6578)--(2.5001,3.7416)--(2.3763,3.8214)--(2.2500,3.8971)--(2.1213,3.9686)--(1.9903,4.0359)--(1.8572,4.0989)--(1.7221,4.1575)--(1.5851,4.2116)--(1.4465,4.2612)--(1.3063,4.3062)--(1.1647,4.3467)--(1.0218,4.3824)--(0.8779,4.4135)--(0.7330,4.4399)--(0.5874,4.4615)--(0.4411,4.4783)--(0.2943,4.4904)--(0.1472,4.4976)--(0.0000,4.5000);
\draw[black] (-3.8971,-2.2500)--(-4.0571,-2.5100)--(-3.7371,-2.5100)--(-3.8971,-2.2500);
\draw (-4.1771,-2.5100)--(-3.6171,-2.5100);
\draw[black] (3.8971,-2.2500)--(3.7371,-2.5100)--(4.0571,-2.5100)--(3.8971,-2.2500);
\draw (3.8071,-2.5800) circle (.055);
\draw (3.9871,-2.5800) circle (.055);
\draw (3.6171,-2.6500)--(4.1771,-2.6500);
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.3.4 — Diagrama de fuerza cortante.</figcaption>

</figure>

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[green!16,line width=3pt,line cap=butt] (0.0000,4.5000)--(0.0000,3.4404)
  (-0.1178,4.4985)--(-0.0923,3.5250)
  (-0.2355,4.4938)--(-0.1890,3.6062)
  (-0.3531,4.4861)--(-0.2899,3.6838)
  (-0.4704,4.4753)--(-0.3949,3.7576)
  (-0.5874,4.4615)--(-0.5039,3.8272)
  (-0.7040,4.4446)--(-0.6165,3.8926)
  (-0.8201,4.4246)--(-0.7327,3.9536)
  (-0.9356,4.4017)--(-0.8523,4.0098)
  (-1.0505,4.3757)--(-0.9750,4.0612)
  (-1.1647,4.3467)--(-1.1006,4.1076)
  (-1.2781,4.3147)--(-1.2290,4.1489)
  (-1.3906,4.2798)--(-1.3597,4.1848)
  (-1.5021,4.2419)--(-1.4927,4.2153)
  (-1.6127,4.2011)--(-1.6277,4.2402)
  (-1.7221,4.1575)--(-1.7643,4.2595)
  (-1.8303,4.1110)--(-1.9024,4.2730)
  (-1.9373,4.0616)--(-2.0417,4.2806)
  (-2.0430,4.0095)--(-2.1819,4.2823)
  (-2.1472,3.9547)--(-2.3227,4.2780)
  (-2.2500,3.8971)--(-2.4639,4.2676)
  (-2.3512,3.8369)--(-2.6052,4.2512)
  (-2.4509,3.7740)--(-2.7462,4.2288)
  (-2.5488,3.7086)--(-2.8867,4.2002)
  (-2.6450,3.6406)--(-3.0265,4.1656)
  (-2.7394,3.5701)--(-3.1651,4.1249)
  (-2.8319,3.4972)--(-3.3025,4.0782)
  (-2.9225,3.4218)--(-3.4382,4.0256)
  (-3.0111,3.3442)--(-3.5720,3.9671)
  (-3.0976,3.2642)--(-3.7036,3.9027)
  (-3.1820,3.1820)--(-3.8327,3.8327)
  (-3.2642,3.0976)--(-3.9591,3.7571)
  (-3.3442,3.0111)--(-4.0825,3.6759)
  (-3.4218,2.9225)--(-4.2027,3.5895)
  (-3.4972,2.8319)--(-4.3194,3.4978)
  (-3.5701,2.7394)--(-4.4323,3.4010)
  (-3.6406,2.6450)--(-4.5413,3.2995)
  (-3.7086,2.5488)--(-4.6461,3.1932)
  (-3.7740,2.4509)--(-4.7464,3.0824)
  (-3.8369,2.3512)--(-4.8422,2.9673)
  (-3.8971,2.2500)--(-4.9331,2.8481)
  (-3.9547,2.1472)--(-5.0190,2.7251)
  (-4.0095,2.0430)--(-5.0997,2.5984)
  (-4.0616,1.9373)--(-5.1750,2.4684)
  (-4.1110,1.8303)--(-5.2449,2.3352)
  (-4.1575,1.7221)--(-5.3091,2.1991)
  (-4.2011,1.6127)--(-5.3675,2.0604)
  (-4.2419,1.5021)--(-5.4201,1.9194)
  (-4.2798,1.3906)--(-5.4667,1.7762)
  (-4.3147,1.2781)--(-5.5071,1.6313)
  (-4.3467,1.1647)--(-5.5415,1.4848)
  (-4.3757,1.0505)--(-5.5696,1.3371)
  (-4.4017,0.9356)--(-5.5914,1.1885)
  (-4.4246,0.8201)--(-5.6069,1.0392)
  (-4.4446,0.7040)--(-5.6162,0.8895)
  (-4.4615,0.5874)--(-5.6191,0.7398)
  (-4.4753,0.4704)--(-5.6157,0.5902)
  (-4.4861,0.3531)--(-5.6060,0.4412)
  (-4.4938,0.2355)--(-5.5900,0.2930)
  (-4.4985,0.1178)--(-5.5679,0.1458)
  (-4.5000,0.0000)--(-5.5396,0.0000)
  (-4.4985,-0.1178)--(-5.5053,-0.1442)
  (-4.4938,-0.2355)--(-5.4650,-0.2864)
  (-4.4861,-0.3531)--(-5.4189,-0.4265)
  (-4.4753,-0.4704)--(-5.3670,-0.5641)
  (-4.4615,-0.5874)--(-5.3095,-0.6990)
  (-4.4446,-0.7040)--(-5.2465,-0.8310)
  (-4.4246,-0.8201)--(-5.1783,-0.9597)
  (-4.4017,-0.9356)--(-5.1049,-1.0851)
  (-4.3757,-1.0505)--(-5.0265,-1.2068)
  (-4.3467,-1.1647)--(-4.9433,-1.3246)
  (-4.3147,-1.2781)--(-4.8556,-1.4383)
  (-4.2798,-1.3906)--(-4.7635,-1.5478)
  (-4.2419,-1.5021)--(-4.6673,-1.6528)
  (-4.2011,-1.6127)--(-4.5671,-1.7532)
  (-4.1575,-1.7221)--(-4.4633,-1.8487)
  (-4.1110,-1.8303)--(-4.3559,-1.9394)
  (-4.0616,-1.9373)--(-4.2454,-2.0250)
  (-4.0095,-2.0430)--(-4.1319,-2.1053)
  (-3.9547,-2.1472)--(-4.0157,-2.1804);
\draw[green!65!black,thin] (0.0000,3.4404)--(-0.0923,3.5250)--(-0.1890,3.6062)--(-0.2899,3.6838)--(-0.3949,3.7576)--(-0.5039,3.8272)--(-0.6165,3.8926)--(-0.7327,3.9536)--(-0.8523,4.0098)--(-0.9750,4.0612)--(-1.1006,4.1076)--(-1.2290,4.1489)--(-1.3597,4.1848)--(-1.4927,4.2153)--(-1.6277,4.2402)--(-1.7643,4.2595)--(-1.9024,4.2730)--(-2.0417,4.2806)--(-2.1819,4.2823)--(-2.3227,4.2780)--(-2.4639,4.2676)--(-2.6052,4.2512)--(-2.7462,4.2288)--(-2.8867,4.2002)--(-3.0265,4.1656)--(-3.1651,4.1249)--(-3.3025,4.0782)--(-3.4382,4.0256)--(-3.5720,3.9671)--(-3.7036,3.9027)--(-3.8327,3.8327)--(-3.9591,3.7571)--(-4.0825,3.6759)--(-4.2027,3.5895)--(-4.3194,3.4978)--(-4.4323,3.4010)--(-4.5413,3.2995)--(-4.6461,3.1932)--(-4.7464,3.0824)--(-4.8422,2.9673)--(-4.9331,2.8481)--(-5.0190,2.7251)--(-5.0997,2.5984)--(-5.1750,2.4684)--(-5.2449,2.3352)--(-5.3091,2.1991)--(-5.3675,2.0604)--(-5.4201,1.9194)--(-5.4667,1.7762)--(-5.5071,1.6313)--(-5.5415,1.4848)--(-5.5696,1.3371)--(-5.5914,1.1885)--(-5.6069,1.0392)--(-5.6162,0.8895)--(-5.6191,0.7398)--(-5.6157,0.5902)--(-5.6060,0.4412)--(-5.5900,0.2930)--(-5.5679,0.1458)--(-5.5396,0.0000)--(-5.5053,-0.1442)--(-5.4650,-0.2864)--(-5.4189,-0.4265)--(-5.3670,-0.5641)--(-5.3095,-0.6990)--(-5.2465,-0.8310)--(-5.1783,-0.9597)--(-5.1049,-1.0851)--(-5.0265,-1.2068)--(-4.9433,-1.3246)--(-4.8556,-1.4383)--(-4.7635,-1.5478)--(-4.6673,-1.6528)--(-4.5671,-1.7532)--(-4.4633,-1.8487)--(-4.3559,-1.9394)--(-4.2454,-2.0250)--(-4.1319,-2.1053)--(-4.0157,-2.1804)--(-3.8971,-2.2500);
\draw[green!55!black,thin] (0.0000,4.5000)--(0.0000,3.4404);
\draw[green!55!black,thin] (-0.4950,4.4727)--(-0.4176,3.7726);
\draw[green!55!black,thin] (-0.9841,4.3911)--(-0.9036,4.0321);
\draw[green!55!black,thin] (-1.4611,4.2562)--(-1.4435,4.2047);
\draw[green!55!black,thin] (-1.9205,4.0696)--(-2.0197,4.2798);
\draw[green!55!black,thin] (-2.3565,3.8336)--(-2.6126,4.2502);
\draw[green!55!black,thin] (-2.7640,3.5511)--(-3.2014,4.1132);
\draw[green!55!black,thin] (-3.1378,3.2255)--(-3.7651,3.8703);
\draw[green!55!black,thin] (-3.4736,2.8608)--(-4.2829,3.5273);
\draw[green!55!black,thin] (-3.7672,2.4613)--(-4.7361,3.0942);
\draw[green!55!black,thin] (-4.0151,2.0319)--(-5.1079,2.5849);
\draw[green!55!black,thin] (-4.2143,1.5779)--(-5.3848,2.0161);
\draw[green!55!black,thin] (-4.3623,1.1047)--(-5.5570,1.4072);
\draw[green!55!black,thin] (-4.4573,0.6181)--(-5.6189,0.7792);
\draw[green!55!black,thin] (-4.4983,0.1240)--(-5.5692,0.1535);
\draw[green!55!black,thin] (-4.4846,-0.3716)--(-5.4110,-0.4484);
\draw[green!55!black,thin] (-4.4165,-0.8627)--(-5.1518,-1.0063);
\draw[green!55!black,thin] (-4.2948,-1.3433)--(-4.8028,-1.5022);
\draw[green!55!black,thin] (-4.1210,-1.8076)--(-4.3788,-1.9207);
\draw[green!55!black,thin] (-3.8971,-2.2500)--(-3.8971,-2.2500);
\node[left,font=\normalsize] at (-3.8971,-2.2500) {$0$};
\node[left,font=\normalsize] at (-5.4049,1.9619) {$-282.14$};
\node[below left,font=\normalsize] at (-.08,3.33) {$+239.17$};
\draw[green!16,line width=3pt,line cap=butt] (3.9547,-2.1472)--(3.9684,-2.1547)
  (4.0095,-2.0430)--(4.0368,-2.0568)
  (4.0616,-1.9373)--(4.1020,-1.9566)
  (4.1110,-1.8303)--(4.1641,-1.8540)
  (4.1575,-1.7221)--(4.2229,-1.7492)
  (4.2011,-1.6127)--(4.2783,-1.6423)
  (4.2419,-1.5021)--(4.3303,-1.5334)
  (4.2798,-1.3906)--(4.3787,-1.4227)
  (4.3147,-1.2781)--(4.4236,-1.3103)
  (4.3467,-1.1647)--(4.4647,-1.1963)
  (4.3757,-1.0505)--(4.5022,-1.0809)
  (4.4017,-0.9356)--(4.5359,-0.9641)
  (4.4246,-0.8201)--(4.5657,-0.8462)
  (4.4446,-0.7040)--(4.5916,-0.7272)
  (4.4615,-0.5874)--(4.6136,-0.6074)
  (4.4753,-0.4704)--(4.6317,-0.4868)
  (4.4861,-0.3531)--(4.6458,-0.3656)
  (4.4938,-0.2355)--(4.6559,-0.2440)
  (4.4985,-0.1178)--(4.6619,-0.1221)
  (4.5000,0.0000)--(4.6639,0.0000)
  (4.4985,0.1178)--(4.6619,0.1221)
  (4.4938,0.2355)--(4.6559,0.2440)
  (4.4861,0.3531)--(4.6458,0.3656)
  (4.4753,0.4704)--(4.6317,0.4868)
  (4.4615,0.5874)--(4.6136,0.6074)
  (4.4446,0.7040)--(4.5916,0.7272)
  (4.4246,0.8201)--(4.5657,0.8462)
  (4.4017,0.9356)--(4.5359,0.9641)
  (4.3757,1.0505)--(4.5022,1.0809)
  (4.3467,1.1647)--(4.4647,1.1963)
  (4.3147,1.2781)--(4.4236,1.3103)
  (4.2798,1.3906)--(4.3787,1.4227)
  (4.2419,1.5021)--(4.3303,1.5334)
  (4.2011,1.6127)--(4.2783,1.6423)
  (4.1575,1.7221)--(4.2229,1.7492)
  (4.1110,1.8303)--(4.1641,1.8540)
  (4.0616,1.9373)--(4.1020,1.9566)
  (4.0095,2.0430)--(4.0368,2.0568)
  (3.9547,2.1472)--(3.9684,2.1547)
  (3.8369,2.3512)--(3.8229,2.3427)
  (3.7740,2.4509)--(3.7459,2.4326)
  (3.7086,2.5488)--(3.6663,2.5198)
  (3.6406,2.6450)--(3.5841,2.6040)
  (3.5701,2.7394)--(3.4995,2.6853)
  (3.4972,2.8319)--(3.4126,2.7635)
  (3.4218,2.9225)--(3.3236,2.8386)
  (3.3442,3.0111)--(3.2324,2.9105)
  (3.2642,3.0976)--(3.1394,2.9791)
  (3.1820,3.1820)--(3.0445,3.0445)
  (3.0976,3.2642)--(2.9480,3.1065)
  (3.0111,3.3442)--(2.8499,3.1651)
  (2.9225,3.4218)--(2.7504,3.2203)
  (2.8319,3.4972)--(2.6497,3.2721)
  (2.7394,3.5701)--(2.5478,3.3204)
  (2.6450,3.6406)--(2.4449,3.3651)
  (2.5488,3.7086)--(2.3412,3.4064)
  (2.4509,3.7740)--(2.2367,3.4442)
  (2.3512,3.8369)--(2.1316,3.4785)
  (2.2500,3.8971)--(2.0261,3.5093)
  (2.1472,3.9547)--(1.9202,3.5365)
  (2.0430,4.0095)--(1.8141,3.5603)
  (1.9373,4.0616)--(1.7079,3.5807)
  (1.8303,4.1110)--(1.6017,3.5976)
  (1.7221,4.1575)--(1.4958,3.6111)
  (1.6127,4.2011)--(1.3901,3.6212)
  (1.5021,4.2419)--(1.2848,3.6280)
  (1.3906,4.2798)--(1.1800,3.6316)
  (1.2781,4.3147)--(1.0758,3.6319)
  (1.1647,4.3467)--(0.9724,3.6290)
  (1.0505,4.3757)--(0.8698,3.6230)
  (0.9356,4.4017)--(0.7682,3.6140)
  (0.8201,4.4246)--(0.6676,3.6020)
  (0.7040,4.4446)--(0.5681,3.5871)
  (0.5874,4.4615)--(0.4699,3.5693)
  (0.4704,4.4753)--(0.3730,3.5487)
  (0.3531,4.4861)--(0.2775,3.5255)
  (0.2355,4.4938)--(0.1834,3.4996)
  (0.1178,4.4985)--(0.0909,3.4712)
  (0.0000,4.5000)--(0.0000,3.4404);
\draw[green!65!black,thin] (3.8971,-2.2500)--(3.9684,-2.1547)--(4.0368,-2.0568)--(4.1020,-1.9566)--(4.1641,-1.8540)--(4.2229,-1.7492)--(4.2783,-1.6423)--(4.3303,-1.5334)--(4.3787,-1.4227)--(4.4236,-1.3103)--(4.4647,-1.1963)--(4.5022,-1.0809)--(4.5359,-0.9641)--(4.5657,-0.8462)--(4.5916,-0.7272)--(4.6136,-0.6074)--(4.6317,-0.4868)--(4.6458,-0.3656)--(4.6559,-0.2440)--(4.6619,-0.1221)--(4.6639,0.0000)--(4.6619,0.1221)--(4.6559,0.2440)--(4.6458,0.3656)--(4.6317,0.4868)--(4.6136,0.6074)--(4.5916,0.7272)--(4.5657,0.8462)--(4.5359,0.9641)--(4.5022,1.0809)--(4.4647,1.1963)--(4.4236,1.3103)--(4.3787,1.4227)--(4.3303,1.5334)--(4.2783,1.6423)--(4.2229,1.7492)--(4.1641,1.8540)--(4.1020,1.9566)--(4.0368,2.0568)--(3.9684,2.1547)--(3.8971,2.2500)--(3.8229,2.3427)--(3.7459,2.4326)--(3.6663,2.5198)--(3.5841,2.6040)--(3.4995,2.6853)--(3.4126,2.7635)--(3.3236,2.8386)--(3.2324,2.9105)--(3.1394,2.9791)--(3.0445,3.0445)--(2.9480,3.1065)--(2.8499,3.1651)--(2.7504,3.2203)--(2.6497,3.2721)--(2.5478,3.3204)--(2.4449,3.3651)--(2.3412,3.4064)--(2.2367,3.4442)--(2.1316,3.4785)--(2.0261,3.5093)--(1.9202,3.5365)--(1.8141,3.5603)--(1.7079,3.5807)--(1.6017,3.5976)--(1.4958,3.6111)--(1.3901,3.6212)--(1.2848,3.6280)--(1.1800,3.6316)--(1.0758,3.6319)--(0.9724,3.6290)--(0.8698,3.6230)--(0.7682,3.6140)--(0.6676,3.6020)--(0.5681,3.5871)--(0.4699,3.5693)--(0.3730,3.5487)--(0.2775,3.5255)--(0.1834,3.4996)--(0.0909,3.4712)--(0.0000,3.4404);
\draw[green!55!black,thin] (3.8971,-2.2500)--(3.8971,-2.2500);
\draw[green!55!black,thin] (4.1210,-1.8076)--(4.1767,-1.8321);
\draw[green!55!black,thin] (4.2948,-1.3433)--(4.3980,-1.3756);
\draw[green!55!black,thin] (4.4165,-0.8627)--(4.5551,-0.8898);
\draw[green!55!black,thin] (4.4846,-0.3716)--(4.6438,-0.3848);
\draw[green!55!black,thin] (4.4983,0.1240)--(4.6617,0.1285);
\draw[green!55!black,thin] (4.4573,0.6181)--(4.6082,0.6390);
\draw[green!55!black,thin] (4.3623,1.1047)--(4.4849,1.1357);
\draw[green!55!black,thin] (4.2143,1.5779)--(4.2951,1.6081);
\draw[green!55!black,thin] (4.0151,2.0319)--(4.0438,2.0464);
\draw[green!55!black,thin] (3.7672,2.4613)--(3.7377,2.4420);
\draw[green!55!black,thin] (3.4736,2.8608)--(3.3847,2.7876);
\draw[green!55!black,thin] (3.1378,3.2255)--(2.9939,3.0775);
\draw[green!55!black,thin] (2.7640,3.5511)--(2.5747,3.3080);
\draw[green!55!black,thin] (2.3565,3.8336)--(2.1372,3.4768);
\draw[green!55!black,thin] (1.9205,4.0696)--(1.6911,3.5836);
\draw[green!55!black,thin] (1.4611,4.2562)--(1.2461,3.6297);
\draw[green!55!black,thin] (0.9841,4.3911)--(0.8109,3.6182);
\draw[green!55!black,thin] (0.4950,4.4727)--(0.3933,3.5533);
\draw[green!55!black,thin] (0.0000,4.5000)--(0.0000,3.4404);
\node[right,font=\normalsize] at (4.6639,0.0000) {$-37$};
\node[right,font=\normalsize] at (3.8971,-2.2500) {$0$};
\draw[violet!80!black,very thick] (0.0000,4.5000)--(-0.1472,4.4976)--(-0.2943,4.4904)--(-0.4411,4.4783)--(-0.5874,4.4615)--(-0.7330,4.4399)--(-0.8779,4.4135)--(-1.0218,4.3824)--(-1.1647,4.3467)--(-1.3063,4.3062)--(-1.4465,4.2612)--(-1.5851,4.2116)--(-1.7221,4.1575)--(-1.8572,4.0989)--(-1.9903,4.0359)--(-2.1213,3.9686)--(-2.2500,3.8971)--(-2.3763,3.8214)--(-2.5001,3.7416)--(-2.6211,3.6578)--(-2.7394,3.5701)--(-2.8548,3.4785)--(-2.9671,3.3833)--(-3.0762,3.2844)--(-3.1820,3.1820)--(-3.2844,3.0762)--(-3.3833,2.9671)--(-3.4785,2.8548)--(-3.5701,2.7394)--(-3.6578,2.6211)--(-3.7416,2.5001)--(-3.8214,2.3763)--(-3.8971,2.2500)--(-3.9686,2.1213)--(-4.0359,1.9903)--(-4.0989,1.8572)--(-4.1575,1.7221)--(-4.2116,1.5851)--(-4.2612,1.4465)--(-4.3062,1.3063)--(-4.3467,1.1647)--(-4.3824,1.0218)--(-4.4135,0.8779)--(-4.4399,0.7330)--(-4.4615,0.5874)--(-4.4783,0.4411)--(-4.4904,0.2943)--(-4.4976,0.1472)--(-4.5000,0.0000)--(-4.4976,-0.1472)--(-4.4904,-0.2943)--(-4.4783,-0.4411)--(-4.4615,-0.5874)--(-4.4399,-0.7330)--(-4.4135,-0.8779)--(-4.3824,-1.0218)--(-4.3467,-1.1647)--(-4.3062,-1.3063)--(-4.2612,-1.4465)--(-4.2116,-1.5851)--(-4.1575,-1.7221)--(-4.0989,-1.8572)--(-4.0359,-1.9903)--(-3.9686,-2.1213)--(-3.8971,-2.2500);
\draw[violet!80!black,very thick] (3.8971,-2.2500)--(3.9686,-2.1213)--(4.0359,-1.9903)--(4.0989,-1.8572)--(4.1575,-1.7221)--(4.2116,-1.5851)--(4.2612,-1.4465)--(4.3062,-1.3063)--(4.3467,-1.1647)--(4.3824,-1.0218)--(4.4135,-0.8779)--(4.4399,-0.7330)--(4.4615,-0.5874)--(4.4783,-0.4411)--(4.4904,-0.2943)--(4.4976,-0.1472)--(4.5000,0.0000)--(4.4976,0.1472)--(4.4904,0.2943)--(4.4783,0.4411)--(4.4615,0.5874)--(4.4399,0.7330)--(4.4135,0.8779)--(4.3824,1.0218)--(4.3467,1.1647)--(4.3062,1.3063)--(4.2612,1.4465)--(4.2116,1.5851)--(4.1575,1.7221)--(4.0989,1.8572)--(4.0359,1.9903)--(3.9686,2.1213)--(3.8971,2.2500)--(3.8214,2.3763)--(3.7416,2.5001)--(3.6578,2.6211)--(3.5701,2.7394)--(3.4785,2.8548)--(3.3833,2.9671)--(3.2844,3.0762)--(3.1820,3.1820)--(3.0762,3.2844)--(2.9671,3.3833)--(2.8548,3.4785)--(2.7394,3.5701)--(2.6211,3.6578)--(2.5001,3.7416)--(2.3763,3.8214)--(2.2500,3.8971)--(2.1213,3.9686)--(1.9903,4.0359)--(1.8572,4.0989)--(1.7221,4.1575)--(1.5851,4.2116)--(1.4465,4.2612)--(1.3063,4.3062)--(1.1647,4.3467)--(1.0218,4.3824)--(0.8779,4.4135)--(0.7330,4.4399)--(0.5874,4.4615)--(0.4411,4.4783)--(0.2943,4.4904)--(0.1472,4.4976)--(0.0000,4.5000);
\draw[black] (-3.8971,-2.2500)--(-4.0571,-2.5100)--(-3.7371,-2.5100)--(-3.8971,-2.2500);
\draw (-4.1771,-2.5100)--(-3.6171,-2.5100);
\draw[black] (3.8971,-2.2500)--(3.7371,-2.5100)--(4.0571,-2.5100)--(3.8971,-2.2500);
\draw (3.8071,-2.5800) circle (.055);
\draw (3.9871,-2.5800) circle (.055);
\draw (3.6171,-2.6500)--(4.1771,-2.6500);
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.3.5 — Diagrama de momento flector.</figcaption>

</figure>


#### 8.3.4 Máximo momento flector

En AC, el extremo interior del momento se obtiene de $V=0$:

$$A_y\sin\theta+A_x\cos\theta=0,\qquad \theta=160.05^\circ.$$

$$M=-282.14\,\text{kN}\cdot\text{m}.$$

En CB, el mínimo es $-37.00\,\text{kN}\cdot\text{m}$ en $\theta=0^\circ$. En C, $M=239.17\,\text{kN}\cdot\text{m}$. Por comparación, el máximo absoluto es $282.14\,\text{kN}\cdot\text{m}$ en AC, a $\theta=160.05^\circ$.

En esta sección $N=-131.89\,\text{kN}$, $V=0$ y la fibra exterior está traccionada.

#### 8.3.5 Esfuerzos en la sección crítica

$$A=0.19635\,\text{m}^2,\qquad r_1=5.75\,\text{m},\qquad r_2=6.25\,\text{m}.$$

$$r_n=\frac{6+\sqrt{6^2-0.25^2}}{2}=5.997395\,\text{m},\qquad e=0.002605\,\text{m}.$$

$$\sigma(r)=\frac{N}{A}-\frac{M(r-r_n)}{Aer}.$$

$$\sigma_{\text{exterior}}=+21.62\,\text{MPa},\qquad \sigma_{\text{interior}}=-24.40\,\text{MPa}.$$

<figure class="arcos-aplicacion-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[>=stealth,scale=1.0,transform shape,font=\normalsize]
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.4750)--(-2.9693,-2.4750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.4250)--(-2.9079,-2.4250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.3750)--(-2.8466,-2.3750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.3250)--(-2.7855,-2.3250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.2750)--(-2.7244,-2.2750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.2250)--(-2.6634,-2.2250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.1750)--(-2.6025,-2.1750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.1250)--(-2.5418,-2.1250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.0750)--(-2.4811,-2.0750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-2.0250)--(-2.4206,-2.0250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.9750)--(-2.3601,-1.9750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.9250)--(-2.2998,-1.9250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.8750)--(-2.2395,-1.8750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.8250)--(-2.1794,-1.8250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.7750)--(-2.1194,-1.7750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.7250)--(-2.0595,-1.7250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.6750)--(-1.9996,-1.6750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.6250)--(-1.9399,-1.6250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.5750)--(-1.8803,-1.5750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.5250)--(-1.8208,-1.5250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.4750)--(-1.7614,-1.4750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.4250)--(-1.7021,-1.4250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.3750)--(-1.6428,-1.3750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.3250)--(-1.5837,-1.3250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.2750)--(-1.5247,-1.2750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.2250)--(-1.4658,-1.2250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.1750)--(-1.4070,-1.1750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.1250)--(-1.3483,-1.1250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.0750)--(-1.2897,-1.0750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-1.0250)--(-1.2312,-1.0250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.9750)--(-1.1727,-0.9750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.9250)--(-1.1144,-0.9250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.8750)--(-1.0562,-0.8750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.8250)--(-0.9981,-0.8250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.7750)--(-0.9401,-0.7750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.7250)--(-0.8822,-0.7250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.6750)--(-0.8243,-0.6750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.6250)--(-0.7666,-0.6250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.5750)--(-0.7090,-0.5750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.5250)--(-0.6515,-0.5250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.4750)--(-0.5940,-0.4750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.4250)--(-0.5367,-0.4250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.3750)--(-0.4794,-0.3750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.3250)--(-0.4223,-0.3250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.2750)--(-0.3652,-0.2750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.2250)--(-0.3083,-0.2250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.1750)--(-0.2514,-0.1750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.1250)--(-0.1947,-0.1250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.0750)--(-0.1380,-0.0750);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,-0.0250)--(-0.0814,-0.0250);
\draw[red!20,line width=1.5pt,line cap=butt] (0.0000,0.0250)--(-0.0249,0.0250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.0750)--(0.0315,0.0750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.1250)--(0.0878,0.1250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.1750)--(0.1440,0.1750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.2250)--(0.2001,0.2250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.2750)--(0.2561,0.2750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.3250)--(0.3120,0.3250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.3750)--(0.3678,0.3750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.4250)--(0.4236,0.4250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.4750)--(0.4792,0.4750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.5250)--(0.5348,0.5250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.5750)--(0.5902,0.5750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.6250)--(0.6456,0.6250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.6750)--(0.7009,0.6750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.7250)--(0.7561,0.7250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.7750)--(0.8112,0.7750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.8250)--(0.8662,0.8250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.8750)--(0.9211,0.8750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.9250)--(0.9759,0.9250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,0.9750)--(1.0307,0.9750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.0250)--(1.0853,1.0250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.0750)--(1.1399,1.0750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.1250)--(1.1943,1.1250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.1750)--(1.2487,1.1750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.2250)--(1.3030,1.2250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.2750)--(1.3572,1.2750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.3250)--(1.4113,1.3250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.3750)--(1.4653,1.3750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.4250)--(1.5193,1.4250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.4750)--(1.5731,1.4750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.5250)--(1.6269,1.5250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.5750)--(1.6805,1.5750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.6250)--(1.7341,1.6250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.6750)--(1.7876,1.6750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.7250)--(1.8410,1.7250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.7750)--(1.8944,1.7750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.8250)--(1.9476,1.8250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.8750)--(2.0008,1.8750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.9250)--(2.0538,1.9250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,1.9750)--(2.1068,1.9750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.0250)--(2.1597,2.0250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.0750)--(2.2125,2.0750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.1250)--(2.2653,2.1250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.1750)--(2.3179,2.1750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.2250)--(2.3705,2.2250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.2750)--(2.4229,2.2750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.3250)--(2.4753,2.3250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.3750)--(2.5276,2.3750);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.4250)--(2.5798,2.4250);
\draw[blue!20,line width=1.5pt,line cap=butt] (0.0000,2.4750)--(2.6320,2.4750);
\draw[->] (-3.6,0)--(3.6,0) node[right] {$\sigma$ (MPa)};
\draw[->] (0,-2.8)--(0,2.9) node[above] {$r-R$ (cm)};
\draw[thick] (-3.0000,-2.5000)--(-2.9386,-2.4500)--(-2.8772,-2.4000)--(-2.8160,-2.3500)--(-2.7549,-2.3000)--(-2.6938,-2.2500)--(-2.6329,-2.2000)--(-2.5721,-2.1500)--(-2.5114,-2.1000)--(-2.4508,-2.0500)--(-2.3903,-2.0000)--(-2.3299,-1.9500)--(-2.2696,-1.9000)--(-2.2094,-1.8500)--(-2.1494,-1.8000)--(-2.0894,-1.7500)--(-2.0295,-1.7000)--(-1.9697,-1.6500)--(-1.9101,-1.6000)--(-1.8505,-1.5500)--(-1.7910,-1.5000)--(-1.7317,-1.4500)--(-1.6724,-1.4000)--(-1.6132,-1.3500)--(-1.5542,-1.3000)--(-1.4952,-1.2500)--(-1.4364,-1.2000)--(-1.3776,-1.1500)--(-1.3189,-1.1000)--(-1.2604,-1.0500)--(-1.2019,-1.0000)--(-1.1435,-0.9500)--(-1.0853,-0.9000)--(-1.0271,-0.8500)--(-0.9691,-0.8000)--(-0.9111,-0.7500)--(-0.8532,-0.7000)--(-0.7954,-0.6500)--(-0.7378,-0.6000)--(-0.6802,-0.5500)--(-0.6227,-0.5000)--(-0.5653,-0.4500)--(-0.5080,-0.4000)--(-0.4508,-0.3500)--(-0.3937,-0.3000)--(-0.3367,-0.2500)--(-0.2798,-0.2000)--(-0.2230,-0.1500)--(-0.1663,-0.1000)--(-0.1097,-0.0500)--(-0.0531,0.0000)--(0.0033,0.0500)--(0.0596,0.1000)--(0.1159,0.1500)--(0.1720,0.2000)--(0.2281,0.2500)--(0.2841,0.3000)--(0.3399,0.3500)--(0.3957,0.4000)--(0.4514,0.4500)--(0.5070,0.5000)--(0.5625,0.5500)--(0.6179,0.6000)--(0.6733,0.6500)--(0.7285,0.7000)--(0.7836,0.7500)--(0.8387,0.8000)--(0.8936,0.8500)--(0.9485,0.9000)--(1.0033,0.9500)--(1.0580,1.0000)--(1.1126,1.0500)--(1.1671,1.1000)--(1.2215,1.1500)--(1.2758,1.2000)--(1.3301,1.2500)--(1.3842,1.3000)--(1.4383,1.3500)--(1.4923,1.4000)--(1.5462,1.4500)--(1.6000,1.5000)--(1.6537,1.5500)--(1.7073,1.6000)--(1.7609,1.6500)--(1.8143,1.7000)--(1.8677,1.7500)--(1.9210,1.8000)--(1.9742,1.8500)--(2.0273,1.9000)--(2.0803,1.9500)--(2.1332,2.0000)--(2.1861,2.0500)--(2.2389,2.1000)--(2.2916,2.1500)--(2.3442,2.2000)--(2.3967,2.2500)--(2.4491,2.3000)--(2.5014,2.3500)--(2.5537,2.4000)--(2.6059,2.4500)--(2.6580,2.5000);
\node[below] at (-3.0000,-2.5000) {$-24.40$};
\node[above] at (2.6580,2.5000) {$+21.62$};
\end{tikzpicture}
</script>

<figcaption class="article-caption">Figura 8.3.6 — Distribución de esfuerzos en la sección crítica.</figcaption>

</figure>

</div>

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