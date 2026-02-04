#!/bin/bash
# Database backup script for Chore App
# Usage: ./scripts/backup-db.sh
# Recommended: Add to crontab for daily backups
#   0 2 * * * /path/to/chore-app/scripts/backup-db.sh

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
BACKUP_DIR="${PROJECT_DIR}/backups"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="${BACKUP_DIR}/chore_app_${TIMESTAMP}.sql"

DB_USER="${DB_USER:-choreapp}"
DB_PASSWORD="${DB_PASSWORD:-change-this-password}"
DB_NAME="chore_app"
CONTAINER_NAME="chore-app-postgres"

# Create backup directory
mkdir -p "$BACKUP_DIR"

echo "[$(date)] Starting database backup..."

# Run pg_dump inside the PostgreSQL container
if docker exec -t "$CONTAINER_NAME" pg_dump -U "$DB_USER" "$DB_NAME" > "$BACKUP_FILE" 2>/dev/null; then
    echo "[$(date)] Backup successful: $BACKUP_FILE"
    echo "[$(date)] Backup size: $(du -h "$BACKUP_FILE" | cut -f1)"
else
    echo "[$(date)] ERROR: Backup failed!" >&2
    rm -f "$BACKUP_FILE"
    exit 1
fi

# Cleanup old backups (keep last 7 days)
echo "[$(date)] Cleaning up old backups (keeping last 7 days)..."
find "$BACKUP_DIR" -name "chore_app_*.sql" -mtime +7 -delete

echo "[$(date)] Remaining backups:"
ls -la "$BACKUP_DIR"/chore_app_*.sql 2>/dev/null || echo "  No backups found"

echo "[$(date)] Backup process complete."
