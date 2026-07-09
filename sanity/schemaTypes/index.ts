import { type SchemaTypeDefinition } from 'sanity'
import { course } from './course'
import { blogPost } from './blogPost'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [course, blogPost],
}

