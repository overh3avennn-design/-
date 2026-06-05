#!/bin/bash
# Скачивание фото с Яндекс.Карт (карточка Мужской салон, пр. Тореза 39)
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
IMG="$ROOT/images"
mkdir -p "$IMG"

UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"
dl() { curl -fsSL -A "$UA" "$1" -o "$2" && echo "OK $2"; }

# Фото салона из галереи Яндекс.Карт
dl "https://avatars.mds.yandex.net/get-altay/10328405/2a0000018e8ec9c9984b0b2f820dcfac620b/XXL_height" "$IMG/hero.jpg"
dl "https://avatars.mds.yandex.net/get-altay/10328405/2a0000018e8ec9fe9f13d7f93c08a8cbc95a/XXL_height" "$IMG/about-interior.jpg"
dl "https://avatars.mds.yandex.net/get-altay/11908258/2a0000018e8eca212c543a74656f676e0aac/XXL_height" "$IMG/about-beard.jpg"
dl "https://avatars.mds.yandex.net/get-altay/13061180/2a0000018f065fc3278852f74d5891357059/XXL_height" "$IMG/service-haircut.jpg"
dl "https://avatars.mds.yandex.net/get-altay/11375099/2a0000018f065fc3a9f81ed1aea261ae9ded/XXL_height" "$IMG/service-combo.jpg"
dl "https://avatars.mds.yandex.net/get-altay/12851611/2a0000018e8eca7fdde1e77add935d97c6a4/XXL_height" "$IMG/service-beard.jpg"
dl "https://avatars.mds.yandex.net/get-altay/13299246/2a0000018e8eca60339918e8e93f92b0c227/XXL_height" "$IMG/service-kids.jpg"
dl "https://avatars.mds.yandex.net/get-altay/13308954/2a0000018f065f767691b3d0fb629ad98d55/XXL_height" "$IMG/service-color.jpg"
dl "https://avatars.mds.yandex.net/get-altay/13466092/2a0000018f065fc52d409c3275ed90370c9e/XXL_height" "$IMG/service-face.jpg"
dl "https://avatars.mds.yandex.net/get-altay/10328405/2a0000018e8eca411985195d2ed275f50c26/XXL_height" "$IMG/gallery-barbershop.jpg"
dl "https://avatars.mds.yandex.net/get-altay/11302718/2a0000018f3e9fda09297bf3381bdd4ce03e/XXL_height" "$IMG/booking.jpg"
dl "https://avatars.mds.yandex.net/get-altay/19803395/2a0000019d0b9cb9bc5c95dcf1770f14ee2d/L_height" "$IMG/logo.jpg"

# Фото из отзывов (работа мастеров)
dl "https://avatars.mds.yandex.net/get-altay/14456919/2a00000194d20c6e7e531a4e32e04e49a322/XXL_height" "$IMG/master-khursand.jpg"
dl "https://avatars.mds.yandex.net/get-altay/16319048/2a00000199ee03b697ac4be30ef6b540aaae/XXL_height" "$IMG/master-abdulla.jpg"
dl "https://avatars.mds.yandex.net/get-altay/13525210/2a00000194febbb3566e37fb1420673e7e36/XXL_height" "$IMG/master-said.jpg"
dl "https://avatars.mds.yandex.net/get-altay/10702157/2a0000018a310285044a677ec7e5fbcbe839/XXL_height" "$IMG/master-maga.jpg"
dl "https://avatars.mds.yandex.net/get-altay/15219633/2a00000196aae92173a6ab84a78ae2ed3256/XXL_height" "$IMG/master-shah.jpg"
dl "https://avatars.mds.yandex.net/get-altay/13229524/2a0000018f3e9fd4114db0766b3bb3ba833f/XXL_height" "$IMG/master-djasur.jpg"
dl "https://avatars.mds.yandex.net/get-altay/7186075/2a00000188afa290393fb30a5abbc91c12ee/XXL_height" "$IMG/master-olga.jpg"
dl "https://avatars.mds.yandex.net/get-altay/9714262/2a00000188afa29079abd21b449145e8f3d6/XXL_height" "$IMG/master-vladislav.jpg"
dl "https://avatars.mds.yandex.net/get-altay/1899727/2a0000016cb885f23aee286e11002a3f189e/L" "$IMG/map-bg.jpg"

echo "Готово: $(ls -1 "$IMG" | wc -l | tr -d ' ') файлов в images/"
