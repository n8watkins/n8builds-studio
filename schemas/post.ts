import { defineField, defineType } from 'sanity'

export const post = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'string',
      initialValue: 'Nathan "n8" Watkins',
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover image',
      type: 'image',
      description: 'Optional. Shown on the post card and at the top of the post.',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
    }),
    defineField({
      name: 'topics',
      title: 'Topics',
      type: 'array',
      of: [
        {
          type: 'string',
        },
      ],
      options: {
        list: [
          { title: 'AI', value: 'ai' },
          { title: 'AI Coding', value: 'ai-coding' },
          { title: 'Building in Public', value: 'building-in-public' },
          { title: 'Startup', value: 'startup' },
          { title: 'Growth', value: 'growth' },
          { title: 'Tools', value: 'tools' },
          { title: 'Engineering', value: 'engineering' },
          { title: 'Career', value: 'career' },
          { title: 'Predictions', value: 'predictions' },
        ],
      },
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      description: 'Free-form tags: type anything.',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'tldr',
      title: 'TL;DR',
      description: 'Optional short summary shown in a box above the article.',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [
        {
          title: 'Block',
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'H1', value: 'h1' },
            { title: 'H2', value: 'h2' },
            { title: 'H3', value: 'h3' },
            { title: 'H4', value: 'h4' },
            { title: 'Quote', value: 'blockquote' },
          ],
          lists: [{ title: 'Bullet', value: 'bullet' }],
          marks: {
            decorators: [
              { title: 'Strong', value: 'strong' },
              { title: 'Emphasis', value: 'em' },
            ],
            annotations: [
              {
                title: 'URL',
                name: 'link',
                type: 'object',
                fields: [
                  {
                    title: 'URL',
                    name: 'href',
                    type: 'url',
                  },
                ],
              },
            ],
          },
        },
        {
          type: 'image',
          title: 'Image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              title: 'Alt text',
              type: 'string',
              description: 'Describes the image for screen readers and when it fails to load. Shown under the image only when Caption is empty.',
            },
            {
              name: 'caption',
              title: 'Caption',
              type: 'string',
              description: 'Optional. A short line shown under the image. When empty, the alt text is shown there instead.',
            },
            {
              name: 'mobileImage',
              title: 'Phone version (optional)',
              type: 'image',
              options: { hotspot: true },
              description:
                'Optional. Shown instead of the main image on screens narrower than 640px. Use it for a wide diagram that is unreadable on a phone. The alt text and caption are shared.',
            },
            {
              name: 'stillImage',
              title: 'Still version (optional)',
              type: 'image',
              options: { hotspot: true },
              description:
                'Only for an animated picture (an animated SVG as the main image). Upload the finished picture as a normal still image, the same size as the animated one. Readers who turned motion off see it all the time, everyone else sees it until the picture scrolls into view. The animation then plays from its start each time the picture comes into view. Leave empty for a normal picture.',
            },
            {
              name: 'stillMobileImage',
              title: 'Still version for phones (optional)',
              type: 'image',
              options: { hotspot: true },
              description:
                'Only when the picture has both a Phone version and a Still version. The still shown on screens narrower than 640px, the same size as the phone version. If empty, phones get the animated phone version all the time.',
              validation: (rule) =>
                rule.custom((value, context) => {
                  const parent = context.parent as { mobileImage?: unknown; stillImage?: unknown } | undefined
                  return !value && parent?.mobileImage && parent?.stillImage
                    ? { message: 'Add a still version for phones, or phones will see the animation even with reduced motion on.', level: 'warning' }
                    : true
                }),
            },
            {
              name: 'displayWidth',
              title: 'Display width',
              type: 'string',
              description: 'Optional. How wide the picture is on screens 640px and wider. On a phone it always fills the column.',
              options: {
                list: [
                  { title: 'Full column (default)', value: 'full' },
                  { title: 'Narrow, centered (for tall pictures)', value: 'narrow' },
                ],
                layout: 'radio',
              },
              initialValue: 'full',
            },
          ],
        },
        { type: 'youtube' },
        { type: 'tweet' },
      ],
    }),
    defineField({
      name: 'gallery',
      title: 'Image gallery',
      description: 'Optional. Extra images shown in a grid at the end of the post.',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
        },
      ],
      options: { layout: 'grid' },
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({
          name: 'metaDescription',
          title: 'Meta description',
          description: 'Overrides the excerpt for search engines + link previews.',
          type: 'text',
          rows: 2,
        }),
        defineField({
          name: 'shareDescription',
          title: 'Share description',
          description:
            'The line under the title in link previews (X, LinkedIn, Discord). About 120 characters at most, so it is not cut off. Falls back to the excerpt.',
          type: 'string',
          validation: (rule) => rule.max(120),
        }),
        defineField({
          name: 'ogImage',
          title: 'Social share image',
          description: 'Overrides the cover image for social link previews.',
          type: 'image',
        }),
        defineField({
          name: 'ogImageAsIs',
          title: 'Use the share image as it is',
          description:
            'Shows the uploaded share image with no title drawn over it. Use only for an image that already says what the post is.',
          type: 'boolean',
          initialValue: false,
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'publishedAt',
      media: 'coverImage',
    },
  },
})