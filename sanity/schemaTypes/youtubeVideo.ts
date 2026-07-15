import { defineType, defineField } from 'sanity'

export const youtubeVideo = defineType({
  name: 'youtubeVideo',
  title: 'YouTube Video',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Video Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'YouTube Video or Playlist URL',
      type: 'string',
      description: 'e.g., https://www.youtube.com/watch?v=VIDEO_ID or https://www.youtube.com/playlist?list=PLAYLIST_ID',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Banking', value: 'Banking' },
          { title: 'SSC', value: 'SSC' },
          { title: 'MBA', value: 'MBA' },
          { title: 'Defence', value: 'Defence' },
          { title: 'Current Affairs', value: 'Current Affairs' },
          { title: 'Tips', value: 'Tips' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'isFeatured',
      title: 'Is Featured Main Video?',
      type: 'boolean',
      description: 'Toggle on to make this the primary embedded video at the top of the YouTube section.',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower values are displayed first.',
      initialValue: 0,
    }),
  ],
})
