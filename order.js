// Порядок игр на главной. Этот файл перезаписывает страница _tools/order.html (её открывает владелец).
// Сверху вниз = порядок на сайте. section — блок: featured (самый верх, большой баннер), top, new, popular, partner, classic.
// show: false — игра скрыта. Игры, которых тут нет, идут в конце своего блока из games.js.
window.CRAZYBLOX_ORDER = [
  { id: "meow-choir", section: "featured", show: true },
  { id: "santa-sled-rush", section: "featured", show: true },
  { id: "ballblox-party", section: "top", show: true },
  { id: "swipe-crush", section: "top", show: true },
  { id: "minecart-gem-sort-puzzle", section: "top", show: true },
  { id: "wall-smash-run", section: "new", show: true },
  { id: "egg-tsunami-escape", section: "new", show: true },
  { id: "speed-gates-racing", section: "new", show: true },
  { id: "paper-plane-rings", section: "new", show: true },
  { id: "obby-prison-escape", section: "popular", show: true },
  { id: "new-chat", section: "popular", show: true },
  { id: "tindly-swipe-chat", section: "popular", show: true },
  { id: "steal-an-egg-3d", section: "partner", show: true },
  { id: "meme-clicker", section: "classic", show: true },
  { id: "meme-cat-songs", section: "classic", show: true },
  { id: "merge-brainrot", section: "classic", show: true },
  { id: "guess-the-meme", section: "classic", show: true },
  { id: "memory-cards", section: "classic", show: true },
  { id: "music-tunnel", section: "classic", show: true },
  { id: "soccer-star", section: "classic", show: true },
  { id: "catch-soccer-ball", section: "classic", show: true },
  { id: "meme-songs", section: "classic", show: true },
  { id: "mem-dunk", section: "classic", show: true },
  { id: "dj-beat", section: "classic", show: true }
];
