#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

copy_env() {
  local example_file="$1"
  local target_file="$2"

  if [[ -f "$target_file" ]]; then
    echo "✔ ${target_file} already exists"
    return
  fi

  if [[ ! -f "$example_file" ]]; then
    echo "✖ Example file not found: ${example_file}"
    exit 1
  fi

  cp "$example_file" "$target_file"
  echo "→ Created ${target_file} from ${example_file}"
}

echo "Setting up environment files..."

copy_env "${ROOT_DIR}/backend/env.example" "${ROOT_DIR}/backend/.env"
copy_env "${ROOT_DIR}/frontend/env.example" "${ROOT_DIR}/frontend/.env"

cat <<'EOF'
Next steps:
  1. Edit backend/.env and set DATABASE_URL + MAPBOX_TOKEN.
  2. Edit frontend/.env and set VITE_MAPBOX_TOKEN + VITE_API_BASE_URL.
EOF

