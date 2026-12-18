// Menu & Bilingual Data — Gerai Bazar Ayam Sambal Balado

(function () {
  function svgFoodArt(bg1, bg2, emoji, label) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#g)"/>
      <circle cx="200" cy="126" r="76" fill="rgba(255,255,255,0.68)"/>
      <circle cx="200" cy="126" r="62" fill="rgba(255,255,255,0.92)"/>
      <text x="200" y="146" font-size="64" text-anchor="middle">${emoji}</text>
      <text x="200" y="242" font-family="sans-serif" font-size="16" font-weight="700" fill="#3a1c12" text-anchor="middle">${label}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  window.DAPURNUSA_DATA = {
    storeName: 'Gerai Balado Bazar',
    storeTagline: {
      ms: 'Menu Khas Ayam & Ikan Keli Sambal Balado',
      en: 'Specialty Chicken & Catfish Sambal Balado Stall',
    },
    storeAddress: {
      ms: 'Gerai Bazar Balado — Tapak Bazar Utama',
      en: 'Balado Bazar Stall — Main Bazar Lot',
    },
    whatsappNumber: '60192993681',
    defaultMode: 'pickup',
    deliveryFee: 5.0,
    serviceFee: 0.0,

    categories: [
      { id: 'all', label: { ms: 'Semua Menu', en: 'All Menu' }, icon: '🍽️' },
      { id: 'set-bazar', label: { ms: 'Set Bazar Balado', en: 'Balado Bazar Sets' }, icon: '🍛' },
      { id: 'minuman', label: { ms: 'Minuman', en: 'Drinks' }, icon: '🥤' },
    ],

    dishes: [
      {
        id: 'set-ayam-rempah-balado',
        name: {
          ms: 'Set Ayam Rempah Balado',
          en: 'Spiced Chicken Balado Set',
        },
        category: 'set-bazar',
        price: 10.0,
        rating: 4.9,
        prepTime: '10 mnt',
        badge: { ms: 'Signature', en: 'Signature' },
        badgeType: 'best',
        // Untuk guna gambar sendiri: letak gambar di folder assets/ dan tukar nama fail di bawah
        image: 'assets/ayam-balado.jpg',
        emoji: '🍗',
        description: {
          ms: 'Ayam goreng berempah wangi disiram sambal balado asli, lengkap dengan nasi putih panas dan ulam timun.',
          en: 'Aromatic spiced fried chicken topped with authentic sambal balado, served with steamed rice and fresh cucumber.',
        },
        variants: [
          { id: 'biasa', name: { ms: 'Set Biasa + Nasi Putih', en: 'Regular Set + Steamed Rice' }, priceAdd: 0 },
        ],
        hasSpiceLevel: true,
        addons: [
          { id: 'telur', name: { ms: 'Tambah Telur', en: 'Add Egg' }, price: 2.0 },
          { id: 'sambal', name: { ms: 'Tambah Sambal Balado', en: 'Extra Sambal Balado' }, price: 2.0 },
        ],
      },
      {
        id: 'set-ayam-crispy-balado',
        name: {
          ms: 'Set Ayam Crispy Balado',
          en: 'Crispy Chicken Balado Set',
        },
        category: 'set-bazar',
        price: 11.0,
        rating: 4.9,
        prepTime: '12 mnt',
        badge: { ms: 'Rangup', en: 'Crispy' },
        badgeType: 'hot',
        image: 'assets/ayam-balado.jpg',
        emoji: '🔥',
        description: {
          ms: 'Ayam goreng tepung crispy rangup digaul bersama sambal balado pedas menyengat dan nasi putih panas.',
          en: 'Golden crispy battered fried chicken paired with fiery sambal balado and warm steamed rice.',
        },
        variants: [
          { id: 'biasa', name: { ms: 'Set Biasa + Nasi Putih', en: 'Regular Set + Steamed Rice' }, priceAdd: 0 },
        ],
        hasSpiceLevel: true,
        addons: [
          { id: 'telur', name: { ms: 'Tambah Telur', en: 'Add Egg' }, price: 2.0 },
          { id: 'sambal', name: { ms: 'Tambah Sambal Balado', en: 'Extra Sambal Balado' }, price: 2.0 },
        ],
      },
      {
        id: 'set-ayam-kunyit-balado',
        name: {
          ms: 'Set Ayam Goreng Kunyit Balado',
          en: 'Turmeric Fried Chicken Balado Set',
        },
        category: 'set-bazar',
        price: 8.5,
        rating: 4.8,
        prepTime: '10 mnt',
        badge: { ms: 'Pilihan Bajet', en: 'Value Pick' },
        badgeType: 'new',
        image: 'assets/nasi-goreng.jpg',
        emoji: '🍛',
        description: {
          ms: 'Potongan ayam goreng kunyit bersama kacang panjang & bawang, dihidang dengan sambal balado dan nasi panas.',
          en: 'Turmeric-marinated chicken bites stir-fried with long beans & onions, served with sambal balado and rice.',
        },
        variants: [
          { id: 'biasa', name: { ms: 'Set Biasa + Nasi Putih', en: 'Regular Set + Steamed Rice' }, priceAdd: 0 },
        ],
        hasSpiceLevel: true,
        addons: [
          { id: 'telur', name: { ms: 'Tambah Telur', en: 'Add Egg' }, price: 2.0 },
          { id: 'sambal', name: { ms: 'Tambah Sambal Balado', en: 'Extra Sambal Balado' }, price: 2.0 },
        ],
      },
      {
        id: 'set-ikan-keli-balado',
        name: {
          ms: 'Set Ikan Keli Balado',
          en: 'Catfish Balado Set',
        },
        category: 'set-bazar',
        price: 9.0,
        rating: 4.8,
        prepTime: '12 mnt',
        badge: { ms: 'Kegemaran Ramai', en: 'Crowd Favorite' },
        badgeType: 'best',
        image: svgFoodArt('#ffe3cc', '#ffba8a', '🐟', 'Set Ikan Keli Balado'),
        emoji: '🐟',
        description: {
          ms: 'Ikan keli goreng garing disalut sambal balado merah harum, disajikan bersama nasi putih dan timun segar.',
          en: 'Crispy fried catfish coated in aromatic red sambal balado, served with steamed rice and fresh cucumber.',
        },
        variants: [
          { id: 'biasa', name: { ms: 'Set Biasa + Nasi Putih', en: 'Regular Set + Steamed Rice' }, priceAdd: 0 },
        ],
        hasSpiceLevel: true,
        addons: [
          { id: 'telur', name: { ms: 'Tambah Telur', en: 'Add Egg' }, price: 2.0 },
          { id: 'sambal', name: { ms: 'Tambah Sambal Balado', en: 'Extra Sambal Balado' }, price: 2.0 },
        ],
      },
      {
        id: 'air-jagung',
        name: {
          ms: 'Air Jagung',
          en: 'Iced Sweet Corn Milk',
        },
        category: 'minuman',
        price: 4.0,
        rating: 4.9,
        prepTime: '3 mnt',
        badge: { ms: 'Lemak Manis', en: 'Creamy Sweet' },
        badgeType: 'best',
        image: svgFoodArt('#fff3bf', '#ffd43b', '🌽', 'Air Jagung'),
        emoji: '🌽',
        description: {
          ms: 'Minuman jagung manis berkrim sejuk yang padu untuk meredakan kepedasan sambal balado.',
          en: 'Chilled creamy sweet corn drink—perfect to cool down after spicy sambal balado.',
        },
        variants: [
          { id: 'ais-biasa', name: { ms: 'Ais Biasa', en: 'Normal Ice' }, priceAdd: 0 },
          { id: 'kurang-ais', name: { ms: 'Kurang Ais', en: 'Less Ice' }, priceAdd: 0 },
        ],
        hasSpiceLevel: false,
        addons: [],
      },
      {
        id: 'air-lemon',
        name: {
          ms: 'Air Lemon',
          en: 'Iced Lemon',
        },
        category: 'minuman',
        price: 3.5,
        rating: 4.8,
        prepTime: '3 mnt',
        badge: { ms: 'Segar', en: 'Refreshing' },
        badgeType: 'new',
        image: svgFoodArt('#e9fac8', '#a9e34b', '🍋', 'Air Lemon'),
        emoji: '🍋',
        description: {
          ms: 'Perahan lemon segar berais yang masam-manis menyegarkan tekak selepas makan.',
          en: 'Freshly squeezed iced lemon drink that is zesty, sweet, and super refreshing.',
        },
        variants: [
          { id: 'ais-biasa', name: { ms: 'Ais Biasa', en: 'Normal Ice' }, priceAdd: 0 },
          { id: 'kurang-ais', name: { ms: 'Kurang Ais', en: 'Less Ice' }, priceAdd: 0 },
        ],
        hasSpiceLevel: false,
        addons: [],
      },
      {
        id: 'air-green-tea',
        name: {
          ms: 'Air Green Tea',
          en: 'Iced Thai Green Tea',
        },
        category: 'minuman',
        price: 4.5,
        rating: 4.9,
        prepTime: '3 mnt',
        badge: { ms: 'Laris', en: 'Popular' },
        badgeType: 'best',
        image: svgFoodArt('#d8f3dc', '#74c69d', '🍵', 'Air Green Tea'),
        emoji: '🍵',
        description: {
          ms: 'Teh hijau beraroma dibancuh pekat bersama susu berkrim dan ketulan ais sejuk.',
          en: 'Richly brewed aromatic green tea blended with creamy milk over ice.',
        },
        variants: [
          { id: 'ais-biasa', name: { ms: 'Ais Biasa', en: 'Normal Ice' }, priceAdd: 0 },
          { id: 'kurang-ais', name: { ms: 'Kurang Ais', en: 'Less Ice' }, priceAdd: 0 },
        ],
        hasSpiceLevel: false,
        addons: [],
      },
    ],

    spiceLevels: [
      { id: 'kurang', ms: 'Kurang Pedas', en: 'Mild' },
      { id: 'biasa', ms: 'Pedas Biasa', en: 'Medium' },
      { id: 'berapi', ms: 'Pedas Berapi 🔥', en: 'Extra Spicy 🔥' },
    ],
  };
})();
