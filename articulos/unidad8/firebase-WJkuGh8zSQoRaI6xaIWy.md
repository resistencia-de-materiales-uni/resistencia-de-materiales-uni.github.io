## 1. Cuerpo Sujeto a un Conjunto de Cargas Externas

Un medio continuo sometido a un conjunto de cargas externas $P_1, P_2, P_3, P_4$ desarrolla esfuerzos internos en cada punto $Q$ del interior del cuerpo, los cuales pueden analizarse al seccionar el sólido mediante planos ortogonales que pasan por dicho punto.

<script type="text/tikz">
\begin{tikzpicture}[>=latex, font=\sffamily, scale=0.88]
  \definecolor{cadBlue}{RGB}{0,20,245}
  \definecolor{cadGray}{RGB}{190,190,190}
  \definecolor{forceRed}{RGB}{230,15,15}
  \definecolor{planeBeige}{RGB}{250,236,207}
  \definecolor{planeBlue}{RGB}{198,220,238}
  \definecolor{planeGreenA}{RGB}{190,245,185}
  \definecolor{planeGreenB}{RGB}{145,225,160}

  % =========================================================
  % FIGURA IZQUIERDA: MEDIO CONTINUO SUJETO A CARGAS EXTERNAS
  % =========================================================
  \begin{scope}[shift={(0,0)}]
    % --- Lineas grises de construccion (caja isometrica y tangencias) ---
    % Cara superior de la caja envolvente (z = 3.5)
    \draw[thin, cadGray] (0.000,3.500) -- (5.196,6.500) -- (6.928,5.500) -- (1.732,2.500) -- cycle;
    \draw[thin, cadGray] (0.866,3.000) -- (5.196,5.500);
    \draw[thin, cadGray] (4.330,6.000) -- (6.062,5.000);

    % Cara inferior de la caja envolvente (z = 0)
    \draw[thin, cadGray] (0.000,0.000) -- (5.196,3.000) -- (6.928,2.000) -- (1.732,-1.000) -- cycle;

    % Generatrices de tangencia del redondeo inferior y de la oreja superior
    \draw[thin, cadGray] (3.997,2.308) -- (5.729,1.308);
    \draw[thin, cadGray] (4.330,2.885) -- (6.062,1.885);
    \draw[thin, cadGray] (4.330,4.000) -- (6.062,3.000);
    \draw[thin, cadGray] (5.196,5.500) -- (6.928,4.500);

    % Plano medio horizontal sobre el cuerpo (z = 1.75, prolongado hasta el arco de la oreja)
    \draw[thin, cadGray] (0.866,2.250) arc (120:240:0.57735) arc (240:300:1.73205) -- (6.639,3.583);

    % Aristas verticales de la caja y lineas verticales de tangencia
    \draw[thin, cadGray] (0.000,0.000) -- (0.000,3.500);
    \draw[thin, cadGray] (1.732,-1.000) -- (1.732,2.500);
    \draw[thin, cadGray] (5.196,3.000) -- (5.196,6.500);
    \draw[thin, cadGray] (6.928,2.000) -- (6.928,5.500);
    \draw[thin, cadGray] (0.866,-0.500) -- (0.866,4.000);
    \draw[thin, cadGray] (2.598,-0.500) -- (2.598,3.000);

    % Perfil posterior oculto (v = 0) perfectamente tangente y agujeros posteriores
    \draw[thin, cadGray] (0.577,0.000) arc (180:120:0.57735);
    \draw[thin, cadGray] (4.907,6.000) arc (60:0:0.57735) arc (0:-60:1.73205) -- (4.330,2.885) arc (0:-60:0.66684);
    \draw[thin, cadGray, rotate around={60:(4.330,5.000)}] (4.330,5.000) ellipse (0.52 and 0.30);
    \draw[thin, cadGray, rotate around={60:(4.023,2.795)}] (4.023,2.795) ellipse (0.21 and 0.125);

    % --- Contorno principal de la pieza en azul (trazo continuo cerrado) ---
    \draw[line width=1.25pt, cadBlue, line join=round]
      (4.330,6.000) -- (0.866,4.000)
      arc (120:240:0.57735)
      arc (240:300:1.73205)
      -- (6.062,5.000)
      arc (120:0:0.57735)
      arc (0:-60:1.73205)
      -- (6.062,1.885)
      arc (0:-60:0.66684)
      -- (2.598,-0.500)
      arc (300:240:1.73205)
      arc (240:180:0.57735)
      -- (0.577,3.500);

    % Oreja superior trasera y generatriz superior de la oreja
    \draw[line width=1.25pt, cadBlue, line join=round]
      (4.330,6.000) arc (120:60:0.57735) -- (6.639,5.000);

    % Agujeros en la cara frontal derecha (v = 1)
    \draw[line width=1.25pt, cadBlue, rotate around={60:(6.062,4.000)}] (6.062,4.000) ellipse (0.52 and 0.30);
    \draw[line width=1.25pt, cadBlue, rotate around={60:(5.758281,1.704545)}] (5.758281,1.704546) ellipse (0.21 and 0.125);

    % --- Flechas de fuerzas externas P1, P2, P3, P4 ---
    % P1
    \filldraw[fill=forceRed, draw=black, very thin]
      (1.460,5.050) -- (1.540,5.050) -- (1.540,3.850) -- (1.630,3.850) -- (1.500,3.480) -- (1.370,3.850) -- (1.460,3.850) -- cycle;
    \node[above] at (1.550,5.080) {\large $\mathsf{P}_{\!\mathsf{1}}$};

    % P2
    \filldraw[fill=forceRed, draw=black, very thin]
      (2.960,5.850) -- (3.040,5.850) -- (3.040,4.650) -- (3.130,4.650) -- (3.000,4.280) -- (2.870,4.650) -- (2.960,4.650) -- cycle;
    \node[above] at (3.100,5.880) {\large $\mathsf{P}_{\!\mathsf{2}}$};

    % P3
    \filldraw[fill=forceRed, draw=black, very thin]
      (4.310,6.580) -- (4.390,6.580) -- (4.390,5.380) -- (4.480,5.380) -- (4.350,5.010) -- (4.220,5.380) -- (4.310,5.380) -- cycle;
    \node[above right] at (4.280,6.560) {\large $\mathsf{P}_{\!\mathsf{3}}$};

    % P4
    \begin{scope}[shift={(2.598,1.250)}, rotate=-30]
      \filldraw[fill=forceRed, draw=black, very thin]
        (0.000,0.000) -- (0.370,0.130) -- (0.370,0.040) -- (1.650,0.040) -- (1.650,-0.040) -- (0.370,-0.040) -- (0.370,-0.130) -- cycle;
    \end{scope}
    \node[right] at (3.880,0.710) {\large $\mathsf{P}_{\!\mathsf{4}}$};

    % Titulo inferior izquierdo
    \node[anchor=north west, align=left] at (0.00,-1.35)
      {\fontsize{14}{17}\selectfont\sffamily Medio continuo sujeto a\\[2pt]\fontsize{14}{17}\selectfont\sffamily cargas externas};
  \end{scope}

  % =========================================================
  % FIGURA DERECHA: UN PUNTO DENTRO DEL CUERPO
  % =========================================================
  \begin{scope}[shift={(10.2,0.35)}]
    % --- Planos internos que se intersectan en Q (u=0.5, v=0.5, z=1.75) ---
    % 1. Plano vertical crema (u = 0.5)
    \fill[planeBeige, opacity=0.88]
      (0.866,0.500) -- (2.598,-0.500) -- (2.598,3.000) -- (0.866,4.000) -- cycle;

    % 2. Plano vertical celeste inferior (v = 0.5, z in [0,1.75])
    \fill[planeBlue, opacity=0.88]
      (0.866,-0.500) -- (1.732,0.000) -- (1.732,1.750) -- (0.866,1.250) -- cycle;

    % 3. Plano horizontal verde (z = 1.75)
    \fill[planeGreenA, opacity=0.88]
      (1.732,1.750) -- (0.866,2.250) arc (120:240:0.57735) -- cycle;
    \fill[planeGreenB, opacity=0.90]
      (1.732,1.750) -- (0.866,1.250) arc (240:300:1.73205) -- cycle;

    % 4. Plano vertical celeste superior (v = 0.5, z in [1.75,3.5])
    \fill[planeBlue, opacity=0.78]
      (0.866,1.250) -- (1.732,1.750) -- (1.732,3.500) -- (0.866,3.000) -- cycle;

    % Bordes y lineas de interseccion de los planos
    \draw[thin, cadGray!90!black] (0.866,0.500) -- (0.866,4.000);
    \draw[thin, cadGray!90!black] (0.866,4.000) -- (2.598,3.000);
    \draw[thin, cadGray!90!black] (0.866,0.500) -- (2.598,-0.500);
    \draw[thin, cadGray!90!black] (0.866,2.250) -- (2.598,1.250);
    \draw[thin, cadGray!90!black] (0.866,1.250) -- (1.732,1.750);
    \draw[thin, cadGray!90!black] (1.732,0.000) -- (1.732,3.500);
    \draw[thin, cadGray!90!black] (0.866,2.250) arc (120:240:0.57735) arc (240:300:1.73205);

    % --- Lineas grises de construccion (caja isometrica y tangencias) ---
    \draw[thin, cadGray] (0.000,3.500) -- (5.196,6.500) -- (6.928,5.500) -- (1.732,2.500) -- cycle;
    \draw[thin, cadGray] (0.866,3.000) -- (1.73,3.51);
    \draw[thin, cadGray] (4.330,6.000) -- (6.062,5.000);

    \draw[thin, cadGray] (0.000,0.000) -- (5.196,3.000) -- (6.928,2.000) -- (1.732,-1.000) -- cycle;

    % Generatrices de tangencia del redondeo inferior y de la oreja superior
    \draw[thin, cadGray] (3.997,2.308) -- (5.729,1.308);
    \draw[thin, cadGray] (4.330,2.885) -- (6.062,1.885);
    \draw[thin, cadGray] (4.330,4.000) -- (6.062,3.000);
    \draw[thin, cadGray] (5.196,5.500) -- (6.928,4.500);

    % Aristas verticales de la caja y lineas verticales de tangencia
    \draw[thin, cadGray] (0.000,0.000) -- (0.000,3.500);
    \draw[thin, cadGray] (1.732,-1.000) -- (1.732,2.500);
    \draw[thin, cadGray] (5.196,3.000) -- (5.196,6.500);
    \draw[thin, cadGray] (6.928,2.000) -- (6.928,5.500);
    \draw[thin, cadGray] (0.866,-0.500) -- (0.866,3.000);
    \draw[thin, cadGray] (2.598,-0.500) -- (2.598,3.000);

    % Perfil posterior oculto perfectamente tangente y agujeros posteriores
    \draw[thin, cadGray] (0.577,0.000) arc (180:120:0.57735);
    \draw[thin, cadGray] (4.907,6.000) arc (60:0:0.57735) arc (0:-60:1.73205) -- (4.330,2.885) arc (0:-60:0.66684);
    \draw[thin, cadGray, rotate around={60:(4.330,5.000)}] (4.330,5.000) ellipse (0.52 and 0.30);
    \draw[thin, cadGray, rotate around={60:(4.023,2.795)}] (4.023,2.795) ellipse (0.21 and 0.125);

    % --- Contorno principal de la pieza en azul (trazo continuo cerrado) ---
    \draw[line width=1.25pt, cadBlue, line join=round]
      (4.330,6.000) -- (0.866,4.000)
      arc (120:240:0.57735)
      arc (240:300:1.73205)
      -- (6.062,5.000)
      arc (120:0:0.57735)
      arc (0:-60:1.73205)
      -- (6.062,1.885)
      arc (0:-60:0.66684)
      -- (2.598,-0.500)
      arc (300:240:1.73205)
      arc (240:180:0.57735)
      -- (0.577,3.500);

    % Oreja superior trasera y generatriz superior de la oreja
    \draw[line width=1.25pt, cadBlue, line join=round]
      (4.330,6.000) arc (120:60:0.57735) -- (6.639,5.000);

    % Agujeros en la cara frontal derecha (v = 1)
    \draw[line width=1.25pt, cadBlue, rotate around={60:(6.062,4.000)}] (6.062,4.000) ellipse (0.52 and 0.30);
    \draw[line width=1.25pt, cadBlue, rotate around={60:(5.746265,1.695455)}] (5.746265,1.695455) ellipse (0.21 and 0.125);

    % --- Punto interno Q ---
    \filldraw[fill=white, draw=cadBlue, line width=1.2pt] (1.732,1.750) circle (0.075);
    \node[right] at (1.780,1.770) {\small $\mathsf{Q}$};

    % Titulo inferior derecho
    \node[anchor=north west, align=left] at (0.55,-1.55)
      {\fontsize{14}{17}\selectfont\sffamily Un punto dentro del cuerpo};
  \end{scope}
\end{tikzpicture}
</script>

Figura 1: Medio continuo sujeto a un conjunto de cargas externas y ubicación de un punto $Q$ dentro del cuerpo.

---