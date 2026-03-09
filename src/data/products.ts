export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  rating: number;
  reviews: number;
  stock: 'In Stock' | 'Low Stock' | 'Out of Stock';
  flavors: string[];
  sizes: string[];
  sizePrices?: Record<string, number>;
  description: string;
  isHot?: boolean;
  isVegan?: boolean;
  tags: string[];
  isPackage?: boolean;
  includedProducts?: string[];
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Gold Standard 100% Whey Protein',
    brand: 'Optimum Nutrition',
    category: 'Proteins',
    price: 12500,
    originalPrice: 14500,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAw2YfgZO5P6uiyaJvaIALbbaKBxsmfSKhd-_-6ABUaL8dVhv1rec8976my4O-nKxlyVXnVlhFjkHIZQr1D9zGsLPhuEXuNfASGFtaChdlhh3wrR81lkp2OcYug-_1_M2VpSJokbqZIcS9loK_I9Vtw5evqeSIFQsTVMCmZgtfGjjSOOnyCeQquz9DuBEvj3ZWedOfLefuukAAedd2aj9uHkZBckWFqhj5esF9pVy-c8d2kwE0m4BwUnE6MACaZ6E0zbwCDzwrd2Tg',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAw2YfgZO5P6uiyaJvaIALbbaKBxsmfSKhd-_-6ABUaL8dVhv1rec8976my4O-nKxlyVXnVlhFjkHIZQr1D9zGsLPhuEXuNfASGFtaChdlhh3wrR81lkp2OcYug-_1_M2VpSJokbqZIcS9loK_I9Vtw5evqeSIFQsTVMCmZgtfGjjSOOnyCeQquz9DuBEvj3ZWedOfLefuukAAedd2aj9uHkZBckWFqhj5esF9pVy-c8d2kwE0m4BwUnE6MACaZ6E0zbwCDzwrd2Tg'
    ],
    rating: 4.9,
    reviews: 120,
    stock: 'In Stock',
    flavors: ['Double Rich Chocolate', 'Vanilla Ice Cream', 'Strawberry'],
    sizes: ['1 KG', '2.27 KG'],
    sizePrices: { '1 KG': 12500, '2.27 KG': 24500 },
    description: 'Premium grass-fed whey protein isolate designed for maximum absorption and lean muscle recovery. Zero sugar, low carb.',
    isHot: true,
    tags: ['men', 'unisex', 'bestseller', 'protein']
  },
  {
    id: '2',
    name: 'C4 Original Pre-Workout Powder',
    brand: 'Cellucor',
    category: 'Pre-workout',
    price: 6200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhgjQiMWcd5prWKfAyCbppsTUWrzan9w3zlvv3g3WjiGmCvW55-VZya9uXQX-MjZVGQzYeKGEIE2xGR2E_Yh_U4xrQKzvYLKOUVYcSAdL2xxzGELbXFbBXov-JSWIQPJtJq1i5rh5PqIR39ejgvZy-81wVWfEKR9zx1o1YOntDHfjd6RzJo8GdVffqnoBn8f1A4EvziRZRzsPDPs8GHG3dqnr8zuTqnFyge8-ecVajCio59QgF2Ex3p8mjp5WBHODFTHrwYTtTRdU',
    images: [],
    rating: 4.7,
    reviews: 85,
    stock: 'In Stock',
    flavors: ['Fruit Punch', 'Blue Raspberry'],
    sizes: ['30 Servings', '60 Servings'],
    sizePrices: { '30 Servings': 6200, '60 Servings': 11500 },
    description: 'Explosive energy, heightened focus and an overwhelming urge to tackle any challenge.',
    tags: ['men', 'unisex', 'popular', 'pre-workout']
  },
  {
    id: '3',
    name: 'Organic Plant Based Protein',
    brand: 'Orgain',
    category: 'Proteins',
    price: 9800,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9QL8kvSeyU5izNxC3ugupOPlhgd8ynWSkr3Si2xfRXxkGNdqS0cPBbogVbqlN3m3jvynsv3rbBWNuA2bUWEDPQe0sQwmlPRp9c6uElqbuPylzH89s2nsU2EC1PY3gJHAUMkRA9TMJGxjWQCLjSOjItbRS7fOML_Ve1K8O_VsZ05eSPsMQUnkNyONu5K2uMgmSDS7kgHMnZus3SdY4ao61I7BEtryWyyqGWo2gep4N8DUuKVksWgMpfX8Yq9-pDdya31pw_vZ1Hp8',
    images: [],
    rating: 4.8,
    reviews: 210,
    stock: 'In Stock',
    flavors: ['Creamy Chocolate Fudge', 'Vanilla Bean'],
    sizes: ['920g'],
    sizePrices: { '920g': 9800 },
    description: 'Smooth and delicious plant-based protein powder.',
    isVegan: true,
    tags: ['women', 'unisex', 'new', 'protein']
  },
  {
    id: '4',
    name: 'Original 7G BCAA Recovery',
    brand: 'Xtend',
    category: 'Vitamins',
    price: 5400,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBf1bBOjZG3wVqjz00t6SQjtGyLuo-xite4PpLLUYUXK9DrFDi5ONKbXS5i3ekzOzxmlHBmwrQH1WtjtOgW7NCm6mn-AWiX4D-nbgNxYmdh1D3DLcYalnYPK8EKRAG1g-yxiNRiiOD1HOuxvjmldPS1tz6-IwAjoC7ALVHyGSYYAIt9yqFchej7lsNlxmtSm-OnWPHXUBtNJtAz2-c2Rdn8sWwyJRZ55npFooHGybABsf3ql2J9NwEZiUbjNrOu404rANf2a54HBec',
    images: [],
    rating: 4.6,
    reviews: 54,
    stock: 'In Stock',
    flavors: ['Mango Madness', 'Blue Raspberry Ice'],
    sizes: ['30 Servings'],
    sizePrices: { '30 Servings': 5400 },
    description: 'The world\'s #1 BCAA brand. 7g of BCAAs per serving.',
    tags: ['unisex', 'popular', 'vitamins']
  },
  {
    id: '5',
    name: 'Ultra Whey Isolate',
    brand: 'Lotfi Nutrition',
    category: 'Proteins',
    price: 8500,
    originalPrice: 9200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4THedJKYOqlQsUUXBdEeNCVMSwfqH0xhwhBCix4qPi2XviUTvvNnJI9oP7waAcUxBzVxjhOykhI_DmrNHwGpfnvMKrKz382YSZjV2CzYn2N25PQw_nCWb7AOQV_a0G26ZkNEbNe5ITN_KM9s6bR339gPHuu_2GpEgEnypsZI8DB3CVCLUCH6mHN8qNCzi0ofed1fVUCyxXOifLrgYzR2dBXVkmQc-QE1Kb3ZsWG4CPwpaWCWRTO80EkjEA8xS70BvxyyFvWCHIjA',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA4THedJKYOqlQsUUXBdEeNCVMSwfqH0xhwhBCix4qPi2XviUTvvNnJI9oP7waAcUxBzVxjhOykhI_DmrNHwGpfnvMKrKz382YSZjV2CzYn2N25PQw_nCWb7AOQV_a0G26ZkNEbNe5ITN_KM9s6bR339gPHuu_2GpEgEnypsZI8DB3CVCLUCH6mHN8qNCzi0ofed1fVUCyxXOifLrgYzR2dBXVkmQc-QE1Kb3ZsWG4CPwpaWCWRTO80EkjEA8xS70BvxyyFvWCHIjA',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBShCzdP456Fbdc_CPjgNTngNcSdUvFAbeF9H7GiAjYZ6I3Ludh-HmSiYG0DiR4N8nmNTE4un1CoHrDu9zn_EUZVFZAs6HGQS8jnZQY6j9G4a7TfLB9Wa7e0CpYKPljihFzsD2-UKy2qNQlj-0cFlLBVqUyuPgQpm5Hj-SC-LVH_AfJhjcPIAeyCHG5_fszl8ULNwM5jbB5DrepRt8Fo4qY9z7sBTueQOMS-pZCjgJTG_VGWvMxDLf2mvbwLxhFLGI3pnzRATJsL8Q',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA0HxriJ-0vhcPEdo52Z4uxUSdt5P4_AVl2_p9rfU9lmM4AsQrf_DPO9i-J8LTHjshSWP30Xqtp2ExsAALNQZlivOkY4JeHwqMIlQIsNer0Pcw0-lN6rFk7OHZ3DzaDWKMzLhGylaIujMwDt3O-oWSToGQMdTIIg-U6wVaigkxd2VKVzzwnk7H64zxVE32E7c40e7gf3mGL-XJXCdYZ-KJGfdIkePI93r5nq-la3i17aosnv0KpR15ZK-ucoBjwnQGDTtCAZwvrwXU',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAA2HlisqukfjDVHTlJ7fhDZc4rKM7SvaAfaWIbjsj6lTLdAo5IIIHlEI0kWtO3BDoWzWGLq3gCaHIJ7-qJdNdMsNZHBKhJPeJE-k4sz1VZwy3lhnXYHyNkrvz3WVP0LezhoGrHVdrsdydAMlx0ZDMI6fVU2sxS4l4XdTFi-Yj_9DGXJVLkqBeXpjWKG5DOVR7-zHCjq7RWWTMwaSO9V85Y7jgdgBmmN1RudP_TMfINsgjvnWD6YZp7Io9eEp9lWByfHVZAHtnLpP4'
    ],
    rating: 4.8,
    reviews: 128,
    stock: 'In Stock',
    flavors: ['Chocolate Fudge', 'Vanilla', 'Strawberry'],
    sizes: ['1 KG', '2 KG'],
    sizePrices: { '1 KG': 8500, '2 KG': 16000 },
    description: 'Lotfi Nutrition\'s Ultra Whey Isolate is the purest form of whey protein available. Processed to remove fat and lactose, this isolate delivers 25g of protein per serving with minimal calories.',
    tags: ['men', 'unisex', 'sale', 'protein']
  },
  {
    id: '6',
    name: 'Creatine Monohydrate',
    brand: 'Lotfi Nutrition',
    category: 'Creatine',
    price: 3200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsq0EHqZIx9U4phuKsceavpKUIuiTvReEyXLGN_UTFxtKcQv23nLfG_yibpspIBTFvJ4b4Mz9xnwIyvsU7dZqaFue-5_OYKQ2J1cwsUIdn7K8OvO3i9UuUCTu4TpwNnO_Ppd74LdCQ29PeqANbej6WsPFNxjhW7u3JQXpFo5AcQsvVGQIlU0E1x_mAEP5I_yNDN5yofrLw69whHCWv2YmlN0600pxPtuBQZz4I06vYx4tpcYISTCETO_mnw0Vcty5vVLASoZoYSY8',
    images: [],
    rating: 4.9,
    reviews: 340,
    stock: 'Low Stock',
    flavors: ['Unflavored'],
    sizes: ['300g', '500g'],
    sizePrices: { '300g': 3200, '500g': 5000 },
    description: '100% pure creatine monohydrate for muscle strength and power.',
    tags: ['unisex', 'bestseller', 'creatine']
  },
  {
    id: '7',
    name: 'Multivitamin Complex',
    brand: 'Lotfi Nutrition',
    category: 'Vitamins',
    price: 2800,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHRwkyfAI_I-3G3_6JCax_Hq7fKOpKkGMezoK-vOo5vMZBzXM1d6pQVyxwTdVNCzRS11IlHouPPYhZYri5LiEcHMLYbCEXWuoJ_2BdkvAU_sm2unFOGObRvd4SLzZ_cVd5LUIIEGiC0XJABxWkhNxnDxrx1DuijZ0PdndMd9bCL1i7QrvXX7TVCEoH6tEhxZJHBXOWBEt_lStV2zWrcvxjBPKLRkRym3FqqPqfB1wsyKlpcgsCxlI-qxXk0a3FVdl9aG0tPP_Mguc',
    images: [],
    rating: 4.7,
    reviews: 95,
    stock: 'In Stock',
    flavors: ['Unflavored'],
    sizes: ['90 Capsules'],
    sizePrices: { '90 Capsules': 2800 },
    description: 'Complete daily multivitamin for active individuals.',
    tags: ['unisex', 'popular', 'vitamins']
  },
  {
    id: '8',
    name: 'Mass Gainer Pro',
    brand: 'Lotfi Nutrition',
    category: 'Proteins',
    price: 9200,
    originalPrice: 10500,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXHvFkBWZ_VDKJX1Btlg-2UfThvg60dgJ2M_PhjkjQpGOtUMpWRVQxVfD1p_FQfyc-KyC7ZIBbT-pnCflFSLp8sUcSFPlyg2_XtdXMhQxZpny5GPR9k4Et8jFgtfa2F8GhC7-DFGX0yIP0bvu6W_zo9pksMPcUw1piBgGfs4biB454uOxg9yvVWKLjomMx7FGzI8wsXw4k5Fouak10_OYkItXFShMNNY0_K1q1bt5n9l_RYjBlrkuPjog1vAQmy6ISd5UKjBIckwk',
    images: [],
    rating: 4.5,
    reviews: 112,
    stock: 'In Stock',
    flavors: ['Vanilla', 'Chocolate'],
    sizes: ['5kg'],
    sizePrices: { '5kg': 9200 },
    description: 'High-calorie mass gainer for serious muscle growth.',
    tags: ['men', 'popular', 'protein']
  },
  {
    id: '9',
    name: 'Omega-3 Fish Oil',
    brand: 'Lotfi Nutrition',
    category: 'Vitamins',
    price: 2100,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDi1DSS29zCOgn-P7LLiG9DB0ZxWSWYrBfBICbLlJHHI-bKE5fcYQm5HW8vzB5YS54NUJKssWmco_28WNISCMMvMVAdP4JpPRW6bKa6YNxLbSfe6GgSknNbaDml4M1SGV2R3fpWVHi5N7hGassu7kKuKoin0t3f7T3b0e30POT_eeW9xkKBucNIaUlz_uRTKi-PjxDR2u0gwnR0SzuXbKHfHgGzXlucyp4vj_rnvoToyzmSBgZBypA-BVe4GuliNOLE9EvkvkdTh-Q',
    images: [],
    rating: 4.8,
    reviews: 205,
    stock: 'Low Stock',
    flavors: ['Unflavored'],
    sizes: ['120 Softgels'],
    description: 'High-potency Omega-3 fatty acids for heart and joint health.',
    tags: ['unisex', 'popular', 'vitamins']
  },
  {
    id: '10',
    name: 'ZMA Recovery',
    brand: 'Lotfi Nutrition',
    category: 'Vitamins',
    price: 2900,
    originalPrice: 3200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChgULaEWZZEMjFpknlZjEMOYFi7iGyfpFB6SDBJdXiuZzRZQYhYSyNVw-dttAvueUMMoF2zxzQGMr_DdpeoV3-Kbp1TKRKyWjlQ_KnSQBTYvMqU3yxt1CJbIWdYdBlR3_Aa1by6JY8LwUUo3O1j1f4d-TQ_pZG0hR4pSzc0X-aMFqVCH19xb-WC61pGON9YnKk74-6ajKr4EOeHn21DIewdHtoT6kwNC78tauUYEpaHja2-7pJFX5qfGftJ0uSuh6cKWXw6Vls7f4',
    images: [],
    rating: 4.6,
    reviews: 88,
    stock: 'In Stock',
    flavors: ['Unflavored'],
    sizes: ['90 Capsules'],
    description: 'Zinc, Magnesium, and Vitamin B6 for optimal recovery and sleep.',
    tags: ['unisex', 'new', 'vitamins']
  },
  {
    id: '11',
    name: 'Pro Shaker',
    brand: 'Lotfi Nutrition',
    category: 'Accessories',
    price: 800,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbPGgU4zPwBe6VGHNuJw4luX37x5rDsNVTr6sCPLXfZclGAdqnibf-1-7KjABFZezMRcObqqyLdrL1BZNSVUwxHLFyhYnMRudH_kj75uAh5lQoBqoqRFG5houxo1QxKW0bb4ZklYgduJGV2sBtUBQLeijGtkaQtUE350IiQjTrvIeeiRqXtNhApjoQrX75pNv6Cuxkon2-Xcs5ZNLJeVSxTaZ44YD32xOufxEoOO2BuHp0CK8FJnWOAk0g2J4RrKIUwMqKU9Fyyf4',
    images: [],
    rating: 4.5,
    reviews: 45,
    stock: 'In Stock',
    flavors: ['Black', 'Red'],
    sizes: ['700ml'],
    description: 'Leak-proof shaker bottle with mixing ball.',
    tags: ['unisex', 'accessories']
  },
  {
    id: 'pkg-1',
    name: 'Mass Gain Package',
    brand: 'Lotfi Nutrition',
    category: 'Packages',
    price: 19900,
    originalPrice: 25000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXHvFkBWZ_VDKJX1Btlg-2UfThvg60dgJ2M_PhjkjQpGOtUMpWRVQxVfD1p_FQfyc-KyC7ZIBbT-pnCflFSLp8sUcSFPlyg2_XtdXMhQxZpny5GPR9k4Et8jFgtfa2F8GhC7-DFGX0yIP0bvu6W_zo9pksMPcUw1piBgGfs4biB454uOxg9yvVWKLjomMx7FGzI8wsXw4k5Fouak10_OYkItXFShMNNY0_K1q1bt5n9l_RYjBlrkuPjog1vAQmy6ISd5UKjBIckwk',
    images: [],
    rating: 4.9,
    reviews: 42,
    stock: 'In Stock',
    flavors: ['Mixed'],
    sizes: ['Bundle'],
    description: 'The ultimate bundle for serious muscle growth. Includes Whey Protein, Creatine, and Multivitamins.',
    tags: ['men', 'unisex', 'sale', 'packages', 'protein', 'creatine', 'vitamins'],
    isPackage: true,
    includedProducts: ['Ultra Whey Isolate (2KG)', 'Creatine Monohydrate (500g)', 'Multivitamin Complex']
  },
  {
    id: 'pkg-2',
    name: 'Energy Package',
    brand: 'Lotfi Nutrition',
    category: 'Packages',
    price: 12500,
    originalPrice: 15000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhgjQiMWcd5prWKfAyCbppsTUWrzan9w3zlvv3g3WjiGmCvW55-VZya9uXQX-MjZVGQzYeKGEIE2xGR2E_Yh_U4xrQKzvYLKOUVYcSAdL2xxzGELbXFbBXov-JSWIQPJtJq1i5rh5PqIR39ejgvZy-81wVWfEKR9zx1o1YOntDHfjd6RzJo8GdVffqnoBn8f1A4EvziRZRzsPDPs8GHG3dqnr8zuTqnFyge8-ecVajCio59QgF2Ex3p8mjp5WBHODFTHrwYTtTRdU',
    images: [],
    rating: 4.8,
    reviews: 35,
    stock: 'In Stock',
    flavors: ['Mixed'],
    sizes: ['Bundle'],
    description: 'Boost your workouts with explosive energy. Includes Pre-workout, BCAA, and Energy shots.',
    tags: ['unisex', 'sale', 'packages', 'pre-workout', 'vitamins'],
    isPackage: true,
    includedProducts: ['C4 Original Pre-Workout', 'Original 7G BCAA Recovery', 'Pro Shaker']
  },
  {
    id: 'pkg-3',
    name: 'Women\'s Package',
    brand: 'Lotfi Nutrition',
    category: 'Packages',
    price: 17900,
    originalPrice: 22000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9QL8kvSeyU5izNxC3ugupOPlhgd8ynWSkr3Si2xfRXxkGNdqS0cPBbogVbqlN3m3jvynsv3rbBWNuA2bUWEDPQe0sQwmlPRp9c6uElqbuPylzH89s2nsU2EC1PY3gJHAUMkRA9TMJGxjWQCLjSOjItbRS7fOML_Ve1K8O_VsZ05eSPsMQUnkNyONu5K2uMgmSDS7kgHMnZus3SdY4ao61I7BEtryWyyqGWo2gep4N8DUuKVksWgMpfX8Yq9-pDdya31pw_vZ1Hp8',
    images: [],
    rating: 4.9,
    reviews: 56,
    stock: 'In Stock',
    flavors: ['Mixed'],
    sizes: ['Bundle'],
    description: 'Specially curated for women\'s fitness goals. Includes Plant Protein, Collagen, and Omega-3.',
    tags: ['women', 'sale', 'packages', 'protein', 'vitamins'],
    isPackage: true,
    includedProducts: ['Organic Plant Based Protein', 'Omega-3 Fish Oil', 'Multivitamin Complex']
  }
];
