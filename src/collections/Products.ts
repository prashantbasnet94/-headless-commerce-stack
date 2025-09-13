import type { CollectionConfig } from 'payload'

export const Prodcuts: CollectionConfig = {
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'price',
      type: 'number',
      required: true,
    },
    {
      name: 'description',
      type: 'text',
      required: true,
    },
    {
      name: 'image',
      type: 'text',
      required: true,
    },
    {
      name: 'inStock',
      type: 'number',
      required: true,
    },
  ],
  slug: 'products',
}
