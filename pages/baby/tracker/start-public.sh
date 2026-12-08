#!/usr/bin/env bash
# Start the public stack (app + Cloudflare tunnel) with secrets read from KeePassXC.
#   BABY_KEEPASS_DB=/path/to/vault.kdbx ./start-public.sh [extra compose up args]
# Optional: BABY_KEEPASS_GOOGLE_ENTRY, BABY_KEEPASS_TUNNEL_ENTRY.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

die() { echo "start-public: $*" >&2; exit 1; }

db=${BABY_KEEPASS_DB:-}
[[ -n $db ]] || die 'BABY_KEEPASS_DB is not set (path to the .kdbx file)'
[[ -f $db ]] || die "KeePass database not found: $db"
command -v keepassxc-cli >/dev/null || die 'keepassxc-cli not found'

google_entry=${BABY_KEEPASS_GOOGLE_ENTRY:-baby-tracker/google-oauth}
tunnel_entry=${BABY_KEEPASS_TUNNEL_ENTRY:-baby-tracker/cloudflare-tunnel}

[[ -t 0 ]] || [[ -n ${BABY_KEEPASS_ALLOW_STDIN:-} ]] || die 'a terminal is required to ask for the database password'
read -rsp 'KeePass database password: ' db_pass
echo >&2
[[ -n $db_pass ]] || die 'empty password'

# fetch <entry> <attribute>: prints the value; the password goes via stdin only.
fetch() {
  local entry=$1 attr=$2 value
  value=$(printf '%s\n' "$db_pass" | keepassxc-cli show -q -a "$attr" "$db" "$entry" 2>/dev/null) \
    || die "cannot read attribute '$attr' of entry '$entry' (wrong password or missing entry)"
  [[ -n $value ]] || die "attribute '$attr' of entry '$entry' is empty"
  printf '%s' "$value"
}

GOOGLE_CLIENT_ID=$(fetch "$google_entry" UserName)
GOOGLE_CLIENT_SECRET=$(fetch "$google_entry" Password)
TUNNEL_TOKEN=$(fetch "$tunnel_entry" Password)
unset db_pass
export GOOGLE_CLIENT_ID GOOGLE_CLIENT_SECRET TUNNEL_TOKEN

exec docker compose -f docker-compose.yml -f docker-compose.public.yml \
  --profile tunnel up --build -d --wait "$@"
