test_ids=(
  "1490218766179-813c9e6ce54b" "1515003197203-d6df4e370356"
  "1522064121408-592b0270a2f9" "1576402097063-e380fce4b3b5"
  "1585501869345-4dbf7b15a999" "1505691938895-1758d7feb511"
)
for id in "${test_ids[@]}"; do
  status=$(curl -o /dev/null -s -w "%{http_code}\n" "https://images.unsplash.com/photo-$id")
  if [ "$status" = "200" ]; then
    echo "GOOD: $id"
  fi
done
