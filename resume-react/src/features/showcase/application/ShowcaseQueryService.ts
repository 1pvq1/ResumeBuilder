import type { ShowcaseCollection, ShowcaseStory } from "../../../content/types";
import { OfficialShowcaseRepository } from "../infrastructure/OfficialShowcaseRepository";

export class ShowcaseQueryService {
  private readonly repository: OfficialShowcaseRepository;

  constructor(repository: OfficialShowcaseRepository) {
    this.repository = repository;
  }

  listCollections() {
    return this.repository.listCollections();
  }

  listFeaturedCollections() {
    return this.repository.listCollections().filter((collection) => collection.featured);
  }

  findCollectionBySlug(slug?: string): ShowcaseCollection | null {
    if (!slug) {
      return null;
    }

    return this.repository.findCollectionBySlug(slug);
  }

  listStoriesForCollection(collectionIdOrSlug: string): ShowcaseStory[] {
    const collection = this.repository.listCollections().find((item) => item.id === collectionIdOrSlug || item.slug === collectionIdOrSlug);
    if (!collection) {
      return [];
    }

    const stories = this.repository.listStories();
    return stories
      .filter((story) => story.collectionId === collection.id)
      .sort((left, right) => left.sortOrder - right.sortOrder);
  }

  listFeaturedStories() {
    return this.repository
      .listCollections()
      .flatMap((collection) => this.listStoriesForCollection(collection.id));
  }
}
