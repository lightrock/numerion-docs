#!/bin/sh
# A complete bounded file -> recipe frame -> cold decode demonstration.
# Usage: compression-roundtrip.sh CALCULATOR INPUT NEW_OUTPUT_DIRECTORY
set -eu
export LC_ALL=C
[ "$#" -eq 3 ] || { echo "Usage: $0 CALCULATOR INPUT NEW_OUTPUT_DIRECTORY" >&2; exit 2; }
calc=$1 input=$2 out=$3
[ -f "$input" ] || { echo "Input must be a regular file" >&2; exit 2; }
n=$(wc -c < "$input" | tr -d '[:space:]')
[ "$n" -ge 1 ] && [ "$n" -le 512 ] || { echo "This example handles 1 to 512 bytes" >&2; exit 2; }
# Refuse an existing destination; never overwrite an input or output file.
mkdir "$out"
work=${WORK_CREDITS:-1000000000}
byte_vector() {
  od -An -v -tu1 "$1" | awk '
    {for(i=1;i<=NF;i++) b[++n]=$i}
    function emit(lo,hi, mid,j) {
      if(hi-lo<5) {
        split("one two three four five",names," ")
        printf "vector.of_%s(",names[hi-lo+1]
        for(j=lo;j<=hi;j++)printf "%s%d",j==lo?"":",",b[j]
        printf ")"
      } else {
        mid=int((lo+hi)/2)
        printf "vector.concat("
        emit(lo,mid);printf ",";emit(mid+1,hi);printf ")"
      }
    }
    END {if(!n)exit 1;emit(1,n);printf "\n"}'
}
# Accept just one rendered flat decimal vector and validate every byte.
vector_bytes() {
  awk '
    BEGIN { ok=0 }
    /^\[[0-9]+(,[0-9]+)*\]$/ {
      if(ok)exit 1
      sub(/^\[/,"");sub(/\]$/,"");n=split($0,b,",")
      for(i=1;i<=n;i++)if(b[i]<0||b[i]>255)exit 1
      for(i=1;i<=n;i++)printf "%c",b[i]
      ok=1
    }
    END {if(!ok)exit 1}'
}
{
  printf 'raw = '; byte_vector "$input"
  printf '%s\n' 'answer = compression.recipe.optimize(raw,vector.of_five(4,3,6,65536,127),0)' ':receipt' 'frame = record.field(answer,2)' ':quit'
} | "$calc" --work "$work" --ram 268435456 --depth 512 --display-work 3000000 > "$out/encode.log"
if grep -q 'refused:' "$out/encode.log"; then cat "$out/encode.log" >&2; exit 1; fi
sed -n 's/^frame = //p' "$out/encode.log" | vector_bytes > "$out/frame.njr"
# A fresh process imports only the actual serialized frame bytes.
{
  printf 'frame = '; byte_vector "$out/frame.njr"
  printf '%s\n' 'decoded = compression.recipe.decode_optimized(frame)' ':quit'
} | "$calc" --work "$work" --ram 268435456 --depth 512 --display-work 3000000 > "$out/decode.log"
if grep -q 'refused:' "$out/decode.log"; then cat "$out/decode.log" >&2; exit 1; fi
sed -n 's/^decoded = //p' "$out/decode.log" | vector_bytes > "$out/restored.bin"
cmp "$input" "$out/restored.bin"
printf 'Verified byte-exact round trip: %s input bytes -> %s frame bytes\n' "$n" "$(wc -c < "$out/frame.njr" | tr -d '[:space:]')"
