import type { Service } from "@/lib/types";

export const services: Service[] = [
  {
    id: "1",
    name: "Чоловіча стрижка",
    description: "Стрижка машинкою та ножицями, миття голови, укладка.",
    durationMin: 45,
    price: 500,
  },
  {
    id: "2",
    name: "Стрижка бороди",
    description: "Моделювання форми, контур небезпечною бритвою, догляд олією.",
    durationMin: 30,
    price: 350,
  },
  {
    id: "3",
    name: "Стрижка + борода",
    description: "Комплекс: стрижка, оформлення бороди, гарячий рушник.",
    durationMin: 75,
    price: 750,
  },
  {
    id: "4",
    name: "Дитяча стрижка",
    description: "Для дітей до 12 років. Спокійно, швидко, без сліз.",
    durationMin: 30,
    price: 300,
  },
  {
    id: "5",
    name: "Камуфляж сивини",
    description: "Тонування волосся або бороди для природного відтінку.",
    durationMin: 60,
    price: 600,
  },
  {
    id: "6",
    name: "Королівське гоління",
    description:
      "Гоління небезпечною бритвою з гарячими рушниками та доглядом.",
    durationMin: 90,
    price: 800,
  },
];

export function getServiceById(id: string): Service | undefined {
  return services.find((item) => item.id === id);
}
