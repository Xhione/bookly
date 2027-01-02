import { prisma } from "./db.ts";

await prisma.service.createMany({
  data: [
    {
      name: "Чоловіча стрижка",
      description: "Стрижка машинкою та ножицями, миття голови, укладка.",
      durationMin: 45,
      price: 500,
    },
    {
      name: "Стрижка бороди",
      description:
        "Моделювання форми, контур небезпечною бритвою, догляд олією.",
      durationMin: 30,
      price: 350,
    },
    {
      name: "Стрижка + борода",
      description: "Комплекс: стрижка, оформлення бороди, гарячий рушник.",
      durationMin: 75,
      price: 750,
    },
    {
      name: "Дитяча стрижка",
      description: "Для дітей до 12 років. Спокійно, швидко, без сліз.",
      durationMin: 30,
      price: 300,
    },
    {
      name: "Камуфляж сивини",
      description: "Тонування волосся або бороди для природного відтінку.",
      durationMin: 60,
      price: 600,
    },
    {
      name: "Королівське гоління",
      description:
        "Гоління небезпечною бритвою з гарячими рушниками та доглядом.",
      durationMin: 90,
      price: 800,
    },
  ],
});
await prisma.$disconnect();
