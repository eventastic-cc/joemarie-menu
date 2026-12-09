// ─────────────────────────────────────────────────────────────
//  JoeMarie Patisserie — menu data
//  Edit names, prices and descriptions here.
//  Photos go in /public/images (file name = "image" below).
//  If a photo is missing, the emoji is shown instead.
// ─────────────────────────────────────────────────────────────

export const CURRENCY = '$'

// unit (optional) is shown next to the price, e.g. "per scoop".
export const categories = [
  {
    id: 'ice-cream',
    name: 'Ice Cream',
    tagline: 'Scoops made fresh every morning',
    emoji: '🍨',
    image: 'cat-icecream.jpg',
    unit: 'per scoop',
    color: '#f4b6c2',
  },
  {
    id: 'macarons',
    name: 'Macarons',
    tagline: 'Delicate French almond shells',
    emoji: '🧁',
    image: 'cat-macarons.jpg',
    color: '#e9a6a6',
  },
  {
    id: 'cakes',
    name: 'Cakes',
    tagline: 'Whole cakes for every celebration',
    emoji: '🎂',
    image: 'cat-cakes.jpg',
    color: '#f2c6b4',
  },
  {
    id: 'pastries',
    name: 'Pastries',
    tagline: 'Buttery, flaky, baked daily',
    emoji: '🥐',
    image: 'cat-pastries.jpg',
    color: '#f0cfa8',
  },
  {
    id: 'cookies',
    name: 'Cookies',
    tagline: 'Soft centres, crisp edges',
    emoji: '🍪',
    image: 'cat-cookies.jpg',
    color: '#e8c3a0',
  },
  {
    id: 'donuts',
    name: 'Donuts',
    tagline: 'Glazed, filled and sprinkled',
    emoji: '🍩',
    image: 'cat-donuts.jpg',
    color: '#f3b4cf',
  },
]

export const products = [
  // Ice cream (priced per scoop)
  { id: 'vanilla', category: 'ice-cream', name: 'Vanilla', price: 3, emoji: '🍦', image: 'vanilla.jpg', description: 'Madagascar vanilla bean', tint: '#fdeedd' },
  { id: 'chocolate', category: 'ice-cream', name: 'Chocolate', price: 3.5, emoji: '🍫', image: 'chocolate.jpg', description: 'Dark Belgian chocolate', tint: '#f6dccb' },
  { id: 'strawberry', category: 'ice-cream', name: 'Strawberry', price: 3, emoji: '🍓', image: 'strawberry.jpg', description: 'Fresh strawberry ripple', tint: '#fde1e6' },
  { id: 'pistachio', category: 'ice-cream', name: 'Pistachio', price: 4, emoji: '🍵', image: 'pistachio.jpg', description: 'Roasted Sicilian pistachio', tint: '#e8f2dc' },
  { id: 'salted-caramel', category: 'ice-cream', name: 'Salted Caramel', price: 3.5, emoji: '🍮', image: 'caramel.jpg', description: 'Caramel with sea salt flakes', tint: '#fbe6cf' },
  { id: 'mango', category: 'ice-cream', name: 'Mango Sorbet', price: 3, emoji: '🥭', image: 'mango.jpg', description: 'Dairy-free, bright and fruity', tint: '#fff0cc' },

  // Macarons
  { id: 'macaron-raspberry', category: 'macarons', name: 'Raspberry Macaron', price: 2, emoji: '🌸', image: 'macaron.jpg', description: 'Classic French pastry with raspberry cream', about: 'Crisp almond shells sandwiching a tangy raspberry ganache. Sold individually or in boxes of 6 and 12.', rating: 4.8, reviews: '2.1k' },
  { id: 'macaron-lemon', category: 'macarons', name: 'Lemon Macaron', price: 2, emoji: '🍋', image: 'macaron-lemon.jpg', description: 'Zesty lemon curd filling', about: 'Bright lemon curd balanced with a sweet almond shell. A JoeMarie favourite in summer.', rating: 4.7, reviews: '1.4k' },
  { id: 'macaron-pistachio', category: 'macarons', name: 'Pistachio Macaron', price: 2.5, emoji: '💚', image: 'macaron-pistachio.jpg', description: 'Pistachio buttercream', about: 'Made with roasted pistachio paste and a hint of orange blossom.', rating: 4.9, reviews: '980' },
  { id: 'macaron-box', category: 'macarons', name: 'Box of 12', price: 22, emoji: '🎁', image: 'macaron-box.jpg', description: 'Assorted flavours, gift boxed', about: 'Twelve assorted macarons in our signature pink box, tied with a ribbon. Perfect as a gift.', rating: 5, reviews: '640' },

  // Cakes
  { id: 'cake-strawberry', category: 'cakes', name: 'Strawberry Fraisier', price: 38, emoji: '🍰', image: 'cake-fraisier.jpg', description: 'Genoise, mousseline & fresh strawberries', about: 'Light sponge layered with vanilla mousseline cream and whole fresh strawberries. Serves 8.', rating: 4.9, reviews: '820', serves: 8 },
  { id: 'cake-chocolate', category: 'cakes', name: 'Triple Chocolate', price: 42, emoji: '🎂', image: 'cake-chocolate.jpg', description: 'Dark, milk and white chocolate mousse', about: 'Three layers of chocolate mousse on a crunchy praline base. Serves 10.', rating: 4.8, reviews: '1.2k', serves: 10 },
  { id: 'cake-redvelvet', category: 'cakes', name: 'Red Velvet', price: 36, emoji: '❤️', image: 'cake-redvelvet.jpg', description: 'Cream cheese frosting', about: 'Soft red velvet sponge with a silky cream cheese frosting. Serves 8.', rating: 4.7, reviews: '760', serves: 8 },
  { id: 'cake-cheesecake', category: 'cakes', name: 'Berry Cheesecake', price: 34, emoji: '🥧', image: 'cake-cheesecake.jpg', description: 'Baked New York style', about: 'Creamy baked cheesecake topped with a mixed berry compote. Serves 8.', rating: 4.8, reviews: '930', serves: 8 },

  // Pastries
  { id: 'croissant', category: 'pastries', name: 'Butter Croissant', price: 2.5, emoji: '🥐', image: 'croissant.jpg', description: 'French butter, 27 layers', about: 'Laminated over three days with French butter for a shatteringly crisp, honeycomb crumb.', rating: 4.9, reviews: '3.2k' },
  { id: 'pain-chocolat', category: 'pastries', name: 'Pain au Chocolat', price: 3, emoji: '🍫', image: 'pain-chocolat.jpg', description: 'Two bars of dark chocolate', about: 'Our croissant dough wrapped around two batons of dark chocolate.', rating: 4.8, reviews: '2.4k' },
  { id: 'eclair', category: 'pastries', name: 'Chocolate Éclair', price: 4, emoji: '🥖', image: 'eclair.jpg', description: 'Choux with chocolate cream', about: 'Crisp choux pastry filled with chocolate crème pâtissière and glazed with ganache.', rating: 4.7, reviews: '1.1k' },
  { id: 'mille-feuille', category: 'pastries', name: 'Mille-feuille', price: 5, emoji: '🍮', image: 'millefeuille.jpg', description: 'Puff pastry & vanilla cream', about: 'Caramelised puff pastry layered with Madagascar vanilla cream.', rating: 4.8, reviews: '870' },

  // Cookies
  { id: 'cookie-choc', category: 'cookies', name: 'Cookie', price: 2, emoji: '🍪', image: 'cookie.jpg', description: 'American cookie with chocolate chip', about: 'Brown butter dough loaded with dark chocolate chips and a pinch of sea salt.', rating: 4.8, reviews: '2.8k' },
  { id: 'cookie-redvelvet', category: 'cookies', name: 'Red Velvet Cookie', price: 2.5, emoji: '❤️', image: 'cookie-redvelvet.jpg', description: 'White chocolate chunks', about: 'Soft red velvet cookie studded with white chocolate chunks.', rating: 4.6, reviews: '940' },
  { id: 'cookie-oat', category: 'cookies', name: 'Oat & Raisin', price: 2, emoji: '🌾', image: 'cookie-oat.jpg', description: 'Cinnamon spiced', about: 'Chewy oats, plump raisins and a warm hint of cinnamon.', rating: 4.5, reviews: '610' },

  // Donuts
  { id: 'donut-pink', category: 'donuts', name: 'Pink Glaze Donut', price: 2.5, emoji: '🍩', image: 'donut.jpg', description: 'Flavours included: vanilla bean', about: 'Brioche donut dipped in a strawberry glaze and finished with sprinkles.', rating: 4.7, reviews: '1.9k' },
  { id: 'donut-boston', category: 'donuts', name: 'Boston Cream', price: 3, emoji: '🍩', image: 'donut-boston.jpg', description: 'Custard filled, chocolate top', about: 'Filled with vanilla custard and topped with a glossy chocolate glaze.', rating: 4.8, reviews: '1.3k' },
  { id: 'donut-pistachio', category: 'donuts', name: 'Pistachio Donut', price: 3.5, emoji: '🍩', image: 'donut-pistachio.jpg', description: 'Pistachio cream filling', about: 'Sugar-dusted brioche filled with silky pistachio cream.', rating: 4.9, reviews: '720' },
]

export const getCategory = (id) => categories.find((c) => c.id === id)
export const getProduct = (id) => products.find((p) => p.id === id)
export const productsIn = (categoryId) => products.filter((p) => p.category === categoryId)
export const amount = (n) => Number(n).toFixed(2).replace(/\.00$/, '')
export const money = (n) => `${CURRENCY}${amount(n)}`

// Home screen "Today's pick" card: the first item of every category.
export const todaysPicks = () => categories.map((c) => productsIn(c.id)[0]).filter(Boolean)

// Home screen "Recommended" list: the best rated items.
export const mostLoved = (n = 6) =>
  products.filter((p) => p.rating).sort((a, b) => b.rating - a.rating).slice(0, n)
