import { Arg, Mutation, Query, Resolver } from "type-graphql";
import { Country } from "../entity/Country";

@Resolver()
export class CountryResolver {
  // Liste des pays
  @Query(() => [Country])
  async countries(): Promise<Country[]> {
    return Country.find();
  }

  // Pays par code
  @Query(() => Country, { nullable: true })
  async country(@Arg("code") code: string): Promise<Country | null> {
    return Country.findOne({ where: { code } });
  }

  // Pays par continent
  @Query(() => [Country])
  async countriesByContinent(@Arg("continent") continent: string): Promise<Country[]> {
    return Country.find({ where: { continent } });
  }

  // Ajout d’un pays
  @Mutation(() => Country)
  async addCountry(
    @Arg("code") code: string,
    @Arg("name") name: string,
    @Arg("emoji") emoji: string,
    @Arg("continent") continent: string
  ): Promise<Country> {
    const country = Country.create({ code, name, emoji, continent });
    return country.save();
  }
}
