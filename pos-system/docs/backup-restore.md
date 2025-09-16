Backup & Restore Guide

Logical backups (mysqldump)
- Backup: mysqldump -h $DB_HOST -u $DB_USER -p$DB_PASSWORD --routines --triggers --single-transaction $DB_NAME > backup.sql
- Restore: mysql -h $DB_HOST -u $DB_USER -p$DB_PASSWORD $DB_NAME < backup.sql

Verification
- After restore, run count checks on core tables and a sample report query.

Point-in-time recovery (binlogs)
- Ensure binlog_format=ROW; keep binlogs for retention window.
- Restore latest full dump, then apply binlogs with mysqlbinlog up to target time.

Encrypted backups
- Pipe through gpg: mysqldump ... | gpg --symmetric --cipher-algo AES256 -o backup.sql.gpg
- Decrypt: gpg -d backup.sql.gpg | mysql ...

S3 compatible storage
- Use lifecycle rules and object lock; server-side encryption (SSE-S3/KMS).


