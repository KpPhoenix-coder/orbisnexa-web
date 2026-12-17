import type {Article} from '../articles';

export const retailInventory: Article = {
  slug: 'retail-inventory-sync',
  industry: 'retail-ecommerce',
  category: 'Retail & e-commerce',
  title: 'How to sync in-store and online stock',
  seoTitle: 'Retail Inventory Sync for Stores and E-commerce',
  updated: '2026-12-17',
  summary: 'Calculate how many units you can sell and test what happens when two shoppers want the last one.',
  description: 'Connect retail inventory across your point of sale, warehouse and e-commerce store. Work through stock reservations, returns and a last-item checkout test.',
  photo: {
    name: 'warehouse-inventory', height: 960,
    alt: 'A warehouse worker checking stock in blue bins along a shelving aisle',
    credit: 'EqualStock',
    url: 'https://unsplash.com/photos/a-worker-searches-through-shelves-in-a-warehouse-EN4J94G1yN8',
  },
  intro: 'Start your inventory sync with one product in one location. Follow a sale, a cancellation and a return until the till, warehouse and website agree on how many units a customer can actually buy.',
  sections: [
    {
      id: 'match', title: 'Match each variant and location',
      paragraphs: [
        'Take a navy shirt in size M. Scan it at the till, open the product in your online shop and check its warehouse label. Write down the stock keeping unit (SKU) each system uses. Repeat the exercise with size L. If the two sizes point to the same stock record, selling one can change availability for both.',
        'Give each fulfilment location a stable identifier too. Stock at the main warehouse can count towards home delivery while remaining unavailable for pickup at a particular branch today.',
      ],
    },
    {
      id: 'available', title: 'Calculate what the shop can promise',
      paragraphs: [
        'Count the shirts on the shelf, then check which ones are already promised to buyers or set aside. Shopify groups stock at a location into available, committed and unavailable quantities. Together they make up the stock on hand. Incoming units stay separate until they arrive.',
      ],
      example: {
        title: 'Check the available quantity',
        text: 'Start with the physical count of the size M navy shirt at this location. Subtract units reserved for open orders and any units unavailable for sale, including returns awaiting inspection. Compare the result with what the till and website offer. Count incoming stock only after the store receives it.',
      },
      reference: {title: 'How Shopify defines inventory states', href: 'https://help.shopify.com/en/manual/inventory-and-locations/fundamentals/inventory-states'},
    },
    {
      id: 'last-unit', title: 'Test a sale of the last unit',
      paragraphs: [
        'Decide which system can reserve the final shirt. When both checkouts use the same inventory service, have it reserve a unit only if one is still available. A scheduled stock export alone leaves a window in which both channels can accept the sale.',
        'Set the test quantity to one. Put the shirt in an online basket, sell it at the till, then finish online checkout. If your store reserves stock at payment, the website should now offer another location or a restock alert before taking payment.',
      ],
    },
    {
      id: 'reconcile', title: 'Trace stock differences after a return',
      paragraphs: [
        'Use the transaction history to find the first point where the counts diverge. Give staff a short list of discrepancies to investigate at closing time.',
      ],
      checklist: [
        'Cancel an unfulfilled order and check that its reservation is released once.',
        'Refund a damaged return and confirm it stays out of the sellable quantity.',
        'Replay the same sale update and verify that stock does not fall a second time.',
        'Compare closing counts by SKU and location so a surplus in one branch cannot hide a shortage in another.',
      ],
    },
  ],
  service: {name: 'API integration', slug: 'api-integration'},
  related: ['prevent-duplicate-webhook-orders', 'improve-core-web-vitals'],
};
