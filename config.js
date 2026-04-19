const CONFIG = {
  pageTitle:       "My Game Portfolio",
  navbarBrand:     "Özlem Gözde Özkan Gürkan",
  heroHeading:     "Özlem Gözde Özkan Gürkan",
  heroSubtitle:    "Marketing Generalist",
  navLinks: {
    home:   "Home",
    games:  "Games",
  },
  gamesSectionHeading: "My Games",

  games: [
    // ── Search & Hidden Object Games ──────────────────────────────────────
    {
      id: "search-it",
      name: "Search It - Hidden Objects",
      icon: "games/search-it/icon.png",
      playables: [
        { name: "Art Room",           path: "games/search-it/art-room/",           icon: "games/search-it/icon.png" },
        { name: "Autumn Camp",        path: "games/search-it/autumn-camp/",        icon: "games/search-it/icon.png" },
        { name: "Beauty Salon",       path: "games/search-it/beauty-salon/",       icon: "games/search-it/icon.png" },
        { name: "Book Street",        path: "games/search-it/book-street/",        icon: "games/search-it/icon.png" },
        { name: "Cat Hotel",          path: "games/search-it/cat-hotel/",          icon: "games/search-it/icon.png" },
        { name: "Chemical Lab",       path: "games/search-it/chemical/",           icon: "games/search-it/icon.png" },
        { name: "Circus",             path: "games/search-it/circus/",             icon: "games/search-it/icon.png" },
        { name: "Creepy Island",      path: "games/search-it/creepy-island/",      icon: "games/search-it/icon.png" },
        { name: "Fairytale",          path: "games/search-it/fairytale/",          icon: "games/search-it/icon.png" },
        { name: "Fantastic Village",  path: "games/search-it/fantastic-village/",  icon: "games/search-it/icon.png" },
        { name: "Fox House",          path: "games/search-it/fox-house/",          icon: "games/search-it/icon.png" },
        { name: "Grand Hotel",        path: "games/search-it/grand-hotel/",        icon: "games/search-it/icon.png" },
        { name: "Halloween",          path: "games/search-it/halloween/",          icon: "games/search-it/icon.png" },
        { name: "Luxury Restaurant",  path: "games/search-it/luxury-restaurant/",  icon: "games/search-it/icon.png" },
        { name: "Mouse House",        path: "games/search-it/mouse-house/",        icon: "games/search-it/icon.png" },
        { name: "Newspaper",          path: "games/search-it/newspaper/",          icon: "games/search-it/icon.png" },
        { name: "Pajama Party",       path: "games/search-it/pajama-party/",       icon: "games/search-it/icon.png" },
        { name: "Pet Park",           path: "games/search-it/pet-park/",           icon: "games/search-it/icon.png" },
        { name: "Snail House",        path: "games/search-it/snail-house/",        icon: "games/search-it/icon.png" },
        { name: "Vintage Bank",       path: "games/search-it/vintage-bank/",       icon: "games/search-it/icon.png" },
        { name: "Christmas",          path: "games/search-it/christmas/",          icon: "games/search-it/icon.png" },
      ],
    },
    {
      id: "find-hidden-objects",
      name: "Find Hidden Objects - Spot It!",
      icon: "games/find-hidden-objects/icon.png",
      playables: [
        { name: "Spot It!",           path: "games/find-hidden-objects/",           icon: "games/find-hidden-objects/icon.png" },
        { name: "Bathroom",           path: "games/find-hidden-objects/bathroom/",  icon: "games/find-hidden-objects/icon.png" },
        { name: "Key",                path: "games/find-hidden-objects/key/",       icon: "games/find-hidden-objects/icon.png" },
        { name: "Strawberry",         path: "games/find-hidden-objects/strawberry/",icon: "games/find-hidden-objects/icon.png" },
        { name: "Backyard",           path: "games/find-hidden-objects/backyard/",  icon: "games/find-hidden-objects/icon.png" },
        { name: "Christmas Cat",      path: "games/find-hidden-objects/christmas-cat/", icon: "games/find-hidden-objects/icon.png" },
      ],
    },
    {
      id: "hidden-tales",
      name: "Hidden Tales - Find Objects!",
      icon: "games/hidden-tales-frog/icon.png",
      playables: [
        { name: "Frog",       path: "games/hidden-tales-frog/",        icon: "games/hidden-tales-frog/icon.png" },
        { name: "California", path: "games/hidden-tales-california/",  icon: "games/hidden-tales-california/icon.png" },
      ],
    },
    {
      id: "find-differences",
      name: "Find Differences Search & Spot",
      icon: "games/find-differences/icon.png",
      playables: [
        { name: "Find Differences", path: "games/find-differences/", icon: "games/find-differences/icon.png" },
      ],
    },
    {
      id: "find-master",
      name: "Find Master - Spot Differences",
      icon: "games/find-master/icon.png",
      playables: [
        { name: "Find Master", path: "games/find-master/", icon: "games/find-master/icon.png" },
      ],
    },

    // ── Words of Wonders Series ───────────────────────────────────────────
    {
      id: "wow-crossword",
      name: "Words of Wonders: Crossword",
      icon: "games/wow/icon.png",
      playables: [
        { name: "Words of Wonders: Crossword", path: "games/wow/",                    icon: "games/wow/icon.png" },
        { name: "Colafast",                    path: "games/wow/colafast4/",           icon: "games/wow/icon.png" },
        { name: "Category (Easy-Medium-Hard)", path: "games/wow/category-levels/",    icon: "games/wow/icon.png" },
        { name: "One Image Carousel",          path: "games/wow/one-image-carousel/", icon: "games/wow/icon.png" },
        { name: "100 Days Glow",               path: "games/wow/glow-100d/",          icon: "games/wow/icon.png" },
        { name: "Opponent Mode",               path: "games/wow/opponent/",            icon: "games/wow/icon.png" },
        { name: "Uncrossed Background",        path: "games/wow/uncrossed-bg/",       icon: "games/wow/icon.png" },
        { name: "Hexa Mahjong",                path: "games/wow/hexa-mahjong/",       icon: "games/wow/icon.png" },
        { name: "Wheel & Arrow Selection",     path: "games/wow/wheel-arrow/",        icon: "games/wow/icon.png" },
      ],
    },
    {
      id: "wow-search",
      name: "Words of Wonders: Search",
      icon: "games/wow-search/icon.jpg",
      playables: [
        { name: "Words of Wonders: Search", path: "games/wow-search/", icon: "games/wow-search/icon.jpg" },
      ],
    },
    {
      id: "wow-guru",
      name: "Words of Wonders: Guru",
      icon: "games/wow-guru/icon.png",
      playables: [
        { name: "Words of Wonders: Guru", path: "games/wow-guru/",           icon: "games/wow-guru/icon.png" },
        { name: "Word Twist",             path: "games/wow-guru/word-twist/", icon: "games/wow-guru/icon.png" },
      ],
    },
    {
      id: "wow-zen",
      name: "Words of Wonders: Zen",
      icon: "games/wow-zen/icon.png",
      playables: [
        { name: "Easy-Normal-Hard",      path: "games/wow-zen/difficulty-levels/", icon: "games/wow-zen/icon.png" },
        { name: "Amazon New Level",      path: "games/wow-zen/amazon-new-level/",  icon: "games/wow-zen/icon.png" },
        { name: "3 Word Hint",           path: "games/wow-zen/3-word-hint/",       icon: "games/wow-zen/icon.png" },
        { name: "Daily Planet",          path: "games/wow-zen/daily-planet/",      icon: "games/wow-zen/icon.png" },
        { name: "5 Level Owl",           path: "games/wow-zen/5-level-owl/",       icon: "games/wow-zen/icon.png" },
        { name: "Selectable Background", path: "games/wow-zen/selectable-bg/",     icon: "games/wow-zen/icon.png" },
      ],
    },

    // ── Word & Puzzle Games ───────────────────────────────────────────────
    {
      id: "word-master",
      name: "Word Master",
      icon: "games/word-master-image/icon.png",
      playables: [
        { name: "Image Version",    path: "games/word-master-image/",    icon: "games/word-master-image/icon.png" },
        { name: "Gameplay Version", path: "games/word-master-gameplay/", icon: "games/word-master-gameplay/icon.png" },
      ],
    },
    {
      id: "word-mosaic",
      name: "Word Mosaic",
      icon: "games/word-mosaic/icon.png",
      playables: [
        { name: "Word Mosaic", path: "games/word-mosaic/", icon: "games/word-mosaic/icon.png" },
      ],
    },
    {
      id: "cross-numbers",
      name: "Crossnumbers - Puzzle Games",
      icon: "games/cross-numbers/icon.png",
      playables: [
        { name: "Cross Numbers", path: "games/cross-numbers/", icon: "games/cross-numbers/icon.png" },
      ],
    },

    // ── Match & Strategy Games ────────────────────────────────────────────
    {
      id: "town-match",
      name: "Town Match!",
      icon: "games/town-match/icon.jpg",
      playables: [
        { name: "Town Match",      path: "games/town-match/",           icon: "games/town-match/icon.jpg" },
        { name: "Thief Mix",       path: "games/town-match/thief-mix/", icon: "games/town-match/icon.jpg" },
        { name: "Thief New Map",   path: "games/town-match/thief-new-map/", icon: "games/town-match/icon.jpg" },
        { name: "Wild West",       path: "games/town-match/wild-west/", icon: "games/town-match/icon.jpg" },
      ],
    },
    {
      id: "ludus",
      name: "Ludus",
      icon: "games/ludus/icon.png",
      playables: [
        { name: "Archer Girl", path: "games/ludus/archer-girl/", icon: "games/ludus/icon.png" },
      ],
    },

    // ── Casual & Other Games ──────────────────────────────────────────────
    {
      id: "paradise-paws",
      name: "Paradise Paws",
      icon: "games/paradise-paws/icon.png",
      playables: [
        { name: "Rebuild Sanctuaries", path: "games/paradise-paws/rebuild-sanctuaries/", icon: "games/paradise-paws/icon.png" },
        { name: "Save Mama",           path: "games/paradise-paws/save-mama/",           icon: "games/paradise-paws/icon.png" },
        { name: "Spin for Materials",  path: "games/paradise-paws/spin-for-materials/",  icon: "games/paradise-paws/icon.png" },
        { name: "Rising Tide",         path: "games/paradise-paws/rising-tide/",         icon: "games/paradise-paws/icon.png" },
        { name: "Spring Puzzle",       path: "games/paradise-paws/spring-puzzle/",            icon: "games/paradise-paws/icon.png" },
        { name: "Clear Path for Snowballs", path: "games/paradise-paws/clear-path-for-snowballs/", icon: "games/paradise-paws/icon.png" },
      ],
    },
    {
      id: "jigsaw-puzzle",
      name: "Jigsaw Puzzles - Art Gallery",
      icon: "games/jigsaw-puzzle/icon.png",
      playables: [
        { name: "Jigsaw Puzzle", path: "games/jigsaw-puzzle/", icon: "games/jigsaw-puzzle/icon.png" },
      ],
    },
  ],
};
