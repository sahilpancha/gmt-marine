import { SortDescriptor } from "@heroui/react";
import { Pagination } from "@/models/base-type";
import { Digits } from "@/utils/enums";


export const ORDER_BY_ASC = 'ascending';
export const ORDER_BY_DESC = 'descending';
export type ORDER_BY_TYPE = 'ascending' | 'descending';
export enum ORDER_BY_ENUM {
    asc,
    desc,
}

export enum Sorting {
    ascending = 'asc',
    descending = 'desc',
}

export const DEFAULT_ORDERBY = 'created_at';
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_OPTIONS = [10, 50, 100, 200, 500, 1000];

export const PAGINATION: Pagination = {
    page: Digits.One,
    limit: DEFAULT_PAGE_SIZE,
};

export const SORTING: SortDescriptor = {
    column: DEFAULT_ORDERBY,
    direction: ORDER_BY_DESC,
};

export const pulls = Array.from({ length: 48 }, (_, i) => {
  const id = i + 1;
  const num = id.toString().padStart(2, "0");

  // Approximate variation in green shades (light to deep)
  const greenShades = [
    "#9ACD32", "#8FBC8F", "#6B8E23", "#556B2F", "#2E8B57",
    "#3CB371", "#228B22", "#006400", "#32CD32", "#66CDAA",
    "#00FF7F", "#7FFF00", "#00FA9A", "#2E8B57", "#808000",
    "#ADFF2F", "#9BCD9B", "#90EE90", "#98FB98", "#8FBC8F",
    "#6B8E23", "#556B2F", "#2E8B57", "#3CB371", "#228B22",
    "#006400", "#32CD32", "#66CDAA", "#00FF7F", "#7FFF00",
    "#00FA9A", "#2E8B57", "#808000", "#ADFF2F", "#9BCD9B",
    "#90EE90", "#98FB98", "#8FBC8F", "#6B8E23", "#556B2F",
    "#2E8B57", "#3CB371", "#228B22", "#006400", "#32CD32",
    "#66CDAA", "#00FF7F", "#7FFF00", "#00FA9A"
  ];

  const colorNames = [
    "Olive Green", "Moss Green", "Lime Green", "Emerald Green", "Forest Green",
    "Sage Green", "Mint Green", "Sea Green", "Fern Green", "Pine Green",
    "Hunter Green", "Apple Green", "Grass Green", "Deep Green", "Chartreuse",
    "Pistachio", "Avocado Green", "Tea Green", "Laurel Green", "Meadow Green",
    "Dark Olive", "Soft Moss", "Verdant Green", "Bottle Green", "Palm Green",
    "Basil Green", "Vine Green", "Spring Green", "Bright Moss", "Medium Sea Green",
    "Deep Forest", "Earthy Olive", "Muted Lime", "Cactus Green", "Faded Sage",
    "Fresh Mint", "Pastel Green", "Modern Olive", "Evergreen", "Rich Moss",
    "Subtle Forest", "Tropical Green", "Dusty Olive", "Stone Green", "Bamboo Green",
    "Neutral Olive", "Soft Fern", "Wild Green", "Classic Olive"
  ];

  return {
    id,
    name: `GREEN-${num}`,
    primaryImage: "/hover_generate_product.png",
    secondaryImage: "/hover_generate_product.jpeg",
    price: `$${(Math.floor(Math.random() * 3000) + 300).toFixed(0)}`,
    color: colorNames[i % colorNames.length],
    hexCode: greenShades[i % greenShades.length],
   description: `Crafted with precision and finished in an elegant ${colorNames[i % colorNames.length].toLowerCase()} tone, this pull handle blends timeless design with modern craftsmanship. The smooth surface and refined metallic texture make it ideal for cabinets, wardrobes, and designer furniture. Each piece is engineered for durability, ensuring long-lasting style and comfort in everyday use.`,
   };
});

export const turkeyLangOpt = [
    { key: "en", label: "EN" },
    { key: "tr", label: "TR" },
]
