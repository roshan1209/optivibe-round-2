urls=(
  "https://images.unsplash.com/photo-1517260739337-6799d239ce83"
  "https://images.unsplash.com/photo-1610996841285-d66a6a24559c"
  "https://images.unsplash.com/photo-1590874103328-eac38a683ce7"
  "https://images.unsplash.com/photo-1585806655160-c6c74fb9fb91"
  "https://images.unsplash.com/photo-1522338140262-f46f5913618a"
  "https://images.unsplash.com/photo-1607613009820-a29f4bea359a"
  "https://images.unsplash.com/photo-1584346133934-a3afd8a3d16b"
  "https://images.unsplash.com/photo-1627123424574-724758594e93"
  "https://images.unsplash.com/photo-1592318029517-53e34b182512"
  "https://images.unsplash.com/photo-1615840287214-7ff58936c4cf"
  "https://images.unsplash.com/photo-1580974582391-7290bc989182"
  "https://images.unsplash.com/photo-1601614742542-a0ce6bb9a23d"
  "https://images.unsplash.com/photo-1531346878377-a5be20888e57"
  "https://images.unsplash.com/photo-1459156212016-c812468e2115"
  "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d"
)
for url in "${urls[@]}"; do
  status=$(curl -o /dev/null -s -w "%{http_code}\n" "$url")
  echo "$status $url"
done
