// Все игры и ссылки сайта. Порядок внутри раздела = порядок в этом файле.
// section: "top" — крупно наверху (2–3 игры), "new" — новинки, "popular" — ещё игры с описанием,
//          "partner" — чужие игры по партнёрской ссылке, "classic" — маленькие плитки внизу.
// name — название на сайте; genre — 1–3 жанра; desc — 1–2 предложения (EN);
// banner — широкая картинка 16:9; img — квадратная (для маленьких плиток); shots — 0–3 скриншота.
// links — где играть: label должен совпадать с магазином из списка stores в index.html
//   (Playgama, Google Play, YouTube Playables, Yandex Games, itch.io, RuStore, Telegram, Roblox).
// Игра снята с публикации: оставьте links: [] — карточка станет серой.
window.CRAZYBLOX = {
  games: [
    // ---------- ГЛАВНЫЕ ----------
    {
      section: "top", name: "BallBlox Party", genre: ["Party", "Arcade", "3D"],
      desc: "Four party games on a blocky island: ball soccer, hot potato, lava race and paint the floor. Balance on a giant ball, push your rivals and win the round.",
      banner: "img/ballblox-banner.webp", img: "img/ballblox.webp",
      shots: ["img/shots/ballblox-1.webp", "img/shots/ballblox-2.webp", "img/shots/ballblox-3.webp"],
      links: [
        { label: "Playgama", url: "https://playgama.com/game/ballblox-party-soccer-paint-keyboard-lava-race-hot-potato" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.crazyblox.ballbloxparty" },
        { label: "itch.io", url: "https://crazyblox-games.itch.io/ballblox-party" },
        { label: "RuStore", url: "https://www.rustore.ru/catalog/app/com.crazyblox.ballbloxparty" }
      ]
    },
    {
      section: "top", name: "Swipe & Crush", title: "Swipe & Crush: Love Dating Chat Sim", genre: ["Dating sim", "Chat story"],
      desc: "Swipe, match and text 15 characters. Pick your replies, raise affinity and unlock new romantic story routes.",
      banner: "img/swipecrush-banner.webp", img: "img/swipecrush.webp",
      shots: ["img/shots/swipecrush-1.webp", "img/shots/swipecrush-2.webp", "img/shots/swipecrush-3.webp"],
      links: [
        { label: "Playgama", url: "https://playgama.com/game/swipe--crush-love-dating-chat-sim" }
      ]
    },
    {
      section: "top", name: "Minecart: Gem Sort Puzzle", genre: ["Puzzle", "Sorting", "Logic"],
      desc: "Send mine carts along the rails and sort sparkling gems by color. A relaxing logic puzzle set in a canyon gold mine.",
      banner: "img/minecart-banner.webp", img: "img/minecart.webp",
      shots: ["img/shots/minecart-1.webp", "img/shots/minecart-2.webp", "img/shots/minecart-3.webp"],
      links: [
        { label: "Playgama", url: "https://playgama.com/game/minecart-gem-sort-puzzle" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=games.minecart.gemsortpuzzle" }
      ]
    },

    // ---------- НОВИНКИ (декабрь 2026) ----------
    {
      section: "new", name: "Wall Smash Run", genre: ["Runner", "Arcade"],
      desc: "Collect power on the run and smash through walls that get tougher and tougher. Reach the treasure chest at the finish.",
      banner: "img/wallsmash-banner.webp", img: "img/wallsmash.webp",
      shots: ["img/shots/wallsmash-1.webp", "img/shots/wallsmash-2.webp", "img/shots/wallsmash-3.webp"],
      links: [{ label: "Playgama", url: "https://playgama.com/game/wall-smash-run" }]
    },
    {
      section: "new", name: "Egg Tsunami Escape", genre: ["Runner", "Arcade"],
      desc: "A giant wave is chasing you! Collect eggs, choose the right gates and reach the bunker before the tsunami hits.",
      banner: "img/eggtsunami-banner.webp", img: "img/eggtsunami.webp",
      shots: ["img/shots/eggtsunami-1.webp", "img/shots/eggtsunami-2.webp", "img/shots/eggtsunami-3.webp"],
      links: [{ label: "Playgama", url: "https://playgama.com/game/egg-tsunami-escape" }]
    },
    {
      section: "new", name: "Speed Gates Racing", genre: ["Racing", "Arcade", "3D"],
      desc: "Arcade car racing where every gate counts. Pick the best boosts, use nitro and beat three rival racers.",
      banner: "img/gateracer-banner.webp", img: "img/gateracer.webp",
      shots: ["img/shots/gateracer-1.webp", "img/shots/gateracer-2.webp", "img/shots/gateracer-3.webp"],
      links: [{ label: "Playgama", url: "https://playgama.com/game/speed-gates-racing" }]
    },
    {
      section: "new", name: "Paper Plane Rings", genre: ["Flying", "Arcade", "3D"],
      desc: "Throw your paper plane and fly as far as you can over a blocky world. Steer through rings to stay in the air longer.",
      banner: "img/paperplane-banner.webp", img: "img/paperplane.webp",
      shots: ["img/shots/paperplane-1.webp", "img/shots/paperplane-2.webp", "img/shots/paperplane-3.webp"],
      links: [{ label: "Playgama", url: "https://playgama.com/game/paper-plane-rings" }]
    },

    // ---------- ЕЩЁ ИГРЫ ----------
    {
      section: "popular", name: "Obby Prison Escape", title: "Obby Prison Escape: Push the Police", genre: ["Action", "Runner", "Ragdoll"],
      desc: "Break out of prison obby-style: run across the platforms and push the guards off with your foam stick.",
      banner: "img/prisonescape-banner.webp", img: "img/prison-escape.webp",
      shots: ["img/shots/prisonescape-1.webp", "img/shots/prisonescape-2.webp", "img/shots/prisonescape-3.webp"],
      links: [
        { label: "Playgama", url: "https://playgama.com/game/prison-escape-push-the-guards" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.memetok.push.fall.dudes" },
        { label: "itch.io", url: "https://crazyblox-games.itch.io/robby-escape-push-the-police" }
      ]
    },
    {
      section: "popular", name: "New Chat", title: "New Chat: Love Story & Romance Sim", genre: ["Chat story", "Romance"],
      desc: "Chat with your favorite girlfriends: choose replies, unlock photos and build your own romantic stories.",
      img: "img/new-chat.webp",
      links: [
        { label: "Playgama", url: "https://playgama.com/game/new-chat-chat-with-your-favorite-girlfriends" },
        { label: "Yandex Games", url: "https://yandex.ru/games/app/perepiska-s-devushkami-tvoi-istorii-obshcheniia-551160" }
      ]
    },
    {
      section: "popular", name: "Tindly: Swipe & Chat", genre: ["Dating sim", "Story"],
      desc: "A story-driven dating sim with 20 characters: swipe profiles and steer branching chats.",
      banner: "img/tindly-banner.webp", img: "img/tindly.webp",
      links: [{ label: "Playgama", url: "https://playgama.com/game/tindly-swipe--chat" }]
    },

    // ---------- ЧУЖИЕ ИГРЫ (партнёрские ссылки Playgama, #956) ----------
    // Ссылку брать только из widgets.playgama.com (Affiliate link). note обязателен: игра не наша, ссылка партнёрская.
    {
      section: "partner", name: "Steal an Egg 3D", genre: ["Obby", "Pets", "3D"],
      desc: "Sneak past the guardians, grab the eggs and carry them back to your base. Hatch pets and unlock new areas.",
      note: "Made by TrickyBit. Partner link: we may earn a share of the ad revenue.",
      banner: "https://static.playgama.com/p-img/pg/preview/bef4bb214e254181b00f34f8d4f59a02?width=800",
      links: [{ label: "Playgama", url: "https://playgama.com/game/steal-an-egg-3d?clid=p_eeb2faea-87e6-48e0-adf8-e11d74cc9eaf" }]
    },

    // ---------- КЛАССИКА (маленькие плитки) ----------
    {
      section: "classic", name: "Meme Clicker", title: "Meme Clicker: Music Tap with Meme Songs", genre: ["Clicker"], img: "img/mem-clicker.webp",
      links: [
        { label: "Telegram", url: "https://t.me/meme_top_music_playlist_bot?startapp" }
      ]
    },
    {
      section: "classic", name: "Meme Cat Songs", title: "Мем Песни Котов: Шлепа, Чипи Чапа, Котик Мяу Мяу", genre: ["Music"], img: "img/meme-cat-songs.webp",
      links: [{ label: "Yandex Games", url: "https://yandex.ru/games/app/mem-pesni-kotov-shlepa-chipi-chapa-kotik-miau-miau-463688" }]
    },
    {
      section: "classic", name: "Merge Brainrot", title: "Merge Italian Brainrot Fellas", genre: ["Merge"], img: "img/merge.webp",
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=merge.brainrot.memes.italian.animals" },
        { label: "Playgama", url: "https://playgama.com/game/merge-italian-brainrot-fellas" }
      ]
    },
    {
      section: "classic", name: "Guess the Meme", title: "Guess Brainrot Meme by Sound", genre: ["Quiz"], img: "img/guess.webp",
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=italian.brainrot.guess.meme" },
        { label: "Playgama", url: "https://playgama.com/game/guess-the-brainrot-meme-by-sound" }
      ]
    },
    {
      section: "classic", name: "Memory Cards", title: "MEMory Cards - Find Brainrot", genre: ["Memory"], img: "img/memory.webp",
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=games.sindband.memorycardsbrainrot" },
        { label: "YouTube Playables", url: "https://www.youtube.com/playables/UgkxIXh_dk_Hq-5-GWwnBHxDSqGcw5xlEcry" },
        { label: "Playgama", url: "https://playgama.com/game/memory-cards--find-brainrot-pairs" }
      ]
    },
    {
      section: "classic", name: "Music Tunnel", title: "Music Tunnel: Meme Tracks", genre: ["Rhythm"], img: "img/music-tunnel.webp",
      links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.music.tube.edm.rhythm.game3d" }]
    },
    {
      section: "classic", name: "Soccer Star", title: "Soccer Star - Music Ball Jump 3d", genre: ["Rhythm"], img: "img/soccer-star.webp",
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=rhythm.hop.game" },
        { label: "Playgama", url: "https://playgama.com/game/soccer-star--music-ball-jump-3d" }
      ]
    },
    {
      section: "classic", name: "Catch Soccer Ball", title: "Catch Soccer Ball: Music Game", genre: ["Rhythm"], img: "img/catch-soccer.webp",
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=soundbar.rebuild.game" },
        { label: "Playgama", url: "https://playgama.com/game/catch-the-ball-soccer-beats" }
      ]
    },
    {
      section: "classic", name: "Meme Songs", title: "Мем Песни на Яндекс Играх", genre: ["Music"], img: "img/meme-songs.webp",
      links: [{ label: "Yandex Games", url: "https://yandex.ru/games/app/536160" }]
    },
    {
      section: "classic", name: "Mem Dunk", title: "Мем Данк на Яндекс Играх", genre: ["Arcade"], img: "img/mem-dunk.webp",
      links: [{ label: "Yandex Games", url: "https://yandex.ru/games/app/477586" }]
    },
    {
      section: "classic", name: "DJ Beat", title: "DJ Beat Challenge: Tap the Music Beat", genre: ["Rhythm"], img: "img/dj-beat.webp",
      links: [{ label: "Roblox", url: "https://www.roblox.com/games/78846174667860/DJ-Beat-Challenge-Tap-the-Music-Beat" }]
    }
  ],
  // Пустой адрес скрывает иконку.
  social: {
    instagram: "https://www.instagram.com/crazyblox.studio/",
    tiktok: "https://www.tiktok.com/@crazybloxgames",
    youtube: "https://www.youtube.com/@crazybloxgames",
    telegram: "https://t.me/crazyblox_games",
    vk: ""
  }
};
