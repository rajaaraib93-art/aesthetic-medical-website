import { defineArrayMember, defineField, defineType } from 'sanity'

const str = (name: string, title: string, description?: string) => defineField({ name, title, type: 'string', description })
const txt = (name: string, title: string, rows = 3, description?: string) =>
  defineField({ name, title, type: 'text', rows, description })

export default defineType({
  name: 'mensWellnessPage',
  title: "Men's Wellness page",
  type: 'document',
  description:
    "The main page at iarm.co.uk/mens-health. Empty fields use the default wording. Each treatment area (for example penis enlargement) is its own \"Men's Wellness category\" entry and appears as a card on this page. Remember to press Publish.",
  fields: [
    str('eyebrow', 'Small heading'),
    str('heading', 'Main heading'),
    txt('intro', 'Intro text'),
    defineField({
      name: 'image',
      title: 'Top image (optional)',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
    }),
    str('privacyTitle', 'Privacy note: heading'),
    txt('privacyText', 'Privacy note: text', 3),
    str('categoriesHeading', 'Treatment cards: heading'),
    txt('categoriesIntro', 'Treatment cards: intro', 2),
    str('stepsHeading', '"How it works": heading'),
    defineField({
      name: 'steps',
      title: '"How it works": steps',
      type: 'array',
      of: [defineArrayMember({ type: 'object', fields: [str('title', 'Step title'), txt('text', 'Step text')], preview: { select: { title: 'title' } } })],
    }),
    str('faqHeading', 'FAQ: heading'),
    defineField({
      name: 'faqs',
      title: 'FAQ: questions',
      type: 'array',
      of: [defineArrayMember({ type: 'object', fields: [str('question', 'Question'), txt('answer', 'Answer', 4)], preview: { select: { title: 'question' } } })],
    }),
    defineField({
      name: 'gate',
      title: '18+ notice wording',
      type: 'object',
      description: 'Shown before any clinical photographs are revealed, on every Men\'s Wellness page.',
      options: { collapsible: true, collapsed: true },
      fields: [
        str('heading', 'Heading'),
        txt('text', 'Text', 3),
        str('confirmLabel', 'Confirm button label'),
        str('leaveLabel', 'Leave link label'),
      ],
    }),
    str('ctaHeading', 'Closing call to action: heading'),
    txt('ctaText', 'Closing call to action: text', 2),
    str('ctaButton', 'Closing call to action: button label'),
  ],
  preview: { prepare: () => ({ title: "Men's Wellness page" }) },
})
