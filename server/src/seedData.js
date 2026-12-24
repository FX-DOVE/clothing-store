// Tailor Studio sample style gallery (catalog version: tailor-v1)
// Images: free-license photos from Pexels (Pexels license), each checked to show the garment.
export const CATALOG_VERSION = 'tailor-v1';

export const categories = [
  {
    "id": "men",
    "name": "Men",
    "description": "Agbada, senator, kaftan, native two-piece and tailored suits for men"
  },
  {
    "id": "women",
    "name": "Women",
    "description": "Ankara gowns, iro and buba, evening gowns, corporate wear and bridal outfits for women"
  },
  {
    "id": "kids",
    "name": "Kids",
    "description": "Traditional outfits for children, sewn in soft and comfortable fabric"
  },
  {
    "id": "traditional",
    "name": "Traditional",
    "description": "Native and traditional wear for weddings, ceremonies and celebrations"
  },
  {
    "id": "corporate",
    "name": "Corporate",
    "description": "Smart suits and office wear tailored for a professional finish"
  }
];

const px = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1000`;

export const products = [
  {
    id: 't1',
    name: "Embroidered Agbada Set",
    brand: 'Tailor Studio',
    category: 'men',
    tags: ["traditional","men"],
    price: 85000,
    description:
      "A flowing three-piece agbada with detailed embroidery across the chest and sleeves, worn over a matching inner top and trousers. Cut generously for weddings, chieftaincy events and celebrations.",
    sizes: [],
    colors: [],
    images: [px(37283126), px(35405978)],
    featured: true,
  },
  {
    id: 't2',
    name: "Burgundy Agbada with Cap",
    brand: 'Tailor Studio',
    category: 'men',
    tags: ["traditional","men"],
    price: 95000,
    description:
      "A rich burgundy agbada with tonal embroidery and a matching cap. A classic choice for grooms, fathers of the bride and special occasions.",
    sizes: [],
    colors: [],
    images: [px(33714509), px(31485660)],
    featured: true,
  },
  {
    id: 't3',
    name: "Senator Native Wear",
    brand: 'Tailor Studio',
    category: 'men',
    tags: ["men","corporate"],
    price: 45000,
    description:
      "A clean, tailored senator set with a round neckline and subtle chest embroidery. Smart enough for the office, comfortable enough for weekend events.",
    sizes: [],
    colors: [],
    images: [px(34362606)],
    featured: true,
  },
  {
    id: 't4',
    name: "Long Sleeve Kaftan",
    brand: 'Tailor Studio',
    category: 'men',
    tags: ["men","traditional"],
    price: 35000,
    description:
      "A simple, elegant long kaftan with a neat placket and side pockets. Easy to wear to Friday prayers, family gatherings and everyday outings.",
    sizes: [],
    colors: [],
    images: [px(38188451)],
    featured: false,
  },
  {
    id: 't5',
    name: "Sky Blue Senator Set",
    brand: 'Tailor Studio',
    category: 'men',
    tags: ["men","traditional"],
    price: 50000,
    description:
      "A light blue senator outfit with contrast embroidery along the neckline and cuffs, finished with a matching cap.",
    sizes: [],
    colors: [],
    images: [px(35100573)],
    featured: false,
  },
  {
    id: 't6',
    name: "Classic Native Two-Piece",
    brand: 'Tailor Studio',
    category: 'men',
    tags: ["men"],
    price: 30000,
    description:
      "A relaxed two-piece of a long-sleeve top and matching trousers in a soft neutral tone. A dependable everyday native look, sewn to your measurements.",
    sizes: [],
    colors: [],
    images: [px(34275050)],
    featured: false,
  },
  {
    id: 't7',
    name: "Patterned Native Top and Trousers",
    brand: 'Tailor Studio',
    category: 'men',
    tags: ["men","traditional"],
    price: 40000,
    description:
      "A traditional native set with fine patterned detailing around the neck and front, paired with straight trousers and a fitted cap.",
    sizes: [],
    colors: [],
    images: [px(29386184)],
    featured: false,
  },
  {
    id: 't8',
    name: "Tailored Two-Piece Suit",
    brand: 'Tailor Studio',
    category: 'men',
    tags: ["corporate","men"],
    price: 70000,
    description:
      "A sharp, made-to-measure suit with a fitted jacket and matching trousers. Ideal for work, interviews, weddings and formal events.",
    sizes: [],
    colors: [],
    images: [px(34687894), px(33844621)],
    featured: true,
  },
  {
    id: 't9',
    name: "Ankara Print Shirt",
    brand: 'Tailor Studio',
    category: 'men',
    tags: ["men"],
    price: 18000,
    description:
      "A short-sleeve shirt in bold Ankara print with a camp collar. A colourful, relaxed option for casual Fridays and outings.",
    sizes: [],
    colors: [],
    images: [px(41251797), px(34612319)],
    featured: false,
  },
  {
    id: 't10',
    name: "Ankara Fitted Gown",
    brand: 'Tailor Studio',
    category: 'women',
    tags: ["women","traditional"],
    price: 45000,
    description:
      "A floor-length Ankara gown with a fitted bodice, off-shoulder neckline and full sleeves. Made to flatter your shape for parties and celebrations.",
    sizes: [],
    colors: [],
    images: [px(38171942), px(33939066)],
    featured: true,
  },
  {
    id: 't11',
    name: "Iro and Buba with Gele",
    brand: 'Tailor Studio',
    category: 'women',
    tags: ["traditional","women"],
    price: 55000,
    description:
      "The classic Yoruba iro and buba in blue patterned fabric, styled with a matching gele head tie. Elegant for weddings, naming ceremonies and festive days.",
    sizes: [],
    colors: [],
    images: [px(37550056)],
    featured: true,
  },
  {
    id: 't12',
    name: "Ankara Wrapper Set",
    brand: 'Tailor Studio',
    category: 'women',
    tags: ["traditional","women"],
    price: 50000,
    description:
      "A coordinated Ankara blouse and wrapper with a statement gele. Sewn to your measurements and finished with neat, strong seams.",
    sizes: [],
    colors: [],
    images: [px(36691587)],
    featured: false,
  },
  {
    id: 't13',
    name: "Ankara Peplum Top and Skirt",
    brand: 'Tailor Studio',
    category: 'women',
    tags: ["women","traditional"],
    price: null,
    description:
      "A fitted Ankara peplum blouse paired with a long matching skirt and a sculpted gele. A bold look for owambe parties and family events.",
    sizes: [],
    colors: [],
    images: [px(34584334)],
    featured: false,
  },
  {
    id: 't14',
    name: "Traditional Bridal Attire",
    brand: 'Tailor Studio',
    category: 'women',
    tags: ["traditional","women"],
    price: null,
    description:
      "A bridal outfit in rich red lace with coral beads and a matching headpiece. Designed with care for your traditional wedding day.",
    sizes: [],
    colors: [],
    images: [px(37967789), px(32295187)],
    featured: true,
  },
  {
    id: 't15',
    name: "Evening Gown",
    brand: 'Tailor Studio',
    category: 'women',
    tags: ["women"],
    price: 60000,
    description:
      "A graceful floor-length evening gown with long sleeves and delicate detailing. Perfect for dinners, award nights and receptions.",
    sizes: [],
    colors: [],
    images: [px(33890249), px(37529061)],
    featured: false,
  },
  {
    id: 't16',
    name: "Corporate Dress and Blazer",
    brand: 'Tailor Studio',
    category: 'women',
    tags: ["corporate","women"],
    price: 55000,
    description:
      "A tailored blazer with matching trousers or skirt for a polished office look. Clean lines, comfortable fit, made to your size.",
    sizes: [],
    colors: [],
    images: [px(31762170)],
    featured: false,
  },
  {
    id: 't17',
    name: "Ankara Maxi Dress",
    brand: 'Tailor Studio',
    category: 'women',
    tags: ["women"],
    price: 35000,
    description:
      "A flowing Ankara maxi dress with a fitted waist and soft skirt. Comfortable, colourful and easy to wear from day to evening.",
    sizes: [],
    colors: [],
    images: [px(34328277)],
    featured: false,
  },
  {
    id: 't18',
    name: "Kids Traditional Outfit",
    brand: 'Tailor Studio',
    category: 'kids',
    tags: ["kids","traditional"],
    price: 15000,
    description:
      "A miniature traditional outfit for little ones, complete with a matching cap. Sewn in soft, comfortable fabric for birthdays, weddings and cultural days.",
    sizes: [],
    colors: [],
    images: [px(33998689), px(33536912)],
    featured: false,
  },
];
