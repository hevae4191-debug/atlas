#!/usr/bin/env bash
# Sauvegarde PostgreSQL + fichiers déposés. À lancer depuis le dossier du projet.
# Variables facultatives : COMPOSE_FILE, BACKUP_DIR, KEEP.
set -euo pipefail
umask 077
export MSYS_NO_PATHCONV=1
COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"
BACKUP_DIR="${BACKUP_DIR:-./backups}"
KEEP="${KEEP:-14}"
STAMP="$(date +%Y%m%d-%H%M%S)"

mkdir -p "$BACKUP_DIR"
compose() { docker compose -f "$COMPOSE_FILE" "$@"; }

DB_FILE="$BACKUP_DIR/db-$STAMP.dump"
FILES_FILE="$BACKUP_DIR/files-$STAMP.tar.gz"

echo "Sauvegarde de la base..."
compose exec -T db sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc' \
  > "$DB_FILE.tmp"
mv "$DB_FILE.tmp" "$DB_FILE"

echo "Sauvegarde des fichiers déposés..."
compose exec -T backend sh -c 'tar czf - -C /data/uploads .' > "$FILES_FILE.tmp"
mv "$FILES_FILE.tmp" "$FILES_FILE"

echo "Rotation (on garde les $KEEP plus récentes)..."
for pattern in 'db-*.dump' 'files-*.tar.gz'; do
  ls -1t "$BACKUP_DIR"/$pattern 2>/dev/null | tail -n +"$((KEEP + 1))" | xargs -r rm -f --
done

echo "Terminé : $DB_FILE et $FILES_FILE"