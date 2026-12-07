## 1. Tabla 18-1. Propiedades de los materiales para placas circulares

La tabla presenta las constantes de rigidez de cinco tipos de placas (páginas 1007–1008).

### 1.1. Notación

- $\nu_r,\nu_\phi$: coeficientes de Poisson en las direcciones radial y circunferencial. Para materiales isótropos, $\nu_r=\nu_\phi=\nu$.
- $E_r,E_\phi$: módulos de elasticidad. Para materiales isótropos, $E_r=E_\phi=E$.
- $D_r,D_\phi,D_{r\phi}$: rigideces a flexión.
- $K_r,K_\phi$: rigideces extensionales.
- $\alpha_r,\alpha_\phi$: coeficientes de expansión térmica.
- $h$: espesor de la placa.
- $G$: módulo de elasticidad transversal, del mismo valor para materiales isótropos y ortótropos según la notación de la tabla.

### 1.2. Constantes según el tipo de placa

<div class="pcr-widget" data-placas-carousel aria-label="Tabla 18-1">
<div class="pcr-widget-top"><span class="pcr-kicker">TABLA 18-1</span><span class="pcr-widget-help">Selecciona un caso o utiliza las flechas</span></div>
<div class="pcr-tabs" role="tablist" aria-label="Casos de la Tabla 18-1">
<button type="button" role="tab" id="pcc181-tab1" aria-controls="pcc181-panel1" aria-selected="true" tabindex="0" class="pcr-tab is-active" data-case="0" title="Homogénea isótropa">Caso 1</button>
<button type="button" role="tab" id="pcc181-tab2" aria-controls="pcc181-panel2" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="1" title="Homogénea ortótropa">Caso 2</button>
<button type="button" role="tab" id="pcc181-tab3" aria-controls="pcc181-panel3" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="2" title="Compuesta continua isótropa">Caso 3</button>
<button type="button" role="tab" id="pcc181-tab4" aria-controls="pcc181-panel4" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="3" title="Compuesta continua ortótropa">Caso 4</button>
<button type="button" role="tab" id="pcc181-tab5" aria-controls="pcc181-panel5" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="4" title="Placa estratificada">Caso 5</button>
</div>
<div class="pcr-viewport">
<section role="tabpanel" id="pcc181-panel1" aria-labelledby="pcc181-tab1" aria-hidden="false" class="pcr-panel is-active" data-case-panel="0"><div class="pcr-panel-heading">Caso 1. Homogénea isótropa</div>
<div class="pcr-panel-body"><div class="pcr-math">$$
\nu_r=\nu_\phi=\nu
$$</div>
<div class="pcr-math">$$
D_r=D_\phi=D=\frac{Eh^3}{12(1-\nu^2)},\qquad G=\frac{E}{2(1+\nu)}
$$</div>
<div class="pcr-math">$$
D_{r\phi}=\frac12D(1-\nu)=\frac1{12}Gh^3
$$</div>
<div class="pcr-math">$$
K_r=K_\phi=K=\frac{Eh}{1-\nu^2},\qquad \alpha_r=\alpha_\phi=\alpha
$$</div>
</div></section>
<section role="tabpanel" id="pcc181-panel2" aria-labelledby="pcc181-tab2" aria-hidden="true" class="pcr-panel" data-case-panel="1"><div class="pcr-panel-heading">Caso 2. Homogénea ortótropa</div>
<div class="pcr-panel-body"><div class="pcr-math">$$
D_j=\frac{E_jh^3}{12(1-\nu_r\nu_\phi)},\qquad j=r,\phi
$$</div>
<div class="pcr-math">$$
K_j=\frac{E_jh}{1-\nu_r\nu_\phi},\qquad D_{r\phi}=\frac1{12}Gh^3
$$</div>
</div></section>
<section role="tabpanel" id="pcc181-panel3" aria-labelledby="pcc181-tab3" aria-hidden="true" class="pcr-panel" data-case-panel="2"><div class="pcr-panel-heading">Caso 3. Compuesta continua isótropa</div>
<div class="pcr-panel-body"><div class="pcr-math">$$
D_r=D_\phi=D=\int_{-\frac{h}{2}}^{\frac{h}{2}}\frac{Ez^2}{1-\nu^2}\,dz
$$</div>
<div class="pcr-math">$$
D_{r\phi}=\int_{-\frac{h}{2}}^{\frac{h}{2}}\frac{Ez^2}{2(1+\nu)}\,dz
$$</div>
<div class="pcr-math">$$
K_r=K_\phi=K=\int_{-\frac{h}{2}}^{\frac{h}{2}}\frac{E}{1-\nu^2}\,dz
$$</div>
<div class="pcr-math">$$
\alpha_r=\alpha_\phi=\alpha
$$</div>
</div></section>
<section role="tabpanel" id="pcc181-panel4" aria-labelledby="pcc181-tab4" aria-hidden="true" class="pcr-panel" data-case-panel="3"><div class="pcr-panel-heading">Caso 4. Compuesta continua ortótropa</div>
<div class="pcr-panel-body"><div class="pcr-math">$$
D_j=\frac{1}{1-\nu_r\nu_\phi}\int_{-\frac{h}{2}}^{\frac{h}{2}}\frac{E_jz^2}{1-\nu_r\nu_\phi}\,dz,\qquad j=r,\phi
$$</div>
<div class="pcr-math">$$
K_j=\int_{-\frac{h}{2}}^{\frac{h}{2}}\frac{E_j}{1-\nu_r\nu_\phi}\,dz
$$</div>
<div class="pcr-math">$$
D_{r\phi}=\int_{-\frac{h}{2}}^{\frac{h}{2}}Gz^2\,dz
$$</div>
</div></section>
<section role="tabpanel" id="pcc181-panel5" aria-labelledby="pcc181-tab5" aria-hidden="true" class="pcr-panel" data-case-panel="4"><div class="pcr-panel-heading">Caso 5. Placa estratificada</div>
<div class="pcr-panel-body"><div class="pcr-math">$$
D_j=2\sum_i\left(\frac{E_j}{1-\nu_r\nu_\phi}\right)_i\int_{\Delta h_i}z^2\,dz,\qquad j=r,\phi
$$</div>
<div class="pcr-math">$$
K_j=2\sum_i\left(\frac{E_j}{1-\nu_r\nu_\phi}\right)_i\Delta h_i
$$</div>
<div class="pcr-math">$$
D_{r\phi}=2\sum_i(G)_i\int_{\Delta h_i}z^2\,dz
$$</div>
<p>$\Delta h_i$ es el espesor de la capa $i$. La sumatoria se extiende sobre la mitad del espesor de la placa.</p>
</div></section>
</div>
<div class="pcr-controls"><button type="button" class="pcr-arrow" data-placas-step="-1" disabled aria-label="Ir al caso anterior"><span aria-hidden="true">←</span> Anterior</button><span class="pcr-position" aria-live="polite" aria-atomic="true">1 de 5</span><button type="button" class="pcr-arrow" data-placas-step="1" aria-label="Ir al caso siguiente">Siguiente <span aria-hidden="true">→</span></button></div></div>

## 2. Tabla 18-2. Esfuerzos en placas circulares

Expresiones de los esfuerzos normales y cortantes (página 1009).

### 2.1. Notación

- $M_r,M_\phi$: momentos flectores por unidad de longitud.
- $M_{r\phi}$: momento torsor por unidad de longitud.
- $P_r,P_\phi$: fuerzas en el plano por unidad de longitud.
- $T$: cambio de temperatura.
- $\sigma_r,\sigma_\phi$: esfuerzos normales radial y circunferencial ($F/L^2$).
- $\tau_{r\phi}$: esfuerzo cortante ($F/L^2$).
- $\nu_r,\nu_\phi,E_r,E_\phi,D_r,D_\phi,D_{r\phi},K_r,K_\phi,\alpha_r,\alpha_\phi,h$: constantes definidas en la Tabla 18-1.
- $G$: módulo de elasticidad transversal; $G_{r\phi}=\frac{1}{12}h^2G$.

### 2.2. Expresiones de los esfuerzos

<div class="pcr-widget" data-placas-carousel aria-label="Tabla 18-2">
<div class="pcr-widget-top"><span class="pcr-kicker">TABLA 18-2</span><span class="pcr-widget-help">Selecciona un caso o utiliza las flechas</span></div>
<div class="pcr-tabs" role="tablist" aria-label="Casos de la Tabla 18-2">
<button type="button" role="tab" id="pcc182-tab1" aria-controls="pcc182-panel1" aria-selected="true" tabindex="0" class="pcr-tab is-active" data-case="0" title="Material homogéneo isótropo">Caso 1</button>
<button type="button" role="tab" id="pcc182-tab2" aria-controls="pcc182-panel2" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="1" title="Otros materiales (casos 2 y 3 de la Tabla 18-1)">Caso 2</button>
</div>
<div class="pcr-viewport">
<section role="tabpanel" id="pcc182-panel1" aria-labelledby="pcc182-tab1" aria-hidden="false" class="pcr-panel is-active" data-case-panel="0"><div class="pcr-panel-heading">Caso 1. Material homogéneo isótropo</div>
<div class="pcr-panel-body"><div class="pcr-math">$$
\sigma_r=\frac{M_rz}{\frac{h^3}{12}},\qquad \sigma_\phi=\frac{M_\phi z}{\frac{h^3}{12}}
$$</div>
<div class="pcr-math">$$
\tau_{r\phi}=-\frac{zM_{r\phi}(1-\nu^2)}{\frac{h^3}{12}}
$$</div>
</div></section>
<section role="tabpanel" id="pcc182-panel2" aria-labelledby="pcc182-tab2" aria-hidden="true" class="pcr-panel" data-case-panel="1"><div class="pcr-panel-heading">Caso 2. Otros materiales (casos 2 y 3 de la Tabla 18-1)</div>
<div class="pcr-panel-body"><div class="pcr-math">$$
\sigma_r=\bar E_r\left[-\frac{\bar P}{K_r}+\frac{\bar M_rz}{D_r}-(\alpha_r+\nu_\phi\alpha_\phi)T\right]
$$</div>
<div class="pcr-math">$$
\sigma_\phi=\bar E_\phi\left[-\frac{\bar P_\phi}{K_\phi}+\frac{\bar M_\phi z}{D_\phi}-(\alpha_\phi+\nu_r\alpha_r)T\right]
$$</div>
<div class="pcr-math">$$
\tau_{r\phi}=-G_{r\phi}\frac{M_{r\phi}z}{D_{r\phi}}
$$</div>
<p>Donde:</p>
<div class="pcr-math">$$
\bar P=P_r+P_T,\qquad \bar P_\phi=P_\phi+P_{T\phi}
$$</div>
<div class="pcr-math">$$
\bar M_r=M_r+M_{Tr},\qquad \bar M_\phi=M_\phi+M_{T\phi}
$$</div>
<div class="pcr-math">$$
P_T=\int_{-\frac{h}{2}}^{\frac{h}{2}}\frac{E_r(\alpha_r+\nu_\phi\alpha_\phi)}{1-\nu_r\nu_\phi}T\,dz
$$</div>
<div class="pcr-math">$$
M_{Tr}=\int_{-\frac{h}{2}}^{\frac{h}{2}}\frac{E_r(\alpha_r+\nu_\phi\alpha_\phi)}{1-\nu_r\nu_\phi}Tz\,dz
$$</div>
<div class="pcr-math">$$
P_{T\phi}=\int_{-\frac{h}{2}}^{\frac{h}{2}}\frac{E_\phi(\alpha_\phi+\nu_r\alpha_r)}{1-\nu_r\nu_\phi}T\,dz
$$</div>
<div class="pcr-math">$$
M_{T\phi}=\int_{-\frac{h}{2}}^{\frac{h}{2}}\frac{E_\phi(\alpha_\phi+\nu_r\alpha_r)}{1-\nu_r\nu_\phi}Tz\,dz
$$</div>
<div class="pcr-math">$$
\bar E_r=\frac{E_r}{1-\nu_r\nu_\phi},\qquad \bar E_\phi=\frac{E_\phi}{1-\nu_r\nu_\phi}
$$</div>
<p>$\bar P$ y $\bar P_\phi$ son fuerzas de compresión en el plano. Si son de tracción, se sustituyen por $-\bar P$ y $-\bar P_\phi$.</p>
</div></section>
</div>
<div class="pcr-controls"><button type="button" class="pcr-arrow" data-placas-step="-1" disabled aria-label="Ir al caso anterior"><span aria-hidden="true">←</span> Anterior</button><span class="pcr-position" aria-live="polite" aria-atomic="true">1 de 2</span><button type="button" class="pcr-arrow" data-placas-step="1" aria-label="Ir al caso siguiente">Siguiente <span aria-hidden="true">→</span></button></div></div>

## 3. Tabla 18-3. Deflexiones y fuerzas internas en placas circulares con cargas y condiciones de borde axisimétricas

Se presentan catorce sistemas estructurales y sus expresiones de respuesta, según las páginas 1010–1017.

### 3.1. Notación

- $w$: deflexión.
- $M_r,M_\phi$: momentos flectores por unidad de longitud.
- $Q_r$: fuerza cortante transversal por unidad de longitud.
- $r$: coordenada radial.
- $a_L$: radio del borde exterior.
- $a_1$: posición radial de aplicación de la carga.
- $\nu$: coeficiente de Poisson.
- $p,p_1$: carga distribuida ($F/L^2$).

$$
\alpha=\frac{r}{a_L},\qquad \beta=\frac{a_1}{a_L},\qquad D=\frac{Eh^3}{12(1-\nu^2)}.
$$

### 3.2. Sistemas estructurales y cargas

<div class="pcr-widget" data-placas-carousel aria-label="Tabla 18-3">
<div class="pcr-widget-top"><span class="pcr-kicker">TABLA 18-3</span><span class="pcr-widget-help">Selecciona un caso o utiliza las flechas</span></div>
<div class="pcr-tabs" role="tablist" aria-label="Casos de la Tabla 18-3">
<button type="button" role="tab" id="pcc183-tab1" aria-controls="pcc183-panel1" aria-selected="true" tabindex="0" class="pcr-tab is-active" data-case="0" title="Borde simplemente apoyado; carga uniforme">Caso 1</button>
<button type="button" role="tab" id="pcc183-tab2" aria-controls="pcc183-panel2" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="1" title="Borde simplemente apoyado; carga uniforme anular">Caso 2</button>
<button type="button" role="tab" id="pcc183-tab3" aria-controls="pcc183-panel3" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="2" title="Borde simplemente apoyado; carga radial linealmente variable">Caso 3</button>
<button type="button" role="tab" id="pcc183-tab4" aria-controls="pcc183-panel4" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="3" title="Borde simplemente apoyado; carga radial parabólica">Caso 4</button>
<button type="button" role="tab" id="pcc183-tab5" aria-controls="pcc183-panel5" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="4" title="Borde simplemente apoyado; fuerza concentrada central">Caso 5</button>
<button type="button" role="tab" id="pcc183-tab6" aria-controls="pcc183-panel6" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="5" title="Borde simplemente apoyado; fuerza aplicada sobre una circunferencia">Caso 6</button>
<button type="button" role="tab" id="pcc183-tab7" aria-controls="pcc183-panel7" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="6" title="Borde simplemente apoyado; momento aplicado en la circunferencia exterior">Caso 7</button>
<button type="button" role="tab" id="pcc183-tab8" aria-controls="pcc183-panel8" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="7" title="Borde simplemente apoyado; momento aplicado sobre una circunferencia interior">Caso 8</button>
<button type="button" role="tab" id="pcc183-tab9" aria-controls="pcc183-panel9" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="8" title="Borde empotrado; carga uniforme">Caso 9</button>
<button type="button" role="tab" id="pcc183-tab10" aria-controls="pcc183-panel10" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="9" title="Borde empotrado; carga radial linealmente variable">Caso 10</button>
<button type="button" role="tab" id="pcc183-tab11" aria-controls="pcc183-panel11" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="10" title="Borde empotrado; carga radial parabólica">Caso 11</button>
<button type="button" role="tab" id="pcc183-tab12" aria-controls="pcc183-panel12" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="11" title="Borde empotrado; carga uniforme sobre un círculo central">Caso 12</button>
<button type="button" role="tab" id="pcc183-tab13" aria-controls="pcc183-panel13" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="12" title="Borde empotrado; fuerza aplicada sobre una circunferencia">Caso 13</button>
<button type="button" role="tab" id="pcc183-tab14" aria-controls="pcc183-panel14" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="13" title="Borde empotrado; momento aplicado sobre una circunferencia">Caso 14</button>
</div>
<div class="pcr-viewport">
<section role="tabpanel" id="pcc183-panel1" aria-labelledby="pcc183-tab1" aria-hidden="false" class="pcr-panel is-active" data-case-panel="0"><div class="pcr-panel-heading">Caso 1. Borde simplemente apoyado; carga uniforme</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.024cm,y=-0.024cm,>=latex,line cap=round,line join=round]
  % Tabla 18-3, Figura 1: placa circular simplemente apoyada con carga uniforme.
  \path[use as bounding box] (10,12) rectangle (490,255);
  \tikzset{
    contorno/.style={draw=black,line width=1.95pt},
    interior/.style={draw=black,line width=1.35pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    dimension/.style={draw=black,line width=1.45pt,<->},
    auxiliar/.style={draw=black,line width=1.25pt},
    apoyo/.style={draw=black,line width=1.55pt}
  }

  % Diametro visible de la placa.
  \draw[contorno] (70,120) -- (430,120);

  % Contorno oculto de la placa circular.
  \draw[interior] (250,120) ellipse[x radius=158,y radius=46];

  % Apoyos simples.
  \draw[apoyo] (92,120) -- (84,135) -- (100,135) -- cycle;
  \draw[apoyo] (408,120) -- (400,135) -- (416,135) -- cycle;

  \draw[auxiliar] (77,135) -- (107,135);
  \draw[auxiliar] (393,135) -- (423,135);

  % Carga uniforme distribuida con linea recta de aplicacion.
  \draw[auxiliar] (92,70) -- (408,70);
  \foreach \x in {92,144.667,197.333,250,302.667,355.333,408} {
    \draw[carga] (\x,70) -- (\x,120);
  }
  \node[font=\Large,anchor=west,inner sep=1pt] at (408,54) {$p_1$};

  % Cota radial r.
  \draw[auxiliar] (250,70) -- (250,28);
  \draw[auxiliar] (355.333,70) -- (355.333,28);
  \draw[dimension] (250,28) -- (355.333,28);
  \node[font=\Large,fill=white,inner sep=2pt] at (302.6665,28) {$r$};

  % Diametro 2a_L.
  \draw[auxiliar] (92,120) -- (92,196);
  \draw[auxiliar] (408,120) -- (408,196);
  \draw[dimension] (92,196) -- (408,196);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,196) {$2a_L$};
\end{tikzpicture}
</script><figcaption>Figura 1: Borde simplemente apoyado; carga uniforme.</figcaption></figure>
<div class="pcr-panel-body"><div class="pcr-math">$$
w=\frac{p_1a_L^4}{64D}\left(\frac{5+\nu}{1+\nu}-\frac{6+2\nu}{1+\nu}\alpha^2+\alpha^4\right)
$$</div>
<div class="pcr-math">$$
M_r=\frac{p_1a_L^2}{16}(3+\nu)(1-\alpha^2)
$$</div>
<div class="pcr-math">$$
M_\phi=\frac{p_1a_L^2}{16}[3+\nu-(1+3\nu)\alpha^2]
$$</div>
<div class="pcr-math">$$
Q_r=-\frac12p_1a_L\alpha
$$</div>
</div></section>
<section role="tabpanel" id="pcc183-panel2" aria-labelledby="pcc183-tab2" aria-hidden="true" class="pcr-panel" data-case-panel="1"><div class="pcr-panel-heading">Caso 2. Borde simplemente apoyado; carga uniforme anular</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.024cm,y=-0.024cm,>=latex,line cap=round,line join=round]
  % Tabla 18-3, Figura 2: placa circular simplemente apoyada con carga anular uniforme.
  \path[use as bounding box] (10,12) rectangle (490,255);
  \tikzset{
    contorno/.style={draw=black,line width=1.95pt},
    interior/.style={draw=black,line width=1.35pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    dimension/.style={draw=black,line width=1.45pt,<->},
    auxiliar/.style={draw=black,line width=1.25pt},
    apoyo/.style={draw=black,line width=1.55pt}
  }

  % Diametro visible y contornos completos exterior e interior.
  \draw[contorno] (70,120) -- (430,120);
  \draw[interior] (250,120) ellipse[x radius=158,y radius=52];
  \draw[interior] (250,120) ellipse[x radius=82,y radius=28];

  % Apoyos simples en los extremos de la placa.
  \draw[apoyo] (92,120) -- (84,135) -- (100,135) -- cycle;
  \draw[apoyo] (408,120) -- (400,135) -- (416,135) -- cycle;
  \draw[auxiliar] (77,135) -- (107,135);
  \draw[auxiliar] (393,135) -- (423,135);

  % Carga uniforme en la corona circular; zona central sin carga.
  \draw[auxiliar] (92,70) -- (168,70);
  \draw[auxiliar] (332,70) -- (408,70);
  \foreach \x in {92,130,168,332,370,408} {
    \draw[carga] (\x,70) -- (\x,120);
  }
  \node[font=\Large,anchor=west,inner sep=1pt] at (408,54) {$p_1$};

  % Diametro de la zona central sin carga.
  \draw[auxiliar] (168,70) -- (168,28);
  \draw[auxiliar] (332,70) -- (332,28);
  \draw[dimension] (168,28) -- (332,28);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,28) {$2a_1$};

  % Diametro exterior de la placa.
  \draw[auxiliar] (92,135) -- (92,196);
  \draw[auxiliar] (408,135) -- (408,196);
  \draw[dimension] (92,196) -- (408,196);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,196) {$2a_L$};
\end{tikzpicture}
</script><figcaption>Figura 2: Borde simplemente apoyado; carga uniforme anular.</figcaption></figure>
<div class="pcr-panel-body"><p>Si $\alpha\leq\beta$:</p>
<div class="pcr-math">$$
w=\frac{p_1a_L^4}{64D(1+\nu)}(C_1-2C_2\alpha^2)
$$</div>
<div class="pcr-math">$$
M_r=M_\phi=\frac1{16}p_1a_L^2C_2,\qquad Q_r=0
$$</div>
<p>Donde:</p>
<div class="pcr-math">$$
C_1=5+\nu-4(3+\nu)\beta^2+(7+3\nu)\beta^4-4(1+\nu)\beta^4\ln\beta
$$</div>
<div class="pcr-math">$$
C_2=3+\nu-4\beta^2+(1-\nu)\beta^4+4(1+\nu)\beta^2\ln\beta
$$</div>
<p>Si $\alpha\geq\beta$:</p>
<div class="pcr-math">$$
\begin{aligned}w={}&\frac{p_1a_L^4}{32D(1+\nu)}[(3+\nu)(1-2\beta^2)-(1-\nu)\beta^4](1-\alpha^2)\\&-\frac{p_1a_L^4}{64D}(1-\alpha^4+8\alpha^2\beta^2\ln\alpha+4\beta^4\ln\alpha)\end{aligned}
$$</div>
<div class="pcr-math">$$
M_r=\frac{p_1a_L^2}{16}\left[\left(3+\nu-\frac{1-\nu}{\alpha^2}\beta^4\right)(1-\alpha^2)+4(1+\nu)\beta^2\ln\alpha\right]
$$</div>
<div class="pcr-math">$$
\begin{aligned}M_\phi={}&\frac{p_1a_L^2}{16}\left[\left(1+3\nu+\frac{1-\nu}{\alpha^2}\beta^4\right)(1-\alpha^2)\right.\\&\left.+4(1+\nu)\beta^2\ln\alpha+2(1-\nu)(1-\beta^2)^2\right]\end{aligned}
$$</div>
<div class="pcr-math">$$
Q_r=-\frac12p_1a_1\left(\alpha-\frac{\beta^2}{\alpha}\right)
$$</div>
</div></section>
<section role="tabpanel" id="pcc183-panel3" aria-labelledby="pcc183-tab3" aria-hidden="true" class="pcr-panel" data-case-panel="2"><div class="pcr-panel-heading">Caso 3. Borde simplemente apoyado; carga radial linealmente variable</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.024cm,y=-0.024cm,>=latex,line cap=round,line join=round]
  % Tabla 18-3, Figura 3: placa circular simplemente apoyada con carga radial linealmente variable.
  \path[use as bounding box] (10,12) rectangle (490,225);
  \tikzset{
    contorno/.style={draw=black,line width=1.95pt},
    interior/.style={draw=black,line width=1.35pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    dimension/.style={draw=black,line width=1.45pt,<->},
    auxiliar/.style={draw=black,line width=1.25pt},
    apoyo/.style={draw=black,line width=1.55pt}
  }

  % Diametro visible y contorno eliptico completo de la placa.
  \draw[interior] (250,120) ellipse[x radius=158,y radius=52];
  \draw[contorno] (92,120) -- (408,120);

  % Apoyos simples.
  \draw[apoyo] (92,120) -- (84,135) -- (100,135) -- cycle;
  \draw[apoyo] (408,120) -- (400,135) -- (416,135) -- cycle;
  \draw[auxiliar] (77,135) -- (107,135);
  \draw[auxiliar] (393,135) -- (423,135);

  % Perfil triangular: carga maxima p en el centro y nula en el borde.
  \draw[contorno] (92,120) -- (250,68) -- (408,120);
  \foreach \x in {184,217,250,283,316} {
    \draw[carga] (\x,{68+52*abs(\x-250)/158}) -- (\x,120);
  }
  \draw[auxiliar] (150,{68+52*100/158}) -- (150,120);
  \draw[auxiliar] (350,{68+52*100/158}) -- (350,120);

  % Rotulos de la carga maxima y de la variacion radial.
  \node[font=\Large,inner sep=1pt] at (250,39) {$p$};
  \draw[auxiliar] (282,{68+52*32/158}) -- (332,48);
  \node[font=\Large,anchor=west,inner sep=1pt] at (336,48) {$p(1-\alpha)$};

  % Diametro exterior 2a_L.
  \draw[auxiliar] (92,141) -- (92,205);
  \draw[auxiliar] (408,141) -- (408,205);
  \draw[dimension] (92,196) -- (408,196);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,196) {$2a_L$};
\end{tikzpicture}
</script><figcaption>Figura 3: Borde simplemente apoyado; carga radial linealmente variable.</figcaption></figure>
<div class="pcr-panel-body"><p>$p$ es el valor máximo de la carga distribuida.</p>
<div class="pcr-math">$$
w=\frac{7pa_L^4}{240(1+\nu)D}(1-\alpha^2)+\frac{pa_L^4}{14400D}(129-290\alpha^2+225\alpha^4-64\alpha^5)
$$</div>
<div class="pcr-math">$$
(M_r)_{\alpha=0}=(M_\phi)_{\alpha=0}=\frac{pa_L^2}{720}(71+29\nu)
$$</div>
<div class="pcr-math">$$
(Q_r)_{\alpha=1}=-\frac16pa_L
$$</div>
</div></section>
<section role="tabpanel" id="pcc183-panel4" aria-labelledby="pcc183-tab4" aria-hidden="true" class="pcr-panel" data-case-panel="3"><div class="pcr-panel-heading">Caso 4. Borde simplemente apoyado; carga radial parabólica</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.024cm,y=-0.024cm,>=latex,line cap=round,line join=round]
  % Tabla 18-3, Figura 4: placa circular simplemente apoyada con carga radial parabolica.
  \path[use as bounding box] (0,10) rectangle (490,225);
  \tikzset{
    contorno/.style={draw=black,line width=1.95pt},
    interior/.style={draw=black,line width=1.35pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    dimension/.style={draw=black,line width=1.45pt,<->},
    auxiliar/.style={draw=black,line width=1.25pt},
    apoyo/.style={draw=black,line width=1.55pt}
  }

  % Diametro visible y contorno eliptico completo de la placa.
  \draw[interior] (250,120) ellipse[x radius=158,y radius=52];
  \draw[contorno] (92,120) -- (408,120);

  % Apoyos simples.
  \draw[apoyo] (92,120) -- (84,135) -- (100,135) -- cycle;
  \draw[apoyo] (408,120) -- (400,135) -- (416,135) -- cycle;
  \draw[auxiliar] (77,135) -- (107,135);
  \draw[auxiliar] (393,135) -- (423,135);

  % Perfil parabolico p(1-alpha^2), maximo en el centro y nulo en los bordes.
  \draw[contorno] (92,120) .. controls (197.333,10.667) and (302.667,10.667) .. (408,120);
  \foreach \x in {122,154,186,218,250,282,314,346,378} {
    \draw[carga] (\x,{38+82*((\x-250)/158)^2}) -- (\x,120);
  }
  \node[font=\Large,inner sep=1pt] at (67,46) {$p(1-\alpha^2)$};
  \draw[auxiliar] (99,59) -- (139,{38+82*((139-250)/158)^2});

  % Valor maximo de la carga: cota vertical a la derecha.
  \draw[auxiliar] (250,38) -- (466,38);
  \draw[auxiliar] (411,120) -- (466,120);
  \draw[dimension] (453,38) -- (453,120);
  \node[font=\Large,fill=white,inner sep=2pt] at (453,79) {$p$};

  % Diametro exterior 2a_L.
  \draw[auxiliar] (92,141) -- (92,205);
  \draw[auxiliar] (408,141) -- (408,205);
  \draw[dimension] (92,196) -- (408,196);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,196) {$2a_L$};
\end{tikzpicture}
</script><figcaption>Figura 4: Borde simplemente apoyado; carga radial parabólica.</figcaption></figure>
<div class="pcr-panel-body"><div class="pcr-math">$$
w=\frac{pa_L^4}{24(1+\nu)D}(1-\alpha^2)+\frac{pa_L^4}{576D}(7-15\alpha^2+9\alpha^4-\alpha^6)
$$</div>
<div class="pcr-math">$$
M_r=\frac{pa_L^2}{96}[13+5\nu-6(3+\nu)\alpha^2+(5+\nu)\alpha^4]
$$</div>
<div class="pcr-math">$$
M_\phi=\frac{pa_L^2}{96}[13+5\nu-6(1+3\nu)\alpha^2+(1+5\nu)\alpha^4]
$$</div>
<div class="pcr-math">$$
Q_r=-\frac16pa_L\alpha(2-\alpha^2)
$$</div>
</div></section>
<section role="tabpanel" id="pcc183-panel5" aria-labelledby="pcc183-tab5" aria-hidden="true" class="pcr-panel" data-case-panel="4"><div class="pcr-panel-heading">Caso 5. Borde simplemente apoyado; fuerza concentrada central</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.024cm,y=-0.024cm,>=latex,line cap=round,line join=round]
  % Tabla 18-3, Figura 5: placa circular simplemente apoyada con fuerza concentrada central.
  \path[use as bounding box] (65,14) rectangle (435,211);
  \tikzset{
    contorno/.style={draw=black,line width=1.95pt},
    interior/.style={draw=black,line width=1.35pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    dimension/.style={draw=black,line width=1.45pt,<->},
    auxiliar/.style={draw=black,line width=1.25pt},
    apoyo/.style={draw=black,line width=1.55pt}
  }

  % Diametro visible y contorno eliptico completo.
  \draw[interior] (250,120) ellipse[x radius=158,y radius=52];
  \draw[contorno] (92,120) -- (408,120);

  % Apoyos simples.
  \draw[apoyo] (92,120) -- (84,135) -- (100,135) -- cycle;
  \draw[apoyo] (408,120) -- (400,135) -- (416,135) -- cycle;
  \draw[auxiliar] (77,135) -- (107,135);
  \draw[auxiliar] (393,135) -- (423,135);

  % Fuerza puntual en el centro de la placa.
  \draw[carga] (250,43) -- (250,120);
  \node[font=\Large,anchor=south west,inner sep=2pt] at (260,48) {$W_T$};

  % Eje de referencia central y cotas radiales.
  \draw[auxiliar] (250,124) -- (250,199);
  \draw[auxiliar] (92,141) -- (92,199);
  \draw[auxiliar] (408,141) -- (408,199);
  \draw[dimension] (92,190) -- (250,190);
  \draw[dimension] (250,190) -- (408,190);
  \node[font=\Large,fill=white,inner sep=2pt] at (171,190) {$a_L$};
  \node[font=\Large,fill=white,inner sep=2pt] at (329,190) {$a_L$};
\end{tikzpicture}
</script><figcaption>Figura 5: Borde simplemente apoyado; fuerza concentrada central.</figcaption></figure>
<div class="pcr-panel-body"><p>$W_T$: fuerza total concentrada.</p>
<div class="pcr-math">$$
w=\frac{W_Ta_L^2(3+\nu)}{16\pi D(1+\nu)}(1-\alpha^2)+\frac{W_Ta_L^2}{8\pi D}\alpha^2\ln\alpha
$$</div>
<div class="pcr-math">$$
M_r=-\frac{W_T}{4\pi}(1+\nu)\ln\alpha
$$</div>
<div class="pcr-math">$$
M_\phi=M_r+\frac{W_T}{4\pi}(1-\nu)
$$</div>
<div class="pcr-math">$$
Q_r=-\frac{W_T}{2\pi a_L\alpha}
$$</div>
</div></section>
<section role="tabpanel" id="pcc183-panel6" aria-labelledby="pcc183-tab6" aria-hidden="true" class="pcr-panel" data-case-panel="5"><div class="pcr-panel-heading">Caso 6. Borde simplemente apoyado; fuerza aplicada sobre una circunferencia</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.024cm,y=-0.024cm,>=latex,line cap=round,line join=round]
  % Tabla 18-3, Figura 6: placa circular simplemente apoyada con fuerza aplicada sobre una circunferencia.
  \path[use as bounding box] (8,10) rectangle (490,255);
  \tikzset{
    contorno/.style={draw=black,line width=1.95pt},
    interior/.style={draw=black,line width=1.35pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    dimension/.style={draw=black,line width=1.45pt,<->},
    auxiliar/.style={draw=black,line width=1.25pt},
    apoyo/.style={draw=black,line width=1.55pt}
  }

  % Diametro visible y contornos elipticos concentricos de la placa anular.
  \draw[contorno] (92,112) -- (408,112);
  \draw[interior] (250,112) ellipse[x radius=158,y radius=46];
  \draw[interior] (250,112) ellipse[x radius=70,y radius=20];

  % Apoyos simples.
  \draw[apoyo] (92,112) -- (84,127) -- (100,127) -- cycle;
  \draw[apoyo] (408,112) -- (400,127) -- (416,127) -- cycle;

  % Fuerzas aplicadas sobre la circunferencia de radio a_1.
  \draw[carga] (180,58) -- (180,112);
  \draw[carga] (320,58) -- (320,112);
  \node[font=\Large,inner sep=1pt] at (171,42) {$W$};
  \node[font=\Large,inner sep=1pt] at (311,42) {$W$};

  % Proyecciones hacia la cota interior.
  \draw[auxiliar] (180,112) -- (180,182);
  \draw[auxiliar] (320,112) -- (320,182);
  \draw[dimension] (180,168) -- (320,168);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,168) {$2a_1$};

  % Cota exterior del diametro total.
  \draw[auxiliar] (92,112) -- (92,210);
  \draw[auxiliar] (408,112) -- (408,210);
  \draw[dimension] (92,210) -- (408,210);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,210) {$2a_L$};
\end{tikzpicture}
</script><figcaption>Figura 6: Borde simplemente apoyado; fuerza aplicada sobre una circunferencia.</figcaption></figure>
<div class="pcr-panel-body"><p>$W$: fuerza por unidad de longitud.</p>
<p>Si $\alpha\leq\beta$:</p>
<div class="pcr-math">$$
w=\frac{Wa_L^2a_1}{8D}(C_1-C_2\alpha^2)
$$</div>
<div class="pcr-math">$$
M_r=M_\phi=\frac14Wa_1(1+\nu)C_2
$$</div>
<p>Donde:</p>
<div class="pcr-math">$$
C_1=\frac{3+\nu}{1+\nu}(1-\beta^2)+2\beta^2\ln\beta
$$</div>
<div class="pcr-math">$$
C_2=\frac{1-\nu}{1+\nu}(1-\beta^2)+2\ln\beta,\qquad Q_r=0
$$</div>
<p>Si $\alpha\geq\beta$:</p>
<div class="pcr-math">$$
w=\frac{Wa_L^2a_1}{8D(1+\nu)}(C_3-C_3\alpha^2+2\beta^2\ln\alpha+2\alpha^2\ln\alpha)
$$</div>
<div class="pcr-math">$$
C_3=\frac{3+\nu}{1+\nu}-\frac{1-\nu}{1+\nu}\beta^2
$$</div>
<div class="pcr-math">$$
M_r=\frac{Wa_1}{4\alpha^2}[(1-\nu)(1-\alpha^2)\beta^2-2(1+\nu)\alpha^2\ln\alpha]
$$</div>
<div class="pcr-math">$$
M_\phi=\frac{Wa_1}{4\alpha^2}[2(1-\nu)\alpha^2-(1-\nu)(1+\alpha^2)\beta^2-2(1+\nu)\alpha^2\ln\alpha]
$$</div>
<div class="pcr-math">$$
Q_r=-\frac{\beta}{\alpha}W
$$</div>
</div></section>
<section role="tabpanel" id="pcc183-panel7" aria-labelledby="pcc183-tab7" aria-hidden="true" class="pcr-panel" data-case-panel="6"><div class="pcr-panel-heading">Caso 7. Borde simplemente apoyado; momento aplicado en la circunferencia exterior</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.024cm,y=-0.024cm,>=latex,line cap=round,line join=round]
  % Tabla 18-3, Figura 7: momento distribuido en el borde exterior.
  \path[use as bounding box] (58,18) rectangle (442,217);
  \tikzset{
    contorno/.style={draw=black,line width=1.95pt},
    interior/.style={draw=black,line width=1.35pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    dimension/.style={draw=black,line width=1.45pt,<->},
    auxiliar/.style={draw=black,line width=1.25pt},
    apoyo/.style={draw=black,line width=1.55pt}
  }

  % Contorno circular en proyeccion y diametro visible.
  \draw[interior] (250,112) ellipse[x radius=158,y radius=52];
  \draw[contorno] (92,112) -- (408,112);

  % Apoyos simples, alineados con los extremos de la placa.
  \draw[apoyo] (92,112) -- (84,127) -- (100,127) -- cycle;
  \draw[apoyo] (408,112) -- (400,127) -- (416,127) -- cycle;
  \draw[auxiliar] (77,127) -- (107,127);
  \draw[auxiliar] (393,127) -- (423,127);

  % Momentos de borde: flechas curvas simetricas hacia el interior.
  \draw[carga] (87,129) .. controls (64,125) and (61,86) .. (84,87)
    .. controls (98,85) and (108,93) .. (119,104);
  \draw[carga] (413,129) .. controls (436,125) and (439,86) .. (416,87)
    .. controls (402,85) and (392,93) .. (381,104);
  \node[font=\Large,inner sep=1pt] at (79,61) {$C$};
  \node[font=\Large,inner sep=1pt] at (421,61) {$C$};

  % Diametro exterior 2a_L.
  \draw[auxiliar] (92,138) -- (92,207);
  \draw[auxiliar] (408,138) -- (408,207);
  \draw[dimension] (92,196) -- (408,196);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,196) {$2a_L$};
\end{tikzpicture}
</script><figcaption>Figura 7: Borde simplemente apoyado; momento aplicado en la circunferencia exterior.</figcaption></figure>
<div class="pcr-panel-body"><p>$C$: momento por unidad de longitud.</p>
<div class="pcr-math">$$
w=\frac{Ca_L^2}{2D(1+\nu)}(1-\alpha^2)
$$</div>
<div class="pcr-math">$$
M_r=M_\phi=C,\qquad Q_r=0
$$</div>
</div></section>
<section role="tabpanel" id="pcc183-panel8" aria-labelledby="pcc183-tab8" aria-hidden="true" class="pcr-panel" data-case-panel="7"><div class="pcr-panel-heading">Caso 8. Borde simplemente apoyado; momento aplicado sobre una circunferencia interior</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.024cm,y=-0.024cm,>=latex,line cap=round,line join=round]
  % Tabla 18-3, Figura 8: momento distribuido en una circunferencia interior.
  \path[use as bounding box] (65,39) rectangle (435,239);
  \tikzset{
    contorno/.style={draw=black,line width=1.95pt},
    interior/.style={draw=black,line width=1.35pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    dimension/.style={draw=black,line width=1.45pt,<->},
    auxiliar/.style={draw=black,line width=1.25pt},
    apoyo/.style={draw=black,line width=1.55pt}
  }

  % Contorno de la placa y circunferencia interior de aplicacion del momento.
  \draw[interior] (250,112) ellipse[x radius=158,y radius=52];
  \draw[interior] (250,112) ellipse[x radius=74,y radius=24.35];
  \draw[contorno] (92,112) -- (408,112);

  % Apoyos simples en los extremos del diametro exterior.
  \draw[apoyo] (92,112) -- (84,127) -- (100,127) -- cycle;
  \draw[apoyo] (408,112) -- (400,127) -- (416,127) -- cycle;
  \draw[auxiliar] (77,127) -- (107,127);
  \draw[auxiliar] (393,127) -- (423,127);

  % Momentos simetricos sobre la circunferencia interior.
  \draw[carga] (184,77) .. controls (216,82) and (217,109) .. (194,130)
    .. controls (184,139) and (165,133) .. (153,119);
  \draw[carga] (316,77) .. controls (284,82) and (283,109) .. (306,130)
    .. controls (316,139) and (335,133) .. (347,119);
  \node[font=\Large,inner sep=1pt] at (150,87) {$C$};
  \node[font=\Large,inner sep=1pt] at (350,87) {$C$};

  % Diametro interior 2a_1, alineado con la circunferencia de carga.
  \draw[auxiliar] (176,112) -- (176,181);
  \draw[auxiliar] (324,112) -- (324,181);
  \draw[dimension] (176,151) -- (324,151);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,151) {$2a_1$};

  % Diametro total 2a_L.
  \draw[auxiliar] (92,138) -- (92,221);
  \draw[auxiliar] (408,138) -- (408,221);
  \draw[dimension] (92,210) -- (408,210);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,210) {$2a_L$};
\end{tikzpicture}
</script><figcaption>Figura 8: Borde simplemente apoyado; momento aplicado sobre una circunferencia interior.</figcaption></figure>
<div class="pcr-panel-body"><p>Si $\alpha\leq\beta$:</p>
<div class="pcr-math">$$
w=\frac{Ca_L^2}{4D}\left[2\left(\frac1{1+\nu}-\ln\beta\right)\beta^2-\left(1+\frac{1-\nu}{1+\nu}\beta^2\right)\alpha^2\right]
$$</div>
<div class="pcr-math">$$
M_r=M_\phi=\frac C2[1+\nu+(1-\nu)\beta^2],\qquad Q_r=0
$$</div>
<p>Si $\alpha\geq\beta$:</p>
<div class="pcr-math">$$
w=\frac{Ca_L^2}{D}\beta^2\left[\frac{1-\nu}{1+\nu}(1-\alpha^2)-2\ln\alpha\right]
$$</div>
<div class="pcr-math">$$
M_r=-M_\phi=\frac C2(1-\nu)(1-\alpha^2)\frac{\beta^2}{\alpha^2},\qquad Q_r=0
$$</div>
</div></section>
<section role="tabpanel" id="pcc183-panel9" aria-labelledby="pcc183-tab9" aria-hidden="true" class="pcr-panel" data-case-panel="8"><div class="pcr-panel-heading">Caso 9. Borde empotrado; carga uniforme</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.024cm,y=-0.024cm,>=latex,line cap=round,line join=round]
  % Tabla 18-3, Figura 9: placa circular empotrada con carga uniforme.
  \path[use as bounding box] (65,12) rectangle (435,213);
  \tikzset{
    contorno/.style={draw=black,line width=1.95pt},
    interior/.style={draw=black,line width=1.35pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    dimension/.style={draw=black,line width=1.45pt,<->},
    auxiliar/.style={draw=black,line width=1.25pt},
    apoyo/.style={draw=black,line width=1.55pt}
  }

  % Contorno circular proyectado y diametro visible.
  \draw[interior] (250,112) ellipse[x radius=158,y radius=52];
  \draw[contorno] (92,112) -- (408,112);

  % Bordes empotrados, exactamente en los extremos de la placa.
  \draw[apoyo] (92,45) -- (92,131);
  \draw[apoyo] (408,45) -- (408,131);
  \foreach \y in {45,57,69,81,93,105,117} {
    \draw[auxiliar] (75,\y) -- (92,{\y+12});
    \draw[auxiliar] (408,\y) -- (425,{\y+12});
  }

  % Carga uniforme recta, limitada al diametro exterior.
  \draw[auxiliar] (92,54) -- (408,54);
  \foreach \x in {145,197.5,250,302.5,355} {
    \draw[carga] (\x,54) -- (\x,112);
  }
  \node[font=\Large,inner sep=1pt] at (375,30) {$p_1$};

  % Cota del diametro exterior.
  \draw[auxiliar] (92,148) -- (92,200);
  \draw[auxiliar] (408,148) -- (408,200);
  \draw[dimension] (92,188) -- (408,188);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,188) {$2a_L$};
\end{tikzpicture}
</script><figcaption>Figura 9: Borde empotrado; carga uniforme.</figcaption></figure>
<div class="pcr-panel-body"><div class="pcr-math">$$
w=\frac{p_1a_L^4}{64D}(1-\alpha^2)^2
$$</div>
<div class="pcr-math">$$
M_r=\frac{p_1a_L^2}{16}[1+\nu-(3+\nu)\alpha^2]
$$</div>
<div class="pcr-math">$$
M_\phi=\frac{p_1a_L^2}{16}[1+\nu-(1+3\nu)\alpha^2]
$$</div>
<div class="pcr-math">$$
Q_r=-\frac12p_1a_L\alpha
$$</div>
</div></section>
<section role="tabpanel" id="pcc183-panel10" aria-labelledby="pcc183-tab10" aria-hidden="true" class="pcr-panel" data-case-panel="9"><div class="pcr-panel-heading">Caso 10. Borde empotrado; carga radial linealmente variable</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.024cm,y=-0.024cm,>=latex,line cap=round,line join=round]
  % Tabla 18-3, Figura 10: placa circular empotrada con carga radial linealmente variable.
  \path[use as bounding box] (65,5) rectangle (460,213);
  \tikzset{
    contorno/.style={draw=black,line width=1.95pt},
    interior/.style={draw=black,line width=1.35pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    dimension/.style={draw=black,line width=1.45pt,<->},
    auxiliar/.style={draw=black,line width=1.25pt},
    apoyo/.style={draw=black,line width=1.55pt}
  }

  % Contorno circular proyectado y diametro visible.
  \draw[interior] (250,112) ellipse[x radius=158,y radius=52];
  \draw[contorno] (92,112) -- (408,112);

  % Empotramientos en ambos extremos del diametro.
  \draw[apoyo] (92,68) -- (92,151);
  \draw[apoyo] (408,68) -- (408,151);
  \foreach \y in {68,80,92,104,116,128,140} {
    \draw[auxiliar] (75,\y) -- (92,{\y+10});
    \draw[auxiliar] (408,{\y+10}) -- (425,\y);
  }

  % Perfil triangular de la carga, maxima en el centro y nula en el borde.
  \draw[contorno] (92,112) -- (250,60) -- (408,112);
  \foreach \x in {184,217,250,283,316} {
    \draw[carga] (\x,{60+52*abs(\x-250)/158}) -- (\x,112);
  }
  \foreach \x in {125,150,350,375} {
    \draw[auxiliar] (\x,{60+52*abs(\x-250)/158}) -- (\x,112);
  }

  % Rotulos de carga maxima y variacion radial.
  \node[font=\Large,inner sep=1pt] at (250,39) {$p$};
  \draw[auxiliar] (310,{60+52*60/158}) -- (344,36);
  \node[font=\Large,anchor=west,inner sep=1pt] at (326,19) {$p(1-\alpha)$};

  % Radio exterior a_L, entre el centro y el borde derecho.
  \draw[auxiliar] (250,112) -- (250,145);
  \draw[dimension] (250,138) -- (408,138);
  \node[font=\Large,fill=white,inner sep=2pt] at (329,138) {$a_L$};

  % Diametro exterior 2a_L.
  \draw[auxiliar] (92,161) -- (92,200);
  \draw[auxiliar] (408,161) -- (408,200);
  \draw[dimension] (92,188) -- (408,188);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,188) {$2a_L$};
\end{tikzpicture}
</script><figcaption>Figura 10: Borde empotrado; carga radial linealmente variable.</figcaption></figure>
<div class="pcr-panel-body"><div class="pcr-math">$$
w=\frac{pa_L^4}{14400D}(129-290\alpha^2+225\alpha^4-64\alpha^5)
$$</div>
<div class="pcr-math">$$
(M_r)_{\alpha=0}=(M_\phi)_{\alpha=0}=\frac{29pa_L^2}{720}(1+\nu)
$$</div>
<div class="pcr-math">$$
(Q_r)_{\alpha=1}=-\frac16pa_L
$$</div>
<div class="pcr-math">$$
(M_r)_{\alpha=1}=(M_\phi)_{\alpha=1}=-\frac{7pa_L^2}{120}
$$</div>
</div></section>
<section role="tabpanel" id="pcc183-panel11" aria-labelledby="pcc183-tab11" aria-hidden="true" class="pcr-panel" data-case-panel="10"><div class="pcr-panel-heading">Caso 11. Borde empotrado; carga radial parabólica</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.024cm,y=-0.024cm,>=latex,line cap=round,line join=round]
  % Tabla 18-3, Figura 11: placa circular empotrada con carga radial parabolica.
  \path[use as bounding box] (30,0) rectangle (440,205);
  \tikzset{
    contorno/.style={draw=black,line width=1.95pt},
    interior/.style={draw=black,line width=1.35pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    dimension/.style={draw=black,line width=1.45pt,<->},
    auxiliar/.style={draw=black,line width=1.25pt},
    apoyo/.style={draw=black,line width=1.55pt}
  }

  % Contorno circular proyectado y diametro visible.
  \draw[interior] (250,112) ellipse[x radius=158,y radius=52];
  \draw[contorno] (92,112) -- (408,112);

  % Empotramientos en los extremos del diametro.
  \draw[apoyo] (92,68) -- (92,151);
  \draw[apoyo] (408,68) -- (408,151);
  \foreach \y in {68,80,92,104,116,128,140} {
    \draw[auxiliar] (75,\y) -- (92,{\y+10});
    \draw[auxiliar] (408,{\y+10}) -- (425,\y);
  }

  % Perfil parabolico: maximo p en el centro y nulo en los bordes.
  \draw[contorno] (92,112) .. controls (197.333,2.667) and (302.667,2.667) .. (408,112);
  \draw[carga] (122,83.817) -- (122,112);
  \draw[carga] (154,60.272) -- (154,112);
  \draw[carga] (186,43.454) -- (186,112);
  \draw[carga] (218,33.364) -- (218,112);
  \draw[carga] (250,30.000) -- (250,112);
  \draw[carga] (282,33.364) -- (282,112);
  \draw[carga] (314,43.454) -- (314,112);
  \draw[carga] (346,60.272) -- (346,112);
  \draw[carga] (378,83.817) -- (378,112);

  % Rotulos de la carga y linea indicadora.
  \node[font=\Large,inner sep=1pt] at (250,13) {$p$};
  \node[font=\Large,inner sep=1pt] at (90,24) {$p(1-\alpha^2)$};
  \draw[auxiliar] (111,37) -- (141,69.064);

  % Cota del diametro exterior.
  \draw[auxiliar] (92,161) -- (92,198);
  \draw[auxiliar] (408,161) -- (408,198);
  \draw[dimension] (92,186) -- (408,186);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,186) {$2a_L$};
\end{tikzpicture}
</script><figcaption>Figura 11: Borde empotrado; carga radial parabólica.</figcaption></figure>
<div class="pcr-panel-body"><div class="pcr-math">$$
w=\frac{pa_L^4}{576D}(7-15\alpha^2+9\alpha^4-\alpha^6)
$$</div>
<div class="pcr-math">$$
M_r=\frac{pa_L^2}{96}[5(1+\nu)-6(3+\nu)\alpha^2+(5+\nu)\alpha^4]
$$</div>
<div class="pcr-math">$$
M_\phi=\frac{pa_L^2}{96}[5(1+\nu)-6(1+3\nu)\alpha^2+(1+5\nu)\alpha^4]
$$</div>
<div class="pcr-math">$$
Q_r=-\frac14pa_L(2\alpha-\alpha^3)
$$</div>
</div></section>
<section role="tabpanel" id="pcc183-panel12" aria-labelledby="pcc183-tab12" aria-hidden="true" class="pcr-panel" data-case-panel="11"><div class="pcr-panel-heading">Caso 12. Borde empotrado; carga uniforme sobre un círculo central</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.024cm,y=-0.024cm,>=latex,line cap=round,line join=round]
  % Tabla 18-3, Figura 12: placa circular empotrada con carga uniforme central.
  \path[use as bounding box] (30,0) rectangle (440,205);
  \tikzset{
    contorno/.style={draw=black,line width=1.95pt},
    interior/.style={draw=black,line width=1.35pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    dimension/.style={draw=black,line width=1.45pt,<->},
    auxiliar/.style={draw=black,line width=1.25pt},
    apoyo/.style={draw=black,line width=1.55pt}
  }

  % Contorno exterior y limite circular de la region cargada.
  \draw[interior] (250,112) ellipse[x radius=158,y radius=52];
  \draw[interior] (250,112) ellipse[x radius=82,y radius=27];
  \draw[contorno] (92,112) -- (408,112);

  % Empotramientos alineados con los extremos de la placa.
  \draw[apoyo] (92,68) -- (92,151);
  \draw[apoyo] (408,68) -- (408,151);
  \foreach \y in {68,80,92,104,116,128,140} {
    \draw[auxiliar] (75,\y) -- (92,{\y+10});
    \draw[auxiliar] (408,{\y+10}) -- (425,\y);
  }

  % Carga uniforme limitada al circulo central de radio a_1.
  \draw[auxiliar] (168,73) -- (332,73);
  \foreach \x in {168,209,250,291,332} {
    \draw[carga] (\x,73) -- (\x,112);
  }
  \node[font=\Large,anchor=west,inner sep=1pt] at (344,55) {$p_1$};

  % Diametro de la region cargada.
  \draw[auxiliar] (168,73) -- (168,26);
  \draw[auxiliar] (332,73) -- (332,26);
  \draw[dimension] (168,35) -- (332,35);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,35) {$2a_1$};

  % Diametro exterior de la placa.
  \draw[auxiliar] (92,161) -- (92,198);
  \draw[auxiliar] (408,161) -- (408,198);
  \draw[dimension] (92,186) -- (408,186);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,186) {$2a_L$};
\end{tikzpicture}
</script><figcaption>Figura 12: Borde empotrado; carga uniforme sobre un círculo central.</figcaption></figure>
<div class="pcr-panel-body"><p>Si $\alpha\leq\beta$:</p>
<div class="pcr-math">$$
w=\frac{p_1a_L^4}{64D}[C_1+2C_2(1-\alpha^2)+\alpha^4]
$$</div>
<p>Donde:</p>
<div class="pcr-math">$$
C_1=4\beta^2-5\beta^4+8\beta^2\ln\beta+4\beta^4\ln\beta
$$</div>
<div class="pcr-math">$$
C_2=\beta^2(\beta^2-4\ln\beta)
$$</div>
<div class="pcr-math">$$
M_r=\frac{p_1a_L^2}{16}[(1+\nu)(\beta^4-4\beta^2\ln\beta)-(3+\nu)\alpha^2]
$$</div>
<div class="pcr-math">$$
M_\phi=\frac{p_1a_L^2}{16}[(1+\nu)(\beta^4-4\beta^2\ln\beta)-(1+3\nu)\alpha^2]
$$</div>
<div class="pcr-math">$$
Q_r=-\frac{p_1a_1}{2}\frac{\alpha}{\beta}
$$</div>
<p>Si $\alpha\geq\beta$:</p>
<div class="pcr-math">$$
w=\frac{p_1a_L^2a_1^2}{32D}[2-2\alpha^2+\beta^2(1-\alpha^2+2\ln\alpha)+4\alpha^2\ln\alpha]
$$</div>
<div class="pcr-math">$$
(M_r)_{\alpha=1}=-\frac18p_1a_1^2(2-\beta^2)
$$</div>
<div class="pcr-math">$$
(M_\phi)_{\alpha=1}=\nu(M_r)_{\alpha=1},\qquad Q_r=-\frac{p_1a_1}{2}\frac{\beta}{\alpha}
$$</div>
</div></section>
<section role="tabpanel" id="pcc183-panel13" aria-labelledby="pcc183-tab13" aria-hidden="true" class="pcr-panel" data-case-panel="12"><div class="pcr-panel-heading">Caso 13. Borde empotrado; fuerza aplicada sobre una circunferencia</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.024cm,y=-0.024cm,>=latex,line cap=round,line join=round]
  % Tabla 18-3, Figura 13: fuerza aplicada sobre una circunferencia de una placa empotrada.
  \path[use as bounding box] (65,12) rectangle (435,215);
  \tikzset{
    contorno/.style={draw=black,line width=1.95pt},
    interior/.style={draw=black,line width=1.35pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    dimension/.style={draw=black,line width=1.45pt,<->},
    auxiliar/.style={draw=black,line width=1.25pt},
    apoyo/.style={draw=black,line width=1.55pt}
  }

  % Contorno exterior y circunferencia de aplicacion de la carga.
  \draw[interior] (250,112) ellipse[x radius=158,y radius=52];
  \draw[interior] (250,112) ellipse[x radius=82,y radius=27];
  \draw[contorno] (92,112) -- (408,112);

  % Empotramientos en los extremos del diametro exterior.
  \draw[apoyo] (92,68) -- (92,151);
  \draw[apoyo] (408,68) -- (408,151);
  \foreach \y in {68,80,92,104,116,128,140} {
    \draw[auxiliar] (75,\y) -- (92,{\y+10});
    \draw[auxiliar] (408,{\y+10}) -- (425,\y);
  }

  % Fuerzas por unidad de longitud sobre la circunferencia interior.
  \draw[carga] (168,58) -- (168,112);
  \draw[carga] (332,58) -- (332,112);
  \node[font=\Large,anchor=east,inner sep=2pt] at (161,43) {$W$};
  \node[font=\Large,anchor=west,inner sep=2pt] at (339,43) {$W$};

  % Diametro de la circunferencia de aplicacion de la carga.
  \draw[auxiliar] (168,18) -- (168,46);
  \draw[auxiliar] (332,18) -- (332,46);
  \draw[dimension] (168,28) -- (332,28);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,28) {$2a_1$};

  % Diametro exterior de la placa.
  \draw[auxiliar] (92,161) -- (92,205);
  \draw[auxiliar] (408,161) -- (408,205);
  \draw[dimension] (92,192) -- (408,192);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,192) {$2a_L$};
\end{tikzpicture}
</script><figcaption>Figura 13: Borde empotrado; fuerza aplicada sobre una circunferencia.</figcaption></figure>
<div class="pcr-panel-body"><p>Si $\alpha\leq\beta$:</p>
<div class="pcr-math">$$
w=\frac{Wa_L^2a_1}{8D}(C_1-C_2\alpha^2)
$$</div>
<div class="pcr-math">$$
M_r=M_\phi=\frac14Wa_1(1+\nu)C_2,\qquad Q_r=0
$$</div>
<p>Donde:</p>
<div class="pcr-math">$$
C_1=1-\beta^2+2\beta^2\ln\beta
$$</div>
<div class="pcr-math">$$
C_2=\beta^2-1-2\ln\beta
$$</div>
<p>Si $\alpha\geq\beta$:</p>
<div class="pcr-math">$$
w=\frac{Wa_L^2a_1}{8D}[(1+\beta^2)(1-\alpha^2)+2\beta\ln\alpha+2\alpha^2\ln\alpha]
$$</div>
<div class="pcr-math">$$
(M_r)_{\alpha=1}=-\frac12W(1-\beta^2),\qquad (M_\phi)_{\alpha=1}=\nu(M_r)_{\alpha=1}
$$</div>
<div class="pcr-math">$$
Q_r=-\frac{W_T\beta}{\alpha}
$$</div>
</div></section>
<section role="tabpanel" id="pcc183-panel14" aria-labelledby="pcc183-tab14" aria-hidden="true" class="pcr-panel" data-case-panel="13"><div class="pcr-panel-heading">Caso 14. Borde empotrado; momento aplicado sobre una circunferencia</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.024cm,y=-0.024cm,>=latex,line cap=round,line join=round]
  % Tabla 18-3, Figura 14: momento aplicado sobre una circunferencia de una placa empotrada.
  \path[use as bounding box] (65,52) rectangle (435,219);
  \tikzset{
    contorno/.style={draw=black,line width=1.95pt},
    interior/.style={draw=black,line width=1.35pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    dimension/.style={draw=black,line width=1.45pt,<->},
    auxiliar/.style={draw=black,line width=1.25pt},
    apoyo/.style={draw=black,line width=1.55pt}
  }

  % Contornos concentricos de la placa y de la circunferencia cargada.
  \draw[interior] (250,112) ellipse[x radius=158,y radius=52];
  \draw[interior] (250,112) ellipse[x radius=82,y radius=27];
  \draw[contorno] (92,112) -- (408,112);

  % Empotramientos alineados con el diametro exterior.
  \draw[apoyo] (92,68) -- (92,151);
  \draw[apoyo] (408,68) -- (408,151);
  \foreach \y in {68,80,92,104,116,128,140} {
    \draw[auxiliar] (75,\y) -- (92,{\y+10});
    \draw[auxiliar] (408,{\y+10}) -- (425,\y);
  }

  % Momentos simetricos sobre la circunferencia interior.
  \draw[carga] (176,77) .. controls (208,82) and (209,109) .. (186,130)
    .. controls (176,139) and (157,133) .. (145,119);
  \draw[carga] (324,77) .. controls (292,82) and (291,109) .. (314,130)
    .. controls (324,139) and (343,133) .. (355,119);
  \node[font=\Large,inner sep=1pt] at (151,85) {$C$};
  \node[font=\Large,inner sep=1pt] at (349,85) {$C$};

  % Diametro interior de la circunferencia de aplicacion del momento.
  \draw[auxiliar] (168,112) -- (168,177);
  \draw[auxiliar] (332,112) -- (332,177);
  \draw[dimension] (168,153) -- (332,153);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,153) {$2a_1$};

  % Diametro exterior de la placa.
  \draw[auxiliar] (92,161) -- (92,215);
  \draw[auxiliar] (408,161) -- (408,215);
  \draw[dimension] (92,202) -- (408,202);
  \node[font=\Large,fill=white,inner sep=2pt] at (250,202) {$2a_L$};
\end{tikzpicture}
</script><figcaption>Figura 14: Borde empotrado; momento aplicado sobre una circunferencia.</figcaption></figure>
<div class="pcr-panel-body"><p>Si $\alpha\leq\beta$:</p>
<div class="pcr-math">$$
w=-\frac{Ca_L^2}{4D}[2\beta^2\ln\beta+(1-\beta^2)\alpha^2]
$$</div>
<div class="pcr-math">$$
M_r=M_\phi=\frac C2(1+\nu)(1-\beta^2)
$$</div>
<p>Si $\alpha\geq\beta$:</p>
<div class="pcr-math">$$
w=-\frac{Ca_L^2}{4D}\beta^2(1-\alpha^2+2\ln\alpha)
$$</div>
<div class="pcr-math">$$
(M_r)_{\alpha=1}=-C\beta^2,\qquad (M_\phi)_{\alpha=1}=-\nu C\beta^2
$$</div>
</div></section>
</div>
<div class="pcr-controls"><button type="button" class="pcr-arrow" data-placas-step="-1" disabled aria-label="Ir al caso anterior"><span aria-hidden="true">←</span> Anterior</button><span class="pcr-position" aria-live="polite" aria-atomic="true">1 de 14</span><button type="button" class="pcr-arrow" data-placas-step="1" aria-label="Ir al caso siguiente">Siguiente <span aria-hidden="true">→</span></button></div></div>

## 4. Tabla 18-4. Parte A. Placas circulares con carga arbitraria: expresiones generales de respuesta

La parte A de la Tabla 18-4 contiene las expresiones generales de respuesta (páginas 1018–1019). Las partes B y C mencionadas en la fuente no están incluidas en el PDF proporcionado.

### 4.1. Notación

- $a_0$: radio del agujero central.
- $w$: deflexión; $\theta$: pendiente.
- $V=V_r$: fuerza cortante; $M=M_r$: momento flector.
- $w_0,\theta_0,V_0,M_0$: parámetros iniciales de las respuestas correspondientes.
- $F_w,F_\theta,F_V,F_M$: funciones de carga definidas en la parte B.
- $p,p_1,p_2$: carga distribuida ($F/L^2$).
- $r$: coordenada radial.
- $R$: reacción en el apoyo central, definida en la parte C.
- $C_1$: constante de integración definida en la parte C.
- $\nu,E,h$: coeficiente de Poisson, módulo de elasticidad y espesor.

$$D=\frac{Eh^3}{12(1-\nu^2)}.$$

### 4.2. Expresiones de respuesta

<div class="pcr-widget" data-placas-carousel aria-label="Tabla 18-4">
<div class="pcr-widget-top"><span class="pcr-kicker">TABLA 18-4</span><span class="pcr-widget-help">Selecciona un caso o utiliza las flechas</span></div>
<div class="pcr-tabs" role="tablist" aria-label="Casos de la Tabla 18-4">
<button type="button" role="tab" id="pcc184-tab1" aria-controls="pcc184-panel1" aria-selected="true" tabindex="0" class="pcr-tab is-active" data-case="0" title="Placa sin agujero central">Caso 1</button>
<button type="button" role="tab" id="pcc184-tab2" aria-controls="pcc184-panel2" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="1" title="Placa con apoyo rígido en el centro">Caso 2</button>
<button type="button" role="tab" id="pcc184-tab3" aria-controls="pcc184-panel3" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="2" title="Placa con agujero central">Caso 3</button>
</div>
<div class="pcr-viewport">
<section role="tabpanel" id="pcc184-panel1" aria-labelledby="pcc184-tab1" aria-hidden="false" class="pcr-panel is-active" data-case-panel="0"><div class="pcr-panel-heading">Caso 1. Placa sin agujero central</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.022cm,y=-0.022cm,>=latex,line cap=round,line join=round]
  % Tabla 18-4, Figura 15: redibujo vectorial del esquema mejorado.
  \path[use as bounding box] (8,8) rectangle (496,242);
  \tikzset{
    contorno/.style={draw=black,line width=1.85pt},
    referencia/.style={draw=black,line width=1.20pt,dash pattern=on 6pt off 2.5pt on 0.8pt off 2.5pt},
    carga/.style={draw=black,line width=1.65pt,->},
    momento/.style={draw=black,line width=1.85pt,->},
    auxiliar/.style={draw=black,line width=1.15pt},
    giro/.style={draw=black,line width=1.25pt,->}
  }

  % Plano de referencia horizontal.
  \draw[referencia] (16,17) -- (454,17);

  % Seccion deformada: dos caras curvas y extremos rectos.
  \draw[contorno] (86,133)
    .. controls (169,158) and (257,169) .. (349,136)
    -- (358,164)
    .. controls (266,207) and (164,196) .. (71,164)
    -- cycle;

  % Momento y cortante iniciales.
  \draw[momento] (145,219) .. controls (123,187) and (124,138) .. (169,114);
  \node[font=\Large,inner sep=1pt] at (109,87) {$M_0$};
  \draw[carga] (183,219) -- (183,109);
  \node[font=\Large,inner sep=1pt] at (174,72) {$V_0$};

  % Desplazamiento inicial, con interrupcion para el rotulo.
  \draw[auxiliar] (219,17) -- (219,75);
  \draw[carga] (219,109) -- (219,177);
  \node[font=\Large,inner sep=1pt] at (227,93) {$w_0$};

  % Referencias y flechas para la rotacion inicial.
  \draw[auxiliar] (210,177) -- (315,177);
  \draw[auxiliar] (219,177) -- (316,152);
  \draw[giro] (256,114) .. controls (267,128) and (274,144) .. (277,161);
  \draw[giro] (261,231) .. controls (273,216) and (282,195) .. (280,179);
  \node[font=\Large,inner sep=1pt] at (283,108) {$\theta_0$};

  % Desplazamiento y cortante en la seccion radial considerada.
  \draw[auxiliar] (364,17) -- (364,64);
  \draw[carga] (364,93) -- (364,151);
  \node[font=\Large,inner sep=1pt] at (364,79) {$w$};
  \draw[carga] (381,96) -- (381,193);
  \node[font=\Large,inner sep=1pt] at (357,208) {$V$};

  % Tangente, horizontal y momento en la seccion radial.
  \draw[auxiliar] (354,151) -- (472,151);
  \draw[auxiliar] (354,151) -- (469,95);
  \draw[momento] (422,194) .. controls (440,157) and (431,117) .. (397,95);
  \node[font=\Large,inner sep=1pt] at (426,67) {$M$};
  \draw[giro] (454,149) .. controls (459,135) and (455,119) .. (445,107);
  \node[font=\Large,inner sep=1pt] at (480,122) {$\theta$};
\end{tikzpicture}
</script><figcaption>Figura 15: Placa sin agujero central.</figcaption></figure>
<div class="pcr-panel-body"><div class="pcr-math">$$
w=w_0-M_0\frac{r^2}{2D(1+\nu)}+F_w
$$</div>
<div class="pcr-math">$$
\theta=M_0\frac{r}{D(1+\nu)}+F_\theta
$$</div>
<div class="pcr-math">$$
V=F_V,\qquad M=M_0+F_M
$$</div>
</div></section>
<section role="tabpanel" id="pcc184-panel2" aria-labelledby="pcc184-tab2" aria-hidden="true" class="pcr-panel" data-case-panel="1"><div class="pcr-panel-heading">Caso 2. Placa con apoyo rígido en el centro</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.022cm,y=-0.022cm,>=latex,line cap=round,line join=round]
  % Tabla 18-4, Figura 16: placa con apoyo rigido en el centro.
  \path[use as bounding box] (8,8) rectangle (512,305);
  \tikzset{
    contorno/.style={draw=black,line width=1.85pt},
    referencia/.style={draw=black,line width=1.20pt,dash pattern=on 6pt off 2.5pt on 0.8pt off 2.5pt},
    carga/.style={draw=black,line width=1.65pt,->},
    momento/.style={draw=black,line width=1.85pt,->},
    auxiliar/.style={draw=black,line width=1.15pt},
    apoyo/.style={draw=black,line width=1.45pt}
  }

  % Plano de referencia horizontal.
  \draw[referencia] (16,18) -- (508,18);

  % Seccion deformada de la placa.
  \draw[contorno] (65,102)
    .. controls (135,125) and (220,136) .. (304,104)
    -- (313,132)
    .. controls (230,165) and (132,168) .. (53,130)
    -- cycle;

  % Apoyo rigido central y rayado de la base.
  \draw[apoyo] (176,156) -- (162,178) -- (190,178) -- cycle;
  \draw[apoyo] (144,178) -- (205,178);
  \foreach \x in {150,164,178,192,205} {
    \draw[auxiliar] (\x,178) -- ({\x-13},196);
  }

  % Reaccion vertical del apoyo.
  \draw[carga] (176,267) -- (176,210);
  \node[font=\Large,inner sep=1pt] at (176,284) {$R$};

  % Desplazamiento w desde el plano de referencia.
  \draw[auxiliar] (232,18) -- (232,58);
  \draw[carga] (232,89) -- (232,132);
  \node[font=\Large,inner sep=1pt] at (232,74) {$w$};

  % Tangente y horizontal para la rotacion theta.
  \draw[auxiliar] (222,132) -- (383,132);
  \draw[auxiliar] (222,132) -- (368,97);
  \draw[auxiliar] (337,132) .. controls (343,123) and (342,113) .. (336,105);
  \node[font=\Large,inner sep=1pt] at (367,116) {$\theta$};

  % Cortante y momento en la seccion radial.
  \draw[carga] (265,84) -- (265,180);
  \node[font=\Large,inner sep=1pt] at (232,181) {$V$};
  \draw[momento] (285,165) .. controls (309,119) and (293,86) .. (264,67);
  \node[font=\Large,inner sep=1pt] at (278,44) {$M$};
\end{tikzpicture}
</script><figcaption>Figura 16: Placa con apoyo rígido en el centro.</figcaption></figure>
<div class="pcr-panel-body"><div class="pcr-math">$$
w=-\frac{R}{8\pi D}r^2(\ln r-1)+C_1\frac{r^2}{4}+F_w
$$</div>
<div class="pcr-math">$$
\theta=\frac{Rr}{4\pi D}\left(\ln r-\frac12\right)-C_1\frac r2+F_\theta
$$</div>
<div class="pcr-math">$$
V=\frac R{2\pi r}+F_V
$$</div>
<div class="pcr-math">$$
M=\frac R{4\pi}\left[(1+\nu)\ln r+\frac{1-\nu}{2}\right]-\frac{C_1D}{2}(1+\nu)+F_M
$$</div>
</div></section>
<section role="tabpanel" id="pcc184-panel3" aria-labelledby="pcc184-tab3" aria-hidden="true" class="pcr-panel" data-case-panel="2"><div class="pcr-panel-heading">Caso 3. Placa con agujero central</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.022cm,y=-0.022cm,>=latex,line cap=round,line join=round]
  % Tabla 18-4, Figura 17: placa con agujero central.
  \path[use as bounding box] (8,8) rectangle (512,285);
  \tikzset{
    contorno/.style={draw=black,line width=1.85pt},
    referencia/.style={draw=black,line width=1.20pt,dash pattern=on 6pt off 2.5pt on 0.8pt off 2.5pt},
    carga/.style={draw=black,line width=1.65pt,->},
    momento/.style={draw=black,line width=1.85pt,->},
    auxiliar/.style={draw=black,line width=1.15pt},
    cota/.style={draw=black,line width=1.45pt,->}
  }

  % Plano de referencia horizontal.
  \draw[referencia] (16,18) -- (505,18);

  % Dos secciones curvas separadas por el agujero de diametro 2a_0.
  \draw[contorno] (108,112)
    .. controls (133,123) and (164,132) .. (194,138)
    -- (194,164)
    .. controls (160,159) and (126,150) .. (95,137)
    -- cycle;
  \draw[contorno] (270,138)
    .. controls (298,133) and (325,124) .. (345,117)
    -- (355,142)
    .. controls (330,154) and (296,163) .. (270,164)
    -- cycle;

  % Desplazamiento inicial w_0.
  \draw[auxiliar] (207,18) -- (207,57);
  \draw[carga] (207,91) -- (207,151);
  \node[font=\Large,inner sep=1pt] at (207,74) {$w_0$};

  % Momento y cortante en el borde interior.
  \draw[momento] (244,185) .. controls (220,158) and (228,113) .. (255,96);
  \node[font=\Large,inner sep=1pt] at (267,66) {$M_0$};
  \draw[carga] (263,182) -- (263,102);
  \node[font=\Large,anchor=north west,inner sep=1pt] at (270,178) {$V_0$};

  % Referencias horizontal y tangente para theta_0.
  \draw[auxiliar] (205,151) -- (270,151);
  \draw[auxiliar] (205,187) -- (270,151);
  \draw[auxiliar] (216,151) .. controls (216,163) and (219,172) .. (223,177);
  \node[font=\Large,inner sep=1pt] at (222,205) {$\theta_0$};

  % Desplazamiento w en la seccion radial.
  \draw[auxiliar] (335,18) -- (335,56);
  \draw[carga] (335,84) -- (335,129);
  \node[font=\Large,inner sep=1pt] at (335,70) {$w$};

  % Cortante, momento y giro de la seccion radial.
  \draw[auxiliar] (335,129) -- (485,129);
  \draw[auxiliar] (335,129) -- (465,73);
  \draw[carga] (365,95) -- (365,182);
  \node[font=\Large,anchor=north west,inner sep=1pt] at (371,180) {$V$};
  \draw[momento] (406,166) .. controls (432,119) and (418,99) .. (386,80);
  \node[font=\Large,inner sep=1pt] at (425,47) {$M$};
  \draw[auxiliar] (445,129) .. controls (446,113) and (444,100) .. (440,84);
  \node[font=\Large,inner sep=1pt] at (474,104) {$\theta$};

  % Diametro del agujero central: flechas exteriores.
  \draw[auxiliar] (194,173) -- (194,265);
  \draw[auxiliar] (270,217) -- (270,265);
  \draw[cota] (161,253) -- (194,253);
  \draw[cota] (303,253) -- (270,253);
  \node[font=\Large,inner sep=1pt] at (232,253) {$2a_0$};
\end{tikzpicture}
</script><figcaption>Figura 17: Placa con agujero central.</figcaption></figure>
<div class="pcr-panel-body"><div class="pcr-math">$$
\begin{aligned}w={}&w_0+\theta_0\left[-\frac12(1+\nu)a_0\ln\frac r{a_0}-(1-\nu)\frac{r^2-a_0^2}{4a_0}\right]\\&+M_0\left(\frac{a_0^2}{2D}\ln\frac r{a_0}-\frac{r^2-a_0^2}{4D}\right)\\&+V_0\frac{a_0}{4D}\left[-(a_0^2+r^2)\ln\frac r{a_0}+(r^2-a_0^2)\right]+F_w\\={}&w_0U_{ww}+\theta_0U_{w\theta}+M_0U_{wM}+V_0U_{wV}+F_w\end{aligned}
$$</div>
<div class="pcr-math">$$
\begin{aligned}\theta={}&\theta_0\left[(1+\nu)\frac{a_0}{2r}+(1+\nu)\frac{r}{2a_0}\right]\\&+\frac{M_0}{2Dr}(r^2-a_0^2)\\&+V_0\left[\frac{a_0r}{2D}\ln\frac r{a_0}-\frac{a_0}{4Dr}(r^2-a_0^2)\right]+F_\theta\\={}&\theta_0U_{\theta\theta}+M_0U_{\theta M}+V_0U_{\theta V}+F_\theta\end{aligned}
$$</div>
<p>$U_{\theta w}=0$.</p>
<div class="pcr-math">$$
V=V_0\frac{a_0}{r}+F_V=V_0U_{VV}+F_V
$$</div>
<p>$U_{Vw}=U_{V\theta}=U_{VM}=0$.</p>
<div class="pcr-math">$$
\begin{aligned}M={}&\theta_0(1-\nu^2)\frac{Da_0}{2}\left(\frac1{a_0^2}-\frac1{r^2}\right)\\&+M_0\left(\frac{1-\nu}{2}\frac{a_0^2}{r^2}+\frac{1+\nu}{2}\right)\\&+V_0\frac{a_0}{2}\left[(1+\nu)\ln\frac r{a_0}+(1-\nu)\frac{r^2-a_0^2}{2r^2}\right]+F_M\\={}&\theta_0U_{M\theta}+V_0U_{MV}+M_0U_{MM}+F_M\end{aligned}
$$</div>
<p>$U_{Mw}=0$. Los $U_{ij}$ son elementos de la matriz de transferencia.</p>
</div></section>
</div>
<div class="pcr-controls"><button type="button" class="pcr-arrow" data-placas-step="-1" disabled aria-label="Ir al caso anterior"><span aria-hidden="true">←</span> Anterior</button><span class="pcr-position" aria-live="polite" aria-atomic="true">1 de 3</span><button type="button" class="pcr-arrow" data-placas-step="1" aria-label="Ir al caso siguiente">Siguiente <span aria-hidden="true">→</span></button></div></div>

Las respuestas utilizan las convenciones de signos de los esquemas (convención 1 del Apéndice II, según la fuente).

## 5. Tabla 18-13. Desplazamientos y esfuerzos para grandes deflexiones de placas circulares bajo carga uniforme

La Tabla 18-13 (páginas 1059–1060) presenta los esfuerzos en la superficie inferior. Para utilizarla, se resuelve primero la relación entre la carga y la deflexión para obtener $w_0$ y luego se calculan las demás respuestas.

### 5.1. Notación

- $E$: módulo de elasticidad.
- $\nu$: coeficiente de Poisson.
- $h$: espesor de la placa.
- $a$: radio de la placa.
- $w_0$: deflexión máxima en el centro.
- $p_1$: carga uniformemente distribuida.

### 5.2. Deflexiones y esfuerzos

<div class="pcr-widget" data-placas-carousel aria-label="Tabla 18-13">
<div class="pcr-widget-top"><span class="pcr-kicker">TABLA 18-13</span><span class="pcr-widget-help">Selecciona un caso o utiliza las flechas</span></div>
<div class="pcr-tabs" role="tablist" aria-label="Casos de la Tabla 18-13">
<button type="button" role="tab" id="pcc1813-tab1" aria-controls="pcc1813-panel1" aria-selected="true" tabindex="0" class="pcr-tab is-active" data-case="0" title="Borde exterior simplemente apoyado con fuerza en el plano">Caso 1</button>
<button type="button" role="tab" id="pcc1813-tab2" aria-controls="pcc1813-panel2" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="1" title="Borde exterior simplemente apoyado sin fuerza en el plano">Caso 2</button>
<button type="button" role="tab" id="pcc1813-tab3" aria-controls="pcc1813-panel3" aria-selected="false" tabindex="-1" class="pcr-tab" data-case="2" title="Borde exterior empotrado con fuerza en el plano">Caso 3</button>
</div>
<div class="pcr-viewport">
<section role="tabpanel" id="pcc1813-panel1" aria-labelledby="pcc1813-tab1" aria-hidden="false" class="pcr-panel is-active" data-case-panel="0"><div class="pcr-panel-heading">Caso 1. Borde exterior simplemente apoyado con fuerza en el plano</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.022cm,y=-0.022cm,>=latex,line cap=round,line join=round]
  % Tabla 18-13, Figura 18: placa circular simplemente apoyada con fuerza en el plano.
  \path[use as bounding box] (34,4) rectangle (466,382);
  \tikzset{
    contorno/.style={draw=black,line width=1.85pt},
    interior/.style={draw=black,line width=1.20pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    auxiliar/.style={draw=black,line width=1.25pt},
    cota/.style={draw=black,line width=1.45pt,->},
    apoyo/.style={draw=black,line width=1.55pt}
  }

  % Vista en planta: contorno circular y borde interior discontinuo.
  \draw[contorno] (250,118) ellipse[x radius=110,y radius=110];
  \draw[interior] (250,118) ellipse[x radius=100,y radius=100];
  \node[font=\Large,anchor=east,inner sep=2pt] at (250,118) {$0$};
  \draw[cota] (250,118) -- (360,118);
  \node[font=\Large,fill=white,inner sep=3pt] at (305,118) {$a$};

  % Vista lateral: carga uniforme sobre todo el diametro.
  \draw[auxiliar] (140,295) -- (360,295);
  \foreach \x in {160,205,250,295,340} {
    \draw[carga] (\x,295) -- (\x,350);
  }
  \node[font=\Large,inner sep=1pt] at (250,269) {$p_1$};
  \draw[auxiliar] (140,295) -- (140,350);
  \draw[auxiliar] (360,295) -- (360,350);
  \draw[contorno] (140,350) -- (360,350);

  % Apoyos simples, con sus vertices en los extremos de la placa.
  \draw[apoyo] (140,350) -- (130,370) -- (150,370) -- cycle;
  \draw[apoyo] (360,350) -- (350,370) -- (370,370) -- cycle;

  % Fuerzas radiales de traccion en el plano de la placa.
  \draw[carga] (140,350) -- (86,350);
  \draw[carga] (360,350) -- (414,350);
  \node[font=\Large,anchor=east,inner sep=2pt] at (82,339) {$P$};
  \node[font=\Large,anchor=west,inner sep=2pt] at (418,339) {$P$};
\end{tikzpicture}
</script><figcaption>Figura 18: Borde exterior simplemente apoyado con fuerza en el plano.</figcaption></figure>
<div class="pcr-panel-body"><p>El desplazamiento radial en el borde exterior es cero.</p>
<p>Relación entre carga y deflexión:</p>
<div class="pcr-math">$$
\frac{p_1a^4}{Eh^4}=\frac{5.333}{1-\nu^2}\frac{w_0}{h}+\frac{2(23-9\nu)}{21(1-\nu)}\left(\frac{w_0}{h}\right)^3
$$</div>
<p>Esfuerzo radial extensional en el centro:</p>
<div class="pcr-math">$$
(\sigma_{re})_0=\frac{Eh^2}{a^2}\frac{5-3\nu}{6(1-\nu)}\left(\frac{w_0}{h}\right)^2
$$</div>
<p>Esfuerzo máximo de flexión en el centro:</p>
<div class="pcr-math">$$
(\sigma_{rb})_0=\frac{Eh^2}{a^2}\frac2{1-\nu}\frac{w_0}{h}
$$</div>
<p>Esfuerzo radial total máximo en el centro:</p>
<div class="pcr-math">$$
\sigma_{r0}=(\sigma_{re})_0+(\sigma_{rb})_0
$$</div>
<p>Esfuerzo radial total máximo en el borde exterior:</p>
<div class="pcr-math">$$
\sigma_{ra}=\frac{Eh^2}{a^2}\left[\frac{1}{3(1-\nu)}\left(\frac{w_0}{h}\right)^2+\frac4{1-\nu^2}\frac{w_0}{h}\right]
$$</div>
<p>Reacción radial de tracción en el plano, por unidad de longitud:</p>
<div class="pcr-math">$$
P=\frac{1}{3(1-\nu)}\frac{Eh^3}{a^2}\left(\frac{w_0}{h}\right)^2
$$</div>
</div></section>
<section role="tabpanel" id="pcc1813-panel2" aria-labelledby="pcc1813-tab2" aria-hidden="true" class="pcr-panel" data-case-panel="1"><div class="pcr-panel-heading">Caso 2. Borde exterior simplemente apoyado sin fuerza en el plano</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.024cm,y=-0.024cm,>=latex,line cap=round,line join=round]
  % Tabla 18-13, Figura 19: placa circular simplemente apoyada sin fuerza en el plano.
  \path[use as bounding box] (65,8) rectangle (435,215);
  \tikzset{
    contorno/.style={draw=black,line width=1.85pt},
    interior/.style={draw=black,line width=1.20pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    auxiliar/.style={draw=black,line width=1.25pt},
    cota/.style={draw=black,line width=1.45pt,->},
    apoyo/.style={draw=black,line width=1.55pt}
  }

  % Contorno circular proyectado y diametro visible.
  \draw[interior] (250,120) ellipse[x radius=158,y radius=46];
  \draw[contorno] (92,120) -- (408,120);

  % Carga uniforme sobre todo el diametro de la placa.
  \draw[auxiliar] (92,48) -- (408,48);
  \draw[auxiliar] (92,48) -- (92,120);
  \draw[auxiliar] (408,48) -- (408,120);
  \foreach \x in {120,185,250,315,380} {
    \draw[carga] (\x,48) -- (\x,120);
  }
  \node[font=\Large,inner sep=1pt] at (250,24) {$p_1$};

  % Apoyos simples en los extremos de la elipse exterior.
  \draw[apoyo] (92,120) -- (82,140) -- (102,140) -- cycle;
  \draw[apoyo] (408,120) -- (398,140) -- (418,140) -- cycle;

  % Cota radial desde el centro hasta el borde exterior.
  \draw[interior] (250,120) -- (250,204);
  \draw[auxiliar] (408,158) -- (408,204);
  \draw[cota] (250,190) -- (408,190);
  \node[font=\Large,fill=white,inner sep=2pt] at (329,190) {$r=a$};
\end{tikzpicture}
</script><figcaption>Figura 19: Borde exterior simplemente apoyado sin fuerza en el plano.</figcaption></figure>
<div class="pcr-panel-body"><p>El desplazamiento radial del borde exterior no está restringido; por tanto, $P=0$.</p>
<p>Relación entre carga y deflexión:</p>
<div class="pcr-math">$$
\frac{p_1a^4}{Eh^4}=\frac{1.016}{1-\nu}\frac{w_0}{h}+0.376\left(\frac{w_0}{h}\right)^3
$$</div>
<p>Esfuerzo radial máximo en el centro:</p>
<div class="pcr-math">$$
\sigma_{r0}=\frac{Eh^2}{a^2}\left[\frac{1.238}{1-\nu^2}\frac{w_0}{h}+0.294\left(\frac{w_0}{h}\right)^2\right]
$$</div>
</div></section>
<section role="tabpanel" id="pcc1813-panel3" aria-labelledby="pcc1813-tab3" aria-hidden="true" class="pcr-panel" data-case-panel="2"><div class="pcr-panel-heading">Caso 3. Borde exterior empotrado con fuerza en el plano</div>
<figure class="pcr-figure"><script type="text/tikz">
\begin{tikzpicture}[x=0.024cm,y=-0.024cm,>=latex,line cap=round,line join=round]
  % Tabla 18-13, Figura 20: placa circular empotrada con carga uniforme.
  \path[use as bounding box] (65,8) rectangle (435,215);
  \tikzset{
    contorno/.style={draw=black,line width=1.85pt},
    interior/.style={draw=black,line width=1.20pt,dash pattern=on 5pt off 4pt},
    carga/.style={draw=black,line width=1.65pt,->},
    auxiliar/.style={draw=black,line width=1.25pt},
    cota/.style={draw=black,line width=1.45pt,<->},
    emp/.style={draw=black,line width=1.55pt}
  }

  % Contorno circular proyectado y diametro visible.
  \draw[interior] (250,120) ellipse[x radius=158,y radius=46];
  \draw[contorno] (92,120) -- (408,120);

  % Carga uniforme sobre todo el diametro de la placa.
  \draw[auxiliar] (92,48) -- (408,48);
  \foreach \x in {92,120,185,250,315,380,408} {
    \draw[carga] (\x,48) -- (\x,120);
  }
  \node[font=\Large,inner sep=1pt] at (250,24) {$p_1$};

  % Empotramientos en los extremos de la elipse exterior.
  \draw[emp] (92,96) -- (92,144);
  \draw[emp] (408,96) -- (408,144);
  \foreach \y in {98,108,118,128,138} {
    \draw[emp] (92,\y) -- (76,{\y-10});
    \draw[emp] (408,\y) -- (424,{\y-10});
  }

  % Cota radial desde el centro hasta el borde exterior.
  \draw[interior] (250,120) -- (250,204);
  \draw[auxiliar] (408,158) -- (408,204);
  \draw[cota] (250,190) -- (408,190);
  \node[font=\Large,fill=white,inner sep=2pt] at (329,190) {$r=a$};
\end{tikzpicture}
</script><figcaption>Figura 20: Borde exterior empotrado con fuerza en el plano.</figcaption></figure>
<div class="pcr-panel-body"><p>El desplazamiento radial en el borde exterior es cero.</p>
<p>Relación entre carga y deflexión:</p>
<div class="pcr-math">$$
\frac{p_1a^4}{Eh^4}=\frac{5.333}{1-\nu^2}\frac{w_0}{h}+0.857\left(\frac{w_0}{h}\right)^3
$$</div>
<p>Esfuerzo radial máximo en el centro:</p>
<div class="pcr-math">$$
\sigma_{r0}=\frac{Eh^2}{a^2}\left[\frac2{1-\nu^2}\frac{w_0}{h}+0.5\left(\frac{w_0}{h}\right)^2\right]
$$</div>
<p>Esfuerzo radial máximo en el borde exterior:</p>
<div class="pcr-math">$$
\sigma_{ra}=\frac{Eh^2}{a^2}\left(\frac4{1-\nu^2}\frac{w_0}{h}\right)
$$</div>
</div></section>
</div>
<div class="pcr-controls"><button type="button" class="pcr-arrow" data-placas-step="-1" disabled aria-label="Ir al caso anterior"><span aria-hidden="true">←</span> Anterior</button><span class="pcr-position" aria-live="polite" aria-atomic="true">1 de 3</span><button type="button" class="pcr-arrow" data-placas-step="1" aria-label="Ir al caso siguiente">Siguiente <span aria-hidden="true">→</span></button></div></div>

**Fuente:** *Tablas de placas circulares*, PDF proporcionado: tablas 18-1 (1007–1008), 18-2 (1009), 18-3 (1010–1017), 18-4 parte A (1018–1019) y 18-13 (1059–1060). Las expresiones se transcriben según la fuente; los esquemas son recortes de sus ilustraciones.
