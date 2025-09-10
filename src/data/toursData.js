export const toursData = [
  {
    id: 'kumaraparvata',
    name: 'Kumaraparvata',
    duration: '2 Days - 1 Night',
    price: 3999,
    originalPrice: 4999,
    image: 'https://www.bikatadventures.com/images/BlogspotContents/BlogspotImageUrl-57992-Bikat-Adventures.jpg',
    category: 'Trek',
    difficulty: 'Moderate',
    groupSize: '8-15 people',
    location: 'Karnataka, India',
    description: 'Experience the thrill of trekking through the Western Ghats with breathtaking views.',
    highlights: [
      'Lush Greenery: The trek begins through dense forests, which are incredibly scenic. You\'ll find yourself surrounded by rich, green vegetation, making for a refreshing start to your journey.',
      'Streams and Waterfalls: You\'ll encounter streams and waterfalls along the way, providing opportunities to cool off and enjoy the serene beauty of nature.',
      'Challenging Terrain: The trek becomes progressively more demanding as you ascend. You\'ll encounter steep and rocky sections that require physical endurance and careful footing.',
      'Breathtaking Views: Upon reaching the summit, you\'ll be rewarded with breathtaking panoramic views of the Western Ghats and the surrounding landscape. The sight of the lush hills and valleys is truly spectacular.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Base Camp to Kumaraparvata Peak',
        activities: [
          'Early morning start from base camp',
          'Trek through dense forest trails',
          'Cross streams and small waterfalls',
          'Reach summit by afternoon',
          'Set up camp and enjoy sunset views'
        ]
      },
      {
        day: 2,
        title: 'Summit Exploration and Return',
        activities: [
          'Early morning sunrise viewing',
          'Explore the peak area',
          'Begin descent after breakfast',
          'Return to base camp by evening'
        ]
      }
    ],
    inclusions: [
      'Professional trek guide',
      'Camping equipment',
      'Meals (breakfast, lunch, dinner)',
      'First aid kit',
      'Transportation from meeting point'
    ],
    exclusions: [
      'Personal trekking gear',
      'Insurance',
      'Personal expenses',
      'Tips for guide'
    ],
    bookingInfo: {
      advanceBooking: '7 days',
      cancellationPolicy: 'Free cancellation up to 48 hours before trek',
      paymentOptions: ['Online', 'Cash', 'UPI']
    }
  },
  {
    id: 'uttarakannada-expedition',
    name: 'Uttarakannada Expedition (Summer)',
    duration: '4 Days - 3 Nights',
    price: 7500,
    originalPrice: 9000,
    image: 'https://media-cdn.tripadvisor.com/media/photo-c/1280x250/0c/ce/3f/a5/shirley-falls-view.jpg',
    category: 'Adventure',
    difficulty: 'Challenging',
    groupSize: '10-20 people',
    location: 'Uttara Kannada, Karnataka',
    description: 'Explore the pristine beaches, ancient temples, and lush forests of Uttara Kannada.',
    highlights: [
      'Pristine beaches and coastal beauty',
      'Ancient temples and historical sites',
      'Dense forest trails and wildlife spotting',
      'Traditional coastal cuisine experience',
      'Water sports and beach activities'
    ]
  },
  {
    id: 'ooty-waynad',
    name: 'Ooty Waynad',
    duration: '3 Days - 2 Nights',
    price: 6000,
    originalPrice: 7500,
    image: 'https://www.tourmyindia.com/states/kerala/image/ooty-coorg-wayanad-tour3.webp',
    category: 'Hill Station',
    difficulty: 'Easy',
    groupSize: '15-25 people',
    location: 'Tamil Nadu & Kerala',
    dates: 'January 26/27/28',
    description: 'Experience the cool climate of hill stations with tea gardens and scenic viewpoints.',
    highlights: [
      'Tea garden visits and factory tours',
      'Scenic train ride experiences',
      'Wildlife sanctuary visits',
      'Spice plantation tours',
      'Traditional hill station cuisine'
    ]
  },
  {
    id: 'explore-uttarakannada',
    name: 'Explore Uttarakannada',
    duration: '5 Days - 4 Nights',
    price: 4500,
    originalPrice: 6000,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMqnxKM4UqDo7IvtHrKb5TiP3waNz3TgCsHw&s',
    category: 'Cultural',
    difficulty: 'Easy',
    groupSize: '12-18 people',
    location: 'Uttara Kannada, Karnataka',
    description: 'Deep dive into the culture, heritage, and natural beauty of Uttara Kannada region.',
    highlights: [
      'Cultural heritage site visits',
      'Local craft and art workshops',
      'Traditional village stays',
      'Organic farming experiences',
      'Local festival participation'
    ]
  }
];

export const categories = [
  { name: 'All', icon: '🏔️' },
  { name: 'Trek', icon: '🥾' },
  { name: 'Adventure', icon: '🏃' },
  { name: 'Hill Station', icon: '🏔️' },
  { name: 'Cultural', icon: '🏛️' }
];

export const filters = [
  { name: 'Monsoon Trek', icon: '🌧️' },
  { name: 'Next Weekend', icon: '📅' }
];