import { prisma } from "./prisma";

async function seedOrders() {
  try {
    const users = await prisma.user.findMany();
    const products = await prisma.product.findMany();

    if (users.length === 0 || products.length === 0) {
      console.log("Seed users and products first.");
      return;
    }

    // Create orders for each user
    for (let i = 0; i < users.length; i++) {
      const user = users[i];

      // 1–3 orders per user
      const orderCount = Math.floor(Math.random() * 3) + 1;

      for (let j = 0; j < orderCount; j++) {
        await prisma.$transaction(async (tx) => {
          const order = await tx.order.create({
            data: {
              externalId: i * 100 + j,
              userId: user.id,
            },
          });

          // 2–5 items per order
          const itemCount = Math.floor(Math.random() * 4) + 2;
          const shuffledProducts = [...products].sort(
            () => Math.random() - 0.5
          );

          for (let k = 0; k < itemCount && k < shuffledProducts.length; k++) {
            const product = shuffledProducts[k];
            const quantity = Math.floor(Math.random() * 4) + 1;

            await tx.orderItem.create({
              data: {
                orderId: order.id,
                productId: product.id,
                quantity,
                price: product.price * quantity,
              },
            });
          }
        });
      }
    }

    console.log("Orders seeded safely with transactions");
  } catch (error) {
    console.error("Error seeding orders:", error);
  } finally {
    await prisma.$disconnect();
  }
}

seedOrders();
