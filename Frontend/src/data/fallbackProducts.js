import jacketMen1 from "../assets/jacket for men.jpg";
import jacketMen2 from "../assets/jacket for men1.jpg";
import jacketMen3 from "../assets/jacket for men2.jpg";
import jacketWomen1 from "../assets/jacket for women.jpg";
import jacketWomen2 from "../assets/jacket for women1.jpg";
import jacketWomen3 from "../assets/jacket for women2.jpg";
import jacketKids1 from "../assets/jacket for kids.jpg";
import jacketKids2 from "../assets/jacket for kids1.jpg";
import jacketKidsGirl1 from "../assets/jacket for kids girl.jpg";
import shirtMen1 from "../assets/shirtman1.jpg";
import shirtMen2 from "../assets/shirtman11.jpg";
import shirtMen3 from "../assets/shirtman2.jpg";
import shirtWomen1 from "../assets/shirtwomen1.jpg";
import shirtWomen2 from "../assets/shirtwomen11.jpg";
import shirtWomen3 from "../assets/shirtwomen2.jpg";
import pantMen1 from "../assets/pantman1.jpg";
import pantMen2 from "../assets/pantman11.webp";
import pantWomen1 from "../assets/pantwoman1.jpg";
import pantWomen2 from "../assets/pantwoman11.jpg";
import tshirtMen1 from "../assets/t-shirtman1.jpg";
import tshirtMen2 from "../assets/t-shirtman2.jpg";
import tshirtWomen1 from "../assets/t-shirtwomen1.jpg";
import tshirtWomen2 from "../assets/t-shirtwomen2.jpg";
import kidswear1 from "../assets/kidswear1.jpg";
import kidswear2 from "../assets/kidswear2.jpg";
import kidspant1 from "../assets/kidspant1.webp";
import kidspant2 from "../assets/kidspant2.jpg";
import kidtshirt1 from "../assets/kidt-shirt1.jpg";
import kidtshirt2 from "../assets/kidt-shirt2.jpg";

export const FALLBACK_PRODUCTS = [
  {
    _id: "vc-men-jkt-01",
    name: "Urban Utility Bomber Jacket",
    category: "Men",
    subCategory: "Winterwear",
    price: 2199,
    originalPrice: 2999,
    discount: 27,
    rating: 4.8,
    reviewCount: 142,
    stock: 18,
    bestseller: true,
    sizes: ["S", "M", "L", "XL"],
    image: [jacketMen1, jacketMen2, jacketMen3],
    description:
      "Structured heavyweight cotton-twill bomber jacket with ribbed cuffs, dual utility pockets, and breathable satin lining for crisp evenings.",
  },
  {
    _id: "vc-women-jkt-01",
    name: "Cropped Tailored Studio Jacket",
    category: "Women",
    subCategory: "Winterwear",
    price: 2399,
    originalPrice: 3199,
    discount: 25,
    rating: 4.9,
    reviewCount: 189,
    stock: 14,
    bestseller: true,
    sizes: ["XS", "S", "M", "L"],
    image: [jacketWomen1, jacketWomen2, jacketWomen3],
    description:
      "Minimalist cropped silhouette crafted from brushed wool-blend fabric with matte hardware and clean lapel tailoring.",
  },
  {
    _id: "vc-men-shirt-01",
    name: "Oxford Button-Down Casual Shirt",
    category: "Men",
    subCategory: "Topwear",
    price: 1299,
    originalPrice: 1699,
    discount: 24,
    rating: 4.6,
    reviewCount: 96,
    stock: 25,
    bestseller: true,
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: [shirtMen1, shirtMen2, shirtMen3],
    description:
      "100% combed Oxford cotton shirt with a relaxed tailored fit, mother-of-pearl buttons, and wrinkle-resistant finish.",
  },
  {
    _id: "vc-women-shirt-01",
    name: "Relaxed Poplin Wrap Shirt",
    category: "Women",
    subCategory: "Topwear",
    price: 1399,
    originalPrice: 1899,
    discount: 26,
    rating: 4.7,
    reviewCount: 114,
    stock: 20,
    bestseller: true,
    sizes: ["XS", "S", "M", "L", "XL"],
    image: [shirtWomen1, shirtWomen2, shirtWomen3],
    description:
      "Crisp organic cotton poplin shirt with dropped shoulders and an effortless drape suitable for office or weekend styling.",
  },
  {
    _id: "vc-men-pant-01",
    name: "Slim Tapered Chino Trousers",
    category: "Men",
    subCategory: "Bottomwear",
    price: 1499,
    originalPrice: 1999,
    discount: 25,
    rating: 4.5,
    reviewCount: 83,
    stock: 22,
    bestseller: false,
    sizes: ["30", "32", "34", "36"],
    image: [pantMen1, pantMen2],
    description:
      "Stretch-cotton chinos engineered for all-day comfort with a clean tapered leg and reinforced seam stitching.",
  },
  {
    _id: "vc-women-pant-01",
    name: "High-Waist Wide-Leg Pleated Trousers",
    category: "Women",
    subCategory: "Bottomwear",
    price: 1649,
    originalPrice: 2199,
    discount: 25,
    rating: 4.8,
    reviewCount: 131,
    stock: 16,
    bestseller: true,
    sizes: ["XS", "S", "M", "L"],
    image: [pantWomen1, pantWomen2],
    description:
      "Fluid high-waisted trousers featuring front pleats, deep side pockets, and a flattering elongated drape.",
  },
  {
    _id: "vc-men-tee-01",
    name: "Heavyweight Supima Crewneck Tee",
    category: "Men",
    subCategory: "Topwear",
    price: 799,
    originalPrice: 999,
    discount: 20,
    rating: 4.7,
    reviewCount: 210,
    stock: 40,
    bestseller: true,
    sizes: ["S", "M", "L", "XL"],
    image: [tshirtMen1, tshirtMen2],
    description:
      "240 GSM ultra-soft Supima cotton t-shirt with a structured collar that holds its shape wash after wash.",
  },
  {
    _id: "vc-women-tee-01",
    name: "Everyday Ribbed Cotton Tee",
    category: "Women",
    subCategory: "Topwear",
    price: 749,
    originalPrice: 999,
    discount: 25,
    rating: 4.6,
    reviewCount: 158,
    stock: 32,
    bestseller: false,
    sizes: ["XS", "S", "M", "L"],
    image: [tshirtWomen1, tshirtWomen2],
    description:
      "Breathable cotton-modal blend tee with a flattering slim fit and soft-touch finish for effortless layering.",
  },
  {
    _id: "vc-kids-jkt-01",
    name: "Kids Quilted Explorer Puffer Jacket",
    category: "Kids",
    subCategory: "Winterwear",
    price: 1399,
    originalPrice: 1899,
    discount: 26,
    rating: 4.8,
    reviewCount: 64,
    stock: 15,
    bestseller: true,
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: [jacketKids1, jacketKids2],
    description:
      "Lightweight insulated puffer jacket with water-repellent shell and cozy fleece-lined hood for active kids.",
  },
  {
    _id: "vc-kids-girl-jkt-01",
    name: "Girls Pastel Fleece Zip Jacket",
    category: "Kids",
    subCategory: "Winterwear",
    price: 1299,
    originalPrice: 1699,
    discount: 24,
    rating: 4.7,
    reviewCount: 51,
    stock: 19,
    bestseller: false,
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: [jacketKidsGirl1, kidswear1],
    description:
      "Ultra-plush sherpa fleece jacket with easy-glide zipper and snug elastic trim for everyday warmth.",
  },
  {
    _id: "vc-kids-set-01",
    name: "Kids Cotton Co-ord Play Set",
    category: "Kids",
    subCategory: "Topwear",
    price: 999,
    originalPrice: 1399,
    discount: 29,
    rating: 4.6,
    reviewCount: 73,
    stock: 28,
    bestseller: false,
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: [kidswear1, kidswear2],
    description:
      "Soft 100% organic cotton two-piece play set designed for comfort, durability, and unrestricted movement.",
  },
  {
    _id: "vc-kids-pant-01",
    name: "Kids Stretch Cargo Joggers",
    category: "Kids",
    subCategory: "Bottomwear",
    price: 899,
    originalPrice: 1199,
    discount: 25,
    rating: 4.5,
    reviewCount: 44,
    stock: 30,
    bestseller: false,
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: [kidspant1, kidspant2],
    description:
      "Pull-on cotton-twill joggers with an adjustable drawstring waist and roomy side cargo pockets.",
  },
  {
    _id: "vc-kids-tee-01",
    name: "Kids Graphic Cotton Tee",
    category: "Kids",
    subCategory: "Topwear",
    price: 549,
    originalPrice: 749,
    discount: 27,
    rating: 4.7,
    reviewCount: 88,
    stock: 35,
    bestseller: true,
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: [kidtshirt1, kidtshirt2],
    description:
      "Pre-shrunk breathable jersey cotton tee with fade-resistant prints and tag-free neckline.",
  },
];

import jacketMen4 from "../assets/jacket for men3.jpg";
import jacketWomen4 from "../assets/jacket for women3.jpg";
import shirtMen4 from "../assets/shirtman3.jpg";
import shirtMen44 from "../assets/shirtman33.jpg";
import shirtWomen4 from "../assets/shirtwomen3.jpg";
import shirtWomen44 from "../assets/shirtwomen33.jpg";
import pantMen3 from "../assets/pantman2.jpg";
import pantMen33 from "../assets/pantman22.jpg";
import pantWomen3 from "../assets/pantwoman2.jpg";
import pantWomen33 from "../assets/pantwoman22.jpg";
import manlower1 from "../assets/manlower1.jpg";
import manlower2 from "../assets/manlower2.jpg";

FALLBACK_PRODUCTS.push(
  {
    _id: "vc-men-jkt-02",
    name: "All-Weather Field Overshirt Jacket",
    category: "Men",
    subCategory: "Winterwear",
    price: 2499,
    originalPrice: 3299,
    discount: 24,
    rating: 4.9,
    reviewCount: 77,
    stock: 12,
    bestseller: true,
    sizes: ["S", "M", "L", "XL"],
    image: [jacketMen4, jacketMen2],
    description:
      "Water-resistant brushed twill field jacket with storm flap, concealed snap buttons, and interior phone pocket.",
  },
  {
    _id: "vc-women-jkt-02",
    name: "Belted Trench Blazer Jacket",
    category: "Women",
    subCategory: "Winterwear",
    price: 2699,
    originalPrice: 3599,
    discount: 25,
    rating: 4.8,
    reviewCount: 92,
    stock: 10,
    bestseller: false,
    sizes: ["XS", "S", "M", "L"],
    image: [jacketWomen4, jacketWomen2],
    description:
      "Tailored double-breasted trench blazer with detachable waist belt and breathable twill lining.",
  },
  {
    _id: "vc-men-shirt-02",
    name: "Linen Blend Resort Collar Shirt",
    category: "Men",
    subCategory: "Topwear",
    price: 1449,
    originalPrice: 1899,
    discount: 24,
    rating: 4.7,
    reviewCount: 68,
    stock: 20,
    bestseller: false,
    sizes: ["S", "M", "L", "XL"],
    image: [shirtMen4, shirtMen44],
    description:
      "Airy linen-cotton resort shirt with a Cuban camp collar, perfect for warm-weather layering.",
  },
  {
    _id: "vc-women-shirt-02",
    name: "Satin Drape Office Blouse",
    category: "Women",
    subCategory: "Topwear",
    price: 1549,
    originalPrice: 2099,
    discount: 26,
    rating: 4.8,
    reviewCount: 105,
    stock: 17,
    bestseller: true,
    sizes: ["XS", "S", "M", "L"],
    image: [shirtWomen4, shirtWomen44],
    description:
      "Silky matte-satin button-down blouse with French cuffs and a fluid, wrinkle-friendly drape.",
  },
  {
    _id: "vc-men-lower-01",
    name: "Tech-Fleece Tapered Track Pants",
    category: "Men",
    subCategory: "Bottomwear",
    price: 1199,
    originalPrice: 1599,
    discount: 25,
    rating: 4.6,
    reviewCount: 119,
    stock: 26,
    bestseller: true,
    sizes: ["S", "M", "L", "XL"],
    image: [manlower1, manlower2],
    description:
      "Athletic-fit tech-fleece joggers with zippered side pockets, articulated knees, and soft brushed interior.",
  },
  {
    _id: "vc-women-pant-02",
    name: "Tailored Ankle Cigarette Pants",
    category: "Women",
    subCategory: "Bottomwear",
    price: 1599,
    originalPrice: 2149,
    discount: 26,
    rating: 4.7,
    reviewCount: 84,
    stock: 19,
    bestseller: false,
    sizes: ["XS", "S", "M", "L"],
    image: [pantWomen3, pantWomen33],
    description:
      "Four-way stretch tailored ankle trousers with a sleek mid-rise waistband and crisp front crease.",
  }
);
