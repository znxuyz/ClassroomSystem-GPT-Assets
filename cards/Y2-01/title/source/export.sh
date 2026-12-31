set -e
cd "$(dirname "$0")/.."
convert source/script.png -crop 2172x550+0+80 +repage -resize 1510x -gravity center -background none -extent 1600x480 Y2-01-title.png
convert Y2-01-title.png -define webp:lossless=true Y2-01-title.webp
convert \( Y2-01-title.png -resize 560 -background '#171633' -alpha remove \) \( Y2-01-title.png -resize 320 -background '#fff2d1' -alpha remove -gravity center -extent 560x110 \) -append ../../../previews/Y2-01/title.png
