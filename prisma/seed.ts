import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { name: "All" },
      update: {},
      create: { name: "All" },
    }),
    prisma.category.upsert({
      where: { name: "Beverages" },
      update: {},
      create: { name: "Beverages" },
    }),
    prisma.category.upsert({
      where: { name: "Food" },
      update: {},
      create: { name: "Food" },
    }),
    prisma.category.upsert({
      where: { name: "Snacks" },
      update: {},
      create: { name: "Snacks" },
    }),
    prisma.category.upsert({
      where: { name: "Desserts" },
      update: {},
      create: { name: "Desserts" },
    }),
  ]);

  console.log("✅ Categories created:", categories.length);

  // Get category IDs
  const beveragesCategory = categories.find((c) => c.name === "Beverages")!;
  const foodCategory = categories.find((c) => c.name === "Food")!;
  const snacksCategory = categories.find((c) => c.name === "Snacks")!;
  const dessertsCategory = categories.find((c) => c.name === "Desserts")!;

  // Create products
  const products = await Promise.all([
    // Beverages
    prisma.product.upsert({
      where: { id: 1 },
      update: {},
      create: {
        name: "Cappuccino",
        price: 45,
        image: "☕",
        categoryId: beveragesCategory.id,
      },
    }),
    prisma.product.upsert({
      where: { id: 2 },
      update: {},
      create: {
        name: "Latte",
        price: 50,
        image: "☕",
        categoryId: beveragesCategory.id,
      },
    }),
    prisma.product.upsert({
      where: { id: 3 },
      update: {},
      create: {
        name: "Espresso",
        price: 35,
        image: "☕",
        categoryId: beveragesCategory.id,
      },
    }),
    prisma.product.upsert({
      where: { id: 4 },
      update: {},
      create: {
        name: "Ice Cream",
        price: 75,
        image: "🍦",
        categoryId: dessertsCategory.id,
      },
    }),
    // Food
    prisma.product.upsert({
      where: { id: 5 },
      update: {},
      create: {
        name: "Sandwich",
        price: 120,
        image: "🥪",
        categoryId: foodCategory.id,
      },
    }),
    prisma.product.upsert({
      where: { id: 6 },
      update: {},
      create: {
        name: "Croissant",
        price: 65,
        image: "🥐",
        categoryId: foodCategory.id,
      },
    }),
    // Snacks
    prisma.product.upsert({
      where: { id: 7 },
      update: {},
      create: {
        name: "Chips",
        price: 25,
        image: "🥔",
        categoryId: snacksCategory.id,
      },
    }),
    // Desserts
    prisma.product.upsert({
      where: { id: 8 },
      update: {},
      create: {
        name: "Chocolate Cake",
        price: 85,
        image: "🍰",
        categoryId: dessertsCategory.id,
      },
    }),
  ]);

  console.log("✅ Products created:", products.length);

  // Create a sample customer
  const customer = await prisma.customer.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "John Doe",
      phone: "0812345678",
      email: "john@example.com",
    },
  });

  console.log("✅ Sample customer created:", customer.name);

  console.log("🎉 Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
