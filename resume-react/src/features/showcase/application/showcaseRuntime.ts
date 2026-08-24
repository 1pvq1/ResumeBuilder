import { templateShowcaseCollections, templateShowcaseStories } from "@content/showcase";
import { createShowcaseModule } from "./ShowcaseModule";

export const showcaseModule = createShowcaseModule({
  templateCollections: templateShowcaseCollections,
  templateStories: templateShowcaseStories,
});
