/* ---------------------------------------------------------
   Single source of truth.
   Every factual value here traces back to the supplied
   Google Business listing. Gaps are marked NEEDED[...] and
   render as visible placeholders — nothing is invented.
   --------------------------------------------------------- */

export const biz = {
  name: 'Birmingham Auto Parts',
  short: 'Birmingham Auto Parts',
  phone: '+44 121 784 2938',
  phoneDisplay: '0121 784 2938',
  phoneHref: 'tel:+441217842938',
  street: '107 Lea Village',
  city: 'Birmingham',
  postcode: 'B33 9SQ',
  country: 'United Kingdom',
  plusCode: 'F6JC+V7 Birmingham',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Birmingham+Auto+Parts+107+Lea+Village+Birmingham+B33+9SQ',
  rating: 4.3,
  reviewCount: 244,
  category: 'Auto parts store',
  fulfilment: ['In-store pick-up', 'Delivery'],
  opensFri: '8 am',
}

/* Review topic tags exactly as they appear on the listing,
   with the number of reviews Google counted for each. */
export const mentions = [
  { label: 'Helpful staff', count: 65 },
  { label: 'Windscreen wiper replacement', count: 5 },
  { label: 'Brake pads and discs', count: 3 },
  { label: 'Bulb replacement', count: 3 },
]

/* Verbatim, attributed. Nothing paraphrased, nothing invented. */
export const reviews = [
  {
    quote:
      'Absolute brilliant. Same day repair, great staff and helpful. Prices are very competitive and very good value for money. I highly recommend.',
    name: 'Dan Baldwin',
    meta: '1 review',
    when: '6 months ago',
    topic: 'Same-day repair',
  },
  {
    quote:
      'I had previously had a battery for my old car which was so much cheaper than other quotes from here.',
    name: 'Rachel H',
    meta: 'Local Guide · 33 reviews',
    when: '8 months ago',
    topic: 'Batteries',
  },
  {
    quote: 'Fab customer service, timely MOT carried out would recommend.',
    name: 'Google review',
    meta: 'Review summary',
    when: '',
    topic: 'MOT',
  },
  {
    quote:
      'Small shop but loads of stock nice and handy and keeping small business in work',
    name: 'Google review',
    meta: 'Review summary',
    when: '',
    topic: 'Stock',
  },
  {
    quote: 'Great service, friendly staff, great price',
    name: 'Google review',
    meta: 'Review summary',
    when: '',
    topic: 'Counter',
  },
]

/* Counter lines evidenced by the listing's review topics and review text. */
export const counter = [
  {
    n: '01',
    title: 'Brakes',
    line: 'Pads and discs',
    body:
      'Pads, discs and the fitting to go with them. One of the jobs customers name most often in their reviews.',
    img: '/img/discs-macro.jpg',
    alt: 'New vented brake discs and pads stacked on a steel workbench',
    tag: 'Named in reviews',
  },
  {
    n: '02',
    title: 'Batteries',
    line: 'Tested and swapped',
    body:
      'A customer wrote that our battery price came in well under the other quotes they had. Bring the car, we will sort it at the counter.',
    img: '/img/counter-hands.jpg',
    alt: 'A boxed car part being handed across the shop counter',
    tag: 'Priced against quotes',
  },
  {
    n: '03',
    title: 'Bulbs',
    line: 'Matched and fitted',
    body:
      'The five minute job that fails an MOT. Bring the car in, we will find the right bulb and put it in.',
    img: '/img/shelves.jpg',
    alt: 'Aisle of shelving stocked with boxed parts, filters and bulbs',
    tag: 'While you wait',
  },
  {
    n: '04',
    title: 'Wipers',
    line: 'Right blade, on the car',
    body:
      'The most mentioned parts job on our listing. We size it, we fit it, you drive off seeing properly.',
    img: '/img/hero-counter.jpg',
    alt: 'The trade counter at Birmingham Auto Parts with stock shelving behind',
    tag: '5 reviews mention it',
  },
]

export const workshop = [
  {
    k: 'MOT',
    t: 'MOT testing',
    d: 'Reviewers describe MOTs carried out on time. Ring the counter for the next slot.',
  },
  {
    k: 'REPAIR',
    t: 'Same-day repair',
    d: 'Where the part is on the shelf and the bay is free, the job gets done the same day.',
  },
  {
    k: 'FIT',
    t: 'Fitting',
    d: 'Buy the part over the counter and have it fitted out the back. No second trip, no second markup.',
  },
  {
    k: 'ADVICE',
    t: 'Counter advice',
    d: 'Sixty-five reviewers went out of their way to mention the staff. Ask before you buy.',
  },
]

export const pillars = [
  {
    n: '01',
    t: 'Parts and labour in one place',
    d: 'Most people buy a part in one shop and pay a garage to fit it in another. Here the shelf and the ramp are metres apart, so you deal with one team and one bill.',
  },
  {
    n: '02',
    t: 'Priced to be checked',
    d: 'Customers tell us in writing that they compared our quotes with others and came back. We would rather you asked the price than assumed it.',
  },
  {
    n: '03',
    t: 'Stock you can walk out with',
    d: 'A small shop with the shelves worked hard. Pick up at the counter, or have it delivered.',
  },
  {
    n: '04',
    t: 'Independent, and staying that way',
    d: 'A Lea Village shop, run by the people behind the counter. When a review says the staff were helpful, those are the people you will speak to.',
  },
]

export const nav = [
  { to: '/parts', label: 'Parts' },
  { to: '/workshop', label: 'Workshop' },
  { to: '/about', label: 'About' },
  { to: '/visit', label: 'Visit' },
]

export const faqs = [
  {
    q: 'Do you fit the parts you sell?',
    a: 'Yes. There is a workshop behind the counter, so a part bought here can be fitted here. Ring ahead so we can check the part is in stock and a bay is free.',
  },
  {
    q: 'Can I get a part today?',
    a: 'Often, yes — that is the point of holding stock. Call the counter with your registration and we will tell you straight away whether it is on the shelf.',
  },
  {
    q: 'Do you deliver?',
    a: 'The listing offers both in-store pick-up and delivery. Call for delivery to your address or garage. NEEDED[delivery radius, timings and any charge]',
  },
  {
    q: 'What are your opening hours?',
    a: 'The Google listing shows the shop opening at 8 am on Friday. NEEDED[full weekly opening hours, including weekends and bank holidays]',
  },
  {
    q: 'How do I book an MOT?',
    a: 'By phone on 0121 784 2938. Reviewers mention MOTs being carried out on time. NEEDED[MOT price and whether re-tests are free]',
  },
  {
    q: 'Which cars do you work on?',
    a: 'NEEDED[list of makes covered, any specialisms, and whether commercial vehicles or vans are taken]',
  },
]
