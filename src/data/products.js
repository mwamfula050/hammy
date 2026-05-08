import simba from "../assets/simba.jpg";
import huaxin from "../assets/Huaxin.webp";
import kilimanjaro from "../assets/kili.webp";
import wallputty from "../assets/wallputty.webp";
import plywood from "../assets/plywood.jpg";
import iron from "../assets/iron.jpg";

export const products = [
  {
    id: 1,
    name: "Simba Cement",
    category: "cement",
    image: simba,
    grades: ["32.5", "42.5"],
    description: "High quality cement for strong construction and durability.",
  },
  {
    id: 2,
    name: "Huaxin Cement",
    category: "cement",
    image: huaxin,
    grades: ["32.5", "42.5"],
    description: "Reliable cement for residential and commercial buildings.",
  },
  {
    id: 3,
    name: "Kilimanjaro Cement",
    category: "cement",
    image: kilimanjaro,
    grades: ["32.5", "42.5"],
    description: "Strong and durable cement for all construction works.",
  },
  {
    id: 4,
    name: "Wall Putty",
    category: "other",
    image: wallputty,
    description: "Smooth finishing material for perfect wall surfaces.",
  },
  {
    id: 5,
    name: "Marine Plywood",
    category: "other",
    image: plywood,
    description: "Water-resistant plywood for heavy-duty construction.",
  },
  {
    id: 6,
    name: "Iron Plates",
    category: "other",
    image: iron,
    description:
      "Strong iron plates used for heavy construction and structural support.",
  },
];