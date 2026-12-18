(() => {
  const DATA = window.DAPURNUSA_DATA;
  const STORAGE_KEYS = {
    CART: 'bazarbalado_cart_v1',
    HISTORY: 'bazarbalado_history_v1',
    ACTIVE_ORDER: 'bazarbalado_active_order_v1',
    PROFILE: 'bazarbalado_profile_v1',
    MODE: 'bazarbalado_mode_v1',
    LANG: 'bazarbalado_lang_v1',
  };

  const I18N = {
    ms: {
      pageTitle: 'Gerai Balado Bazar — Order Menu Sambal Balado',
      navPickup: 'Ambil di Gerai • 10–15 mnt',
      navDelivery: 'Hantar Terus • 20–30 mnt',
      btnTrack: 'Jejak Pesanan',
      btnHistory: 'Sejarah',
      heroTag: '🔥 Gerai Bazar • Masak Panas Setiap Hari',
      heroTitle: 'Menu Istimewa Sambal Balado Bazar, Sedap & Berbaloi.',
      heroSubtitle:
        'Pilih Set Ayam Rempah, Ayam Crispy, Ayam Kunyit atau Ikan Keli Balado. Boleh tambah telur, sambal & minuman sejuk!',
      heroPill1: '🍛 4 Set Lauk Balado',
      heroPill2: '🥚 Add-on Telur & Sambal',
      heroPill3: '🥤 Jagung • Lemon • Green Tea',
      heroBadge: '★ Menu Bazar Segar',
      btnBannerTrack: 'Lihat Status',
      searchPlaceholder: 'Cari ayam rempah, crispy, kunyit, keli, minuman...',
      sortPopular: 'Susun: Lalai',
      sortPriceAsc: 'Harga Termurah',
      sortPriceDesc: 'Harga Tertinggi',
      dishesUnit: 'hidangan',
      emptyMenuTitle: 'Menu tidak ditemui',
      emptyMenuDesc: 'Cuba kata kunci lain atau lihat semua menu bazar kami.',
      btnResetFilters: 'Reset Carian',
      cartTitle: 'Pesanan Anda',
      cartEmptySubtitle: 'Belum ada item',
      cartReadySuffix: 'item sedia dipesan',
      btnClearCart: 'Kosongkan',
      modePickup: '🛍️ Ambil di Gerai',
      modeDelivery: '🛵 Hantar Terus',
      modePickupPlain: 'Ambil di Gerai',
      modeDeliveryPlain: 'Hantar Terus',
      cartEmptyTitle: 'Troli pesanan masih kosong',
      cartEmptyDesc: 'Pilih set makanan atau minuman di sebelah.',
      labelSubtotal: 'Subtotal',
      labelDelivery: 'Caj Penghantaran',
      labelService: 'Caj Pembungkusan',
      labelTotal: 'Jumlah Bayaran',
      btnCheckout: 'Teruskan ke Pembayaran',
      mobileBarView: 'Lihat Pesanan',
      itemUnit: 'item',
      quickAddBtn: '+ Tambah',
      included: 'Termasuk',
      free: 'Percuma',
      labelVariantTitle: 'Pilihan Set',
      labelVariantReq: 'Wajib',
      labelSpiceTitle: 'Tahap Kepedasan Sambal',
      labelSpiceReq: 'Wajib',
      labelAddonTitle: 'Add-On (Telur / Sambal)',
      labelAddonOpt: 'Pilihan',
      labelNoteTitle: 'Catatan untuk Gerai',
      labelNoteOpt: 'Pilihan',
      notePlaceholder: 'Contoh: Sambal asing, tidak mahu timun...',
      btnModalAdd: 'Tambah Pesanan',
      checkoutTitle: 'Sahkan Pesanan',
      checkoutSec1: '1. Maklumat Pelanggan',
      labelCustName: 'Nama Pelanggan *',
      custNamePh: 'Contoh: Amirul Hakim',
      labelCustPhone: 'No. WhatsApp / Telefon *',
      custPhonePh: 'Contoh: 0123456789',
      labelCustAddress: 'Alamat Penghantaran Lengkap *',
      custAddressPh: 'No. rumah, nama jalan, taman/kondominium & tanda panduan',
      labelPickupLocation: 'Lokasi Pengambilan (Gerai Bazar)',
      pickupStoreHint: 'Siap dalam 10–15 minit selepas pesanan dihantar.',
      checkoutSec2: '2. Kaedah Pembayaran',
      payDescQr: 'Imbas di gerai / WhatsApp',
      payTitleCash: 'Tunai (Cash)',
      payDescCash: 'Bayar semasa ambil / terima',
      payDescEwallet: 'Bayaran pantas e-wallet',
      payDescBank: 'Pindahan bank terus',
      checkoutSec3: '3. Ringkasan Pesanan',
      checkoutTotalLabel: 'Jumlah Perlu Dibayar',
      btnCancelCheckout: 'Kembali',
      btnSubmitOrder: 'Hantar Pesanan & Buka WhatsApp',
      trackingTitle: 'Status Pesanan Anda',
      trackingEtaLabel: 'Anggaran Siap',
      trackingLblCust: 'Pelanggan',
      trackingLblAddr: 'Lokasi / Alamat',
      trackingLblTotal: 'Jumlah',
      btnSendWhatsapp: '📲 Hantar ke WhatsApp',
      btnCopyWhatsapp: '📋 Salin Resit',
      btnAdvanceStage: '⏩ Simulasi Tahap',
      btnStageDone: '✓ Pesanan Selesai',
      btnClose: 'Tutup',
      historyTitle: 'Sejarah Pesanan',
      historyEmptyTitle: 'Belum ada sejarah pesanan',
      historyEmptyDesc: 'Pesanan yang telah anda buat akan dipaparkan di sini.',
      btnReorder: 'Pesan Lagi',
      toastAdded: 'ditambah ke troli',
      toastCartCleared: 'Troli pesanan dikosongkan',
      toastFillInfo: 'Sila lengkapkan maklumat pelanggan terlebih dahulu.',
      toastOrderSent: 'berjaya dihantar!',
      toastStageDone: 'Pesanan telah selesai!',
      toastCopied: 'Resit pesanan disalin untuk WhatsApp!',
      toastCopyFail: 'Tidak dapat menyalin teks secara automatik.',
      toastReordered: 'ditambah ke troli!',
      stepsPickup: [
        { title: 'Pesanan Diterima', desc: 'Gerai telah menerima butiran pesanan anda' },
        { title: 'Sedang Disediakan', desc: 'Set balado & minuman sedang dibungkus panas' },
        { title: 'Siap Diambil', desc: 'Pesanan sedia diambil di gerai bazar kami' },
        { title: 'Pesanan Selesai', desc: 'Terima kasih kerana menyokong perniagaan kami!' },
      ],
      stepsDelivery: [
        { title: 'Pesanan Diterima', desc: 'Gerai telah menerima butiran pesanan anda' },
        { title: 'Sedang Disediakan', desc: 'Set balado & minuman sedang dibungkus panas' },
        { title: 'Dalam Penghantaran', desc: 'Penghantar sedang menuju ke alamat anda' },
        { title: 'Pesanan Tiba', desc: 'Selamat menjamu selera!' },
      ],
      etaPickup: ['10–15 Minit', '5–10 Minit', 'Sedia Diambil!', 'Selesai'],
      etaDelivery: ['25–30 Minit', '15–20 Minit', '5–10 Minit', 'Sudah Tiba!'],
      waHeader: 'PESANAN BARU',
      waMode: 'Kaedah',
      waCustomer: 'Pelanggan',
      waAddress: 'Alamat',
      waPayment: 'Bayaran',
      waMenuTitle: 'Menu Dipilih',
      waNote: 'Nota',
      waTotal: 'Jumlah Bayaran',
    },
    en: {
      pageTitle: 'Gerai Balado Bazar — Sambal Balado Ordering',
      navPickup: 'Stall Pickup • 10–15 min',
      navDelivery: 'Delivery • 20–30 min',
      btnTrack: 'Track Order',
      btnHistory: 'History',
      heroTag: '🔥 Bazar Stall • Cooked Fresh Daily',
      heroTitle: 'Signature Bazar Sambal Balado Sets, Fresh & Worth Every Bite.',
      heroSubtitle:
        'Choose from Spiced Chicken, Crispy Chicken, Turmeric Chicken, or Catfish Balado Sets. Add egg, extra sambal & chilled drinks!',
      heroPill1: '🍛 4 Balado Main Sets',
      heroPill2: '🥚 Egg & Sambal Add-ons',
      heroPill3: '🥤 Corn • Lemon • Green Tea',
      heroBadge: '★ Fresh Bazar Menu',
      btnBannerTrack: 'View Status',
      searchPlaceholder: 'Search spiced chicken, crispy, turmeric, catfish, drinks...',
      sortPopular: 'Sort: Default',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      dishesUnit: 'items',
      emptyMenuTitle: 'No items found',
      emptyMenuDesc: 'Try another keyword or browse all our bazar menu items.',
      btnResetFilters: 'Reset Search',
      cartTitle: 'Your Order',
      cartEmptySubtitle: 'No items yet',
      cartReadySuffix: 'item(s) ready to order',
      btnClearCart: 'Clear',
      modePickup: '🛍️ Stall Pickup',
      modeDelivery: '🛵 Delivery',
      modePickupPlain: 'Stall Pickup',
      modeDeliveryPlain: 'Delivery',
      cartEmptyTitle: 'Your order cart is empty',
      cartEmptyDesc: 'Pick your favorite bazar meal set or drink from the menu.',
      labelSubtotal: 'Subtotal',
      labelDelivery: 'Delivery Fee',
      labelService: 'Packaging Fee',
      labelTotal: 'Total Amount',
      btnCheckout: 'Proceed to Checkout',
      mobileBarView: 'View Order',
      itemUnit: 'item(s)',
      quickAddBtn: '+ Add',
      included: 'Included',
      free: 'Free',
      labelVariantTitle: 'Set Option',
      labelVariantReq: 'Required',
      labelSpiceTitle: 'Sambal Spice Level',
      labelSpiceReq: 'Required',
      labelAddonTitle: 'Add-Ons (Egg / Sambal)',
      labelAddonOpt: 'Optional',
      labelNoteTitle: 'Note for Stall',
      labelNoteOpt: 'Optional',
      notePlaceholder: 'E.g., Sambal on the side, no cucumber...',
      btnModalAdd: 'Add to Order',
      checkoutTitle: 'Confirm Order',
      checkoutSec1: '1. Customer Details',
      labelCustName: 'Customer Name *',
      custNamePh: 'E.g., Amirul Hakim',
      labelCustPhone: 'WhatsApp / Phone No. *',
      custPhonePh: 'E.g., 0123456789',
      labelCustAddress: 'Full Delivery Address *',
      custAddressPh: 'House no., street, neighborhood & landmark',
      labelPickupLocation: 'Pickup Location (Bazar Stall)',
      pickupStoreHint: 'Ready in 10–15 minutes after order is placed.',
      checkoutSec2: '2. Payment Method',
      payDescQr: 'Scan at stall / via WhatsApp',
      payTitleCash: 'Cash',
      payDescCash: 'Pay on pickup / delivery',
      payDescEwallet: 'Fast e-wallet payment',
      payDescBank: 'Direct bank transfer',
      checkoutSec3: '3. Order Summary',
      checkoutTotalLabel: 'Total Payable',
      btnCancelCheckout: 'Back',
      btnSubmitOrder: 'Place Order & Open WhatsApp',
      trackingTitle: 'Your Order Status',
      trackingEtaLabel: 'Estimated Ready',
      trackingLblCust: 'Customer',
      trackingLblAddr: 'Location / Address',
      trackingLblTotal: 'Total',
      btnSendWhatsapp: '📲 Send to WhatsApp',
      btnCopyWhatsapp: '📋 Copy Receipt',
      btnAdvanceStage: '⏩ Simulate Stage',
      btnStageDone: '✓ Order Completed',
      btnClose: 'Close',
      historyTitle: 'Order History',
      historyEmptyTitle: 'No order history yet',
      historyEmptyDesc: 'Orders you have placed will appear here.',
      btnReorder: 'Order Again',
      toastAdded: 'added to order',
      toastCartCleared: 'Order cart cleared',
      toastFillInfo: 'Please complete the customer details first.',
      toastOrderSent: 'placed successfully!',
      toastStageDone: 'Order completed!',
      toastCopied: 'Order receipt copied for WhatsApp!',
      toastCopyFail: 'Could not copy text automatically.',
      toastReordered: 'added to order!',
      stepsPickup: [
        { title: 'Order Received', desc: 'Stall has received your order details' },
        { title: 'Preparing', desc: 'Your balado meal & drinks are being packed hot' },
        { title: 'Ready for Pickup', desc: 'Your order is ready at our bazar stall' },
        { title: 'Completed', desc: 'Thank you for supporting our small business!' },
      ],
      stepsDelivery: [
        { title: 'Order Received', desc: 'Stall has received your order details' },
        { title: 'Preparing', desc: 'Your balado meal & drinks are being packed hot' },
        { title: 'Out for Delivery', desc: 'Rider is heading to your address' },
        { title: 'Delivered', desc: 'Enjoy your meal!' },
      ],
      etaPickup: ['10–15 Min', '5–10 Min', 'Ready Now!', 'Completed'],
      etaDelivery: ['25–30 Min', '15–20 Min', '5–10 Min', 'Arrived!'],
      waHeader: 'NEW ORDER',
      waMode: 'Method',
      waCustomer: 'Customer',
      waAddress: 'Address',
      waPayment: 'Payment',
      waMenuTitle: 'Selected Items',
      waNote: 'Note',
      waTotal: 'Total Payable',
    },
  };

  const state = {
    lang: loadStorage(STORAGE_KEYS.LANG, 'ms'),
    category: 'all',
    search: '',
    sort: 'popular',
    orderMode: loadStorage(STORAGE_KEYS.MODE, DATA.defaultMode || 'pickup'),
    cart: loadStorage(STORAGE_KEYS.CART, []),
    history: loadStorage(STORAGE_KEYS.HISTORY, []),
    activeOrder: loadStorage(STORAGE_KEYS.ACTIVE_ORDER, null),
    profile: loadStorage(STORAGE_KEYS.PROFILE, { name: '', phone: '', address: '' }),
    modalDish: null,
    modalVariantId: null,
    modalSpiceId: 'biasa',
    modalAddonIds: new Set(),
    modalQty: 1,
    trackingTimer: null,
  };

  const el = {
    brandTitle: document.getElementById('brandTitle'),
    brandTagline: document.getElementById('brandTagline'),
    navDeliveryText: document.getElementById('navDeliveryText'),
    btnActiveOrder: document.getElementById('btnActiveOrder'),
    btnActiveOrderLabel: document.getElementById('btnActiveOrderLabel'),
    btnHistory: document.getElementById('btnHistory'),
    btnHistoryLabel: document.getElementById('btnHistoryLabel'),
    historyCount: document.getElementById('historyCount'),
    navCartCount: document.getElementById('navCartCount'),

    heroTag: document.getElementById('heroTag'),
    heroTitle: document.getElementById('heroTitle'),
    heroSubtitle: document.getElementById('heroSubtitle'),
    heroPill1: document.getElementById('heroPill1'),
    heroPill2: document.getElementById('heroPill2'),
    heroPill3: document.getElementById('heroPill3'),
    heroBadgeText: document.getElementById('heroBadgeText'),

    activeOrderBanner: document.getElementById('activeOrderBanner'),
    bannerStatusBadge: document.getElementById('bannerStatusBadge'),
    bannerOrderTitle: document.getElementById('bannerOrderTitle'),
    bannerOrderSubtitle: document.getElementById('bannerOrderSubtitle'),
    btnBannerTrack: document.getElementById('btnBannerTrack'),

    categoryTabs: document.getElementById('categoryTabs'),
    menuGrid: document.getElementById('menuGrid'),
    menuSectionTitle: document.getElementById('menuSectionTitle'),
    menuCount: document.getElementById('menuCount'),
    menuEmptyState: document.getElementById('menuEmptyState'),
    emptyMenuTitle: document.getElementById('emptyMenuTitle'),
    emptyMenuDesc: document.getElementById('emptyMenuDesc'),
    searchInput: document.getElementById('searchInput'),
    btnClearSearch: document.getElementById('btnClearSearch'),
    btnResetFilters: document.getElementById('btnResetFilters'),
    sortSelect: document.getElementById('sortSelect'),

    cartSidebar: document.getElementById('cartSidebar'),
    cartTitle: document.getElementById('cartTitle'),
    cartSubtitle: document.getElementById('cartSubtitle'),
    cartItems: document.getElementById('cartItems'),
    cartEmpty: document.getElementById('cartEmpty'),
    cartEmptyTitle: document.getElementById('cartEmptyTitle'),
    cartEmptyDesc: document.getElementById('cartEmptyDesc'),
    cartFooter: document.getElementById('cartFooter'),
    btnClearCart: document.getElementById('btnClearCart'),
    btnModePickup: document.getElementById('btnModePickup'),
    btnModeDelivery: document.getElementById('btnModeDelivery'),
    btnOpenCartMobile: document.getElementById('btnOpenCartMobile'),
    btnCloseCartMobile: document.getElementById('btnCloseCartMobile'),
    mobileCartBar: document.getElementById('mobileCartBar'),
    btnMobileBarOpen: document.getElementById('btnMobileBarOpen'),
    mobileBarCount: document.getElementById('mobileBarCount'),
    mobileBarLabel: document.getElementById('mobileBarLabel'),
    mobileBarTotal: document.getElementById('mobileBarTotal'),

    labelSubtotal: document.getElementById('labelSubtotal'),
    summarySubtotal: document.getElementById('summarySubtotal'),
    rowDelivery: document.getElementById('rowDelivery'),
    labelDelivery: document.getElementById('labelDelivery'),
    summaryDelivery: document.getElementById('summaryDelivery'),
    rowService: document.getElementById('rowService'),
    labelService: document.getElementById('labelService'),
    summaryService: document.getElementById('summaryService'),
    labelTotal: document.getElementById('labelTotal'),
    summaryTotal: document.getElementById('summaryTotal'),
    btnCheckout: document.getElementById('btnCheckout'),

    backdrop: document.getElementById('backdrop'),

    dishModal: document.getElementById('dishModal'),
    btnCloseDishModal: document.getElementById('btnCloseDishModal'),
    modalDishImg: document.getElementById('modalDishImg'),
    modalDishBadge: document.getElementById('modalDishBadge'),
    modalDishName: document.getElementById('modalDishName'),
    modalDishMeta: document.getElementById('modalDishMeta'),
    modalDishBasePrice: document.getElementById('modalDishBasePrice'),
    modalDishDesc: document.getElementById('modalDishDesc'),
    variantGroup: document.getElementById('variantGroup'),
    labelVariantTitle: document.getElementById('labelVariantTitle'),
    labelVariantReq: document.getElementById('labelVariantReq'),
    variantOptions: document.getElementById('variantOptions'),
    spiceGroup: document.getElementById('spiceGroup'),
    labelSpiceTitle: document.getElementById('labelSpiceTitle'),
    labelSpiceReq: document.getElementById('labelSpiceReq'),
    spiceOptions: document.getElementById('spiceOptions'),
    addonGroup: document.getElementById('addonGroup'),
    labelAddonTitle: document.getElementById('labelAddonTitle'),
    labelAddonOpt: document.getElementById('labelAddonOpt'),
    addonOptions: document.getElementById('addonOptions'),
    labelNoteTitle: document.getElementById('labelNoteTitle'),
    labelNoteOpt: document.getElementById('labelNoteOpt'),
    dishNoteInput: document.getElementById('dishNoteInput'),
    btnModalQtyDec: document.getElementById('btnModalQtyDec'),
    btnModalQtyInc: document.getElementById('btnModalQtyInc'),
    modalQtyValue: document.getElementById('modalQtyValue'),
    btnModalAddLabel: document.getElementById('btnModalAddLabel'),
    modalTotalPrice: document.getElementById('modalTotalPrice'),
    btnModalAddToCart: document.getElementById('btnModalAddToCart'),

    checkoutModal: document.getElementById('checkoutModal'),
    checkoutTitle: document.getElementById('checkoutTitle'),
    checkoutSec1: document.getElementById('checkoutSec1'),
    checkoutSec2: document.getElementById('checkoutSec2'),
    checkoutSec3: document.getElementById('checkoutSec3'),
    btnCloseCheckout: document.getElementById('btnCloseCheckout'),
    btnCancelCheckout: document.getElementById('btnCancelCheckout'),
    btnSubmitOrder: document.getElementById('btnSubmitOrder'),
    checkoutForm: document.getElementById('checkoutForm'),
    checkoutModeLabel: document.getElementById('checkoutModeLabel'),
    labelCustName: document.getElementById('labelCustName'),
    custName: document.getElementById('custName'),
    labelCustPhone: document.getElementById('labelCustPhone'),
    custPhone: document.getElementById('custPhone'),
    labelCustAddress: document.getElementById('labelCustAddress'),
    custAddress: document.getElementById('custAddress'),
    addressFieldGroup: document.getElementById('addressFieldGroup'),
    pickupNoteGroup: document.getElementById('pickupNoteGroup'),
    labelPickupLocation: document.getElementById('labelPickupLocation'),
    pickupStoreAddress: document.getElementById('pickupStoreAddress'),
    pickupStoreHint: document.getElementById('pickupStoreHint'),
    payDescQr: document.getElementById('payDescQr'),
    payTitleCash: document.getElementById('payTitleCash'),
    payDescCash: document.getElementById('payDescCash'),
    payDescEwallet: document.getElementById('payDescEwallet'),
    payDescBank: document.getElementById('payDescBank'),
    checkoutItemsMini: document.getElementById('checkoutItemsMini'),
    checkoutTotalLabel: document.getElementById('checkoutTotalLabel'),
    checkoutFinalTotal: document.getElementById('checkoutFinalTotal'),

    trackingModal: document.getElementById('trackingModal'),
    trackingTitle: document.getElementById('trackingTitle'),
    trackingEtaLabel: document.getElementById('trackingEtaLabel'),
    btnCloseTracking: document.getElementById('btnCloseTracking'),
    btnDoneTracking: document.getElementById('btnDoneTracking'),
    btnAdvanceStage: document.getElementById('btnAdvanceStage'),
    btnSendWhatsapp: document.getElementById('btnSendWhatsapp'),
    btnCopyWhatsapp: document.getElementById('btnCopyWhatsapp'),
    trackingOrderId: document.getElementById('trackingOrderId'),
    trackingEta: document.getElementById('trackingEta'),
    trackingModeInfo: document.getElementById('trackingModeInfo'),
    trackingSteps: document.getElementById('trackingSteps'),
    trackingLblCust: document.getElementById('trackingLblCust'),
    trackingCustomer: document.getElementById('trackingCustomer'),
    trackingLblAddr: document.getElementById('trackingLblAddr'),
    trackingAddress: document.getElementById('trackingAddress'),
    trackingLblTotal: document.getElementById('trackingLblTotal'),
    trackingTotal: document.getElementById('trackingTotal'),

    historyModal: document.getElementById('historyModal'),
    historyTitle: document.getElementById('historyTitle'),
    btnCloseHistory: document.getElementById('btnCloseHistory'),
    historyList: document.getElementById('historyList'),

    toastContainer: document.getElementById('toastContainer'),
  };

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.ms[key] || key;
  }

  function loc(value) {
    if (!value) return '';
    if (typeof value === 'string') return value;
    return value[state.lang] || value.ms || value.en || '';
  }

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage errors
    }
  }

  function formatCurrency(amount) {
    return 'RM ' + Number(amount).toFixed(2);
  }

  function showToast(message, type = 'default') {
    const toast = document.createElement('div');
    toast.className = `toast ${type !== 'default' ? 'toast-' + type : ''}`;
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  function getOrderSteps(mode) {
    return mode === 'pickup' ? t('stepsPickup') : t('stepsDelivery');
  }

  function getDishById(id) {
    return DATA.dishes.find((d) => d.id === id);
  }

  function resolveItemName(item) {
    const dish = getDishById(item.dishId);
    return dish ? loc(dish.name) : item.name;
  }

  function resolveItemOptions(item) {
    const dish = getDishById(item.dishId);
    const parts = [];

    if (item.variantId && dish?.variants) {
      const v = dish.variants.find((vr) => vr.id === item.variantId);
      if (v) parts.push(loc(v.name));
    } else if (item.variantName) {
      parts.push(item.variantName);
    }

    if (item.spiceId) {
      const sp = DATA.spiceLevels.find((s) => s.id === item.spiceId);
      if (sp) parts.push(loc(sp));
    } else if (item.spiceLevel) {
      parts.push(item.spiceLevel);
    }

    if (item.addonIds && item.addonIds.length && dish?.addons) {
      const names = item.addonIds
        .map((aid) => dish.addons.find((a) => a.id === aid))
        .filter(Boolean)
        .map((a) => loc(a.name));
      if (names.length) parts.push('+ ' + names.join(', '));
    } else if (item.addons && item.addons.length) {
      parts.push('+ ' + item.addons.join(', '));
    }

    return parts;
  }

  function init() {
    applyStaticTranslations();
    renderCategories();
    renderMenu();
    syncOrderModeUI();
    renderCart();
    renderActiveOrderUI();
    renderHistoryBadge();
    bindEvents();

    if (state.activeOrder && state.activeOrder.stage < 3) {
      startTrackingTicker();
    }
  }

  function setLanguage(lang) {
    if (lang !== 'ms' && lang !== 'en') return;
    state.lang = lang;
    saveStorage(STORAGE_KEYS.LANG, lang);
    document.documentElement.lang = lang;
    applyStaticTranslations();
    renderCategories();
    renderMenu();
    syncOrderModeUI();
    renderCart();
    renderActiveOrderUI();
    if (!el.dishModal.hidden && state.modalDish) {
      openDishModal(state.modalDish, true);
    }
    if (!el.trackingModal.hidden && state.activeOrder) {
      renderTrackingModalContent();
    }
    if (!el.historyModal.hidden) {
      openHistoryModal();
    }
  }

  function applyStaticTranslations() {
    document.title = t('pageTitle');
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });

    el.brandTitle.textContent = DATA.storeName;
    el.brandTagline.textContent = loc(DATA.storeTagline);
    el.btnActiveOrderLabel.textContent = t('btnTrack');
    el.btnHistoryLabel.textContent = t('btnHistory');

    el.heroTag.textContent = t('heroTag');
    el.heroTitle.textContent = t('heroTitle');
    el.heroSubtitle.textContent = t('heroSubtitle');
    el.heroPill1.textContent = t('heroPill1');
    el.heroPill2.textContent = t('heroPill2');
    el.heroPill3.textContent = t('heroPill3');
    el.heroBadgeText.textContent = t('heroBadge');
    el.btnBannerTrack.textContent = t('btnBannerTrack');

    el.searchInput.placeholder = t('searchPlaceholder');
    el.sortSelect.options[0].textContent = t('sortPopular');
    el.sortSelect.options[1].textContent = t('sortPriceAsc');
    el.sortSelect.options[2].textContent = t('sortPriceDesc');

    el.emptyMenuTitle.textContent = t('emptyMenuTitle');
    el.emptyMenuDesc.textContent = t('emptyMenuDesc');
    el.btnResetFilters.textContent = t('btnResetFilters');

    el.cartTitle.textContent = t('cartTitle');
    el.btnClearCart.textContent = t('btnClearCart');
    el.btnModePickup.textContent = t('modePickup');
    el.btnModeDelivery.textContent = t('modeDelivery');
    el.cartEmptyTitle.textContent = t('cartEmptyTitle');
    el.cartEmptyDesc.textContent = t('cartEmptyDesc');
    el.labelSubtotal.textContent = t('labelSubtotal');
    el.labelDelivery.textContent = t('labelDelivery');
    el.labelService.textContent = t('labelService');
    el.labelTotal.textContent = t('labelTotal');
    el.btnCheckout.textContent = t('btnCheckout');
    el.mobileBarLabel.textContent = t('mobileBarView');

    el.labelVariantTitle.textContent = t('labelVariantTitle');
    el.labelVariantReq.textContent = t('labelVariantReq');
    el.labelSpiceTitle.textContent = t('labelSpiceTitle');
    el.labelSpiceReq.textContent = t('labelSpiceReq');
    el.labelAddonTitle.textContent = t('labelAddonTitle');
    el.labelAddonOpt.textContent = t('labelAddonOpt');
    el.labelNoteTitle.textContent = t('labelNoteTitle');
    el.labelNoteOpt.textContent = t('labelNoteOpt');
    el.dishNoteInput.placeholder = t('notePlaceholder');
    el.btnModalAddLabel.textContent = t('btnModalAdd');

    el.checkoutTitle.textContent = t('checkoutTitle');
    el.checkoutSec1.textContent = t('checkoutSec1');
    el.labelCustName.textContent = t('labelCustName');
    el.custName.placeholder = t('custNamePh');
    el.labelCustPhone.textContent = t('labelCustPhone');
    el.custPhone.placeholder = t('custPhonePh');
    el.labelCustAddress.textContent = t('labelCustAddress');
    el.custAddress.placeholder = t('custAddressPh');
    el.labelPickupLocation.textContent = t('labelPickupLocation');
    el.pickupStoreAddress.textContent = loc(DATA.storeAddress);
    el.pickupStoreHint.textContent = t('pickupStoreHint');
    el.checkoutSec2.textContent = t('checkoutSec2');
    el.payDescQr.textContent = t('payDescQr');
    el.payTitleCash.textContent = t('payTitleCash');
    el.payDescCash.textContent = t('payDescCash');
    el.payDescEwallet.textContent = t('payDescEwallet');
    el.payDescBank.textContent = t('payDescBank');
    el.checkoutSec3.textContent = t('checkoutSec3');
    el.checkoutTotalLabel.textContent = t('checkoutTotalLabel');
    el.btnCancelCheckout.textContent = t('btnCancelCheckout');
    el.btnSubmitOrder.textContent = t('btnSubmitOrder');

    el.trackingTitle.textContent = t('trackingTitle');
    el.trackingEtaLabel.textContent = t('trackingEtaLabel');
    el.trackingLblCust.textContent = t('trackingLblCust');
    el.trackingLblAddr.textContent = t('trackingLblAddr');
    el.trackingLblTotal.textContent = t('trackingLblTotal');
    el.btnSendWhatsapp.textContent = t('btnSendWhatsapp');
    el.btnCopyWhatsapp.textContent = t('btnCopyWhatsapp');
    el.btnDoneTracking.textContent = t('btnClose');

    el.historyTitle.textContent = t('historyTitle');
  }

  function bindEvents() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });

    el.searchInput.addEventListener('input', (e) => {
      state.search = e.target.value.trim();
      el.btnClearSearch.hidden = state.search.length === 0;
      renderMenu();
    });

    el.btnClearSearch.addEventListener('click', () => {
      state.search = '';
      el.searchInput.value = '';
      el.btnClearSearch.hidden = true;
      renderMenu();
    });

    el.btnResetFilters.addEventListener('click', () => {
      state.category = 'all';
      state.search = '';
      el.searchInput.value = '';
      el.btnClearSearch.hidden = true;
      renderCategories();
      renderMenu();
    });

    el.sortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderMenu();
    });

    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.orderMode = btn.dataset.mode;
        saveStorage(STORAGE_KEYS.MODE, state.orderMode);
        syncOrderModeUI();
        renderCart();
      });
    });

    el.btnClearCart.addEventListener('click', () => {
      state.cart = [];
      saveStorage(STORAGE_KEYS.CART, state.cart);
      renderCart();
      showToast(t('toastCartCleared'));
    });

    el.btnOpenCartMobile.addEventListener('click', openCartDrawer);
    el.btnMobileBarOpen.addEventListener('click', openCartDrawer);
    el.btnCloseCartMobile.addEventListener('click', closeCartDrawer);

    el.btnCloseDishModal.addEventListener('click', closeAllModals);
    el.btnModalQtyDec.addEventListener('click', () => {
      if (state.modalQty > 1) {
        state.modalQty--;
        updateDishModalPrice();
      }
    });
    el.btnModalQtyInc.addEventListener('click', () => {
      state.modalQty++;
      updateDishModalPrice();
    });
    el.btnModalAddToCart.addEventListener('click', handleAddConfiguredDish);

    el.btnCheckout.addEventListener('click', openCheckoutModal);
    el.btnCloseCheckout.addEventListener('click', closeAllModals);
    el.btnCancelCheckout.addEventListener('click', closeAllModals);
    el.checkoutForm.addEventListener('submit', handlePlaceOrder);

    el.btnActiveOrder.addEventListener('click', openTrackingModal);
    el.btnBannerTrack.addEventListener('click', openTrackingModal);
    el.btnCloseTracking.addEventListener('click', closeAllModals);
    el.btnDoneTracking.addEventListener('click', closeAllModals);
    el.btnAdvanceStage.addEventListener('click', () => advanceOrderStage(false));
    el.btnSendWhatsapp.addEventListener('click', () => openOrderInWhatsapp(state.activeOrder));
    el.btnCopyWhatsapp.addEventListener('click', copyOrderForWhatsapp);

    el.btnHistory.addEventListener('click', openHistoryModal);
    el.btnCloseHistory.addEventListener('click', closeAllModals);

    el.backdrop.addEventListener('click', () => {
      closeCartDrawer();
      closeAllModals();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCartDrawer();
        closeAllModals();
      }
    });
  }

  function renderCategories() {
    el.categoryTabs.innerHTML = '';
    DATA.categories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `category-tab ${state.category === cat.id ? 'active' : ''}`;
      btn.innerHTML = `<span>${cat.icon}</span><span>${loc(cat.label)}</span>`;
      btn.addEventListener('click', () => {
        state.category = cat.id;
        renderCategories();
        renderMenu();
      });
      el.categoryTabs.appendChild(btn);
    });
  }

  function getFilteredDishes() {
    let list = [...DATA.dishes];
    if (state.category !== 'all') {
      list = list.filter((d) => d.category === state.category);
    }
    if (state.search) {
      const q = state.search.toLowerCase();
      list = list.filter((d) => {
        const text = `${loc(d.name)} ${loc(d.description)} ${d.name.ms} ${d.name.en}`.toLowerCase();
        return text.includes(q);
      });
    }

    switch (state.sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
      default:
        break;
    }
    return list;
  }

  function renderMenu() {
    const dishes = getFilteredDishes();
    const activeCat = DATA.categories.find((c) => c.id === state.category);
    el.menuSectionTitle.textContent = activeCat ? loc(activeCat.label) : loc(DATA.categories[0].label);
    el.menuCount.textContent = `${dishes.length} ${t('dishesUnit')}`;

    el.menuGrid.innerHTML = '';
    el.menuEmptyState.hidden = dishes.length > 0;

    dishes.forEach((dish) => {
      const card = document.createElement('article');
      card.className = 'dish-card';
      card.tabIndex = 0;

      const badgeText = loc(dish.badge);
      const badgeHtml = badgeText
        ? `<span class="dish-badge badge-${dish.badgeType || 'best'}">${badgeText}</span>`
        : '';

      card.innerHTML = `
        <div class="dish-media">
          <img src="${dish.image}" alt="${loc(dish.name)}" loading="lazy"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';" />
          <div class="dish-fallback-art" style="display:none">${dish.emoji}</div>
          ${badgeHtml}
        </div>
        <div class="dish-body">
          <div class="dish-meta">
            <span class="dish-rating">★ ${dish.rating}</span>
            <span>⏱ ${dish.prepTime}</span>
          </div>
          <h3 class="dish-title">${loc(dish.name)}</h3>
          <p class="dish-desc">${loc(dish.description)}</p>
          <div class="dish-footer">
            <div class="dish-price-wrap">
              <span class="dish-price">${formatCurrency(dish.price)}</span>
            </div>
            <button type="button" class="btn-quick-add" data-id="${dish.id}">${t('quickAddBtn')}</button>
          </div>
        </div>
      `;

      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-quick-add')) {
          e.stopPropagation();
          quickAddDish(dish);
        } else {
          openDishModal(dish);
        }
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDishModal(dish);
        }
      });

      el.menuGrid.appendChild(card);
    });
  }

  function openDishModal(dish, preserveState = false) {
    state.modalDish = dish;
    if (!preserveState) {
      state.modalVariantId = dish.variants?.[0]?.id || null;
      state.modalSpiceId = 'biasa';
      state.modalAddonIds = new Set();
      state.modalQty = 1;
      el.dishNoteInput.value = '';
    }

    el.modalDishName.textContent = loc(dish.name);
    el.modalDishMeta.textContent = `★ ${dish.rating} • ⏱ ${dish.prepTime}`;
    el.modalDishBasePrice.textContent = formatCurrency(dish.price);
    el.modalDishDesc.textContent = loc(dish.description);

    el.modalDishImg.style.display = 'block';
    el.modalDishImg.src = dish.image;
    el.modalDishImg.alt = loc(dish.name);
    el.modalDishImg.onerror = () => {
      el.modalDishImg.style.display = 'none';
    };

    const badgeText = loc(dish.badge);
    if (badgeText) {
      el.modalDishBadge.hidden = false;
      el.modalDishBadge.textContent = badgeText;
    } else {
      el.modalDishBadge.hidden = true;
    }

    if (dish.variants && dish.variants.length > 0) {
      el.variantGroup.hidden = false;
      el.variantOptions.innerHTML = '';
      dish.variants.forEach((v) => {
        const label = document.createElement('label');
        label.className = 'option-row';
        const priceLabel =
          v.priceAdd > 0
            ? '+' + formatCurrency(v.priceAdd)
            : v.priceAdd < 0
            ? '-' + formatCurrency(Math.abs(v.priceAdd))
            : t('included');
        label.innerHTML = `
          <span class="option-row-left">
            <input type="radio" name="dishVariant" value="${v.id}" ${
              v.id === state.modalVariantId ? 'checked' : ''
            } />
            <span>${loc(v.name)}</span>
          </span>
          <span>${priceLabel}</span>
        `;
        label.querySelector('input').addEventListener('change', () => {
          state.modalVariantId = v.id;
          updateDishModalPrice();
        });
        el.variantOptions.appendChild(label);
      });
    } else {
      el.variantGroup.hidden = true;
    }

    if (dish.hasSpiceLevel) {
      el.spiceGroup.hidden = false;
      el.spiceOptions.innerHTML = '';
      DATA.spiceLevels.forEach((lvl) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `spice-pill ${state.modalSpiceId === lvl.id ? 'active' : ''}`;
        btn.textContent = loc(lvl);
        btn.addEventListener('click', () => {
          state.modalSpiceId = lvl.id;
          el.spiceOptions.querySelectorAll('.spice-pill').forEach((p) => p.classList.remove('active'));
          btn.classList.add('active');
        });
        el.spiceOptions.appendChild(btn);
      });
    } else {
      el.spiceGroup.hidden = true;
    }

    if (dish.addons && dish.addons.length > 0) {
      el.addonGroup.hidden = false;
      el.addonOptions.innerHTML = '';
      dish.addons.forEach((addon) => {
        const label = document.createElement('label');
        label.className = 'option-row';
        const checked = state.modalAddonIds.has(addon.id) ? 'checked' : '';
        label.innerHTML = `
          <span class="option-row-left">
            <input type="checkbox" value="${addon.id}" ${checked} />
            <span>${loc(addon.name)}</span>
          </span>
          <span>${addon.price > 0 ? '+' + formatCurrency(addon.price) : t('free')}</span>
        `;
        label.querySelector('input').addEventListener('change', (e) => {
          if (e.target.checked) {
            state.modalAddonIds.add(addon.id);
          } else {
            state.modalAddonIds.delete(addon.id);
          }
          updateDishModalPrice();
        });
        el.addonOptions.appendChild(label);
      });
    } else {
      el.addonGroup.hidden = true;
    }

    updateDishModalPrice();
    if (!preserveState) openModal(el.dishModal);
  }

  function updateDishModalPrice() {
    const dish = state.modalDish;
    if (!dish) return;
    const variant = dish.variants?.find((v) => v.id === state.modalVariantId);
    const variantAdd = variant ? variant.priceAdd : 0;
    const addonsTotal = (dish.addons || [])
      .filter((a) => state.modalAddonIds.has(a.id))
      .reduce((sum, a) => sum + a.price, 0);

    const unitPrice = Math.max(0, dish.price + variantAdd + addonsTotal);
    el.modalQtyValue.textContent = state.modalQty;
    el.modalTotalPrice.textContent = formatCurrency(unitPrice * state.modalQty);
  }

  function quickAddDish(dish) {
    const defaultVariant = dish.variants?.[0] || null;
    addItemToCart({
      dishId: dish.id,
      name: loc(dish.name),
      unitPrice: dish.price + (defaultVariant ? defaultVariant.priceAdd : 0),
      variantId: defaultVariant ? defaultVariant.id : null,
      spiceId: dish.hasSpiceLevel ? 'biasa' : null,
      addonIds: [],
      note: '',
      qty: 1,
    });
    showToast(`${loc(dish.name)} ${t('toastAdded')}`, 'success');
  }

  function handleAddConfiguredDish() {
    const dish = state.modalDish;
    if (!dish) return;
    const variant = dish.variants?.find((v) => v.id === state.modalVariantId) || null;
    const selectedAddons = (dish.addons || []).filter((a) => state.modalAddonIds.has(a.id));
    const addonsSum = selectedAddons.reduce((s, a) => s + a.price, 0);
    const unitPrice = Math.max(0, dish.price + (variant ? variant.priceAdd : 0) + addonsSum);

    addItemToCart({
      dishId: dish.id,
      name: loc(dish.name),
      unitPrice,
      variantId: variant ? variant.id : null,
      spiceId: dish.hasSpiceLevel ? state.modalSpiceId : null,
      addonIds: selectedAddons.map((a) => a.id),
      note: el.dishNoteInput.value.trim(),
      qty: state.modalQty,
    });

    closeAllModals();
    showToast(`${state.modalQty}× ${loc(dish.name)} ${t('toastAdded')}`, 'success');
  }

  function addItemToCart(newItem) {
    const signature = JSON.stringify({
      dishId: newItem.dishId,
      variantId: newItem.variantId || null,
      spiceId: newItem.spiceId || null,
      addonIds: [...(newItem.addonIds || [])].sort(),
      note: newItem.note || '',
    });

    const existing = state.cart.find((item) => item.signature === signature);
    if (existing) {
      existing.qty += newItem.qty;
    } else {
      state.cart.push({
        uid: 'ci_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        signature,
        ...newItem,
      });
    }
    saveStorage(STORAGE_KEYS.CART, state.cart);
    renderCart();
  }

  function updateCartItemQty(uid, delta) {
    const idx = state.cart.findIndex((i) => i.uid === uid);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveStorage(STORAGE_KEYS.CART, state.cart);
    renderCart();
  }

  function calculateTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const deliveryFee = state.orderMode === 'delivery' && subtotal > 0 ? DATA.deliveryFee : 0;
    const serviceFee = subtotal > 0 ? DATA.serviceFee : 0;
    const total = Math.max(0, subtotal + deliveryFee + serviceFee);

    return {
      subtotal,
      totalQty,
      deliveryFee,
      serviceFee,
      total,
    };
  }

  function syncOrderModeUI() {
    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.orderMode);
    });
    el.navDeliveryText.textContent =
      state.orderMode === 'delivery' ? t('navDelivery') : t('navPickup');
  }

  function renderCart() {
    const totals = calculateTotals();
    const hasItems = state.cart.length > 0;

    el.btnClearCart.hidden = !hasItems;
    el.cartEmpty.hidden = hasItems;
    el.cartFooter.hidden = !hasItems;

    el.navCartCount.textContent = totals.totalQty;
    el.cartSubtitle.textContent = hasItems
      ? `${totals.totalQty} ${t('cartReadySuffix')}`
      : t('cartEmptySubtitle');

    el.mobileCartBar.hidden = !hasItems;
    el.mobileBarCount.textContent = `${totals.totalQty} ${t('itemUnit')}`;
    el.mobileBarTotal.textContent = formatCurrency(totals.total);

    el.cartItems.innerHTML = '';
    state.cart.forEach((item) => {
      const div = document.createElement('div');
      div.className = 'cart-item';

      const optionParts = resolveItemOptions(item);

      div.innerHTML = `
        <div class="cart-item-top">
          <div>
            <div class="cart-item-name">${resolveItemName(item)}</div>
            ${optionParts.length ? `<div class="cart-item-options">${optionParts.join(' • ')}</div>` : ''}
            ${item.note ? `<div class="cart-item-note">"${escapeHtml(item.note)}"</div>` : ''}
          </div>
        </div>
        <div class="cart-item-bottom">
          <span class="cart-item-price">${formatCurrency(item.unitPrice * item.qty)}</span>
          <div class="qty-stepper-sm">
            <button type="button" data-act="dec" aria-label="Kurangkan">−</button>
            <span>${item.qty}</span>
            <button type="button" data-act="inc" aria-label="Tambah">+</button>
          </div>
        </div>
      `;

      div.querySelector('[data-act="dec"]').addEventListener('click', () => updateCartItemQty(item.uid, -1));
      div.querySelector('[data-act="inc"]').addEventListener('click', () => updateCartItemQty(item.uid, 1));
      el.cartItems.appendChild(div);
    });

    el.summarySubtotal.textContent = formatCurrency(totals.subtotal);
    el.rowDelivery.hidden = state.orderMode !== 'delivery';
    el.summaryDelivery.textContent = formatCurrency(totals.deliveryFee);

    el.rowService.hidden = DATA.serviceFee <= 0;
    el.summaryService.textContent = formatCurrency(totals.serviceFee);

    el.summaryTotal.textContent = formatCurrency(totals.total);
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function openCheckoutModal() {
    if (state.cart.length === 0) return;
    closeCartDrawer();

    const totals = calculateTotals();
    const isDelivery = state.orderMode === 'delivery';

    el.checkoutModeLabel.textContent = isDelivery ? t('modeDeliveryPlain') : t('modePickupPlain');
    el.addressFieldGroup.hidden = !isDelivery;
    el.pickupNoteGroup.hidden = isDelivery;
    el.custAddress.required = isDelivery;

    el.custName.value = state.profile.name || '';
    el.custPhone.value = state.profile.phone || '';
    el.custAddress.value = state.profile.address || '';

    el.checkoutItemsMini.innerHTML = '';
    state.cart.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'checkout-mini-row';
      row.innerHTML = `<span>${item.qty}× ${resolveItemName(item)}</span><span>${formatCurrency(
        item.unitPrice * item.qty
      )}</span>`;
      el.checkoutItemsMini.appendChild(row);
    });
    el.checkoutFinalTotal.textContent = formatCurrency(totals.total);

    openModal(el.checkoutModal);
  }

  function handlePlaceOrder(e) {
    e.preventDefault();
    const name = el.custName.value.trim();
    const phone = el.custPhone.value.trim();
    const address = el.custAddress.value.trim();
    const payment =
      el.checkoutForm.querySelector('input[name="paymentMethod"]:checked')?.value || 'DuitNow QR';

    if (!name || !phone || (state.orderMode === 'delivery' && !address)) {
      showToast(t('toastFillInfo'), 'error');
      return;
    }

    state.profile = { name, phone, address };
    saveStorage(STORAGE_KEYS.PROFILE, state.profile);

    const totals = calculateTotals();
    const order = {
      id: 'DB-' + Math.floor(1000 + Math.random() * 9000),
      createdAt: new Date().toISOString(),
      mode: state.orderMode,
      customerName: name,
      customerPhone: phone,
      address: state.orderMode === 'delivery' ? address : loc(DATA.storeAddress),
      paymentMethod: payment,
      items: state.cart.map((i) => ({ ...i })),
      subtotal: totals.subtotal,
      deliveryFee: totals.deliveryFee,
      total: totals.total,
      stage: 0,
    };

    state.activeOrder = order;
    state.history.unshift(order);
    state.cart = [];

    saveStorage(STORAGE_KEYS.ACTIVE_ORDER, state.activeOrder);
    saveStorage(STORAGE_KEYS.HISTORY, state.history);
    saveStorage(STORAGE_KEYS.CART, state.cart);

    renderCart();
    renderActiveOrderUI();
    renderHistoryBadge();
    startTrackingTicker();

    closeAllModals();
    openTrackingModal();
    openOrderInWhatsapp(order);
    showToast(`#${order.id} ${t('toastOrderSent')}`, 'success');
  }

  function formatOrderWhatsappText(order) {
    const modeLabel = order.mode === 'delivery' ? t('modeDeliveryPlain') : t('modePickupPlain');
    const lines = [
      `*${t('waHeader')} #${order.id}* — ${DATA.storeName}`,
      `${t('waMode')}: ${modeLabel}`,
      `${t('waCustomer')}: ${order.customerName} (${order.customerPhone})`,
      `${t('waAddress')}: ${order.address}`,
      `${t('waPayment')}: ${order.paymentMethod}`,
      '',
      `*${t('waMenuTitle')}:*`,
      ...order.items.map((item) => {
        const opts = resolveItemOptions(item).join(', ');
        const noteStr = item.note ? ` [${t('waNote')}: ${item.note}]` : '';
        return `• ${item.qty}× ${resolveItemName(item)}${opts ? ` (${opts})` : ''}${noteStr} — ${formatCurrency(
          item.unitPrice * item.qty
        )}`;
      }),
      '',
      `${t('waTotal')}: *${formatCurrency(order.total)}*`,
    ];
    return lines.join('\n');
  }

  function getWhatsappUrl(order) {
    const phone = (DATA.whatsappNumber || '').replace(/[^0-9]/g, '');
    const text = formatOrderWhatsappText(order);
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  }

  function openOrderInWhatsapp(order) {
    if (!order) return;
    window.open(getWhatsappUrl(order), '_blank', 'noopener,noreferrer');
  }

  function copyOrderForWhatsapp() {
    const order = state.activeOrder;
    if (!order) return;

    const text = formatOrderWhatsappText(order);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(t('toastCopied'), 'success'))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(t('toastCopied'), 'success');
    } catch {
      showToast(t('toastCopyFail'), 'error');
    }
    ta.remove();
  }

  function startTrackingTicker() {
    clearInterval(state.trackingTimer);
    state.trackingTimer = setInterval(() => {
      if (!state.activeOrder || state.activeOrder.stage >= 3) {
        clearInterval(state.trackingTimer);
        return;
      }
      advanceOrderStage(true);
    }, 9000);
  }

  function advanceOrderStage(isAuto = false) {
    if (!state.activeOrder) return;
    if (state.activeOrder.stage < 3) {
      state.activeOrder.stage += 1;
      saveStorage(STORAGE_KEYS.ACTIVE_ORDER, state.activeOrder);

      const histIdx = state.history.findIndex((h) => h.id === state.activeOrder.id);
      if (histIdx !== -1) {
        state.history[histIdx].stage = state.activeOrder.stage;
        saveStorage(STORAGE_KEYS.HISTORY, state.history);
      }

      renderActiveOrderUI();
      if (!el.trackingModal.hidden) {
        renderTrackingModalContent();
      }
      if (state.activeOrder.stage === 3) {
        clearInterval(state.trackingTimer);
        if (!isAuto) showToast(t('toastStageDone'), 'success');
      }
    }
  }

  function renderActiveOrderUI() {
    const order = state.activeOrder;
    if (!order) {
      el.btnActiveOrder.hidden = true;
      el.activeOrderBanner.hidden = true;
      return;
    }

    const steps = getOrderSteps(order.mode);
    const currentStep = steps[order.stage] || steps[0];

    el.btnActiveOrder.hidden = false;
    el.activeOrderBanner.hidden = false;
    el.bannerStatusBadge.textContent = currentStep.title;
    el.bannerOrderTitle.textContent = `#${order.id} (${order.items.reduce(
      (s, i) => s + i.qty,
      0
    )} ${t('itemUnit')})`;
    el.bannerOrderSubtitle.textContent = currentStep.desc;
  }

  function openTrackingModal() {
    if (!state.activeOrder) return;
    renderTrackingModalContent();
    openModal(el.trackingModal);
  }

  function renderTrackingModalContent() {
    const order = state.activeOrder;
    if (!order) return;

    const steps = getOrderSteps(order.mode);
    const etaLabels = order.mode === 'pickup' ? t('etaPickup') : t('etaDelivery');

    el.trackingOrderId.textContent = `#${order.id}`;
    el.trackingEta.textContent = etaLabels[order.stage] || etaLabels[3];
    el.trackingModeInfo.textContent = `${
      order.mode === 'delivery' ? t('modeDelivery') : t('modePickup')
    } • ${order.paymentMethod}`;

    el.trackingCustomer.textContent = `${order.customerName} (${order.customerPhone})`;
    el.trackingAddress.textContent =
      order.mode === 'pickup' ? loc(DATA.storeAddress) : order.address;
    el.trackingTotal.textContent = formatCurrency(order.total);

    el.trackingSteps.innerHTML = '';
    steps.forEach((step, idx) => {
      const li = document.createElement('li');
      const statusClass =
        idx < order.stage ? 'done' : idx === order.stage ? 'current' : '';
      li.className = `tracking-step ${statusClass}`;
      li.innerHTML = `
        <div class="step-dot">${idx < order.stage ? '✓' : idx + 1}</div>
        <div class="step-info">
          <strong>${step.title}</strong>
          <small>${step.desc}</small>
        </div>
      `;
      el.trackingSteps.appendChild(li);
    });

    el.btnAdvanceStage.disabled = order.stage >= 3;
    el.btnAdvanceStage.textContent =
      order.stage >= 3 ? t('btnStageDone') : t('btnAdvanceStage');
  }

  function renderHistoryBadge() {
    el.historyCount.textContent = state.history.length;
  }

  function openHistoryModal() {
    el.historyList.innerHTML = '';

    if (state.history.length === 0) {
      el.historyList.innerHTML = `
        <div class="cart-empty">
          <span class="cart-empty-icon">🧾</span>
          <p>${t('historyEmptyTitle')}</p>
          <small>${t('historyEmptyDesc')}</small>
        </div>
      `;
    } else {
      state.history.forEach((order) => {
        const steps = getOrderSteps(order.mode);
        const statusLabel = steps[order.stage]?.title || steps[3].title;
        const locale = state.lang === 'en' ? 'en-MY' : 'ms-MY';
        const dateStr = new Date(order.createdAt).toLocaleString(locale, {
          dateStyle: 'medium',
          timeStyle: 'short',
        });

        const card = document.createElement('div');
        card.className = 'history-card';
        card.innerHTML = `
          <div class="history-card-top">
            <div>
              <strong>#${order.id}</strong>
              <small class="muted-text"> • ${dateStr}</small>
            </div>
            <span class="status-badge">${statusLabel}</span>
          </div>
          <div class="history-items">
            ${order.items.map((i) => `${i.qty}× ${resolveItemName(i)}`).join(', ')}
          </div>
          <div class="history-card-bottom">
            <strong>${formatCurrency(order.total)}</strong>
            <button type="button" class="btn btn-secondary btn-sm">${t('btnReorder')}</button>
          </div>
        `;
        card.querySelector('button').addEventListener('click', () => {
          order.items.forEach((item) => addItemToCart({ ...item }));
          closeAllModals();
          showToast(`#${order.id} ${t('toastReordered')}`, 'success');
        });
        el.historyList.appendChild(card);
      });
    }

    openModal(el.historyModal);
  }

  function openCartDrawer() {
    el.cartSidebar.classList.add('drawer-open');
    el.backdrop.hidden = false;
  }

  function closeCartDrawer() {
    el.cartSidebar.classList.remove('drawer-open');
    if (
      el.dishModal.hidden &&
      el.checkoutModal.hidden &&
      el.trackingModal.hidden &&
      el.historyModal.hidden
    ) {
      el.backdrop.hidden = true;
    }
  }

  function openModal(modalEl) {
    closeAllModals(false);
    modalEl.hidden = false;
    el.backdrop.hidden = false;
  }

  function closeAllModals(hideBackdrop = true) {
    el.dishModal.hidden = true;
    el.checkoutModal.hidden = true;
    el.trackingModal.hidden = true;
    el.historyModal.hidden = true;
    if (hideBackdrop && !el.cartSidebar.classList.contains('drawer-open')) {
      el.backdrop.hidden = true;
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
