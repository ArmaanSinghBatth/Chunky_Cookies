export const WA_NUMBER = "917009XXXXXX"; // Replace with your WhatsApp number

export function waLink(message: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA_DEFAULT = waLink("Hey Chunky Cookies! I'd like to place an order 🍪");

export interface Cookie {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  image?: string;
  bgFrom: string;
  bgTo: string;
  badge?: string;
  category: "classic" | "nutty" | "special" | "indulgent";
}

export const COOKIES: Cookie[] = [
  {
    id: "classic-choco-chunk",
    name: "Classic Choco Chunk",
    description: "Buttery base loaded with Belgian dark chocolate chunks. Crispy edges, gooey centre.",
    price: 60,
    emoji: "🍪",
    image: "/images/classic-choco-chunk.png",
    bgFrom: "#f5e6c8",
    bgTo: "#e8d0a0",
    badge: "🔥 #1",
    category: "classic",
  },
  {
    id: "red-velvet",
    name: "Red Velvet",
    description: "Rich cocoa-red dough packed with white chocolate chips. Bold colour, bolder flavour.",
    price: 70,
    emoji: "🍪",
    image: "/images/red-velvet.png",
    bgFrom: "#fde8e8",
    bgTo: "#f5b8b8",
    category: "classic",
  },
  {
    id: "red-velvet-cream-cheese",
    name: "Red Velvet Cream Cheese",
    description: "Our red velvet cookie stuffed with a molten cream cheese centre. Pure indulgence.",
    price: 85,
    emoji: "🧁",
    image: "/images/red-velvet-cream-cheese.png",
    bgFrom: "#ffe0e0",
    bgTo: "#f5a0a0",
    badge: "Best Seller ❤️",
    category: "special",
  },
  {
    id: "nutella",
    name: "Nutella Stuffed",
    description: "Soft chocolate cookie with a hidden Nutella lava centre. One bite and you're hooked.",
    price: 80,
    emoji: "🌰",
    image: "/images/nutella.png",
    bgFrom: "#e8d5c0",
    bgTo: "#c4956a",
    badge: "Fan Fav 🤎",
    category: "indulgent",
  },
  {
    id: "cookies-and-cream",
    name: "Cookies & Cream",
    description: "Vanilla cookie dough loaded with crushed Oreos and white chocolate chips. Dreamy.",
    price: 75,
    emoji: "🖤",
    image: "/images/cookies-and-cream.png",
    bgFrom: "#e8e8e8",
    bgTo: "#c0c0c0",
    category: "indulgent",
  },
  {
    id: "double-dark",
    name: "Double Dark Chocolate",
    description: "Dark cocoa base with double chocolate chips. Fudgy, dense, and deeply satisfying.",
    price: 70,
    emoji: "🍫",
    image: "/images/double-dark.png",
    bgFrom: "#d4c5a9",
    bgTo: "#6b3a1f",
    category: "classic",
  },
  {
    id: "biscoff",
    name: "Biscoff Loaded",
    description: "Caramelised Biscoff spread swirled into every bite with crunchy Lotus pieces on top.",
    price: 85,
    emoji: "🫙",
    image: "/images/biscoff.png",
    bgFrom: "#f5e6c8",
    bgTo: "#d4a055",
    badge: "New ✨",
    category: "special",
  },
];
