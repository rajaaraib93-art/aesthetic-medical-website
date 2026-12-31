import { defineArrayMember, defineField, defineType } from 'sanity'

const str = (name: string, title: string, description?: string) => defineField({ name, title, type: 'string', description })
const txt = (name: string, title: string, rows = 3, description?: string) =>
  defineField({ name, title, type: 'text', rows, description })
const photo = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'image',
    options: { hotspot: true },
    fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
  })

export default defineType({
  name: 'mensCategory',
  title: "Men's Wellness category",
  type: 'document',
  description: "One page under iarm.co.uk/mens-health/<link name>, for example penis-enlargement. It also appears as a card on the Men's Wellness page.",
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      title: 'Link name',
      type: 'slug',
      description: 'Click Generate. This becomes the end of the web address, e.g. penis-enlargement.',
      options: { source: 'title', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'active', title: 'Show on website', type: 'boolean', initialValue: true }),
    defineField({ name: 'order', title: 'Display order', type: 'number', initialValue: 10 }),
    txt('short', 'Short summary', 3, 'Shown on the card and under the page title.'),
    photo('image', 'Image (optional)'),
    txt('body', 'Main text', 10, 'Leave a blank line between paragraphs.'),
    defineField({ name: 'highlights', title: 'Key points', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
    defineField({
      name: 'steps',
      title: 'How it works (optional)',
      description: 'Leave empty to use the steps from the Men\'s Wellness page.',
      type: 'array',
      of: [defineArrayMember({ type: 'object', fields: [str('title', 'Step title'), txt('text', 'Step text')], preview: { select: { title: 'title' } } })],
    }),
    defineField({
      name: 'faqs',
      title: 'FAQ for this page',
      type: 'array',
      of: [defineArrayMember({ type: 'object', fields: [str('question', 'Question'), txt('answer', 'Answer', 4)], preview: { select: { title: 'question' } } })],
    }),
    str('galleryHeading', 'Before and after: heading', 'Leave empty to use "Before and after".'),
    txt('galleryIntro', 'Before and after: intro', 2),
    defineField({
      name: 'gallery',
      title: 'Before and after photos (hidden behind the 18+ notice)',
      description: 'Only pairs with both photos and the consent box ticked are shown. Visitors must confirm they are over 18 first.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            photo('before', 'Before photo'),
            photo('after', 'After photo'),
            str('caption', 'Caption (optional)'),
            defineField({
              name: 'consent',
              title: 'Written patient consent is on file',
              type: 'boolean',
              initialValue: false,
              description: 'This pair stays hidden until this is ticked.',
            }),
          ],
          preview: { select: { title: 'caption', media: 'before' }, prepare: ({ title, media }: any) => ({ title: title || 'Before / after pair', media }) },
        }),
      ],
    }),
  ],
  orderings: [{ title: 'Display order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', media: 'image' } },
})
