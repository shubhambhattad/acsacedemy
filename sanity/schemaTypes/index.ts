import { type SchemaTypeDefinition } from 'sanity'
import { course } from './course'
import { blogPost } from './blogPost'
import { youtubeVideo } from './youtubeVideo'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [course, blogPost, youtubeVideo],
}

