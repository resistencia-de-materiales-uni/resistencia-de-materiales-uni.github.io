#!/usr/bin/env bash
# Compilador común para los dos métodos de publicación y los pilotos.
set -euo pipefail
cd "$(dirname "$0")/.."
modo=${1:-usar}
[[ "$modo" == usar || "$modo" == publicar ]] || exit 2
: "${GITHUB_REPOSITORY:?Se requiere GITHUB_REPOSITORY}"
: "${GITHUB_ACTOR:?Se requiere GITHUB_ACTOR}"
hash=$(sha256sum scripts/tikz-piloto.Dockerfile | cut -d' ' -f1)
repo="ghcr.io/${GITHUB_REPOSITORY_OWNER,,}/mc325-compilador-tikz"
remota="$repo:ubuntu24-$hash"
localimg=mc325-tikz-piloto:local
# Configuración de Docker temporal: nunca se transmite al TeX ni a los artefactos.
export DOCKER_CONFIG=$(mktemp -d)
trap 'rm -rf "$DOCKER_CONFIG"' EXIT
verificar() {
  [[ "$(docker image inspect --format '{{index .Config.Labels "org.mc325.dockerfile.sha256"}}' "$1")" == "$hash" ]]
}
login() {
  [[ -n "${GH_TOKEN:-}" ]] && printf '%s' "$GH_TOKEN" | timeout 45s docker login ghcr.io -u "$GITHUB_ACTOR" --password-stdin
}
recuperar() {
  if timeout 180s docker pull "$remota" && verificar "$remota"; then return 0; fi
  if login; then
    if timeout 180s docker pull "$remota" && verificar "$remota"; then return 0; fi
  fi
  return 1
}
construir() {
  # No usar los mirrors EC2 del runner. APT verifica las firmas de Ubuntu.
  for mirror in http://archive.ubuntu.com/ubuntu http://azure.archive.ubuntu.com/ubuntu; do
    echo "Preparando compilador desde $mirror (máximo 8 min por intento)"
    if timeout --kill-after=15s 8m docker build --pull --build-arg "APT_MIRROR=$mirror" \
      --label "org.mc325.dockerfile.sha256=$hash" \
      --label "org.opencontainers.image.source=https://github.com/$GITHUB_REPOSITORY" \
      -t "$localimg" - < scripts/tikz-piloto.Dockerfile; then
      verificar "$localimg" && return 0
    fi
  done
  echo '::error::No se pudo preparar LaTeX desde ninguno de los dos mirrors de Ubuntu.'
  return 1
}
recuperado=false
if recuperar; then
  recuperado=true
  docker tag "$remota" "$localimg"
  echo "Compilador recuperado de GHCR: $remota"
else
  echo '::warning::Compilador no disponible en GHCR. Se utilizará una construcción de respaldo acotada.'
  construir
fi
# Comprobación de ejecutables en el entorno recuperado, sin red ni volúmenes.
timeout 30s docker run --rm --network none --read-only --cap-drop ALL --security-opt no-new-privileges "$localimg" /bin/sh -ec 'pdflatex --version >/dev/null; pdftocairo -v'
if [[ "$modo" == publicar ]]; then
  # Pruebas reales antes de publicar el compilador de la organización.
  python3 scripts/probar-compilador.py
  if [[ "$recuperado" == false ]]; then
    login
    docker tag "$localimg" "$remota"
    timeout --kill-after=15s 6m docker push "$remota"
    echo "Compilador publicado: $remota"
  else
    echo "Compilador existente verificado; no se publica otra copia."
  fi
  docker image inspect --format '{{json .RepoDigests}}' "$remota"
fi
