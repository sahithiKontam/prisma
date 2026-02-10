import { gql } from "apollo-server";

export const typeDefs = gql`
  type User {
    id: Int!
    externalId: Int!
    name: String!
    email: String!
    age: Int
    orders: [Order!]
  }

  type Product {
    id: Int!
    externalId: Int!
    title: String!
    price: Float!
  }

  type Order {
    id: Int!
    externalId: Int!
    user: User!
    items: [OrderItem!]
  }

  type OrderItem {
    product: Product!
    quantity: Int!
    price: Float!
  }

  type Query {
    users: [User!]
    products: [Product!]
    orders: [Order!]
  }
`;
