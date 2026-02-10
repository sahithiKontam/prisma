import axios from "axios";
import { prisma } from "./prisma";

async function seed() {
  // users
  const usersRes = await axios.get("https://dummyjson.com/users");

  for (const u of usersRes.data.users) {
    await prisma.user.upsert({
      where: { externalId: u.id },
      update: {},
      create: {
        externalId: u.id,
        name: `${u.firstName} ${u.lastName}`,
        email: u.email,
        age: u.age,
      },
    });
  }

  // prod
  const productsRes = await axios.get("https://dummyjson.com/products");

  for (const p of productsRes.data.products) {
    await prisma.product.upsert({
      where: { externalId: p.id },
      update: {},
      create: {
        externalId: p.id,
        title: p.title,
        //price: p.price,
        price:null as any,
      },
    });
  }
  // oder+orderitems(trans)

  const cartsRes = await axios.get("https://dummyjson.com/carts");

  for (const c of cartsRes.data.carts) {
    await prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({
        where: { externalId: c.userId },
      });

      if (!user) return;

      const order = await tx.order.create({
        data: {
          externalId: c.id,
          userId: user.id,
        },
      });

      for (const item of c.products) {
        const product = await tx.product.findUnique({
          where: { externalId: item.id },
        });

        if (!product) continue;

        await tx.orderItem.create({
          data: {
            orderId: order.id,
            productId: product.id,
            quantity: item.quantity,
            price: item.price,
          },
        });
      }
    });
  }

  console.log("DummyJSON seed completed with transactions");
}

seed()
  .catch((e) => {
    console.error("Seed error:", e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
