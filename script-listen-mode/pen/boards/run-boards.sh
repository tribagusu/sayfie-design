# Rebuilds the boards: deletes them, then runs each board snippet with the shared helpers prepended (pen keeps no functions between execute calls).
cd "$(dirname "$0")" && mkdir -p .tmp && files="b-delete.js"
for f in "$@"; do cat b0-common.js "$f" > ".tmp/$f"; files="$files boards/.tmp/$f"; done
cd .. && node run.mjs boards/b-delete.js $(echo $files | sed 's|^b-delete.js||') 
