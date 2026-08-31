for id in 1585501869345-4dbf7b15a999 1544816155-12df9643f363 1515003197203-d6df4e370356 1605298818826-64c8c7c72477 1592892942485-6d60a3fb6282; do
  echo -n "$id: "
  curl -o /dev/null -s -w "%{http_code}\n" "https://images.unsplash.com/photo-$id"
done
