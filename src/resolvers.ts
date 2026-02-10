import { prisma } from "./prisma";

export const resolvers = {
  Query: {
    users: () =>
      prisma.user.findMany({
        include: {
          orders: true,
        },
      }),

    products: () =>
      prisma.product.findMany(),

    orders: () =>
      prisma.order.findMany({
        include: {
          user: true,
          items: {
            include: {
              product: true,
            },
          },
        },
      }),
  },

  Order: {
    items: (parent: any) =>
      prisma.orderItem.findMany({
        where: { orderId: parent.id },
        include: { product: true },
      }),
  },

  User: {
    orders: (parent: any) =>
      prisma.order.findMany({
        where: { userId: parent.id },
      }),
  },
};
//modular way---> services
//explicity add new user crud--new repo// maintain folder structuring
//entities in mongo ,relations1.
//cache**--how do imple of in mongo
//logger modules..best practice writing logs--perfer if not console.log
//dynamcis crm--c
//salesforec--c
//jest testing