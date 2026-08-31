test_ids=(
  "1607613009820-a29f4bea359a" "1608248543803-ba4f8c70ae0b" # toothbrushes
  "1626806788320-1a766fc29b4e" "1576085898323-218337e3e43c" # boxes
  "1550508129-61f654b525db" "1512428813834-c702c7702b78" # cups
  "1584346133934-a3afd8a3d16b" "1610420790753-4eb52119dc63" # wooden cutlery
  "1589136152150-1c05d7616682" "1599839619722-39751411ea63" # doormats
  "1518291344630-48770b3e5bd4" "1585806655160-c6c74fb9fb91"
  "1472214103451-9374bd1c798e" "1464822759023-fed622ff2c3b"
)
for id in "${test_ids[@]}"; do
  status=$(curl -o /dev/null -s -w "%{http_code}\n" "https://images.unsplash.com/photo-$id")
  if [ "$status" = "200" ]; then
    echo "GOOD: $id"
  fi
done
