#!/bin/bash
BASE_URL="https://steve-p.org/cards/small"
OUT_DIR="public/cards"

# Major Arcana (Trumps) T-00 through T-21
for i in $(seq -w 0 21); do
  num=$(printf "%02d" $i)
  curl -sL "${BASE_URL}/sm_RWSa-T-${num}.webp" -o "${OUT_DIR}/T-${num}.webp"
  echo "Downloaded T-${num}.webp"
done

# Minor Arcana suits
for suit in C W S P; do
  # Ace
  curl -sL "${BASE_URL}/sm_RWSa-${suit}-0A.webp" -o "${OUT_DIR}/${suit}-0A.webp"
  echo "Downloaded ${suit}-0A.webp"
  # 2-10
  for i in $(seq 2 10); do
    num=$(printf "%02d" $i)
    curl -sL "${BASE_URL}/sm_RWSa-${suit}-${num}.webp" -o "${OUT_DIR}/${suit}-${num}.webp"
    echo "Downloaded ${suit}-${num}.webp"
  done
  # Page, Knight, Queen, King
  for rank in J1 J2 QU KI; do
    curl -sL "${BASE_URL}/sm_RWSa-${suit}-${rank}.webp" -o "${OUT_DIR}/${suit}-${rank}.webp"
    echo "Downloaded ${suit}-${rank}.webp"
  done
done

# Card back
curl -sL "${BASE_URL}/sm_RWSa-X-B1.webp" -o "${OUT_DIR}/back.webp"
echo "Downloaded back.webp"

echo "Done! Total files:"
ls -1 ${OUT_DIR}/*.webp | wc -l
