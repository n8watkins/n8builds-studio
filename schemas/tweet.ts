import { defineField, defineType } from 'sanity'

/**
 * An X post (tweet) shown inside a post body as a tweet card.
 *
 * The site (components/blog/portable-text.tsx in n8builds-web) parses the id out
 * of the URL and renders the post on the server. Keep the accepted URL shapes in
 * step with lib/tweet.ts there.
 */

// https://x.com/<handle>/status/<digits> (also twitter.com, www., mobile.).
const TWEET_URL = /^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/(?:[\w]{1,15}|i\/web)\/status(?:es)?\/\d{1,20}(?:[/?#].*)?$/

export const tweet = defineType({
  name: 'tweet',
  title: 'X post',
  type: 'object',
  fields: [
    defineField({
      name: 'url',
      title: 'X post URL',
      description: 'A link to one post, e.g. https://x.com/levelsio/status/1234567890123456789',
      type: 'url',
      validation: (rule) =>
        rule.required().uri({ scheme: ['http', 'https'] }).custom((value) => {
          if (!value) return true
          return TWEET_URL.test(value) ? true : 'Use an x.com or twitter.com link to one post (.../status/123...)'
        }),
    }),
    defineField({
      name: 'variant',
      title: 'Show as',
      description:
        'Card is the full post. Comment is a short reaction to the block above it (for example a video): only the author and their words, and consecutive comments form one thread.',
      type: 'string',
      options: {
        list: [
          { title: 'Card', value: 'card' },
          { title: 'Comment on the block above', value: 'comment' },
        ],
        layout: 'radio',
      },
      initialValue: 'card',
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      description: 'Optional. Shown under the card, and used as the link text if the post cannot be loaded. Not shown for a comment.',
      type: 'string',
    }),
    defineField({
      name: 'hideMedia',
      title: 'Hide photos and video',
      description: 'Show only the text of the post (and of the post it quotes), with no photos, video or video poster.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'hideQuote',
      title: 'Hide the quoted post',
      description:
        'If this post quotes another post, leave the quoted one out of the card. Only the post itself is shown: its text, its own photos or video, and its numbers.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'autoplay',
      title: 'Autoplay video, muted and looping',
      description:
        'If the post has a video or GIF, it starts by itself when the reader scrolls to it, without sound, and repeats. Readers can unmute or pause it. Does nothing for photos, or when "Hide photos and video" is on.',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: { url: 'url', caption: 'caption', variant: 'variant' },
    prepare: ({ url, caption, variant }) => ({
      title: caption || (variant === 'comment' ? 'X comment' : 'X post'),
      subtitle: url,
    }),
  },
})
