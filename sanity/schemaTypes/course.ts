import { defineType, defineField } from 'sanity'

export const course = defineType({
  name: 'course',
  title: 'Course',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Course Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Banking', value: 'banking' },
          { title: 'Govt. Exams', value: 'govt' },
          { title: 'MBA', value: 'mba' },
          { title: 'Defence', value: 'defence' },
          { title: 'Law', value: 'law' },
          { title: 'Undergraduate', value: 'ug' },
          { title: 'Technical', value: 'tech' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'badge',
      title: 'Badge Text',
      type: 'string',
      description: 'e.g., Banking, SSC, State, Railways, CUET, MCA',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'badgeClass',
      title: 'Badge Style Class',
      type: 'string',
      options: {
        list: [
          { title: 'Default', value: 'default' },
          { title: 'Popular', value: 'popular' },
        ],
      },
      initialValue: 'default',
    }),

    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Course Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'detailedDesc',
      title: 'Detailed Description',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Detailed overview of the course. Fallback to description if not provided.',
    }),
    defineField({
      name: 'features',
      title: 'Course Features',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'List of features/benefits (e.g., "120+ Live Lectures", "Weekly Mock Tests")',
    }),
    defineField({
      name: 'desc',
      title: 'Short Description',
      type: 'text',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'e.g., 6 Months',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'eligibility',
      title: 'Eligibility',
      type: 'string',
      description: 'e.g., Graduates',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'batch',
      title: 'New Batch Date/Timing',
      type: 'string',
      description: 'e.g., July 2026',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Sort Order',
      type: 'number',
      description: 'Determines display order (lower values show first)',
      initialValue: 0,
    }),
  ],
})
