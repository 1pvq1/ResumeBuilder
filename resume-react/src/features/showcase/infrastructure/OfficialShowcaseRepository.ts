import type { ShowcaseCollection, ShowcaseStory } from "../../../content/types";

export class OfficialShowcaseRepository {
  private collections: ShowcaseCollection[] = [];
  private stories: ShowcaseStory[] = [];

  replace(collections: readonly ShowcaseCollection[], stories: readonly ShowcaseStory[]) {
    this.collections = collections.map((collection) => ({ ...collection, origin: "official" }));
    this.stories = stories.map((story) => ({ ...story, origin: "official" }));
  }

  clear() {
    this.collections = [];
    this.stories = [];
  }

  listCollections() {
    return this.collections.map((collection) => ({ ...collection }));
  }

  listStories() {
    return this.stories.map((story) => ({ ...story }));
  }

  findCollectionBySlug(slug: string) {
    return this.collections.find((collection) => collection.slug === slug) ?? null;
  }
}
