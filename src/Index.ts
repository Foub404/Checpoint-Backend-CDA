import "reflect-metadata";

import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { buildSchema } from "type-graphql";
import { CountryResolver } from "./resolvers/CountryResolver";

import { DataSource } from "typeorm";
import { Country } from "./entity/Country";

const AppDataSource = new DataSource({
  type: "sqlite",
  database: "database.sqlite",
  entities: [Country],
  synchronize: true,
});

const port = parseInt(process.env.PORT || "4000", 10);

async function startServer() {
  await AppDataSource.initialize()
    .then(() => {
      console.info("Database connection established");
    })
    .catch((error) => {
      console.error("Error during Data Source initialization:", error);
      process.exit(1);
    });
  const schema = await buildSchema({
    resolvers: [CountryResolver],
  });
  const apolloServer = new ApolloServer({ schema });
  const { url } = await startStandaloneServer(apolloServer, {
    listen: { port },
  });
  console.info(`Server started on ${url}`);
}
startServer();
