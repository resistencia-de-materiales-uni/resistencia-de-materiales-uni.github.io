## Ejercicio N.º 2: Deflexión vertical de una barra semicircular

### 1. Enunciado

La barra semicircular de radio $r$ tiene una sección transversal circular con momento de inercia $I$. Si se aplica una fuerza vertical $P$ en el punto A, determine el desplazamiento vertical en dicho punto. Considere únicamente la energía de deformación debida a la flexión. El módulo de elasticidad es $E$. Se interpreta el extremo derecho B como empotrado.

<figure class="ex-figura-elementos-curvos ex-figura-problema-propuesto">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[scale=1.72,>=stealth,font=\Large]
\draw[magenta!65!black,line width=5pt] (-2,0) arc (180:0:2);
\draw[magenta!25,line width=2pt] (-2,0) arc (180:0:2);
\draw[dashed,gray] (-2,0)--(2,0) (0,0)--(135:2) node[midway,above right] {$r$};
\fill (0,0) circle (1pt) node[below] {$O$};
\node[left] at (-2,0) {$A$}; \node[right] at (2,0.12) {$B$};
\draw[thick] (1.7,-.07)--(2.3,-.07);
\foreach \x in {1.7,1.8,...,2.3}{\draw[gray] (\x,-.07)--++(-.1,-.15);}
\draw[red,thick,->] (-2,-.08)--(-2,-.95) node[right] {$P$};
\end{tikzpicture}
</script>

<p class="article-caption">Figura 1: Geometría y carga aplicada.</p>

</figure>

### 2. Momento flector en una sección arbitraria

Se mide $\theta$ desde A hacia B, con $0\leq\theta\leq\pi$ y $ds=r\,d\theta$.

<figure class="ex-figura-elementos-curvos ex-figura-problema-propuesto">

<script type="text/tikz" data-precompilado="true">
\begin{tikzpicture}[scale=1.72,>=stealth,font=\Large]
\draw[dashed,gray] (120:2) arc (120:0:2);
\draw[magenta!65!black,line width=5pt] (-2,0) arc (180:120:2);
\draw[magenta!25,line width=2pt] (-2,0) arc (180:120:2);
\draw[dashed,gray] (-2,0)--(0,0)--(120:2);
\draw[->] (-.55,0) arc (180:120:.55) node[midway,left] {$\theta$};
\node[below right] at (0,0) {$O$};
\node[left] at (-2,0) {$A$};
\node[below right] at ([shift={(.28,-.24)}]120:2) {$\Omega$};
\draw[red,thick,->] (-2,-.08)--(-2,-.9) node[right] {$P$};
\draw[blue,thick,->] (120:2)--++(30:.65) node[above right,xshift=2pt,yshift=3pt] {$N$};
\draw[blue,thick,->] (120:2)--++(120:.65) node[above] {$V$};
\draw[blue,->] (-.65,1.48) arc (-40:220:.28); \node[blue,left] at (-1.40,1.71) {$M$};
\draw[gray,dashed] (-2,0)--(-2,-1.15) (-1,1.65)--(-1,-1.15);
\draw[<->] (-2,-1.15)--(-1,-1.15) node[midway,below] {$d$};
\end{tikzpicture}
</script>

<p class="article-caption">Figura 2: Diagrama de cuerpo libre del tramo A–Ω.</p>

</figure>

El brazo de palanca es $d=r(1-\cos\theta)$. Adoptando el signo negativo para el momento interno de equilibrio:

$$M_\theta=-Pr(1-\cos\theta).$$

### 3. Teorema de Castigliano

$$U=\int_L\frac{M_\theta^2}{2EI}\,ds.$$

$$\delta_A=\frac{\partial U}{\partial P}=\int_L\frac{M_\theta}{EI}\frac{\partial M_\theta}{\partial P}\,ds.$$

$$\frac{\partial M_\theta}{\partial P}=-r(1-\cos\theta).$$

Sustituyendo:

$$\delta_A=\frac{Pr^3}{EI}\int_0^\pi(1-\cos\theta)^2\,d\theta.$$

$$\delta_A=\frac{Pr^3}{EI}\int_0^\pi(1-2\cos\theta+\cos^2\theta)\,d\theta.$$

$$\delta_A=\frac{Pr^3}{EI}\left[\frac{3\theta}{2}-2\sin\theta+\frac{\sin(2\theta)}4\right]_0^\pi.$$

### 4. Resultado

$$\boxed{\delta_A=\frac{3\pi Pr^3}{2EI}}$$

El desplazamiento es vertical hacia abajo. La energía de deformación es $U=3\pi P^2r^3/(4EI)$.
