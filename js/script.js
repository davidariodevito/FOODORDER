const APP_ENV = "development";

const activeConfig = window.FOODORDER_CONFIGS[APP_ENV];

console.log("FOODORDER Environment:", activeConfig.environment);
console.log("Debug Mode:", activeConfig.debug);

const defaultMenus = [ 
    // ================= 20 MAKANAN =================
    {
        id: 1,
        name: "Nasi Goreng Spesial",
        price: 16000,
        category: "Makanan",
        description: "Nasi goreng bumbu rempah dengan telur mata sapi, suwiran ayam, dan acar segar.",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Ayam Geprek Sambal Bawang",
        price: 18000,
        category: "Makanan",
        description: "Ayam goreng krispi digeprek dengan sambal bawang pedas gurih dan nasi hangat.",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Mie Goreng Jawa",
        price: 15000,
        category: "Makanan",
        description: "Mie goreng gurih manis dengan sawi, telur, suwiran ayam, dan bawang goreng.",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Sate Ayam Madura",
        price: 22000,
        category: "Makanan",
        description: "Tusukan daging ayam panggang berbumbu kacang kental dengan lontong dan bawang merah.",
        image: "https://images.unsplash.com/photo-1529563021893-cc83c992d75d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Bakso Urat Komplit",
        price: 17000,
        category: "Makanan",
        description: "Bakso sapi kenyal berisi urat dengan kuah kaldu gurih, mie, tahu, dan pangsit.",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Soto Ayam Lamongan",
        price: 16000,
        category: "Makanan",
        description: "Kuah soto kuning berempah dengan suwiran ayam, soun, telur rebus, dan koya gurih.",
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        name: "Nasi Padang Rendang",
        price: 25000,
        category: "Makanan",
        description: "Nasi hangat dengan daging sapi rendang empuk, daun singkong, dan sambal hijau.",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Ayam Bakar Kecap",
        price: 20000,
        category: "Makanan",
        description: "Potongan ayam bakar manis gurih dengan olesan kecap rempah dan lalapan segar.",
        image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 9,
        name: "Gado-Gado Siram",
        price: 15000,
        category: "Makanan",
        description: "Sayuran rebus segar, lontong, tahu, dan tempe disiram bumbu kacang istimewa.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 10,
        name: "Nasi Pecel Madiun",
        price: 14000,
        category: "Makanan",
        description: "Nasi dengan aneka sayuran rebus disiram sambal pecel kacang pedas harum daun jeruk.",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 11,
        name: "Beef Teriyaki Bowl",
        price: 26000,
        category: "Makanan",
        description: "Irisan daging sapi tumis saus teriyaki gurih manis di atas nasi putih hangat.",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 12,
        name: "Chicken Katsu Curry",
        price: 24000,
        category: "Makanan",
        description: "Katsu ayam renyah disajikan dengan saus kari kental hangat dan nasi pulen.",
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 13,
        name: "Ramen Kuah Miso",
        price: 23000,
        category: "Makanan",
        description: "Mie ramen kenyal dalam kuah miso gurih dengan telur ajitama dan potongan daging.",
        image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 14,
        name: "Spaghetti Bolognese",
        price: 22000,
        category: "Makanan",
        description: "Pasta spaghetti al dente dengan saus daging cincang tomat dan taburan keju.",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 15,
        name: "Nasi Uduk Komplit",
        price: 17000,
        category: "Makanan",
        description: "Nasi gurih santan dengan ayam suwir, telur balado, orek tempe, dan sambal terasi.",
        image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 16,
        name: "Capcay Kuah Sayur",
        price: 16000,
        category: "Makanan",
        description: "Tumisan wortel, brokoli, sawi putih, dan bakso dalam kuah gurih ringan.",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 17,
        name: "Nasi Ayam Pop",
        price: 23000,
        category: "Makanan",
        description: "Ayam rebus bumbu khas yang empuk dan lembut, disajikan bersama sambal merah segar.",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 18,
        name: "Iga Bakar Madu",
        price: 32000,
        category: "Makanan",
        description: "Iga sapi panggang empuk berbalut glaze madu dan rempah dengan sambal pedas.",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 19,
        name: "Nasi Goreng Kampung",
        price: 15000,
        category: "Makanan",
        description: "Nasi goreng tradisional dengan terasi, cabai rawit, sawi, dan kerupuk renyah.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 20,
        name: "Mie Ayam Bakso",
        price: 15000,
        category: "Makanan",
        description: "Mie kuning kenyal dengan topping ayam kecap gurih, sawi hijau, dan bakso sapi.",
        image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=600&q=80"
    },

    // ================= 30 MINUMAN =================
    {
        id: 21,
        name: "Es Teh Manis",
        price: 5000,
        category: "Minuman",
        description: "Teh melati pilihan disajikan dingin dengan es batu menyegarkan.",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 22,
        name: "Es Jeruk Peras",
        price: 7000,
        category: "Minuman",
        description: "Perasan jeruk segar asli dengan rasa asam manis menyegarkan.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 23,
        name: "Jus Alpukat Cokelat",
        price: 12000,
        category: "Minuman",
        description: "Jus alpukat kental lembut dengan topping susu kental manis cokelat.",
        image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 24,
        name: "Es Kopi Susu Gula Aren",
        price: 14000,
        category: "Minuman",
        description: "Perpaduan espresso, susu segar dingin, dan manis legit gula aren asli.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 25,
        name: "Kopi Hitam Tubruk",
        price: 8000,
        category: "Minuman",
        description: "Kopi hitam aromatik dengan karakter rasa kuat dan hangat.",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 26,
        name: "Matcha Latte Dingin",
        price: 15000,
        category: "Minuman",
        description: "Bubuk matcha hijau pilihan dipadukan dengan susu dingin yang creamy.",
        image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 27,
        name: "Cokelat Susu Dingin",
        price: 13000,
        category: "Minuman",
        description: "Minuman cokelat pekat berpadu susu segar dingin yang nikmat.",
        image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 28,
        name: "Lemon Tea Segar",
        price: 8000,
        category: "Minuman",
        description: "Teh dingin dengan perasan lemon segar untuk pelepas dahaga.",
        image: "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 29,
        name: "Jus Mangga Harum",
        price: 11000,
        category: "Minuman",
        description: "Jus mangga manis segar dengan tekstur lembut dan dingin.",
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 30,
        name: "Jus Stroberi Segar",
        price: 12000,
        category: "Minuman",
        description: "Jus buah stroberi segar dengan sensasi asam manis menyegarkan.",
        image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 31,
        name: "Air Mineral Botol",
        price: 4000,
        category: "Minuman",
        description: "Air mineral murni dingin atau suhu ruang untuk menemani santapanmu.",
        image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 32,
        name: "Cappuccino Hangat",
        price: 14000,
        category: "Minuman",
        description: "Kopi espresso dengan lapisan busa susu lembut yang hangat.",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 33,
        name: "Americano Es",
        price: 12000,
        category: "Minuman",
        description: "Espresso hitam dengan tambahan air dingin dan es batu yang ringan.",
        image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 34,
        name: "Taro Milk Tea",
        price: 14000,
        category: "Minuman",
        description: "Minuman susu rasa talas ungu lembut dengan aroma khas yang manis.",
        image: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 35,
        name: "Thai Tea Dingin",
        price: 11000,
        category: "Minuman",
        description: "Teh khas Thailand dengan susu kental manis yang gurih dan menyegarkan.",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 36,
        name: "Red Velvet Latte",
        price: 15000,
        category: "Minuman",
        description: "Perpaduan rasa red velvet manis lembut dengan susu dingin.",
        image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 37,
        name: "Mojito Mint Lime",
        price: 13000,
        category: "Minuman",
        description: "Minuman soda segar dengan daun mint dan perasan jeruk nipis.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 38,
        name: "Jus Semangka Dingin",
        price: 10000,
        category: "Minuman",
        description: "Jus semangka merah segar dingin yang ringan dan melegakan.",
        image: "https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 39,
        name: "Jus Melon Segar",
        price: 10000,
        category: "Minuman",
        description: "Jus buah melon manis harum disajikan dingin.",
        image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 40,
        name: "Susu Jahe Hangat",
        price: 9000,
        category: "Minuman",
        description: "Susu hangat dipadukan jahe pilihan untuk menghangatkan badan.",
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 41,
        name: "Teh Tarik Susu",
        price: 10000,
        category: "Minuman",
        description: "Teh susu berbusa lembut dengan rasa manis gurih yang pas.",
        image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 42,
        name: "Es Kelapa Muda",
        price: 11000,
        category: "Minuman",
        description: "Air kelapa muda segar dengan daging kelapa lembut dan es batu.",
        image: "https://images.unsplash.com/photo-1536633310912-3d752d7569e5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 43,
        name: "Kopi Susu Caramel",
        price: 15000,
        category: "Minuman",
        description: "Kopi susu dingin dengan sentuhan saus karamel manis.",
        image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 44,
        name: "Vanilla Milkshake",
        price: 14000,
        category: "Minuman",
        description: "Milkshake vanila kental dan creamy dengan sensasi dingin.",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 45,
        name: "Chocolate Milkshake",
        price: 15000,
        category: "Minuman",
        description: "Milkshake cokelat pekat dingin yang manis dan memuaskan.",
        image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 46,
        name: "Es Lychee Tea",
        price: 11000,
        category: "Minuman",
        description: "Teh dingin harum leci dengan buah leci segar.",
        image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 47,
        name: "Es Peach Tea",
        price: 11000,
        category: "Minuman",
        description: "Teh dingin dengan rasa buah persik yang manis dan segar.",
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 48,
        name: "Wedang Uwuh Hangat",
        price: 10000,
        category: "Minuman",
        description: "Minuman rempah tradisional hangat dengan kayu secang, jahe, dan cengkih.",
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 49,
        name: "Es Soda Gembira",
        price: 12000,
        category: "Minuman",
        description: "Minuman soda dingin dipadukan susu kental manis dan sirup merah.",
        image: "https://images.unsplash.com/photo-1527661591475-527312dd95f5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 50,
        name: "Jus Apel Segar",
        price: 11000,
        category: "Minuman",
        description: "Jus apel segar dingin dengan rasa manis ringan.",
        image: "https://images.unsplash.com/photo-1568909344668-6f14a07b5600?auto=format&fit=crop&w=600&q=80"
    },

    // ================= 10 CEMILAN =================
    {
        id: 51,
        name: "Kentang Goreng Krispi",
        price: 12000,
        category: "Camilan",
        description: "Kentang goreng renyah disajikan hangat dengan saus sambal dan saus tomat.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 52,
        name: "Tahu Crispy Pedas",
        price: 10000,
        category: "Camilan",
        description: "Tahu goreng renyah di luar dan lembut di dalam dengan taburan bumbu gurih pedas.",
        image: "https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 53,
        name: "Dimsum Ayam Kukus",
        price: 15000,
        category: "Camilan",
        description: "Dimsum ayam lembut kukus hangat disajikan bersama saus cocolan gurih pedas.",
        image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 54,
        name: "Chicken Wings Crispy",
        price: 18000,
        category: "Camilan",
        description: "Sayap ayam goreng tepung krispi yang gurih dan cocok untuk camilan santai.",
        image: "https://images.unsplash.com/photo-1527477373198-3b80eea3733b?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 55,
        name: "Pisang Goreng Keju Cokelat",
        price: 13000,
        category: "Camilan",
        description: "Pisang goreng hangat dengan taburan keju parut dan meses cokelat.",
        image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 56,
        name: "Risol Mayo Smoked Beef",
        price: 14000,
        category: "Camilan",
        description: "Risol renyah berisi smoked beef, telur, dan mayones creamy.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 57,
        name: "Cireng Bumbu Rujak",
        price: 10000,
        category: "Camilan",
        description: "Cireng kenyal gurih disajikan bersama cocolan sambal rujak manis pedas.",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 58,
        name: "Nugget Ayam Renyah",
        price: 12000,
        category: "Camilan",
        description: "Nugget ayam goreng keemasan yang gurih untuk teman minum atau ngobrol.",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 59,
        name: "Onion Rings Krispi",
        price: 13000,
        category: "Camilan",
        description: "Bawang bombay potong cincin berbalut tepung roti renyah.",
        image: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 60,
        name: "Roti Bakar Cokelat Keju",
        price: 14000,
        category: "Camilan",
        description: "Roti panggang mentega hangat dengan isian cokelat leleh dan keju parut.",
        image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=600&q=80"
    }
];

function getFallbackImage(category) {
    if (category === "Minuman") {
        return "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80";
    }
    if (category === "Camilan") {
        return "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80";
    }
    return "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80";
}

let storedMenus = JSON.parse(localStorage.getItem("foodorder_menus"));
let menus = Array.isArray(storedMenus) && storedMenus.length > 0
    ? storedMenus.map(menu => {
        const defaultMatch = defaultMenus.find(item => item.id === menu.id);
        return {
            ...menu,
            description: menu.description || (defaultMatch ? defaultMatch.description : `Menu ${menu.category.toLowerCase()} pilihan siap disajikan hangat.`),
            image: menu.image || (defaultMatch ? defaultMatch.image : getFallbackImage(menu.category))
        };
    })
    : defaultMenus.map(item => ({ ...item }));

let cart = JSON.parse(localStorage.getItem("foodorder_cart")) || [];
let transactionHistory = JSON.parse(localStorage.getItem("foodorder_history")) || [];
let selectedUploadedImage = "";
let activeModalMenuId = null;

const formatRupiah = (amount) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(amount);

function getSafeImageUrl(imageValue, category) {
    if (!imageValue || typeof imageValue !== "string") {
        return getFallbackImage(category);
    }
    const trimmed = imageValue.trim();
    if (trimmed.startsWith("data:image/") || trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
        return trimmed;
    }
    return getFallbackImage(category);
}

function saveData() {
    localStorage.setItem("foodorder_menus", JSON.stringify(menus));
    localStorage.setItem("foodorder_cart", JSON.stringify(cart));
    localStorage.setItem("foodorder_history", JSON.stringify(transactionHistory));
}

function showSection(sectionId) {
    document.querySelectorAll(".page-section").forEach(section => {
        section.classList.toggle("active", section.id === sectionId);
    });

    document.querySelectorAll(".nav-btn").forEach(button => {
        button.classList.toggle("active", button.dataset.section === sectionId);
    });

    if (sectionId === "daftar-menu") renderMenus();
    if (sectionId === "pesanan") renderCart();
    if (sectionId === "pembayaran") {
        renderPayment();
        renderHistory();
    }
    if (sectionId === "kelola") renderManageMenus();
}

document.querySelectorAll(".nav-btn").forEach(button => {
    button.addEventListener("click", () => showSection(button.dataset.section));
});

function openAddMenuForm() {
    resetMenuForm();
    showSection("kelola");
    const nameInput = document.getElementById("menuName");
    nameInput.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => nameInput.focus(), 200);
}

document.getElementById("quickAddMenuBtn").addEventListener("click", openAddMenuForm);
document.getElementById("focusNewMenuBtn").addEventListener("click", openAddMenuForm);

document.getElementById("resetDefaultMenusBtn").addEventListener("click", () => {
    if (!confirm("Kembalikan daftar menu ke 60 menu default (20 Makanan, 30 Minuman, 10 Cemilan)?")) return;
    menus = defaultMenus.map(item => ({ ...item }));
    cart = [];
    saveData();
    resetMenuForm();
    renderAll();
});

function updateNavCartBadge() {
    const badge = document.getElementById("navCartBadge");
    if (!badge) return;
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalQty;
    badge.hidden = totalQty === 0;
}

function getCartItemQuantity(menuId) {
    const found = cart.find(item => item.menuId === menuId);
    return found ? found.quantity : 0;
}

function getFilteredMenus() {
    const keywordInput = document.getElementById("searchMenu");
    const categorySelect = document.getElementById("categoryFilter");

    const keyword = keywordInput ? keywordInput.value.trim().toLowerCase() : "";
    const category = categorySelect ? categorySelect.value : "Semua";

    return menus.filter(menu => {
        const matchName = menu.name.toLowerCase().includes(keyword);
        const matchCategory = category === "Semua" || menu.category === category;
        return matchName && matchCategory;
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function renderMenus() {
    const menuList = document.getElementById("menuList");
    const filteredMenus = getFilteredMenus();
    document.getElementById("menuCount").textContent = `${filteredMenus.length} Menu`;

    if (filteredMenus.length === 0) {
        menuList.innerHTML = '<p class="empty-message">Menu tidak ditemukan atau belum tersedia.</p>';
        return;
    }

    menuList.innerHTML = filteredMenus.map(menu => {
        const imgSrc = escapeHTML(getSafeImageUrl(menu.image, menu.category));
        const fallbackSrc = escapeHTML(getFallbackImage(menu.category));
        const description = menu.description || `Sajian ${menu.category.toLowerCase()} favorit dengan cita rasa terbaik.`;
        const qtyInCart = getCartItemQuantity(menu.id);

        return `
            <article class="menu-card">
                <div class="menu-thumb">
                    <img src="${imgSrc}" alt="${escapeHTML(menu.name)}" loading="lazy"
                         onerror="this.onerror=null;this.src='${fallbackSrc}';">
                    <span class="category-badge">${escapeHTML(menu.category)}</span>
                    ${qtyInCart > 0 ? `<span class="qty-badge">${qtyInCart}x</span>` : ""}
                </div>
                <div class="menu-body">
                    <h3>${escapeHTML(menu.name)}</h3>
                    <p class="menu-desc">${escapeHTML(description)}</p>
                    <p class="menu-price">${formatRupiah(menu.price)}</p>
                    <div class="card-actions">
                        <button type="button" class="secondary-btn" onclick="openMenuDetail(${menu.id})">
                            Detail
                        </button>
                        <div class="card-qty-stepper">
                            <button type="button" class="stepper-btn minus-btn"
                                    onclick="adjustMenuQuantity(${menu.id}, -1)"
                                    aria-label="Kurangi jumlah ${escapeHTML(menu.name)}"
                                    ${qtyInCart === 0 ? "disabled" : ""}>−</button>
                            <button type="button" class="stepper-btn plus-btn"
                                    onclick="adjustMenuQuantity(${menu.id}, 1)"
                                    aria-label="Tambah jumlah ${escapeHTML(menu.name)}">+</button>
                        </div>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

function adjustMenuQuantity(menuId, delta) {
    if (delta > 0) {
        addToCart(menuId);
    } else if (delta < 0) {
        changeQuantity(menuId, -1);
    }
}

function addToCart(menuId) {
    const menu = menus.find(item => item.id === menuId);
    if (!menu) return;

    const existing = cart.find(item => item.menuId === menuId);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            menuId: menu.id,
            name: menu.name,
            price: menu.price,
            quantity: 1
        });
    }

    saveData();
    updateNavCartBadge();
    renderMenus();
    renderCart();
    renderPayment();

    if (activeModalMenuId === menuId) {
        updateModalQtyBadge(menuId);
    }
}

/* Modal Detail Menu */
function updateModalQtyBadge(menuId) {
    const modalQtyBadge = document.getElementById("modalMenuQtyBadge");
    const qty = getCartItemQuantity(menuId);

    if (qty > 0) {
        modalQtyBadge.textContent = `${qty}x`;
        modalQtyBadge.hidden = false;
    } else {
        modalQtyBadge.hidden = true;
    }
}

function openMenuDetail(menuId) {
    const menu = menus.find(item => item.id === menuId);
    if (!menu) return;

    activeModalMenuId = menuId;
    const modal = document.getElementById("detailModal");
    const imgEl = document.getElementById("modalMenuImage");

    imgEl.src = getSafeImageUrl(menu.image, menu.category);
    imgEl.alt = menu.name;
    imgEl.onerror = () => {
        imgEl.onerror = null;
        imgEl.src = getFallbackImage(menu.category);
    };

    document.getElementById("modalMenuCategory").textContent = menu.category;
    document.getElementById("modalMenuTitle").textContent = menu.name;
    document.getElementById("modalMenuPrice").textContent = formatRupiah(menu.price);
    document.getElementById("modalMenuDesc").textContent =
        menu.description || `Sajian ${menu.category.toLowerCase()} favorit dengan cita rasa terbaik.`;

    updateModalQtyBadge(menuId);
    modal.hidden = false;
}

function closeMenuDetail() {
    activeModalMenuId = null;
    document.getElementById("detailModal").hidden = true;
}

document.getElementById("closeDetailModal").addEventListener("click", closeMenuDetail);
document.getElementById("modalCloseBtn").addEventListener("click", closeMenuDetail);
document.getElementById("detailModal").addEventListener("click", event => {
    if (event.target.id === "detailModal") closeMenuDetail();
});
document.getElementById("modalAddCartBtn").addEventListener("click", () => {
    if (activeModalMenuId !== null) {
        addToCart(activeModalMenuId);
    }
});

function calculateSubtotal(item) {
    const price = Number(item.price);
    const quantity = Number(item.quantity);

    if (
        !Number.isSafeInteger(price) ||
        price <= 0 ||
        !Number.isSafeInteger(quantity) ||
        quantity <= 0
    ) {
        return 0;
    }

    const subtotal = price * quantity;

    if (!Number.isSafeInteger(subtotal)) {
        return 0;
    }

    return subtotal;
}

function calculateTotal() {
    return cart.reduce((total, item) => total + calculateSubtotal(item), 0);
}

function renderCart() {
    const cartList = document.getElementById("cartList");

    if (cart.length === 0) {
        cartList.innerHTML = '<p class="empty-message">Keranjang pesanan masih kosong.</p>';
    } else {
        cartList.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${escapeHTML(item.name)}</h4>
                    <p>${formatRupiah(item.price)} × ${item.quantity}</p>
                </div>
                <div class="quantity-controls">
                    <button type="button" onclick="changeQuantity(${item.menuId}, -1)">−</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button type="button" onclick="changeQuantity(${item.menuId}, 1)">+</button>
                    <button type="button" class="danger-btn small-btn"
                        onclick="removeFromCart(${item.menuId})">Hapus</button>
                </div>
                <strong class="cart-item-subtotal">${formatRupiah(calculateSubtotal(item))}</strong>
            </div>
        `).join("");
    }

    document.getElementById("cartTotal").textContent = formatRupiah(calculateTotal());
}

function changeQuantity(menuId, change) {
    const item = cart.find(product => product.menuId === menuId);
    if (!item) return;

    const nextQuantity = item.quantity + change;
    if (nextQuantity <= 0) {
        cart = cart.filter(product => product.menuId !== menuId);
    } else {
        item.quantity = nextQuantity;
    }

    saveData();
    updateNavCartBadge();
    renderMenus();
    renderCart();
    renderPayment();

    if (activeModalMenuId === menuId) {
        updateModalQtyBadge(menuId);
    }
}

function removeFromCart(menuId) {
    cart = cart.filter(item => item.menuId !== menuId);
    saveData();
    updateNavCartBadge();
    renderMenus();
    renderCart();
    renderPayment();

    if (activeModalMenuId === menuId) {
        updateModalQtyBadge(menuId);
    }
}

function renderPayment() {
    const detailContainer = document.getElementById("paymentItemsDetail");
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    if (cart.length === 0) {
        detailContainer.innerHTML = '<p class="empty-message">Belum ada rincian item pesanan.</p>';
    } else {
        detailContainer.innerHTML = cart.map(item => `
            <div class="payment-detail-item">
                <span>${escapeHTML(item.name)} (${formatRupiah(item.price)} × ${item.quantity})</span>
                <strong>${formatRupiah(calculateSubtotal(item))}</strong>
            </div>
        `).join("");
    }

    document.getElementById("paymentItems").textContent = totalItems;
    document.getElementById("paymentTotal").textContent = formatRupiah(calculateTotal());
}

function renderTransactionSummary(transaction) {
    const summaryEl = document.getElementById("transactionSummary");
    const itemsText = transaction.items
        .map(item => `${escapeHTML(item.name)} (${item.quantity}x = ${formatRupiah(calculateSubtotal(item))})`)
        .join(", ");

    summaryEl.innerHTML = `
        <div class="transaction-box">
            <p><strong>Ringkasan Transaksi</strong></p>
            <p>ID Transaksi: #${transaction.id}</p>
            <p>Metode: ${escapeHTML(transaction.method)}</p>
            <p>Item: ${itemsText}</p>
            <p>Total Bayar: <strong>${formatRupiah(transaction.total)}</strong></p>
        </div>
    `;
}

function renderHistory() {
    const historyList = document.getElementById("historyList");

    if (transactionHistory.length === 0) {
        historyList.innerHTML = '<p class="empty-message">Belum ada riwayat transaksi.</p>';
        return;
    }

    historyList.innerHTML = [...transactionHistory].reverse().map(trx => {
        const dateFormatted = new Date(trx.date).toLocaleString("id-ID");
        const itemsSummary = trx.items
            .map(item => `${escapeHTML(item.name)} ×${item.quantity}`)
            .join(", ");

        return `
            <div class="history-card">
                <div class="history-header">
                    <strong>#${trx.id} • ${escapeHTML(trx.method)}</strong>
                    <strong>${formatRupiah(trx.total)}</strong>
                </div>
                <p class="history-items">${itemsSummary} — <small>${dateFormatted}</small></p>
            </div>
        `;
    }).join("");
}

document.getElementById("goPayment").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Keranjang masih kosong. Silakan pilih makanan terlebih dahulu.");
        return;
    }

    showSection("pembayaran");
});

document.getElementById("confirmPayment").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Tidak ada pesanan yang dapat dibayar.");
        return;
    }

    const total = calculateTotal();
    const method = document.getElementById("paymentMethod").value;

    const transaction = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: cart.map(item => ({ ...item })),
        total: total,
        method: method
    };

    transactionHistory.push(transaction);
    cart = [];
    saveData();

    updateNavCartBadge();
    renderMenus();
    renderCart();
    renderPayment();
    renderHistory();

    document.getElementById("paymentMessage").textContent =
        `Pembayaran ${formatRupiah(total)} berhasil melalui ${method}.`;
    renderTransactionSummary(transaction);

    alert("Pembayaran berhasil! Terima kasih telah memesan.");
});

/* Upload File Foto Lokal & Link Gambar di Kelola Menu */
function setImagePreview(src) {
    const wrapper = document.getElementById("imagePreviewWrapper");
    const preview = document.getElementById("imagePreview");
    if (src) {
        preview.src = src;
        wrapper.hidden = false;
    } else {
        preview.removeAttribute("src");
        wrapper.hidden = true;
    }
}

document.getElementById("menuImageFile").addEventListener("change", event => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = e => {
        selectedUploadedImage = e.target.result;
        document.getElementById("menuImageUrl").value = "";
        setImagePreview(selectedUploadedImage);
    };
    reader.readAsDataURL(file);
});

document.getElementById("menuImageUrl").addEventListener("input", event => {
    const urlValue = event.target.value.trim();
    if (!urlValue) {
        if (!selectedUploadedImage) setImagePreview("");
        return;
    }
    selectedUploadedImage = "";
    document.getElementById("menuImageFile").value = "";
    setImagePreview(urlValue);
});

document.getElementById("clearImageBtn").addEventListener("click", () => {
    selectedUploadedImage = "";
    document.getElementById("menuImageFile").value = "";
    document.getElementById("menuImageUrl").value = "";
    setImagePreview("");
});

function renderManageMenus() {
    const tbody = document.getElementById("manageMenuList");

    if (menus.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-message">Belum ada data menu.</td></tr>';
        return;
    }

    tbody.innerHTML = menus.map((menu, index) => {
        const imgSrc = escapeHTML(getSafeImageUrl(menu.image, menu.category));
        const fallbackSrc = escapeHTML(getFallbackImage(menu.category));

        return `
            <tr>
                <td>${index + 1}</td>
                <td>
                    <img class="table-thumb" src="${imgSrc}" alt="${escapeHTML(menu.name)}"
                         onerror="this.onerror=null;this.src='${fallbackSrc}';">
                </td>
                <td>${escapeHTML(menu.name)}</td>
                <td>${escapeHTML(menu.category)}</td>
                <td>${formatRupiah(menu.price)}</td>
                <td>
                    <button type="button" class="small-btn secondary-btn" onclick="editMenu(${menu.id})">Edit</button>
                    <button type="button" class="small-btn danger-btn" onclick="deleteMenu(${menu.id})">Hapus</button>
                </td>
            </tr>
        `;
    }).join("");
}

document.getElementById("menuForm").addEventListener("submit", event => {
    event.preventDefault();

    const id = document.getElementById("menuId").value;
    const name = document.getElementById("menuName").value.trim();
    const price = Number(document.getElementById("menuPrice").value);
    const category = document.getElementById("menuCategory").value;
    const descriptionInput = document.getElementById("menuDescription").value.trim();
    const description = descriptionInput || `Menu ${category.toLowerCase()} pilihan siap disajikan hangat.`;
    const urlInput = document.getElementById("menuImageUrl").value.trim();

    if (!name || !Number.isSafeInteger(price) || price <= 0) {
        alert("Nama menu dan harga harus diisi dengan benar.");
        return;
    }

    let finalImage = "";
    if (selectedUploadedImage) {
        finalImage = selectedUploadedImage;
    } else if (urlInput) {
        finalImage = getSafeImageUrl(urlInput, category);
    }

    if (id) {
        const menu = menus.find(item => item.id === Number(id));
        if (!menu) return;

        menu.name = name;
        menu.price = price;
        menu.category = category;
        menu.description = description;
        if (finalImage) {
            menu.image = finalImage;
        }

        cart.forEach(item => {
            if (item.menuId === menu.id) {
                item.name = name;
                item.price = price;
            }
        });

        alert("Menu berhasil diperbarui.");
    } else {
        const image = finalImage || getFallbackImage(category);
        menus.push({
            id: Date.now(),
            name,
            price,
            category,
            description,
            image
        });

        alert("Menu berhasil ditambahkan.");
    }

    saveData();
    resetMenuForm();
    renderAll();
});

function editMenu(menuId) {
    const menu = menus.find(item => item.id === menuId);
    if (!menu) return;

    showSection("kelola");
    document.getElementById("menuId").value = menu.id;
    document.getElementById("menuName").value = menu.name;
    document.getElementById("menuPrice").value = menu.price;
    document.getElementById("menuCategory").value = menu.category;
    document.getElementById("menuDescription").value = menu.description || "";
    document.getElementById("menuImageFile").value = "";

    const currentImg = menu.image || "";
    if (currentImg.startsWith("http://") || currentImg.startsWith("https://")) {
        selectedUploadedImage = "";
        document.getElementById("menuImageUrl").value = currentImg;
    } else {
        selectedUploadedImage = currentImg;
        document.getElementById("menuImageUrl").value = "";
    }
    setImagePreview(currentImg);

    document.getElementById("formTitle").textContent = "Edit Menu";
    document.getElementById("saveMenu").textContent = "Simpan Perubahan";
    document.getElementById("cancelEdit").hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteMenu(menuId) {
    const menu = menus.find(item => item.id === menuId);
    if (!menu) return;

    if (!confirm(`Yakin ingin menghapus menu ${menu.name}?`)) return;

    menus = menus.filter(item => item.id !== menuId);
    cart = cart.filter(item => item.menuId !== menuId);

    saveData();
    resetMenuForm();
    renderAll();
}

function resetMenuForm() {
    document.getElementById("menuForm").reset();
    document.getElementById("menuId").value = "";
    selectedUploadedImage = "";
    document.getElementById("menuImageUrl").value = "";
    setImagePreview("");
    document.getElementById("formTitle").textContent = "Tambah Menu Baru";
    document.getElementById("saveMenu").textContent = "Simpan Menu";
    document.getElementById("cancelEdit").hidden = true;
}

document.getElementById("cancelEdit").addEventListener("click", resetMenuForm);
document.getElementById("searchMenu").addEventListener("input", renderMenus);
document.getElementById("categoryFilter").addEventListener("change", renderMenus);

function renderAll() {
    updateNavCartBadge();
    renderMenus();
    renderCart();
    renderPayment();
    renderHistory();
    renderManageMenus();
}

renderAll();