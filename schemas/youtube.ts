import { defineField, defineType } from 'sanity'

/**
 * A YouTube video shown inside a post body.
 *
 * The site (components/blog/portable-text.tsx in n8builds-web) parses the id out
 * of the URL and embeds the privacy-enhanced player. Keep the accepted URL
 * shapes in step with lib/youtube.ts there.
 */

// watch?v=ID, youtu.be/ID, /embed/ID, /shorts/ID (IDs are 11 characters).
const YOUTUBE_URL =
  /^https?:\/\/(?:(?:www\.|m\.)?youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)[\w-]{11}(?:[?&#/].*)?$/

export const youtube = defineType({
  name: 'youtube',
  title: 'YouTube video',
  type: 'object',
  fields: [
    defineField({
      name: 'url',
      title: 'YouTube URL',
      description: 'A watch, youtu.be, embed or shorts link, e.g. https://www.youtube.com/watch?v=vBDP--QD_Og',
      type: 'url',
      validation: (rule) =>
        rule.required().uri({ scheme: ['http', 'https'] }).custom((value) => {
          if (!value) return true
          return YOUTUBE_URL.test(value) ? true : 'Use a YouTube watch, youtu.be, embed or shorts link'
        }),
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      description: 'Optional. Shown under the video.',
      type: 'string',
    }),
    defineField({
      name: 'autoplay',
      title: 'Autoplay, muted and looping',
      description: 'The video starts by itself when the reader scrolls to it, without sound, and repeats. Readers can unmute it.',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: { url: 'url', caption: 'caption' },
    prepare: ({ url, caption }) => ({
      title: caption || 'YouTube video',
      subtitle: url,
    }),
  },
})
