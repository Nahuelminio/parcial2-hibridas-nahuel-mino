import { MongoClient } from "mongodb";

let cliente = null;

export function client() {
  if (!cliente) {
    const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";
    cliente = new MongoClient(MONGO_URI);
  }

  return cliente;
}

export function db() {
  return client().db(process.env.DB_NAME || "AH20232CP1");
}
