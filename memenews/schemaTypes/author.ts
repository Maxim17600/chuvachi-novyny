import {defineField, defineType} from 'sanity'

export const authorType = defineType({
  name: 'author',
  title: 'Автор',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: "Ім'я або нікнейм",
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Аватарка',
      type: 'image',
      options: {hotspot: true},
    }),
  ],
})