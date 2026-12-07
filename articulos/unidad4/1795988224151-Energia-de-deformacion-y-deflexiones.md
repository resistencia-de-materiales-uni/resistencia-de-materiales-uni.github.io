## 1. Energía de deformación en vigas de eje recto

La energía de deformación es una medida de la cantidad de trabajo que desarrollan las fuerzas internas que actúan sobre un cuerpo deformable. En el caso de vigas de eje recto, las fuerzas internas actuantes usualmente son de tres tipos, por fuerza axial, momento flector y fuerza cortante.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=0.7]

  \draw[dash dot, thick, gray!70!black] (-0.8,0) -- (13.3,0);

  \draw[red!60!black] plot[smooth] coordinates {(0,1.1)(1,1.2)(2,1.0)(3,0.9)(4,1.0)(5,1.4)(6,1.7)(7,1.6)(8,1.3)(9,1.5)(10,2.0)(11,2.6)(12,2.8)};
  \draw[red!60!black] (0,0.2) -- (0,1.1);
  \draw[red!60!black] (12,0.2) -- (12,2.8);

  \fill[blue!15] (0,-0.2) rectangle (12,0.2);
  \draw[thick] (0,-0.2) rectangle (12,0.2);

  \draw[red, ->, thick] (2.14,1.9) -- (2.14,0.2);
  \node at (2.63,1.63) {$P$};

  \draw[red, ->, thick] (6.25,0.35) arc (90:-90:0.35);
  \node[fill=white, inner sep=1pt] at (6.79,0.71) {$M$};

  \draw[thick, fill=white] (0,-0.2) -- (-0.6,-1.2) -- (0.6,-1.2) -- cycle;
  \draw[thick] (-0.9,-1.2) -- (0.9,-1.2);
  \fill[yellow!30] (-0.9,-1.2) rectangle (0.9,-1.4);
  \foreach \x in {-0.8,-0.6,-0.4,-0.2,0,0.2,0.4,0.6,0.8}{
    \draw[yellow!60!orange, thin] (\x,-1.2) -- ++(-0.1,-0.2);
  }

  \draw[thick, fill=white] (12,-0.2) -- (11.4,-1.0) -- (12.6,-1.0) -- cycle;
  \foreach \dx in {-0.6,0,0.6}{
    \draw[thick, fill=white] (12+\dx,-1.25) circle (0.25);
  }
  \draw[thick] (11.1,-1.5) -- (12.9,-1.5);
  \fill[yellow!30] (11.1,-1.5) rectangle (12.9,-1.7);

  \begin{scope}[shift={(16,0)}]

    \draw[dash dot, thick, gray!70!black] (-0.8,0) -- (6.5,0);
    \draw[red!60!black] plot[smooth] coordinates {(0,1.1)(1,1.2)(2,1.0)(3,0.95)(4,1.25)};
    \draw[red!60!black] (0,0.2) -- (0,1.1);
    \draw[red!60!black] (4,0.2) -- (4,1.25);

    \fill[blue!15] (0,-0.2) rectangle (4,0.2);
    \draw[thick] (0,-0.2) rectangle (4,0.2);

    \draw[red, ->, thick] (3.29,2.1) -- (3.29,0.2);
    \node at (2.8,1.63) {$P$};

    \draw[thick, fill=white] (0,-0.2) -- (-0.6,-1.4) -- (0.6,-1.4) -- cycle;
    \draw[thick] (-0.9,-1.4) -- (0.9,-1.4);
    \fill[yellow!30] (-0.9,-1.4) rectangle (0.9,-1.6);
    \foreach \x in {-0.8,-0.6,-0.4,-0.2,0,0.2,0.4,0.6,0.8}{
      \draw[yellow!60!orange, thin] (\x,-1.4) -- ++(-0.1,-0.2);
    }

    \draw[red, ->, thick] (4.12,0.54) arc (90:-90:0.45);
    \node[fill=white, inner sep=1pt] at (4.58,0.87) {$M$};

    \draw[red, ->, thick] (4,0) -- (5.2,0);
    \node at (5.43,0.41) {$N$};

    \draw[red, ->, thick] (4,0) -- (4,-1.2);
    \node at (3.7,-0.8) {$V$};

  \end{scope}

\end{tikzpicture}
</script>

La energía de deformación total de un elemento diferencial puede ser calculado de forma independiente para cada una de las fuerzas internas existentes dentro de la viga. A continuación, se muestra el cálculo realizado para cada uno de estos casos.

### 1.1 Energía de deformación por carga axial

Para un elemento de longitud dx de la viga mostrada anteriormente, se tiene que el trabajo que realiza la fuerza normal sobre este elemento diferencial viene dado como el semiproducto de la fuerza normal y la diferencial de deformación. Es decir, se tiene la siguiente expresión:

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=0.95]

  \fill[blue!15] (0,0) rectangle (2.5,2.5);
  \draw[thick] (0,0) rectangle (2.5,2.5);
  \draw[red, ->, thick] (0,1.25) -- (-2.4,1.25);
  \node at (-1.77,1.68) {$N$};
  \draw[red, ->, thick] (2.5,1.25) -- (4.9,1.25);
  \node at (4.1,1.68) {$N$};
  \begin{scope}[shift={(0,0.18)}]
    \draw[<->, thick] (0,-0.5) -- (2.5,-0.5);
    \draw[thick] (0,-0.25) -- (0,-0.75);
    \draw[thick] (2.5,-0.25) -- (2.5,-0.75);
    \node at (1.22,-0.93) {$dx$};
  \end{scope}

\end{tikzpicture}
</script>

$$
dU_a=\frac{1}{2}N(d\delta)
$$

Si durante este proceso el cuerpo se mantiene lineal y elástico, se puede establecer la siguiente relación como consecuencia de la ley de Hooke.

$$
d\delta=\frac{N}{EA}\,dx
$$

La energía total producida por la fuerza axial a lo largo del elemento se obtiene por integración en toda la longitud, es decir:

$$
dU_a=\frac{1}{2}\frac{N^2}{EA}\,dx
$$

$$
\boxed{
U_a=\frac{1}{2}\int_0^L\frac{N^2}{EA}\,dx
}
$$

### 1.2 Energía de deformación por flexión

A diferencia de las fuerzas axiales, los momentos flectores producen giro en la sección, tal como se muestra en el siguiente gráfico. Esta dupla, momento y giro de la sección también genera trabajo. Si se grafica la relación entre los momentos y los giros de la sección se encontrará que esta guarda una relación lineal, por lo que el trabajo neto será simplemente el semiproducto del momento y el diferencial de giro para un elemento diferencial como el mostrado. Es decir, se tendría la siguiente expresión.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=1.2]

  \begin{scope}[shift={(0,3.2)}]

    \fill[blue!20] (270:1.8) -- (280:1.8) -- (290:1.8) -- (300:1.8) -- (310:1.8) -- (320:1.8) -- (327:1.8) -- (327:2.9) -- (320:2.9) -- (310:2.9) -- (300:2.9) -- (290:2.9) -- (280:2.9) -- (270:2.9) -- cycle;

    \draw[thick] (270:1.8) arc (270:327:1.8);
    \draw[thick] (270:2.9) arc (270:327:2.9);
    \draw[thick] (270:1.8) -- (270:2.9);
    \draw[thick] (327:1.8) -- (327:2.9);

    \draw[thick, blue!60!black, densely dashed] (270:2.35) arc (270:327:2.35);

    \draw[dashed, gray!70!black] (0,0) -- (0,-3.5);
    \draw[dashed, gray!70!black] (0,0) -- (327:2.9);

    \draw[<->, thick, gray!70!black] (270:0.9) arc (270:327:0.9);
    \node at (298:1.25) {$\theta$};

  \end{scope}

  \draw[dashed, gray!70!black] (2.43,1.62) -- (2.43,-0.3);

  \draw[<->, thick] (0,-0.1) -- (2.43,-0.1);
  \node at (1.22,0.12) {$dx$};

  \begin{scope}[shift={(-0.07,0.85)}]
    \draw[red, ->, thick] (260:0.6) arc (260:100:0.6);
  \end{scope}
  \node at (-1.0,0.85) {$M$};

  \begin{scope}[shift={(2.04,2.04)}]
    \draw[red, ->, thick] (-33:0.55) arc (-33:147:0.55);
  \end{scope}
  \node at (2.68,2.62) {$M$};

\end{tikzpicture}
</script>

$$
dU_f=\frac{1}{2}M(d\theta)
$$

Si, al igual que el caso anterior, existe el trabajo se desarrolla dentro del intervalo elástico lineal del comportamiento del material, se tiene la siguiente relación:

$$
d\theta=\frac{M}{EI}\,dx
$$

Finalmente, la energía de deformación producida por la acción del momento flector será simplemente la integral a lo largo del elemento. Hecho de esta forma se obtiene:

$$
dU_f=\frac{1}{2}\frac{M^2}{EI}\,dx
$$

$$
\boxed{
U_f=\frac{1}{2}\int_0^L\frac{M^2}{EI}\,dx
}
$$

### 1.3 Energía de deformación por corte

En un elemento diferencial de longitud dx, además de encontrar fuerzas axiales y momentos flectores, también encontramos fuerzas cortantes o de cizalla, que tienden a deformar angularmente el elemento, tal como se muestra en la figura mostrada.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=1.2]

  \fill[blue!20] (0,2.4) -- (0,0.5) -- (1.9,-0.5) -- (1.9,1.33) -- cycle;
  \draw[thick] (0,2.4) -- (0,0.5) -- (1.9,-0.5) -- (1.9,1.33) -- cycle;

  \draw[dashed, thick, gray!70!black] (0,2.4) -- (1.9,2.4);
  \draw[dashed, thick, gray!70!black] (0,0.5) -- (1.9,0.5);
  \draw[dashed, thick, gray!70!black] (1.9,1.33) -- (1.9,2.4);
  \draw[dashed, thick, gray!70!black] (1.9,-0.5) -- (1.9,-1.0);
  \draw[dashed, thick, gray!70!black] (0,0.5) -- (0,-1.0);

  \draw[<->, thick] (0,-0.85) -- (1.9,-0.85);
  \node at (0.95,-0.62) {$dx$};

  \draw[<->, thick] (2.17,2.4) -- (2.17,1.33);
  \node at (2.51,1.88) {$dv$};

  \draw[thick, gray!70!black] (0.55,2.4) arc (0:-45:0.35);
  \node at (0.73,2.17) {$\gamma$};

  \draw[red, ->, very thick] (-0.33,0.33) -- (-0.33,1.63);
  \node at (-0.64,0.95) {$V$};

  \draw[red, ->, very thick] (2.17,1) -- (2.17,-0.6);
  \node at (2.47,0.29) {$V$};

\end{tikzpicture}
</script>

Las fuerzas cortantes provocan una deformación transversal adicional a las provocadas por la flexión, por lo que generan un trabajo adicional.

El trabajo adicional sería simplemente el semiproducto del cortante y desplazamiento dv provocado, es decir:

$$
du_s=\frac{1}{2}V\,dv
$$

Además, geométricamente se aprecia la siguiente relación trigonométrica entre el desplazamiento vertical y la deformación angular.

$$
\tan\gamma=\frac{dv}{dx}
$$

(Aprox. 1° orden)

$$
\Rightarrow\quad
\gamma\approx\tan\gamma
\Rightarrow\gamma=\frac{dv}{dx}
$$

Además, si se cumple que el material permanece lineal elástico durante el proceso analizado se cumple la ley de Hooke para el cortante, es decir:

$$
\tau=G\gamma
$$

Sustituyendo todas estas consideraciones se obtiene una expresión para el desplazamiento vertical producido por la fuerza cortante útil para obtener una expresión simplificada de la energía de deformación por cortante.

$$
\alpha\frac{V}{A}
=G\frac{dv}{dx}
$$

$$
\Rightarrow\quad
dv=\frac{\alpha V}{GA}\,dx
$$

$$
\Rightarrow\quad
du_s=\frac{1}{2}\frac{\alpha V^2}{GA}\,dx
$$

Integrando a lo largo de toda la viga se obtiene la energía de deformación por cortante total del sistema.

$$
\boxed{
U_s=\frac{1}{2}\int_0^L
\frac{\alpha V^2}{AG}\,dx
}
$$

La energía de deformación total de la viga será igual a la suma de estos términos, es decir:

$$
\boxed{U=\frac{1}{2}\int_0^L\frac{N^2}{EA}\,dx+\frac{1}{2}\int_0^L\frac{M^2}{EI}\,dx+\frac{1}{2}\int_0^L\frac{\alpha V^2}{AG}\,dx}
$$

### 1.4 Energía de deformación total en una viga simplemente apoyada

En el caso de una viga simplemente apoyada sometida a carga distribuida transversal w, con coeficiente elástico E, G, momento de inercia de la sección transversal I y área de la sección transversal A, la expresión para la energía de deformación total de la viga será:

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=0.95]

  \draw[red, thick] (0,2.0) -- (12.6,2.0);
  \foreach \x in {0,1.05,2.1,3.15,4.2,5.25,6.3,7.35,8.4,9.45,10.5,11.55,12.6}{
    \draw[red, ->, thick] (\x,2.0) -- (\x,0.25);
  }
  \node at (-0.43,1.76) {$w$};

  \fill[blue!15] (0,-0.2) rectangle (12.6,0.2);
  \draw[thick] (0,-0.2) rectangle (12.6,0.2);

  \draw[thick, gray!70!black, densely dashed] (-1.0,0) -- (13.6,0);

  \node at (6.3,-0.7) {$E, I, G$};

  \draw[thick, fill=white] (0,-0.2) -- (-0.6,-1.3) -- (0.6,-1.3) -- cycle;
  \draw[thick] (-0.9,-1.3) -- (0.9,-1.3);
  \fill[yellow!30] (-0.9,-1.3) rectangle (0.9,-1.5);
  \foreach \x in {-0.8,-0.6,-0.4,-0.2,0,0.2,0.4,0.6,0.8}{
    \draw[yellow!60!orange, thin] (\x,-1.3) -- ++(-0.1,-0.2);
  }

  \draw[thick, fill=white] (12.6,-0.2) -- (12.0,-0.95) -- (13.2,-0.95) -- cycle;
  \foreach \dx in {-0.6,0,0.6}{
    \draw[thick, fill=white] (12.6+\dx,-1.2) circle (0.25);
  }
  \draw[thick] (11.7,-1.45) -- (13.5,-1.45);
  \fill[yellow!30] (11.7,-1.45) rectangle (13.5,-1.65);

  \draw[dashed, gray!70!black] (0,-1.3) -- (0,-2.3);
  \draw[dashed, gray!70!black] (12.6,-1.65) -- (12.6,-2.3);
  \draw[<->, thick] (0,-2.1) -- (12.6,-2.1);
  \node at (6.3,-1.8) {$L$};

\end{tikzpicture}
</script>

$$
U=U_f+U_s
=\frac{1}{2}\int_0^L\frac{M^2}{EI}\,dx
+\frac{1}{2}\int_0^L\frac{\alpha V^2}{AG}\,dx
$$

Para el cálculo de la energía de deformación se requiere tener expresiones para el momento flector y la fuerza cortante como función de la coordenada x, esto se puede obtener a partir del diagrama de fuerzas internas, es decir:

**Para la fuerza cortante**

$$
V_{(x)}=\frac{\omega L}{2}-\omega x
$$

$$
V_{(x)}=\frac{\omega L}{2}
\left(1-\frac{2x}{L}\right)
$$

**Para el momento flector**

$$
M_{(x)}=\frac{\omega L}{2}x-\frac{\omega}{2}x^2
$$

$$
M_{(x)}=\frac{\omega L^2}{2}
\left[
\frac{x}{L}-\left(\frac{x}{L}\right)^2
\right]
$$

Sustituyendo estas expresiones en las integrales mostradas e integrando caso por caso se tienen los siguientes resultados

**Para la energía de deformación por corte:**

$$
U_s=
\frac{1}{2}\frac{\alpha}{AG}
\int_0^L
\left(\frac{\omega L}{2}-\omega x\right)^2dx
$$

$$
\Rightarrow\quad
U_s=
\frac{\alpha\omega^2L^2}{8AG}
\int_0^L
\left(1-\frac{2x}{L}\right)^2dx
$$

$$
U_s=
\frac{\alpha\omega^2L^2}{8AG}
\left(\frac{L}{3}\right)
$$

$$
\boxed{
U_s=\frac{\alpha\omega^2L^3}{24AG}
}
$$

**Para la energía de deformación por flexión:**

$$
U_f=\frac{\omega^2L^4}{8EI}\int_0^L\left[\frac{x}{L}-\left(\frac{x}{L}\right)^2\right]^2dx
$$

$$
\boxed{
U_f=\frac{\omega^2L^5}{240EI}
}
$$

La relación de energías de deformación es:

$$
\frac{U_f}{U_s}
=
\frac{24AG}{240\alpha EI}L^2
$$

$$
\Rightarrow\quad
\frac{U_f}{U_s}
=
\frac{6G}{5\alpha E}
\left(\frac{L}{h}\right)^2
$$

$$
\boxed{
\frac{U_f}{U_s}
=\lambda\left(\frac{L}{h}\right)^2
}
$$

$$
Si\left(\frac{E}{G}=0.5\Rightarrow\lambda=2.4\right),
$$

$$
\boxed{
\frac{U_f}{U_s}
=2.4\left(\frac{L}{h}\right)^2
}
$$

**Tabla 1: Relación de energía de deformación por flexión y cortante contra la razón de esbeltez de una viga.**

| $L/h$ | $U_f/U_s$ | $U_f$ | $U_s$ |
|---:|---:|---:|---:|
| 0.01 | 0.0 | 0.0% | 100.0% |
| 1.00 | 2.4 | 70.6% | 29.4% |
| 2.00 | 9.6 | 90.6% | 9.4% |
| 3.00 | 21.6 | 95.6% | 4.4% |
| 4.00 | 38.4 | 97.5% | 2.5% |
| 5.00 | 60.0 | 98.4% | 1.6% |
| 6.00 | 86.4 | 98.9% | 1.1% |
| 7.00 | 117.6 | 99.2% | 0.8% |
| 8.00 | 153.6 | 99.4% | 0.6% |
| 9.00 | 194.4 | 99.5% | 0.5% |
| 10.00 | 240.0 | 99.6% | 0.4% |
| 11.00 | 290.4 | 99.7% | 0.3% |
| 12.00 | 345.6 | 99.7% | 0.3% |
| 13.00 | 405.6 | 99.8% | 0.2% |
| 14.00 | 470.4 | 99.8% | 0.2% |
| 15.00 | 540.0 | 99.8% | 0.2% |
| 16.00 | 614.4 | 99.8% | 0.2% |
| 17.00 | 693.6 | 99.9% | 0.1% |
| 18.00 | 777.6 | 99.9% | 0.1% |
| 19.00 | 866.4 | 99.9% | 0.1% |
| 20.00 | 960.0 | 99.9% | 0.1% |

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 430" width="100%" style="max-width:760px;height:auto" role="img" aria-label="Gráfico de energía de deformación por flexión y cortante">
<rect width="760" height="430" fill="white"/>
<g font-family="Georgia,serif" fill="#222">
<g stroke="#dedede" stroke-width="1">
<line x1="105" y1="30" x2="700" y2="30"/>
<line x1="105" y1="86.7" x2="700" y2="86.7"/>
<line x1="105" y1="143.3" x2="700" y2="143.3"/>
<line x1="105" y1="200" x2="700" y2="200"/>
<line x1="105" y1="256.7" x2="700" y2="256.7"/>
<line x1="105" y1="313.3" x2="700" y2="313.3"/>
<line x1="105" y1="370" x2="700" y2="370"/>
<line x1="105" y1="30" x2="105" y2="370"/>
<line x1="224" y1="30" x2="224" y2="370"/>
<line x1="343" y1="30" x2="343" y2="370"/>
<line x1="462" y1="30" x2="462" y2="370"/>
<line x1="581" y1="30" x2="581" y2="370"/>
<line x1="700" y1="30" x2="700" y2="370"/>
</g>
<g stroke="#888" stroke-width="1.2">
<line x1="105" y1="30" x2="105" y2="370"/>
<line x1="105" y1="370" x2="700" y2="370"/>
</g>
<g font-size="17" text-anchor="end">
<text x="88" y="376">0%</text>
<text x="88" y="319">20%</text>
<text x="88" y="263">40%</text>
<text x="88" y="206">60%</text>
<text x="88" y="149">80%</text>
<text x="88" y="93">100%</text>
<text x="88" y="36">120%</text>
</g>
<g font-size="17" text-anchor="middle">
<text x="105" y="398">0</text>
<text x="224" y="398">2</text>
<text x="343" y="398">4</text>
<text x="462" y="398">6</text>
<text x="581" y="398">8</text>
<text x="700" y="398">10</text>
</g>
<text x="402" y="424" font-size="18" text-anchor="middle">L/h</text>
<text transform="translate(30 200) rotate(-90)" font-size="18" text-anchor="middle">Energía de deformación</text>
<polyline points="105,370 164.5,172 224,115 283.5,101 343,95 402.5,92 462,90 521.5,89 581,89 640.5,89 700,89" fill="none" stroke="#17658c" stroke-width="2.5"/>
<g fill="white" stroke="#17658c" stroke-width="1.5">
<rect x="100.5" y="365.5" width="9" height="9"/>
<rect x="160" y="167.5" width="9" height="9"/>
<rect x="219.5" y="110.5" width="9" height="9"/>
<rect x="279" y="96.5" width="9" height="9"/>
<rect x="338.5" y="90.5" width="9" height="9"/>
<rect x="398" y="87.5" width="9" height="9"/>
<rect x="457.5" y="85.5" width="9" height="9"/>
<rect x="517" y="84.5" width="9" height="9"/>
<rect x="576.5" y="84.5" width="9" height="9"/>
<rect x="636" y="84.5" width="9" height="9"/>
<rect x="695.5" y="84.5" width="9" height="9"/>
</g>
<polyline points="105,86.7 164.5,285 224,341.7 283.5,358.7 343,364.3 402.5,367.2 462,368.6 521.5,369.2 581,369.4 640.5,369.7 700,370" fill="none" stroke="#ed1c24" stroke-width="2.5"/>
<g fill="white" stroke="#ed1c24" stroke-width="1.5">
<circle cx="105" cy="86.7" r="4"/>
<circle cx="164.5" cy="285" r="4"/>
<circle cx="224" cy="341.7" r="4"/>
<circle cx="283.5" cy="358.7" r="4"/>
<circle cx="343" cy="364.3" r="4"/>
<circle cx="402.5" cy="367.2" r="4"/>
<circle cx="462" cy="368.6" r="4"/>
<circle cx="521.5" cy="369.2" r="4"/>
<circle cx="581" cy="369.4" r="4"/>
<circle cx="640.5" cy="369.7" r="4"/>
<circle cx="700" cy="370" r="4"/>
</g>
<rect x="510" y="272" width="190" height="65" fill="white" opacity="0.94"/>
<line x1="535" y1="290" x2="568" y2="290" stroke="#17658c" stroke-width="2.5"/>
<rect x="547" y="285.5" width="9" height="9" fill="white" stroke="#17658c" stroke-width="1.5"/>
<text x="578" y="296" font-size="17">Flexión</text>
<line x1="535" y1="325" x2="568" y2="325" stroke="#ed1c24" stroke-width="2.5"/>
<circle cx="552" cy="325" r="4" fill="white" stroke="#ed1c24" stroke-width="1.5"/>
<text x="578" y="331" font-size="17">Cortante</text>
</g>
</svg>

*Figura 19: Relación entre la energía de deformación por flexión y cortante en una viga con carga transversal.*

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 430" width="100%" style="max-width:760px;height:auto" role="img" aria-label="Diagrama de barras de energía de flexión y energía de corte según L/h">
<rect width="760" height="430" fill="white"/>
<g font-family="Georgia,serif" fill="#222">
<g stroke="#dedede" stroke-width="1">
<line x1="105" y1="30" x2="700" y2="30"/>
<line x1="105" y1="86.7" x2="700" y2="86.7"/>
<line x1="105" y1="143.3" x2="700" y2="143.3"/>
<line x1="105" y1="200" x2="700" y2="200"/>
<line x1="105" y1="256.7" x2="700" y2="256.7"/>
<line x1="105" y1="313.3" x2="700" y2="313.3"/>
<line x1="105" y1="370" x2="700" y2="370"/>
</g>
<g font-size="17" text-anchor="end">
<text x="95" y="376">0%</text>
<text x="95" y="319">20%</text>
<text x="95" y="263">40%</text>
<text x="95" y="206">60%</text>
<text x="95" y="149">80%</text>
<text x="95" y="93">100%</text>
<text x="95" y="36">120%</text>
</g>
<g font-size="17" text-anchor="middle">
<text x="147" y="396">0</text>
<text x="213" y="396">1</text>
<text x="279" y="396">2</text>
<text x="345" y="396">3</text>
<text x="411" y="396">4</text>
<text x="477" y="396">5</text>
<text x="543" y="396">6</text>
<text x="609" y="396">7</text>
<text x="675" y="396">8</text>
</g>
<g fill="#17658c">
<rect x="205" y="170" width="16" height="200"/>
<rect x="271" y="113.3" width="16" height="256.7"/>
<rect x="337" y="99.1" width="16" height="270.9"/>
<rect x="403" y="93.7" width="16" height="276.3"/>
<rect x="469" y="91.2" width="16" height="278.8"/>
<rect x="535" y="89.8" width="16" height="280.2"/>
<rect x="601" y="88.9" width="16" height="281.1"/>
<rect x="667" y="88.4" width="16" height="281.6"/>
</g>
<g fill="#ed7d31">
<rect x="139" y="86.7" width="16" height="283.3"/>
<rect x="221" y="286.7" width="16" height="83.3"/>
<rect x="287" y="343.4" width="16" height="26.6"/>
<rect x="353" y="357.5" width="16" height="12.5"/>
<rect x="419" y="362.9" width="16" height="7.1"/>
<rect x="485" y="365.5" width="16" height="4.5"/>
<rect x="551" y="366.9" width="16" height="3.1"/>
<rect x="617" y="367.7" width="16" height="2.3"/>
<rect x="683" y="368.3" width="16" height="1.7"/>
</g>
<line x1="105" y1="370" x2="700" y2="370" stroke="#888" stroke-width="1.2"/>
<rect x="250" y="410" width="12" height="12" fill="#17658c"/>
<text x="268" y="421" font-size="17">Energía flexión</text>
<rect x="420" y="410" width="12" height="12" fill="#ed7d31"/>
<text x="438" y="421" font-size="17">Energía corte</text>
</g>
</svg>

*Figura 20: Diagrama de barras de la energía de deformación por flexión y cortante en una viga con carga transversal.*



## 2. Energía de deformación en vigas de eje curvo

La energía de deformación en un elemento estructural cualquiera puede calcularse de forma general como la suma de la energía de deformación producida de forma independiente por la energía de deformación por flexión, axial y momento flector.

### 2.1 Energía de deformación por momentos

Cuando sobre un elemento curva esta actuando un momento flexionante M, este elemento tiende a incrementar la medida del ángulo centra y a reducir el radio de curvatura. Esto hace que los extremos donde se encuentra actuando los momentos flectores giren un ángulo. En estas condiciones, la energía de deformación por flexión sería el semiproducto del momento y el diferencial del giro.

$$
dU_f=\frac{1}{2}M\delta(d\theta)
$$

Si además, el material aun esta dentro del rango de comportamiento elástico lineal, se cumple la siguiente relación que vincula este diferencial de giro, el momento aplicado y otras constantes del material y de la sección, tal como se muestra a continuación:

$$
\delta(d\theta)=\frac{M}{EAe}\,d\theta
$$

Sustituyendo esta expresión en la ecuación del cálculo de la energía de deformación, se tiene la siguiente expresión:

$$
dU_f=\frac{1}{2}\frac{M^2}{EAe}\,d\theta
=\frac{1}{2}\frac{M^2}{EAeR}\,ds
$$

$$
\boxed{
U_f=\int_L\frac{1}{2}\frac{M^2}{EAeR}\,ds
}
$$

Como se puede apreciar, a diferencia de la teoría de vigas de eje recto, la energía de deformación por flexión en elementos curvos tiene como variables el radio de curvatura de la geometría inicial del elemento, así como excentricidad, es decir, la diferencia entre la posición del centroide y el eje neutro.

### 2.2 Energía de deformación de momento por deformación axial

Además del momento flector, se aplica una carga axial que pasa por el eje del elemento, aunque esta carga en general solo induce energía por deformación axial, provoca un giro diferencial negativo en el elemento. Este giro diferencial provoca en el momento flector un giro adicional, que a su vez provoca un incremento de la energía.

$$
R\delta(d\theta)=\frac{N}{EA}\,dx,
\qquad
\delta(d\theta)=\frac{N}{EAR}\,dx
$$

El incremento de la energía de deformación se obtiene como el producto del momento flector y el giro diferencial. Si, además, como hasta ahora, estamos dentro del rango elástico lineal, la energía de deformación se obtiene de la siguiente expresión:

$$
dU_{fM}=-M\delta(d\theta)
=-\frac{MN}{EAR}\,dx
$$

Integrando esta expresión a lo largo del elemento, se obtiene la energía de deformación del momento flector provocada por el giro negativo debida a las fuerzas axiales.

$$
\boxed{
U_{fM}=-\int_L\frac{MN}{EAR}\,dx
}
$$

### 2.3 Energía de deformación por fuerza axial

La energía de deformación axial en el elemento se obtiene como el semiproducto de la carga y la deformación axiales, en forma diferencial se obtiene la siguiente relación.

$$
dU_a=\frac{1}{2}N\,du
$$

La deformación axial provocada por la acción de las cargas axiales se puede obtener a partir de la siguiente relación.

$$
du=\frac{N}{EA}\,ds
$$

Finalmente, el diferencial de la energía de deformación por fuerzas axiales tiene la siguiente expresión:

$$
dU_a=\frac{1}{2}\frac{N^2}{EA}\,ds
$$

Integrando esta expresión a lo largo del elemento, se obtiene lo siguiente:

$$
\boxed{
U_a=\int_L\frac{1}{2}\frac{N^2}{EA}\,ds
}
$$

### 2.4 Energía de deformación por fuerza cortante

En el caso de fuerzas cortantes, la energía de deformación por cortante se obtiene como el semiproducto de la fuerza cortante y la deflexión que esta provoca.

$$
dU_s=\frac{1}{2}V\,dv
$$

Además, el diferencial de deflexión y el diferencial de arco se vinculan por de la deformación por cortante mediante la siguiente relación geométrica. Considerando que la deformación por cortante se puede obtener de la ley de Hooke para el cortante, en el caso de material elástico lineal, se obtiene:

$$
dv=\gamma ds=\frac{\alpha V}{AG}\,ds,
\qquad
\Rightarrow\quad
dU_s=\frac{1}{2}\frac{\alpha V^2}{AG}\,ds
$$

Finalmente, integrando los diferenciales de energía a lo largo del elemento se tiene la expresión para la energía de deformación para elementos curvos.

$$
\boxed{
U_s=\int_L\frac{1}{2}\frac{\alpha V^2}{AG}\,ds
}
$$

Así, la energía de deformación total en un eje curvo producto de las fuerzas internas actuantes sobre este tiene la siguiente forma:

$$
\boxed{U=\frac{1}{2}\int_L\frac{M^2}{EAeR}\,ds-\int_L\frac{MN}{EAR}\,ds+\frac{1}{2}\int_L\frac{N^2}{EA}\,ds+\frac{1}{2}\int_L\frac{\alpha V^2}{AG}\,ds}
$$


## 3. Teoría de Castigliano

Dado un cuerpo deformable arbitrario sujeto a una distribución de fuerzas cualquiera actuante sobre el mismo, tal como se muestra en la siguiente figura.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=1.0]

  \fill[orange!20] plot[smooth cycle] coordinates {(0.5,2.6)(1.2,3.3)(2.6,3.9)(4.2,4.1)(5.8,4.3)(7.2,4.2)(8.2,3.9)(8.6,3.0)(8.4,2.0)(7.6,1.2)(6.4,0.7)(4.8,0.9)(3.2,1.0)(1.6,0.9)(0.7,1.3)(0.4,2.0)};
  \draw[blue!20!black, line width=1.6pt] plot[smooth cycle] coordinates {(0.5,2.6)(1.2,3.3)(2.6,3.9)(4.2,4.1)(5.8,4.3)(7.2,4.2)(8.2,3.9)(8.6,3.0)(8.4,2.0)(7.6,1.2)(6.4,0.7)(4.8,0.9)(3.2,1.0)(1.6,0.9)(0.7,1.3)(0.4,2.0)};

  \draw[green!60!black, ->, line width=2pt] (0.65,4.55) -- (1.35,3.65);
  \node at (0.5,4) {$F_1$};

  \draw[green!60!black, ->, line width=2pt] (3.28,0) -- (3.48,1);
  \node at (3.7,0.4) {$F_2$};

  \draw[green!60!black, ->, line width=2pt] (8.7,4.3) -- (7.7,3.9);
  \node at (8.83,3.82) {$F_3$};

  \draw[red, ->, line width=2pt] (5.1,3.9) -- (5.9,3.0);
  \node at (5.84,3.73) {$\mathcal{P}$};
  \draw[fill=white, line width=1.4pt, blue!20!black] (6.0,2.8) circle (0.12);

\end{tikzpicture}
</script>

En estas condiciones, la energía de deformación del cuerpo será igual al trabajo externo realizado por las fuerzas externas. De esta forma, la energía de deformación puede ser considerada una función de n variables

$$
U=U(F_1,F_2,\ldots,P,\ldots,F_n)
$$

Ya que la energía de deformación depende de P, entre otras, si esta carga varía en dP, la energía de deformación final se puede expresar de la siguiente forma:

$$
U_f=U+\frac{\partial U}{\partial P}dP
$$

Si además suponemos que el cuerpo permanece dentro del rango de comportamiento elástico lineal, se puede aplicar el principio de superposición, esto implica que se pueden aplicar las cargas en un orden arbitrario y finalmente la energía de deformación no cambiará.

Así, se puede aplicar en principio el dP al cuerpo, lo que provocará una energía de deformación igual:

$$
U_o=\frac{1}{2}dP\,d\Delta
$$

Y si luego se aplican las cargas originales, incluyendo la carga P, se obtiene la energía de deformación final como:

$$
U_f=\frac{1}{2}dP\,d\Delta+dP\Delta+U
$$

Al realizar una comparación entre esta energía de deformación y la energía de deformación por la variación de la carga P, se observa claramente que ambos deben ser iguales. Además, como el primer termino es de un orden diferencial superior puede considerarse cero con respecto del resto de términos, es decir:

$$
U_f=dP\Delta+U
$$

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\large, scale=1.0]

  \fill[orange!20] plot[smooth cycle] coordinates {(0.5,2.6)(1.2,3.3)(2.6,3.9)(4.2,4.1)(5.8,4.3)(7.2,4.2)(8.2,3.9)(8.6,3.0)(8.4,2.0)(7.6,1.2)(6.4,0.7)(4.8,0.9)(3.2,1.0)(1.6,0.9)(0.7,1.3)(0.4,2.0)};
  \draw[blue!20!black, line width=1.6pt] plot[smooth cycle] coordinates {(0.5,2.6)(1.2,3.3)(2.6,3.9)(4.2,4.1)(5.8,4.3)(7.2,4.2)(8.2,3.9)(8.6,3.0)(8.4,2.0)(7.6,1.2)(6.4,0.7)(4.8,0.9)(3.2,1.0)(1.6,0.9)(0.7,1.3)(0.4,2.0)};

  \draw[green!60!black, ->, line width=2pt] (0.65,4.55) -- (1.35,3.65);
  \node at (0.5,4) {$F_1$};

  \draw[green!60!black, ->, line width=2pt] (3.28,0) -- (3.48,1);
  \node at (3.7,0.4) {$F_2$};

  \draw[green!60!black, ->, line width=2pt] (8.7,4.3) -- (7.7,3.9);
  \node at (8.83,3.82) {$F_3$};

  \draw[blue!50!black, line width=1pt] (6.0,2.8) -- (7.24,1.5);

  \draw[red, ->, line width=2pt] (5.1,3.82) -- (5.9,2.92);
  \node at (5.77,3.65) {$dP$};
  \draw[fill=white, line width=1.4pt, blue!20!black] (6.0,2.8) circle (0.12);

\end{tikzpicture}
</script>

Comparando ambas expresiones para la energía de deformación, se concluye que el desplazamiento buscado debe ser igual a la derivada parcial de la energía de deformación con respecto de la carga actuando en la dirección del desplazamiento buscado.

$$
\boxed{
\Delta=\frac{\partial U}{\partial P}
}
$$




## 4. Cálculo de deflexiones

### 4.1 Armaduras

En el caso particular de armaduras, sus elementos están sujetos únicamente a fuerza axial, por lo que la energía de deformación total de la armadura será igual a la suma de tales efectos, es decir:

$$
\boxed{
U=\frac{1}{2}\sum_i\int_0^L
\frac{N_i^2}{E_iA_i}\,dx
}
$$

Esta energía de deformación es, en general, función de un conjunto de fuerzas externas. Si se tiene interés en el cálculo de un desplazamiento particular, este puede ser obtenido como la derivada parcial de esta expresión con respecto de una fuerza que esté actuando en la misma dirección del desplazamiento deseado. En ese caso, tal desplazamiento puede ser obtenido mediante la siguiente expresión:

$$
\boxed{
\Delta=\frac{\partial U}{\partial P}
=\sum_i\int_0^L
\frac{N_i}{E_iA_i}
\left(\frac{\partial N_i}{\partial P}\right)dx
}
$$

![Puente ferroviario de armadura metálica](1795988224151-8.jpg)

*Figura 21: Puente ferroviario de armadura metálica.*

<!-- ESPACIO PARA INSERTAR IMAGEN: PUENTE DE ARMADURA -->

### 4.2 Vigas de eje recto

La energía de deformación para el caso de vigas de eje recto sujeta a un conjunto de fuerzas (F_i) y pares (M_i) externos tiene la siguiente forma general.

$$
\boxed{U=\frac{1}{2}\int_0^L\frac{N^2}{EA}\,dx+\frac{1}{2}\int_0^L\frac{M^2}{EI}\,dx+\frac{1}{2}\int_0^L\frac{\alpha V^2}{AG}\,dx}
$$

Si estamos interesados en obtener el desplazamiento de tal conjunto de fuerzas en un punto arbitrario O de la viga en dirección n, se deriva la energía de deformación con respecto de la fuerza actuante en ese punto y esa dirección (P). Esto da como resultado lo siguiente:

$$
\boxed{\Delta=\frac{\partial U}{\partial P}=\int_0^L\frac{N}{EA}\left(\frac{\partial N}{\partial P}\right)dx+\int_0^L\frac{M}{EI}\left(\frac{\partial M}{\partial P}\right)dx+\int_0^L\frac{\alpha V}{AG}\left(\frac{\partial V}{\partial P}\right)dx}
$$

![Estructura metálica conformada por vigas de eje recto](1795988224151-9.jpg)

*Figura 22: Estructura metálica conformada por vigas de eje recto.*

Si como ocurre en muchos de los casos de análisis de vigas de ejes rectos, la fuerza axial es cero, la expresión anterior puede reducirse a la siguiente expresión:

$$
\boxed{
\Delta=\frac{\partial U}{\partial P}
=\int_0^L\frac{M}{EI}
\left(\frac{\partial M}{\partial P}\right)dx
+\int_0^L\frac{\alpha V}{AG}
\left(\frac{\partial V}{\partial P}\right)dx
}
$$

En muchos casos la relación de aspecto de la viga puede ser tal que el aporte de la energía de deformación por fuerza cortante con respecto del de la energía de deformación fuera despreciable, en esos casos la expresión se simplifica aún más, dando como resultado que:

$$
\boxed{
\Delta=\frac{\partial U}{\partial P}
=\int_0^L\frac{M}{EI}
\left(\frac{\partial M}{\partial P}\right)dx
}
$$

Esta es una conocida expresión para el cálculo de deflexiones en una viga de eje recto.

### 4.3 Vigas de eje curvo

En general, el comportamiento de una viga de eje curvo será determinado por la relación de aspecto R/h, es decir, la relación del radio de curvatura del elemento curvo al peralte de la sección, pues si este valor es grande, se puede afirmar que la curvatura de la sección es pequeña por lo que puede ser aproximada por la teoría de vigas de eje recto y las expresiones para el cálculo de deflexiones pueden simplificarse mucho. A continuación, expresamos tales condiciones.

### 4.4 Vigas curvas gruesas (R/h<5)

En el caso de vigas de eje curvo con relaciones de aspecto menores a cinco, el aporte de la energía de deformación por cortante y axial no puede despreciarse, por lo que el cálculo de la deflexión debe tener en cuenta estos aportes.

La energía de deformación total para una viga de eje curvo tiene la siguiente expresión general:

$$
\boxed{
U = \frac{1}{2}\int_L \frac{M^2}{EAeR}\,ds
-\int_L \frac{MN}{EAR}\,ds
+\frac{1}{2}\int_L \frac{N^2}{EA}\,ds
+\frac{1}{2}\int_L \frac{\alpha V^2}{AG}\,ds
}
$$

Si se está interesado en el desplazamiento de un punto cualquiera actuando sobre la viga, este puede ser obtenido simplemente como la derivada parcial de la energía de deformación con respecto de una fuerza actuando en dirección del desplazamiento, es decir:

<div class="formula-derivada-desplazable" tabindex="0" role="region" aria-label="Derivada de la energía de deformación respecto de P con desplazamiento horizontal">

$$
\boxed{\small
\Delta=\frac{\partial U}{\partial P}
=\int_L\frac{M}{EAeR}\left(\frac{\partial M}{\partial P}\right)ds
-\int_L\frac{N}{EAR}\left(\frac{\partial M}{\partial P}\right)ds
-\int_L\frac{M}{EAR}\left(\frac{\partial N}{\partial P}\right)ds
+\int_L\frac{N}{EA}\left(\frac{\partial N}{\partial P}\right)ds
+\int_L\frac{\alpha V}{AG}\left(\frac{\partial V}{\partial P}\right)ds
}
$$

</div>

### 4.5 Vigas curvas delgadas (R/h>5)

En el caso de vigas de eje curvo con relaciones de aspecto mayores a cinco, se observa que geométricamente las vigas se aproximan a las vigas de eje recto, además, si la relación de esbeltez, es decir, la relación L/h es mayor a cinco, el aporte de la cortante y la fuerza axial es insignificante con respecto de la energía de deformación por flexión por lo que la energía de deformación de una viga de eje curvo delgada puede expresarse como:

$$
\boxed{U=\frac{1}{2}\int_0^L\frac{M^2}{EI}\,dx}
$$

Con estas consideraciones, el desplazamiento de un punto de la viga puede obtenerse como la derivada parcial de la energía de deformación con respecto de una fuerza actuante en esa dirección.

$$
\boxed{\Delta=\frac{\partial U}{\partial P}=\int_0^L\frac{M}{EI}\left(\frac{\partial M}{\partial P}\right)dx}
$$

## 5. Ejercicios de aplicación

### 5.1. Ejercicio 1: Estructura arco-columna.

#### 5.1.1. Enunciado

Una estructura que soporta un techo industrial consta de una columna vertical AB de altura $H$ y un arco circular BCD de radio centroidal $R$. El extremo A está empotrado. En D actúa una carga vertical $P$ y en C un par horario $M_0=2PR$. El radio OD forma $45^\circ$ con la horizontal. Despreciar el peso propio. El material tiene propiedades $E$, $G$, $A$, $I$ y factor de cortante $\alpha$ (multiplicador de la energía de cortante).

Determinar el diagrama de momentos, el esfuerzo normal máximo en el arco, la deflexión vertical de D incluyendo flexión, axial y cortante, y el desplome horizontal de B.


<figure class="ejemplo-castigliano-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[scale=0.85,transform shape,>=stealth,every node/.style={font=\normalsize}]
\draw[magenta!65!black,line width=3pt] (0,-2.6)--(0,0) arc (180:45:2.6);
\draw[gray,dashed] (0,0)--(2.6,0)--(4.438,1.838) (2.6,0)--(2.6,2.6);
\draw[gray] (-.38,-2.6)--(.38,-2.6);
\foreach \x in {-.3,-.15,0,.15,.3}{\draw[gray] (\x,-2.6)--++(-.13,-.17);}
\node[left] at (0,-2.34) {$A$}; \node[left] at (0,0) {$B$};
\node[below] at (2.6,2.6) {$C$}; \node[above right] at (4.438,1.838) {$D$};
\node[below] at (2.6,0) {$O$}; \node[above] at (1.3,0) {$R$};
\draw[red,thick,->] (4.438,1.72)--(4.438,.65) node[right] {$P$};
\draw[red,thick,->] (2.05,2.78) arc (160:20:.57 and .35);
\node[red,above] at (2.6,3.13) {$M_{0}$};
\draw[<->] (-.65,-2.6)--(-.65,0) node[midway,left] {$H$};
\end{tikzpicture}
</script>

Figura 23: Geometría y cargas de la estructura.

</figure>

#### 5.1.2. Reacciones y coordenadas

Por equilibrio, $A_x=0$, $A_y=P$ y el momento de reacción antihorario es $M_A=M_0+PR(1+1/\sqrt{2})$. Se define $\theta$ desde OD hacia OB, con $0\leq\theta\leq3\pi/4$, y $x$ desde B hacia A. Sea $f(\theta)=1/\sqrt{2}-\cos(\theta+\pi/4)$ y $k=1+1/\sqrt{2}$. El brazo horizontal de P es $Rf(\theta)$.

#### 5.1.3. Fuerzas internas y momento por tramos


<figure class="ejemplo-castigliano-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[scale=0.85,transform shape,>=stealth,every node/.style={font=\normalsize}]
\draw[magenta!65!black,line width=3pt] (0,-2.6)--(0,0) arc (180:45:2.6);
\draw[gray,dashed] (0,0)--(2.6,0)--(4.438,1.838) (2.6,0)--(2.6,2.6);
\draw[gray] (-.38,-2.6)--(.38,-2.6);
\foreach \x in {-.3,-.15,0,.15,.3}{\draw[gray] (\x,-2.6)--++(-.13,-.17);}
\node[left] at (0,-2.34) {$A$}; \node[left] at (0,0) {$B$};
\node[below] at (2.6,2.6) {$C$}; \node[above right] at (4.438,1.838) {$D$};
\node[below] at (2.6,0) {$O$}; \node[above] at (1.3,0) {$R$};
\draw[red,thick,->] (4.438,1.72)--(4.438,.65) node[right] {$P$};
\draw[red,thick,->] (2.05,2.78) arc (160:20:.57 and .35);
\node[red,above] at (2.6,3.13) {$M_{0}$};
\draw[gray,dashed] (2.6,0)--(3.9,2.252)--(4.438,2.252);
\draw[blue,thick,->] (3.9,2.252)--(3.4,2.54) node[above] {$N$};
\draw[blue,thick,->] (3.9,2.252)--(4.25,2.86) node[above] {$V$};
\draw[blue,->] (3.55,2.02) arc (210:30:.38) node[right] {$M$};
\node[below] at (3.35,2.09) {$\Omega$};
\end{tikzpicture}
</script>

Figura 24: Corte en el arco DC.

</figure>

En DC ($0\leq\theta\leq\pi/4$), el par aplicado en C no pertenece al cuerpo libre:

$$M_1=PRf(\theta).$$


<figure class="ejemplo-castigliano-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[scale=0.85,transform shape,>=stealth,every node/.style={font=\normalsize}]
\draw[magenta!65!black,line width=3pt] (0,-2.6)--(0,0) arc (180:45:2.6);
\draw[gray,dashed] (0,0)--(2.6,0)--(4.438,1.838) (2.6,0)--(2.6,2.6);
\draw[gray] (-.38,-2.6)--(.38,-2.6);
\foreach \x in {-.3,-.15,0,.15,.3}{\draw[gray] (\x,-2.6)--++(-.13,-.17);}
\node[left] at (0,-2.34) {$A$}; \node[left] at (0,0) {$B$};
\node[below] at (2.6,2.6) {$C$}; \node[above right] at (4.438,1.838) {$D$};
\node[below] at (2.6,0) {$O$}; \node[above] at (1.3,0) {$R$};
\draw[red,thick,->] (4.438,1.72)--(4.438,.65) node[right] {$P$};
\draw[red,thick,->] (2.05,2.78) arc (160:20:.57 and .35);
\node[red,above] at (2.6,3.13) {$M_{0}$};
\draw[gray,dashed] (2.6,0)--(.762,1.838);
\draw[blue,thick,->] (.762,1.838)--(.2,1.28) node[left] {$N$};
\draw[blue,thick,->] (.762,1.838)--(.15,2.45) node[above] {$V$};
\draw[blue,->] (1.1,1.55) arc (-40:140:.35); \node[blue] at (1.02,2.44) {$M$};
\node[right] at (1.10,1.87) {$\Omega$};
\end{tikzpicture}
</script>

Figura 25: Corte en el arco CB.

</figure>

En CB ($\pi/4\leq\theta\leq3\pi/4$), se incluye el par:

$$M_2=M_0+PRf(\theta).$$

En ambos tramos, tomando tracción positiva, $N=P\cos(\theta+\pi/4)$; el cortante tiene magnitud $P\sin(\theta+\pi/4)$. Se adopta momento horario de las cargas sobre el cuerpo libre como positivo para las expresiones de energía.


<figure class="ejemplo-castigliano-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[scale=0.85,transform shape,>=stealth,every node/.style={font=\normalsize}]
\draw[magenta!65!black,line width=3pt] (0,-2.6)--(0,0) arc (180:45:2.6);
\draw[gray,dashed] (0,0)--(2.6,0)--(4.438,1.838) (2.6,0)--(2.6,2.6);
\draw[gray] (-.38,-2.6)--(.38,-2.6);
\foreach \x in {-.3,-.15,0,.15,.3}{\draw[gray] (\x,-2.6)--++(-.13,-.17);}
\node[left] at (0,-2.34) {$A$}; \node[left] at (0,0) {$B$};
\node[below] at (2.6,2.6) {$C$}; \node[above right] at (4.438,1.838) {$D$};
\node[below] at (2.6,0) {$O$}; \node[above] at (1.3,0) {$R$};
\draw[red,thick,->] (4.438,1.72)--(4.438,.65) node[right] {$P$};
\draw[red,thick,->] (2.05,2.78) arc (160:20:.57 and .35);
\node[red,above] at (2.6,3.13) {$M_{0}$};
\draw[gray,dashed] (0,-1.25)--(.85,-1.25);
\draw[blue,thick,->] (0,-1.25)--(0,-2.0) node[right] {$N$};
\draw[blue,thick,->] (0,-1.25)--(-.7,-1.25) node[left] {$V$};
\draw[blue,->] (.4,-1.6) arc (-60:180:.4); \node[blue] at (.29,-.65) {$M$};
\draw[<->] (.95,0)--(.95,-1.25) node[midway,right] {$x$};
\end{tikzpicture}
</script>

Figura 26: Corte en la columna BA.

</figure>

En BA ($0\leq x\leq H$):

$$M_3=M_0+kPR,\qquad N=-P,\qquad V=0.$$

El momento es constante en toda la columna. Al sustituir $M_0=2PR$, resulta $M_{\max}=(2+k)PR=3.707107PR$.

<figure class="ejemplo-castigliano-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[scale=0.85,transform shape,x=1.15625cm,y=1cm,>=stealth,every node/.style={font=\normalsize}]
\draw[->] (0,0)--(7.4,0) node[right] {Recorrido};
\draw[->] (0,0)--(0,4.5) node[above] {$\displaystyle\frac{M}{PR}$};
\draw[magenta!70!black,very thick,domain=0:45,samples=40] plot ({\x/30},{.70710678-cos(\x+45)});
\draw[magenta!70!black,very thick] (1.5,.7071)--(1.5,2.7071);
\draw[magenta!70!black,very thick,domain=45:135,samples=60] plot ({\x/30},{2.70710678-cos(\x+45)});
\draw[magenta!70!black,very thick] (4.5,3.7071)--(7,3.7071);
\foreach \x/\lab in {0/D,1.5/C,4.5/B,7/A}{\draw[gray,dashed] (\x,0)--(\x,3.9);\node[below] at (\x,0) {$\lab$};}
\node[above left] at (1.40,.74) {$0.707$};\node[right] at (1.57,2.54) {$2.707$};
\node[above] at (5.7,3.7071) {$3.707$};
\end{tikzpicture}
</script>

Figura 27: Diagrama de momentos flectores normalizado; la longitud gráfica de BA es esquemática.

</figure>

#### 5.1.4. Esfuerzo normal máximo

El máximo momento del arco ocurre en B y coincide con el máximo de toda la estructura: la fracción solicitada es $1$ (100 %). En B también actúa compresión axial $P$. Para una sección simétrica y la aproximación de viga delgada, con distancia extrema $c$:

$$\sigma_{\rm interior}=-\frac{P}{A}-\frac{(2+k)PRc}{I},\qquad \sigma_{\rm exterior}=-\frac{P}{A}+\frac{(2+k)PRc}{I}.$$

El mayor valor absoluto es compresivo en la fibra interior. Si se requiere teoría de viga curva gruesa, con radio neutro $r_n=A/(\int_A dA/r)$ y $e=R-r_n$, sustituir la expresión de flexión por $M(r-r_n)/(Aer)$, con el signo indicado. No se fija una dimensión circular: el enunciado no la proporciona y el cálculo numérico del solucionario mezcla radios distintos.

#### 5.1.5. Deflexión vertical del punto D por Castigliano

Se usa la energía de viga delgada incluyendo axial y cortante:

$$U=\int\left(\frac{M^2}{2EI}+\frac{N^2}{2EA}+\frac{\alpha V^2}{2GA}\right)ds.$$

El par $M_0$ se mantiene independiente al derivar respecto de $P$, y solo después se sustituye $M_0=2PR$. Así, $\partial M/\partial P=Rf$ en ambos arcos y $kR$ en la columna. Con $ds=R\,d\theta$:

$$\delta_{D,M}=\frac{PR^3}{EI}\left[\int_0^{\pi/4}f^2d\theta+\int_{\pi/4}^{3\pi/4}(2+f)f\,d\theta+(2+k)k\frac{H}{R}\right].$$

Las integrales son $0.121185$ y $7.206451$, respectivamente. Para la contribución axial y cortante:

$$\delta_{D,N}=\frac{P}{EA}\left[H+R\left(\frac{3\pi}{8}-\frac14\right)\right],$$

$$\delta_{D,V}=\frac{\alpha PR}{GA}\left(\frac{3\pi}{8}+\frac14\right).$$

Por tanto, el desplazamiento vertical hacia abajo es

$$\boxed{\delta_D=\frac{PR^3}{EI}\left[7.327636+(2+k)k\frac{H}{R}\right]+\frac{P}{EA}\left[H+R\left(\frac{3\pi}{8}-\frac14\right)\right]+\frac{\alpha PR}{GA}\left(\frac{3\pi}{8}+\frac14\right).}$$

#### 5.1.6. Desplome horizontal de la columna


<figure class="ejemplo-castigliano-figura">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[scale=0.85,transform shape,>=stealth,every node/.style={font=\normalsize}]
\draw[magenta!65!black,line width=3pt] (0,-2.6)--(0,0) arc (180:45:2.6);
\draw[gray,dashed] (0,0)--(2.6,0)--(4.438,1.838) (2.6,0)--(2.6,2.6);
\draw[gray] (-.38,-2.6)--(.38,-2.6);
\foreach \x in {-.3,-.15,0,.15,.3}{\draw[gray] (\x,-2.6)--++(-.13,-.17);}
\node[left] at (0,-2.34) {$A$}; \node[left] at (0,0) {$B$};
\node[below] at (2.6,2.6) {$C$}; \node[above right] at (4.438,1.838) {$D$};
\node[below] at (2.6,0) {$O$}; \node[above] at (1.3,0) {$R$};
\draw[red,thick,->] (4.438,1.72)--(4.438,.65) node[right] {$P$};
\draw[red,thick,->] (2.05,2.78) arc (160:20:.57 and .35);
\node[red,above] at (2.6,3.13) {$M_{0}$};
\draw[green!60!black,thick,->] (0,0)--(.95,0) node[midway,above] {$Q$};
\draw[<->] (-.65,0)--(-.65,-2.6) node[midway,left] {$H$};
\end{tikzpicture}
</script>

Figura 28: Carga auxiliar horizontal en B, positiva hacia la derecha.

</figure>

Se aplica una carga auxiliar horizontal $Q$ en B. Solo la columna depende de esta carga: $M_3=M_0+kPR+Qx$, $\partial M_3/\partial Q=x$. La contribución axial es independiente de Q y la cortante se anula al evaluar $Q=0$.

$$\delta_B=\left.\frac{\partial U}{\partial Q}\right|_{Q=0}=\frac{1}{EI}\int_0^H(M_0+kPR)x\,dx.$$

$$\boxed{\delta_B=\frac{(2+k)PRH^2}{2EI}}\qquad\text{(hacia la derecha).}$$

Si adicionalmente se supone $H=R$, se obtiene $\delta_B=1.853553PR^3/EI$. Esta hipótesis no está especificada en el enunciado.

**Nota de revisión:** se conserva la geometría del solucionario, pero se corrige la separación angular en C, la derivación de Castigliano manteniendo el par independiente, y se incluyen axial y cortante. Los resultados se expresan en función de H y las propiedades dadas. Se utiliza la aproximación energética de viga curva delgada; no se presume una sección ni un espesor no especificados.

### 5.2. Ejercicio 2: Arco con carga distribuida.

Un arco de radio $R$ soporta una carga vertical uniforme $w$ por unidad de longitud horizontal. Determine la energía de deformación, la deflexión vertical máxima y su relación con la luz, y el desplazamiento horizontal del apoyo C. Considere vigas curvas delgadas, con $E$ e $I$ constantes. El apoyo A es articulado y C es móvil. Según los ángulos empleados en el solucionario, el arco abarca $120^\circ$.

<figure class="ejemplo-castigliano-figura ejemplo-castigliano-b">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[scale=0.85,transform shape,>=stealth,every node/.style={font=\normalsize}]
\coordinate (O) at (0,0); \coordinate (A) at (-3.464,2); \coordinate (B) at (0,4); \coordinate (C) at (3.464,2);
\draw[magenta!65!black,line width=5pt] (C) arc (30:150:4);
\draw[magenta!25,line width=3pt] (C) arc (30:150:4);
\draw[dashed,gray] (A)--(O)--(C) (O)--(B);
\node[below] at (O) {$O$}; \node[left] at (A) {$A$}; \node[below left,xshift=-3pt] at (B) {$B$}; \node[right] at (C) {$C$};
\node[below left] at (-1.7,1) {$R$};
\draw (A)--++(-.22,-.35)--++(.44,0)--cycle;
\draw (C)--++(-.22,-.28)--++(.44,0)--cycle;
\foreach \x in {3.34,3.59} {\draw (\x,1.62) circle (.10);}
\draw (-3.8,1.65)--(-3.1,1.65) (3.1,1.50)--(3.8,1.50);
\draw[red] (-3.464,4.65)--(3.464,4.65);
\foreach \x in {-3.464,-3,-2.5,-2,-1.5,-1,-.5,0,.5,1,1.5,2,2.5,3,3.464} {\draw[red,->] (\x,4.65)--(\x,{sqrt(16-\x*\x)+.10});}
\node[red,above] at (0,4.65) {$w$};
\end{tikzpicture}
</script>

Figura 29: Geometría y carga distribuida.

</figure>

#### 5.2.1. Reacciones y momento flector

Sea $t=\pi/6+\theta$, medido desde la horizontal positiva, con $0\leq\theta\leq2\pi/3$. Las coordenadas son $x=R\cos t$, $y=R\sin t$. La luz es $L=\sqrt{3}R$.

$$A_x=0,\qquad A_y=C_y=\frac{\sqrt{3}}{2}wR.$$


<figure class="ejemplo-castigliano-figura ejemplo-castigliano-b">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[scale=0.85,transform shape,>=stealth,every node/.style={font=\normalsize}]
\coordinate (O) at (0,0); \coordinate (A) at (-3.464,2); \coordinate (B) at (0,4); \coordinate (C) at (3.464,2);
\draw[magenta!65!black,line width=5pt] (C) arc (30:150:4);
\draw[magenta!25,line width=3pt] (C) arc (30:150:4);
\draw[dashed,gray] (A)--(O)--(C) (O)--(B);
\node[below] at (O) {$O$}; \node[left] at (A) {$A$}; \node[above left] at (B) {$B$}; \node[right] at (C) {$C$};
\node[below left] at (-1.7,1) {$R$};
\draw (A)--++(-.22,-.35)--++(.44,0)--cycle;
\draw (C)--++(-.22,-.28)--++(.44,0)--cycle;
\foreach \x in {3.34,3.59} {\draw (\x,1.62) circle (.10);}
\draw (-3.8,1.65)--(-3.1,1.65) (3.1,1.50)--(3.8,1.50);
\coordinate (S) at (55:4);
\draw[dashed,gray] (O)--(S) (S)--(2.294,2);
\draw[blue,->,thick] (S)--++(55:0.85) node[above] {$V$};
\draw[blue,->,thick] (S)--++(145:0.85) node[above left,yshift=4pt] {$N$};
\draw[blue,->] (S) ++(10:.35) arc (10:260:.35); \node[blue,right] at ([shift={(.62,-.15)}]S) {$M$};
\draw[gray] (0.65,0) arc (0:30:.65); \node at (1.16,.28) {$30^\circ$};
\draw[gray] (30:1.3) arc (30:55:1.3); \node at (43:1.86) {$\theta$};
\draw[<->,gray] (2.294,4.76)--(3.464,4.76) node[midway,above] {$d'$};
\draw[dashed,gray] (S)--(2.294,4.76) (C)--(3.464,4.76);
\draw[blue,->] (3.464,.55)--(3.464,1.48); \node[blue,right] at (3.55,.85) {$R_{C}$};
\end{tikzpicture}
</script>

Figura 30: Corte del arco y fuerzas internas.

</figure>

La distancia horizontal del corte a C es $d'=R(\sqrt{3}/2-\cos t)$. La resultante de la carga a la derecha del corte es $wd'$ y actúa a distancia $d'/2$. Con la convención del solucionario:

$$M+C_y d'=\frac{w(d')^2}{2}.$$

$$M=\frac{wR^2}{8}(4\cos^2t-3).$$

En A y C el momento es cero; en B alcanza $-3wR^2/8$. El signo negativo corresponde a la convención adoptada.

#### 5.2.2. Energía de deformación

Para el modelo de flexión dominante, $ds=R\,dt$:

$$U=\int\frac{M^2}{2EI}\,ds=\frac{w^2R^5}{128EI}\int_{\pi/6}^{5\pi/6}(4\cos^2t-3)^2\,dt.$$

Usando $(4\cos^2t-3)^2=3-4\cos 2t+2\cos 4t$:

$$\boxed{U=\frac{2\pi+3\sqrt{3}/2}{128}\frac{w^2R^5}{EI}=0.069385\frac{w^2R^5}{EI}}.$$

#### 5.2.3. Deflexión vertical de B

Se aplica una fuerza auxiliar $Q$ vertical hacia abajo en B. Las reacciones adicionales son $Q/2$ en cada apoyo.

<figure class="ejemplo-castigliano-figura ejemplo-castigliano-b">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[scale=0.85,transform shape,>=stealth,every node/.style={font=\normalsize}]
\coordinate (O) at (0,0); \coordinate (A) at (-3.464,2); \coordinate (B) at (0,4); \coordinate (C) at (3.464,2);
\draw[magenta!65!black,line width=5pt] (C) arc (30:150:4);
\draw[magenta!25,line width=3pt] (C) arc (30:150:4);
\draw[dashed,gray] (A)--(O)--(C) (O)--(B);
\node[below] at (O) {$O$}; \node[left] at (A) {$A$}; \node[above left] at (B) {$B$}; \node[right] at (C) {$C$};
\node[below left] at (-1.7,1) {$R$};
\draw (A)--++(-.22,-.35)--++(.44,0)--cycle;
\draw (C)--++(-.22,-.28)--++(.44,0)--cycle;
\foreach \x in {3.34,3.59} {\draw (\x,1.62) circle (.10);}
\draw (-3.8,1.65)--(-3.1,1.65) (3.1,1.50)--(3.8,1.50);
\coordinate (S) at (55:4);
\draw[dashed,gray] (O)--(S) (S)--(2.294,2);
\draw[blue,->,thick] (S)--++(55:0.85) node[above] {$V$};
\draw[blue,->,thick] (S)--++(145:0.85) node[above left,yshift=4pt] {$N$};
\draw[blue,->] (S) ++(10:.35) arc (10:260:.35); \node[blue,right] at ([shift={(.62,-.15)}]S) {$M$};
\draw[gray] (0.65,0) arc (0:30:.65); \node at (1.16,.28) {$30^\circ$};
\draw[gray] (30:1.3) arc (30:55:1.3); \node at (43:1.86) {$\theta$};
\draw[<->,gray] (2.294,4.76)--(3.464,4.76) node[midway,above] {$d'$};
\draw[dashed,gray] (S)--(2.294,4.76) (C)--(3.464,4.76);
\draw[blue,->] (3.464,.55)--(3.464,1.48); \node[blue,right] at (3.55,.85) {$R_{C}$};
\draw[green!55!black,->,thick] (0,5.1)--(0,4.12) node[pos=0,above] {$Q$};
\node[green!55!black,left] at (3.35,.45) {$\displaystyle\frac{Q}{2}$};
\end{tikzpicture}
</script>

Figura 31: Carga auxiliar vertical en B.

</figure>

Para el tramo CB, el momento auxiliar por unidad de carga es $m_B=-R(\sqrt{3}/2-\cos t)/2$. Para BA es $m_B=-R(\sqrt{3}/2+\cos t)/2$. No debe prolongarse la primera expresión a todo el arco, pues la carga auxiliar queda incluida en el segundo dominio.

$$\delta_B=\frac{R}{EI}\int_{\pi/6}^{5\pi/6}M m_B\,dt.$$

Por simetría:

$$\delta_B=-\frac{wR^4}{8EI}\int_{\pi/6}^{\pi/2}(4\cos^2t-3)(\sqrt{3}/2-\cos t)\,dt.$$

$$\boxed{\delta_B=\left(\frac{\sqrt{3}\pi}{48}+\frac{1}{96}\right)\frac{wR^4}{EI}=0.123779\frac{wR^4}{EI}}.$$

La expresión exacta equivalente se obtiene integrando el producto anterior; el coeficiente numérico se verifica por cuadratura. La deflexión es hacia abajo. Para verificar que es máxima, para una carga auxiliar en una abscisa $z$ medida desde A, el momento virtual es el de una viga simplemente apoyada de luz $L$. La función de desplazamiento satisface $\delta''(z)=M(z)/(EI\sin t)$, negativa en el interior; por simetría su máximo está en B.

$$\boxed{\frac{\delta_{\max}}{L}=0.071464\frac{wR^3}{EI}}.$$

#### 5.2.4. Desplazamiento horizontal de C

Se aplica una fuerza auxiliar $Q$ hacia la derecha en C. Como ambos apoyos están a igual altura, las reacciones verticales no cambian; la reacción horizontal adicional en A es $-Q$.

<figure class="ejemplo-castigliano-figura ejemplo-castigliano-b">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[scale=0.85,transform shape,>=stealth,every node/.style={font=\normalsize}]
\coordinate (O) at (0,0); \coordinate (A) at (-3.464,2); \coordinate (B) at (0,4); \coordinate (C) at (3.464,2);
\draw[magenta!65!black,line width=5pt] (C) arc (30:150:4);
\draw[magenta!25,line width=3pt] (C) arc (30:150:4);
\draw[dashed,gray] (A)--(O)--(C) (O)--(B);
\node[below] at (O) {$O$}; \node[above left,yshift=4pt] at (A) {$A$}; \node[above left] at (B) {$B$}; \node[above right,yshift=4pt] at (C) {$C$};
\node[below left] at (-1.7,1) {$R$};
\draw (A)--++(-.22,-.35)--++(.44,0)--cycle;
\draw (C)--++(-.22,-.28)--++(.44,0)--cycle;
\foreach \x in {3.34,3.59} {\draw (\x,1.62) circle (.10);}
\draw (-3.8,1.65)--(-3.1,1.65) (3.1,1.50)--(3.8,1.50);
\coordinate (S) at (55:4);
\draw[dashed,gray] (O)--(S) (S)--(2.294,2);
\draw[blue,->,thick] (S)--++(55:0.85) node[above] {$V$};
\draw[blue,->,thick] (S)--++(145:0.85) node[above left,yshift=4pt] {$N$};
\draw[blue,->] (S) ++(10:.35) arc (10:260:.35); \node[blue,right] at ([shift={(.62,-.15)}]S) {$M$};
\draw[gray] (0.65,0) arc (0:30:.65); \node at (1.16,.28) {$30^\circ$};
\draw[gray] (30:1.3) arc (30:55:1.3); \node at (43:1.86) {$\theta$};
\draw[<->,gray] (2.294,4.76)--(3.464,4.76) node[midway,above] {$d'$};
\draw[dashed,gray] (S)--(2.294,4.76) (C)--(3.464,4.76);
\draw[blue,->] (3.464,.55)--(3.464,1.48); \node[blue,right] at (3.55,.85) {$R_{C}$};
\draw[green!55!black,->,thick] (3.7,2)--(4.65,2) node[right] {$Q$};
\draw[green!55!black,->,thick] (-3.7,2)--(-4.65,2) node[left] {$Q$};
\draw[<->,gray] (4.1,2)--(4.1,3.277) node[midway,right,xshift=3pt] {$d''$};
\end{tikzpicture}
</script>

Figura 32: Carga auxiliar horizontal en C.

</figure>

$$M(t,Q)=\frac{wR^2}{8}(4\cos^2t-3)-QR(\sin t-1/2).$$

$$\frac{\partial M}{\partial Q}=-R(\sin t-1/2).$$

$$\delta_C=-\frac{wR^4}{8EI}\int_{\pi/6}^{5\pi/6}(4\cos^2t-3)(\sin t-1/2)\,dt.$$

$$\boxed{\delta_C=0.193860\frac{wR^4}{EI}}.$$

El apoyo C se desplaza hacia la derecha.

#### 5.2.5. Resumen

| Magnitud | Resultado |
|---|---|
| Energía | $0.069385w^2R^5/(EI)$ |
| Deflexión máxima vertical | $0.123779wR^4/(EI)$ |
| Relación deflexión/luz | $0.071464wR^3/(EI)$ |
| Desplazamiento horizontal de C | $0.193860wR^4/(EI)$ |

Nota: el resultado vertical $0.207$ del solucionario no considera correctamente el cambio de dominio de la carga auxiliar. Se conserva el modelo de flexión dominante del enunciado.

### 5.3. Ejercicio 3: Gancho de elevación.

Determine la carga máxima $P$ que puede soportar el gancho de sección circular para un esfuerzo normal admisible $\sigma_{adm}$ y la deflexión vertical del punto D. Se conocen $E$, $G$, $d=R$, $h=R/2$, $R/r=2$ y el factor de cortante $\beta$. Se adopta $\alpha=45^\circ$ según la geometría y los límites del solucionario. Se desprecia el peso propio y la concentración local de esfuerzos en uniones y aplicación de carga.

<figure class="ejemplo-castigliano-figura ejemplo-castigliano-c">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[scale=0.85,transform shape,>=stealth,every node/.style={font=\normalsize}]
\coordinate (O) at (0,0); \coordinate (D) at (0,-2.6); \coordinate (C) at (135:2.6); \coordinate (E) at (45:2.6);
\coordinate (B) at (0,3.677); \coordinate (A) at (0,4.977);
\draw[violet!65!black,line width=12pt,line cap=round] (A)--(B)--(C) arc (135:405:2.6);
\draw[violet!30,line width=10pt,line cap=round] (A)--(B)--(C) arc (135:405:2.6);
\draw[dashed,gray] (A)--(B)--(C) arc (135:405:2.6);
\draw[dashed,gray] (C)--(O)--(E) (-2.6,0)--(2.6,0) (O)--(D);
\node[above left,xshift=-3pt] at (A) {$A$}; \node[below right,xshift=4pt] at (B) {$B$}; \node[above left] at (C) {$C$}; \node[above right] at (E) {$E$}; \node[below left] at (O) {$O$}; \node[above right,yshift=4pt] at (D) {$D$};
\draw[red,very thick,->] (0,-2.85)--(0,-4) node[right] {$P$};
\draw[gray!75!black] (O)--(320:2.6)--(3.2,-1.67) node[right] {$R$};
\draw[gray!70!black,<->,line width=.55pt] (.8,3.677)--(.8,4.977) node[midway,right] {$h$};
\draw[gray!75!black] (B)--(.95,3.677) (A)--(.95,4.977);
\draw[gray!70!black,<->,line width=.55pt] (-.45,4.127)--(-2.288,2.288) node[midway,above left] {$d$};
\draw[gray!75!black] (45:.65) arc (45:0:.65); \node at (22:1.24) {$\alpha$};
\draw[gray!75!black] (135:.65) arc (135:180:.65); \node at (158:1.24) {$\alpha$};
\draw[gray,fill=gray!15] (5,1.8) circle (.85);

\draw[->,gray] (3.8,3)--(4.45,2.45) node[pos=0,above] {$r$};
\node[below] at (5,.8) {$X-X$};
\draw[thick] (-2.95,-.5)--(-2.15,-.25); \node[left] at (-2.95,-.5) {$X$}; \node[right] at (-2.03,-.39) {$X$};
\end{tikzpicture}
</script>

Figura 33: Geometría del gancho y sección circular X-X.

</figure>

#### 5.3.1. Propiedades geométricas

$$r=\frac R2,\qquad A=\pi r^2=\frac{\pi R^2}{4},\qquad I=\frac{\pi r^4}{4}=\frac{\pi R^4}{64}.$$

Para una sección circular, el radio neutro de Winkler es

$$r_n=\frac{A}{\int_A dA/\rho}=\frac{R+\sqrt{R^2-r^2}}2=\frac{2+\sqrt3}{4}R.$$

$$e=R-r_n=\frac{2-\sqrt3}{4}R,\qquad \rho_i=R/2,\qquad \rho_o=3R/2.$$

#### 5.3.2. Fuerzas internas

El extremo ED está libre de cargas, por lo que sus solicitaciones son nulas. En el arco DC se mide $\theta$ desde el radio vertical inferior hacia C. La fuerza axial se toma positiva en tracción y el momento positivo cuando aumenta la tracción en la fibra interior.

<figure class="ejemplo-castigliano-figura ejemplo-castigliano-c">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[scale=0.85,transform shape,>=stealth,every node/.style={font=\normalsize}]
\coordinate (O) at (0,0); \coordinate (D) at (0,-2.6); \coordinate (C) at (135:2.6); \coordinate (E) at (45:2.6);
\coordinate (B) at (0,3.677); \coordinate (A) at (0,4.977);
\draw[violet!65!black,line width=12pt,line cap=round] (A)--(B)--(C) arc (135:405:2.6);
\draw[violet!30,line width=10pt,line cap=round] (A)--(B)--(C) arc (135:405:2.6);
\draw[dashed,gray] (A)--(B)--(C) arc (135:405:2.6);
\draw[dashed,gray] (C)--(O)--(E) (-2.6,0)--(2.6,0) (O)--(D);
\node[above left,xshift=-3pt] at (A) {$A$}; \node[below right,xshift=4pt] at (B) {$B$}; \node[above left] at (C) {$C$}; \node[above right] at (E) {$E$}; \node[below left] at (O) {$O$}; \node[above right,yshift=4pt] at (D) {$D$};
\draw[red,very thick,->] (0,-2.85)--(0,-4) node[right] {$P$};
\draw[gray!75!black] (O)--(320:2.6)--(3.2,-1.67) node[right] {$R$};
\draw[gray!70!black,<->,line width=.55pt] (.8,3.677)--(.8,4.977) node[midway,right] {$h$};
\draw[gray!75!black] (B)--(.95,3.677) (A)--(.95,4.977);
\draw[gray!70!black,<->,line width=.55pt] (-.45,4.127)--(-2.288,2.288) node[midway,above left] {$d$};
\draw[gray!75!black] (45:.65) arc (45:0:.65); \node at (22:1.24) {$\alpha$};
\draw[gray!75!black] (135:.65) arc (135:180:.65); \node at (158:1.24) {$\alpha$};
\coordinate (S) at (195:2.6);
\draw[dashed,gray] (O)--(S);
\draw[blue,thick,->] (S)--++(105:1.1) node[above left,xshift=-4pt] {$N$};
\draw[blue,thick,->] (S)--++(15:1.05) node[right] {$V$};
\draw[blue,->] (S) ++(210:.45) arc (210:20:.45); \node[blue] at (-3.14,-1.12) {$M$};
\draw[gray!75!black] (270:.85) arc (270:195:.85); \node at (230:1.2) {$\theta$};
\draw[red,->] (4,1.5)--(4,-.1) node[right] {$P$};
\draw[blue,->] (4,-.1)--(3.6,1.4) node[left] {$N$};
\draw[blue,->] (3.6,1.4)--(4,1.5) node[above] {$V$};
\end{tikzpicture}
</script>

Figura 34: Corte en el arco DC y descomposición de la fuerza P.

</figure>

$$0\leq\theta\leq\frac{3\pi}{4},\qquad N=P\sin\theta,\quad V=P\cos\theta,\quad M=PR\sin\theta.$$

En CB, $x$ se mide desde C hacia B. El brazo horizontal de P disminuye linealmente:

<figure class="ejemplo-castigliano-figura ejemplo-castigliano-c">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[scale=0.85,transform shape,>=stealth,every node/.style={font=\normalsize}]
\coordinate (O) at (0,0); \coordinate (D) at (0,-2.6); \coordinate (C) at (135:2.6); \coordinate (E) at (45:2.6);
\coordinate (B) at (0,3.677); \coordinate (A) at (0,4.977);
\draw[violet!65!black,line width=12pt,line cap=round] (A)--(B)--(C) arc (135:405:2.6);
\draw[violet!30,line width=10pt,line cap=round] (A)--(B)--(C) arc (135:405:2.6);
\draw[dashed,gray] (A)--(B)--(C) arc (135:405:2.6);
\draw[dashed,gray] (C)--(O)--(E) (-2.6,0)--(2.6,0) (O)--(D);
\node[above left,xshift=-3pt] at (A) {$A$}; \node[below right,xshift=4pt] at (B) {$B$}; \node[above left] at (C) {$C$}; \node[above right] at (E) {$E$}; \node[below left] at (O) {$O$}; \node[above right,yshift=4pt] at (D) {$D$};
\draw[red,very thick,->] (0,-2.85)--(0,-4) node[right] {$P$};
\draw[gray!75!black] (O)--(320:2.6)--(3.2,-1.67) node[right] {$R$};
\draw[gray!70!black,<->,line width=.55pt] (.8,3.677)--(.8,4.977) node[midway,right] {$h$};
\draw[gray!75!black] (B)--(.95,3.677) (A)--(.95,4.977);
\draw[gray!70!black,<->,line width=.55pt] (-.45,4.127)--(-2.288,2.288) node[pos=.25,above left,xshift=-4pt] {$d$};
\draw[gray!75!black] (45:.65) arc (45:0:.65); \node at (22:1.24) {$\alpha$};
\draw[gray!75!black] (135:.65) arc (135:180:.65); \node at (158:1.24) {$\alpha$};
\coordinate (S) at (-.92,2.757);
\draw[blue,thick,->] (S)--++(45:1.1); \node[blue] at (-.39,3.78) {$N$};
\draw[blue,thick,->] (S)--++(135:1.1) node[above left,xshift=-3pt] {$V$};
\draw[blue,->] (S) ++(200:.45) arc (200:20:.45) node[below right] {$M$};
\draw[red,->] (4,2)--(4,.6) node[right] {$P$};
\draw[blue,->] (4,.6)--(3.3,1.3) node[left] {$V$};
\draw[blue,->] (3.3,1.3)--(4,2) node[above] {$N$};
\end{tikzpicture}
</script>

Figura 35: Corte en el tramo inclinado CB y triángulo de fuerzas.

</figure>

$$0\leq x\leq R,\qquad N=V=\frac{P}{\sqrt2},\qquad M=\frac{P}{\sqrt2}(R-x).$$

En BA la carga es colineal con el eje:

<figure class="ejemplo-castigliano-figura ejemplo-castigliano-c">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[scale=0.85,transform shape,>=stealth,every node/.style={font=\normalsize}]
\coordinate (O) at (0,0); \coordinate (D) at (0,-2.6); \coordinate (C) at (135:2.6); \coordinate (E) at (45:2.6);
\coordinate (B) at (0,3.677); \coordinate (A) at (0,4.977);
\draw[violet!65!black,line width=12pt,line cap=round] (A)--(B)--(C) arc (135:405:2.6);
\draw[violet!30,line width=10pt,line cap=round] (A)--(B)--(C) arc (135:405:2.6);
\draw[dashed,gray] (A)--(B)--(C) arc (135:405:2.6);
\draw[dashed,gray] (C)--(O)--(E) (-2.6,0)--(2.6,0) (O)--(D);
\node[above left,xshift=-3pt] at (A) {$A$}; \node[below right,xshift=4pt] at (B) {$B$}; \node[above left] at (C) {$C$}; \node[above right] at (E) {$E$}; \node[below left] at (O) {$O$}; \node[above right,yshift=4pt] at (D) {$D$};
\draw[red,very thick,->] (0,-2.85)--(0,-4) node[right] {$P$};
\draw[gray!75!black] (O)--(320:2.6)--(3.2,-1.67) node[right] {$R$};
\draw[gray!70!black,<->,line width=.55pt] (.8,3.677)--(.8,4.977) node[pos=.76,right] {$h$};
\draw[gray!75!black] (B)--(.95,3.677) (A)--(.95,4.977);
\draw[gray!70!black,<->,line width=.55pt] (-.45,4.127)--(-2.288,2.288) node[midway,above left] {$d$};
\draw[gray!75!black] (45:.65) arc (45:0:.65); \node at (22:1.24) {$\alpha$};
\draw[gray!75!black] (135:.65) arc (135:180:.65); \node at (158:1.24) {$\alpha$};
\draw[thick] (-.55,4.35)--(.55,4.35); \node[left] at (-.55,4.35) {$X$}; \node[right] at (1.20,4.35) {$X$};
\draw[blue,thick,->] (0,4.35)--(0,5.7) node[right] {$N$};
\end{tikzpicture}
</script>

Figura 36: Corte en el tramo vertical BA.

</figure>

$$0\leq x\leq R/2,\qquad N=P,\quad V=M=0.$$

#### 5.3.3. Carga máxima admisible

En el arco, la fórmula de Winkler con fuerza axial es

$$\sigma(\rho)=\frac{N}{A}+\frac{M}{Ae}\left(\frac{r_n}{\rho}-1\right).$$

El máximo valor de $N$ y $M$ ocurre en $\theta=\pi/2$, donde $N=P$ y $M=PR$. La fibra interior presenta tracción:

$$\sigma_i=\frac{P}{A}\left[1+\frac{R}{e}\left(\frac{r_n}{R/2}-1\right)\right]=(7+4\sqrt3)\frac{P}{A}.$$

La fibra exterior presenta compresión, de menor magnitud:

$$\sigma_o=\frac{P}{A}\left[1+\frac{R}{e}\left(\frac{r_n}{3R/2}-1\right)\right].$$

En CB el máximo esfuerzo absoluto según flexión recta es $P/(\sqrt2 A)+PRr/(\sqrt2 I)=9P/(\sqrt2 A)$; en BA es $P/A$. Ambos son inferiores al máximo del arco. Por tanto, para igual esfuerzo admisible en tracción y compresión:

$$\boxed{P_{max}=\frac{\pi R^2\sigma_{adm}}{4(7+4\sqrt3)}}.$$

#### 5.3.4. Deflexión vertical del punto D

Para el arco grueso, la energía normal se obtiene integrando $\sigma^2/(2E)$ con el volumen diferencial $d\mathcal V=(\rho/R)dA\,ds$. Se añade la energía de cortante con el factor multiplicador $\beta$:

$$U_{DC}=\int_{DC}\left[\frac{M^2}{2EAeR}+\frac{N^2}{2EA}+\frac{\beta V^2}{2GA}-\frac{MN}{EAR}\right]ds.$$

En los tramos rectos se usa $M^2/(2EI)+N^2/(2EA)+\beta V^2/(2GA)$. Aplicando Castigliano, $\delta_D=\partial U/\partial P$, se separan cinco contribuciones. Definimos

$$J_s=\int_0^{3\pi/4}\sin^2\theta\,d\theta=\frac{3\pi}{8}+\frac14,$$
$$J_c=\int_0^{3\pi/4}\cos^2\theta\,d\theta=\frac{3\pi}{8}-\frac14.$$

**Primera integral: flexión.** Con $ds=R\,d\theta$ en DC:

$$I_1=\frac{PR^2}{EAe}J_s+\frac{P}{2EI}\int_0^R(R-x)^2dx=\frac{PR^2}{EAe}J_s+\frac{PR^3}{6EI}.$$

**Segunda integral: fuerza axial.**

$$I_2=\frac{PR}{EA}J_s+\frac{P}{2EA}\int_0^R dx+\frac{P}{EA}\int_0^{R/2}dx=\frac{PR}{EA}(J_s+1).$$

**Tercera integral: fuerza cortante.**

$$I_3=\frac{\beta PR}{GA}J_c+\frac{\beta P}{2GA}\int_0^R dx=\frac{\beta PR}{GA}(J_c+1/2).$$

**Cuarta integral: acoplamiento flexión-axial.**

$$I_4=\int_{DC}\frac{M}{EAR}\frac{\partial N}{\partial P}ds=\frac{PR}{EA}J_s.$$

**Quinta integral: acoplamiento axial-flexión.**

$$I_5=\int_{DC}\frac{N}{EAR}\frac{\partial M}{\partial P}ds=\frac{PR}{EA}J_s.$$

#### 5.3.5. Resultado final

$$\delta_D=I_1+I_2+I_3-I_4-I_5.$$

$$\boxed{\delta_D=\frac{PR}{EA}\left[\left(\frac R e-1\right)J_s+1\right]+\frac{PR^3}{6EI}+\frac{\beta PR}{GA}(J_c+1/2)}.$$

El desplazamiento es vertical hacia abajo. Sustituyendo $R/e=4(2+\sqrt3)$ e $I=AR^2/16$:

$$\boxed{\delta_D\approx 23.557495\frac{PR}{EA}+1.428097\frac{\beta PR}{GA}}.$$

**Nota de revisión:** el solucionario omite el factor $1/R$ en los términos de acoplamiento y en la rigidez de flexión curva antes de integrar respecto de la longitud; aquí se conserva la formulación dimensionalmente consistente. El resultado corresponde al modelo idealizado de viga curva, no a una certificación de capacidad real de izaje. La carga se aplica en D, no en C. Se interpreta $\beta$ como multiplicador de energía cortante.
