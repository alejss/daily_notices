#!/bin/zsh
# Control del Resumen de Noticias: start | stop | restart | status | update | open | log
set -u
RAIZ="${0:A:h}"
PUERTO=8787
URL="http://localhost:$PUERTO"
PID_FILE="$RAIZ/datos/servidor.pid"
LOG_SERVIDOR="$RAIZ/datos/servidor.log"
NODE_BIN="$(command -v node)"

activo() { curl -s -m 2 "$URL/estado" >/dev/null 2>&1; }

start() {
  if activo; then echo "✓ El servidor ya está corriendo en $URL"; return 0; fi
  nohup "$NODE_BIN" "$RAIZ/servidor.mjs" >> "$LOG_SERVIDOR" 2>&1 &
  echo $! > "$PID_FILE"
  for _ in {1..20}; do activo && { echo "✓ Servidor iniciado en $URL (pid $(cat "$PID_FILE"))"; return 0; }; sleep 0.25; done
  echo "✗ El servidor no respondió. Revisa $LOG_SERVIDOR" >&2; return 1
}

stop() {
  local hubo=0
  if [[ -f "$PID_FILE" ]] && kill "$(cat "$PID_FILE")" 2>/dev/null; then hubo=1; fi
  pkill -f "node.*servidor.mjs" 2>/dev/null && hubo=1
  rm -f "$PID_FILE"
  for _ in {1..20}; do activo || break; sleep 0.25; done
  (( hubo )) && echo "✓ Servidor detenido" || echo "El servidor no estaba corriendo"
}

st() {
  if activo; then
    echo "✓ Servidor activo en $URL"
    curl -s "$URL/estado" | "$NODE_BIN" -e '
      const s=JSON.parse(require("fs").readFileSync(0,"utf8"));
      const h=d=>new Date(d).toLocaleString("es-GT");
      if(s.corriendo) console.log("  Actualizando desde "+h(s.inicio));
      else if(s.fin) console.log("  Última corrida manual: "+h(s.fin)+(s.codigo===0?" (bien)":" (falló, código "+s.codigo+")"));'
  else
    echo "✗ Servidor apagado. Inícialo con: pcli proyectos noticias --start"
  fi
  local ultimo=$(ls -t "$RAIZ"/resumenes/*.html 2>/dev/null | head -1)
  [[ -n "$ultimo" ]] && echo "  Último resumen: ${ultimo:t} ($(stat -f '%Sm' -t '%d %b %H:%M' "$ultimo"))"
}

update() {
  activo || start || return 1
  local cod=$(curl -s -o /dev/null -w '%{http_code}' -X POST -H "Origin: $URL" "$URL/actualizar")
  case $cod in
    202) echo "→ Actualizando noticias (suele tardar 5-10 minutos)…" ;;
    409) echo "→ Ya había una actualización en curso; espero a que termine…" ;;
    *) echo "✗ El servidor respondió $cod" >&2; return 1 ;;
  esac
  local inicio=$SECONDS
  while curl -s "$URL/estado" | grep -q '"corriendo":true'; do
    printf "\r  %d:%02d transcurridos" $(( (SECONDS-inicio)/60 )) $(( (SECONDS-inicio)%60 ))
    sleep 5
  done
  echo
  if curl -s "$URL/estado" | grep -q '"codigo":0'; then
    echo "✓ Listo:"; tail -n +3 "$RAIZ/datos/ultima-corrida.log" | grep -v '^Fin:' | head -30
    echo "\nÁbrelo con: pcli proyectos noticias --open"
  else
    echo "✗ La actualización falló. Registro: $RAIZ/datos/ultima-corrida.log" >&2; return 1
  fi
}

case "${1:-}" in
  start) start ;;
  stop) stop ;;
  restart) stop; start ;;
  status) st ;;
  update) update ;;
  open) activo || start; open "$URL" ;;
  log) cat "$RAIZ/datos/ultima-corrida.log" ;;
  *) echo "Uso: $0 start|stop|restart|status|update|open|log" >&2; exit 2 ;;
esac
