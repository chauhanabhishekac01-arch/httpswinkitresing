document.addEventListener('DOMContentLoaded', () => {
    // --- INITIALIZATION ---
    if (!history.state) {
        history.replaceState({ page: 'grid' }, document.title, location.href);
    }

    // --- DOM ELEMENTS ---
    const collectionGrid = document.getElementById('collection-grid');
    const productGrid = document.getElementById('product-grid');
    const productSlider = document.getElementById('product-slider');
    const orderSidebar = document.getElementById('orderSidebar');
    const searchInput = document.getElementById('product-search');
    const clearSearch = document.getElementById('clear-search');
    const searchSuggestions = document.getElementById('search-suggestions');
    const cartPopup = document.getElementById('cart-popup');
    const custNameInput = document.getElementById('cust-name');
    const custAddressInput = document.getElementById('cust-address');
    const whatsappBtn = document.getElementById('checkout-whatsapp');
    const pgroupslider = document.getElementById('pgroupslider');
    const dateElement = document.getElementById('current-date');
    const countElement = document.getElementById('online-count');
    const counters = document.querySelectorAll('.counter');
    const splash = document.getElementById('splash-screen');
    const currentTheme = localStorage.getItem('theme');
    const checkbox = document.getElementById('checkbox');
     const slider = document.getElementById('slider');
    const slides = document.querySelectorAll('.slider-wrapper img');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    // --- WINK IT CONFIGUadc ---
    // These coordinates are set to the heart of Mussoorie (approx Kulri/Mall Rd area)
    const SHOP_COORDS = { lat: 30.4528, lon: 78.086151 }; // F33P+4FJ Mussoorie
    let currentDistance = 0; 
    let locationTagged = false; // Global variable to hold the calculated distance
    const body = document.body;

    // --- AUTO-PLAY CONFIGUadc ---
let autoPlayInterval;
let movingForward = true;
const scrollDelay = 5000; // 5 seconds

function startAutoPlay() {
    // Clear any existing interval to avoid speed-stacking
    stopAutoPlay(); 
    
    autoPlayInterval = setInterval(() => {
        if (movingForward) {
            // If at the last slide, switch to reverse
            if (currentIndex === slides.length - 1) {
                movingForward = false;
                moveSlide(-1);
            } else {
                moveSlide(1);
            }
        } else {
            // If at the first slide, switch to forward
            if (currentIndex === 0) {
                movingForward = true;
                moveSlide(1);
            } else {
                moveSlide(-1);
            }
        }
    }, scrollDelay);
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

// --- ATTACH STOP TRIGGERS ---
// If the user clicks a button, stop auto-scroll
[prevBtn, nextBtn].forEach(btn => {
    btn.addEventListener('click', () => {
        stopAutoPlay();
        // moveSlide is already called via your existing listeners
    });
});

// If the user swipes/drags, stop auto-scroll
slider.addEventListener('touchstart', stopAutoPlay);
slider.addEventListener('mousedown', stopAutoPlay);

// --- START THE CYCLE ---
startAutoPlay();

    // --- DATA ---
    const faqData = [
        { q: "1. I can't find my desired product?", a: "If your desired product was not in out catalogue, please feel free to 'REQUEST' it." },
        { q: "2. Can I specify the shop from which I want my products to be bought from?", a: "Yes! We shall buy the products or pick the purchased products from the shop and get them deliverd to your door step." },
        { q: "3. Do you sell these products?", a: "No, we don't sell any products as of now, we are just your delivery partner." },
        { q: "4. Can you run an errand for me?", a: "Maybe, errands like post, pick-drop, assistance can be provided for a little fee (We can run major errand till Dehradun, but price may vary.)." },
        { q: "5. Why should I book an homestay through you?", a: "We have a tie-up with hotel and homestays and the customers who book through us get a 5% discount. " },
        { q: "6. Do you delivery Grocery?", a: "Yes, we do delivery grocery around the town." },
        { q: "7. Are Taxi and Scooty services available?", a: "Yes, the real value in booking through us is that we only connect you with the most reliable and high-quality services. We hand-pick partners who truly offer great value for your money and provide a warm sense of belonging that you won't find just anywhere." },
        { q: "8. What else services do you provide?", a: "At Wink It, we always encourage our cutomers to ask before they assume, the 'Request' button is a custom button for you to explore." },
        { q: "9. Who are you Collaborate Store?", a: "We have a wide variety of Collaboraters on of the most famouse are Omi's Sweets in Landour and Chacha ka Dhabba in Kulri." },
        { q: "10. How do you earn?", a: "Everything will be bought and on MRP, our only earning is the delivery charges." }
    ];
    const collections = [
        { id: "beverages", name: "Drinks and Juices",               previews: ["https://i.ibb.co/DfdG2nm0/dj.jpg"] },
        { id: "snacks", name: "Chips and Namkeens",                 previews: ["https://i.ibb.co/MkrT37Rc/cn.jpg"] },
        { id: "biscuits", name: "Bakery and Biscuits",              previews: ["https://i.ibb.co/FbwJ4g1X/bb.jpg"] },
        { id: "chocolates", name: "Sweet and Chocolates",           previews: ["https://i.ibb.co/Cph27f05/sc.jpg"] },
        { id: "instant", name: "Instant Food and Noodles",          previews: ["https://i.ibb.co/Kxcf94S7/in.jpg"] },
        { id: "candies", name: "Candies",                           previews: ["https://i.ibb.co/Jjb5Gyjj/c.jpg"] },
        { id: "adc", name: "Atta, Dal, and Rice",                   previews: ["https://i.ibb.co/5gY4Gw33/adr.jpg"] },
        { id: "dbm", name: "Dairy, Bread, and Milk",                previews: ["dbm.jpg"] },
        { id: "mo", name: "Masalas and Oils",                       previews: ["https://i.ibb.co/Gv3spc1q/mo.jpg"] },
        { id: "bc", name: "Baby Care",                              previews: ["https://i.ibb.co/ksQ4B6vN/bc.jpg"] },
        { id: "fw", name: "Female Wellness",                        previews: ["https://i.ibb.co/20Lb6VXC/fw.jpg"] },
        { id: "hair", name: "Hair",                                 previews: ["https://i.ibb.co/67NWsH2Z/h.jpg"] },
        { id: "bnb", name: "Bath and Body",                         previews: ["https://i.ibb.co/sv19b8pr/bnb.jpg"] },
        { id: "face", name: "Face",                                 previews: ["https://i.ibb.co/gnMrvVX/f.jpg"] },
        { id: "g", name: "General",                                 previews: ["https://i.ibb.co/jkx40p4h/g.jpg"] },
        { id: "cleaningessentials", name: "Cleaners and Freshners", previews: ["https://i.ibb.co/JjZ7Bz7X/cf.jpg"] },
        { id: "partneromi", name: "Omi's Sweets",                   previews: ["https://i.ibb.co/KjQCLjMR/omi.jpg"] },
        { id: "partneromif", name: "Omi's Food",                    previews: ["https://i.ibb.co/BKTkbytr/omifo.jpg"] },
        { id: "garrison", name: "The Garrison",            previews: ["glogo.jpg"] }
        
        
        
    ];

    const products = [
/*Drink*/                { id: 1,   name: "Bottle-Pepsi",                                                    image: "https://i.ibb.co/bgrRCLp3/dpepsi.jpg",            cat: "beverages",               subcat: "Cold Drink",                   selectedVariant: "S",          variants: { "S":        { price: 40, count: 0, unit: "750ml" }, "L": { price: 90, count: 0, unit: "2L" } } },
                         { id: 2,   name: "Bottle-Coca-Cola",                                                image: "https://i.ibb.co/ymWTq7jY/dcokeb.jpg",            cat: "beverages",               subcat: "Cold Drink",                   selectedVariant: "S",          variants: { "S":        { price: 40, count: 0, unit: "750ml" }, "L": { price: 90, count: 0, unit: "2L" } } },
                         { id: 3,   name: "Sprite",                                                          image: "https://i.ibb.co/ymtT2Jv6/dsprite.jpg",           cat: "beverages",               subcat: "Cold Drink",                   selectedVariant: "S",          variants: { "S":        { price: 40, count: 0, unit: "750ml" }, "L": { price: 90, count: 0, unit: "2L" } } },
                         { id: 31,  name: "Can-Coca-Cola",                                                   image: "https://i.ibb.co/nMNXbG7d/dcokec.jpg",            cat: "beverages",               subcat: "Cold Drink",                   selectedVariant: "S",          variants: { "S":        { price: 40, count: 0, unit: "300ml" } } },
                         { id: 32,  name: "Can-Dite Coke",                                                   image: "https://i.ibb.co/kg7Qfpm9/dcoked.jpg",            cat: "beverages",               subcat: "Cold Drink",                   selectedVariant: "S",          variants: { "S":        { price: 40, count: 0, unit: "500ml" } } },
                         { id: 33,  name: "Can-Pepsi Zero Sugar",                                            image: "https://i.ibb.co/cSgcY5HS/dpepsiz.jpg",           cat: "beverages",               subcat: "Cold Drink",                   selectedVariant: "S",          variants: { "S":        { price: 40, count: 0, unit: "300ml" } } },
                         { id: 34,  name: "Can-Mountain Dew",                                                image: "https://i.ibb.co/fdndd0cp/dmountain.jpg",         cat: "beverages",               subcat: "Cold Drink",                   selectedVariant: "S",          variants: { "S":        { price: 40, count: 0, unit: "300ml" } } },

/*Juice*/                { id: 4,  name: "Frooti Mango",                                                    image: "https://i.ibb.co/tPZLW2q5/dfrooti.jpg",           cat: "beverages",               subcat: "Juices",                       selectedVariant: "S",          variants: { "S":        { price: 10, count: 0, unit: "150ml" }, "L": { price: 105, count: 0, unit: "2L" } } },
                         { id: 5,  name: "Maaza",                                                           image: "https://i.ibb.co/vCGwqXLx/dmaaza.jpg",            cat: "beverages",               subcat: "Juices",                       selectedVariant: "S",          variants: { "S":        { price: 40, count: 0, unit: "600ml" }, "L": { price: 80, count: 0, unit: "1.75L" } } },
                         { id: 6,  name: "Real Fruit Power Orange Juice",                                   image: "https://i.ibb.co/fdd97s1D/drealo.jpg",            cat: "beverages",               subcat: "Juices",                       selectedVariant: "L",          variants: { "L":        { price: 125, count: 0, unit: "1L" } } },
                         { id: 7,  name: "Real Fruit Power Guava Juice",                                    image: "https://i.ibb.co/ZzH3wzXN/drealg.jpg",            cat: "beverages",               subcat: "Juices",                       selectedVariant: "L",          variants: { "L":        { price: 115, count: 0, unit: "1L" } } },
                         { id: 8,  name: "Real Fruit Power Litchi Juice",                                   image: "https://i.ibb.co/nqJcKKQL/dreall.jpg",            cat: "beverages",               subcat: "Juices",                       selectedVariant: "L",          variants: { "L":        { price: 120, count: 0, unit: "1L" } } },

/*Energy Drink*/         { id: 9,  name: "Hell Classic",                                                    image: "https://i.ibb.co/39zRQ9kj/dhellc.jpg",            cat: "beverages",               subcat: "Energy Drinks",                selectedVariant: "L",          variants: { "L":        { price: 60, count: 0, unit: "250ml" } } },    
                         { id: 10,  name: "Hell Watermelon",                                                image: "https://i.ibb.co/FLVKzM1D/dhellw.jpg",            cat: "beverages",               subcat: "Energy Drinks",                selectedVariant: "L",          variants: { "L":        { price: 60, count: 0, unit: "250ml" } } },    
                         { id: 11,  name: "Hell Black Cherry",                                              image: "https://i.ibb.co/7dsXjJwh/dhellbc.jpg",           cat: "beverages",               subcat: "Energy Drinks",                selectedVariant: "L",          variants: { "L":        { price: 60, count: 0, unit: "250ml" } } },
                         { id: 12,  name: "Red Bull",                                                       image: "https://i.ibb.co/M0d5hNS/dred.jpg",              cat: "beverages",               subcat: "Energy Drinks",                selectedVariant: "S",          variants: { "S":        { price: 125, count: 0, unit: "300ml" } } },
                         { id: 13,  name: "Monster Zero Sugar Ultra",                                       image: "https://i.ibb.co/21tjQQmq/dmonster.jpg",          cat: "beverages",               subcat: "Energy Drinks",                selectedVariant: "S",          variants: { "S":        { price: 125, count: 0, unit: "350ml" } } },
                         { id: 35,  name: "Monster Black",                                                  image: "https://i.ibb.co/hFkWZzGj/bbm.jpg",               cat: "beverages",               subcat: "Energy Drinks",                selectedVariant: "S",          variants: { "S":        { price: 125, count: 0, unit: "350ml" } } },

/*Mogu Mogu*/            { id: 14,  name: "Strawberry Fruit Drink",                                         image: "https://i.ibb.co/G4gB20jW/dmogus.jpg",            cat: "beverages",                subcat: "Mogu Mogu",                   selectedVariant: "S",          variants: { "S":        { price: 70, count: 0, unit: "320ml" } } },
                         { id: 15,  name: "Lychee Fruit Drink with Nata De Coco",                           image: "https://i.ibb.co/hRxBPSvS/dmogul.jpg",            cat: "beverages",                subcat: "Mogu Mogu",                   selectedVariant: "S",          variants: { "S":        { price: 70, count: 0, unit: "320ml" } } },
                         { id: 16,  name: "Blackcurrant Drink with Nata De Coco",                           image: "https://i.ibb.co/7dXB31bH/dmogub.jpg",            cat: "beverages",                subcat: "Mogu Mogu",                   selectedVariant: "S",          variants: { "S":        { price: 70, count: 0, unit: "320ml" } } },
                         { id: 17,  name: "Grape Fruit Drink with Nata De Coco",                            image: "https://i.ibb.co/208jDSks/dmogug.jpg",            cat: "beverages",                subcat: "Mogu Mogu",                   selectedVariant: "S",          variants: { "S":        { price: 70, count: 0, unit: "320ml" } } },
                         { id: 18,  name: "Mango Drink",                                                    image: "https://i.ibb.co/zq83X1J/dmogum.jpg",            cat: "beverages",                subcat: "Mogu Mogu",                   selectedVariant: "S",          variants: { "S":        { price: 70, count: 0, unit: "320ml" } } },
                         { id: 19,  name: "Melon Fruit Drink with Nata De Coco",                            image: "https://i.ibb.co/Xrd95Cn5/dmogumelon.jpg",        cat: "beverages",                subcat: "Mogu Mogu",                   selectedVariant: "S",          variants: { "S":        { price: 70, count: 0, unit: "320ml" } } },
                         { id: 20,  name: "Pineapple Fruit Drink",                                          image: "https://i.ibb.co/sdcct4F2/dmogup.jpg",            cat: "beverages",                subcat: "Mogu Mogu",                   selectedVariant: "S",          variants: { "S":        { price: 70, count: 0, unit: "320ml" } } },


/*Milk*/                 { id: 21,  name: "Amul Kool Kesar",                                                image: "https://i.ibb.co/KjM7QjM8/damulk.jpg",            cat: "beverages",                subcat: "Amul",                        selectedVariant: "S",          variants: { "S":        { price: 25, count: 0, unit: "180ml" } } },
                         { id: 22,  name: "Amul Masti Spiced Salted Buttermilk",                            image: "https://i.ibb.co/dsGBVVHk/damulc.jpg",            cat: "beverages",                subcat: "Amul",                        selectedVariant: "S",          variants: { "S":        { price: 15, count: 0, unit: "200ml" } } },
                         { id: 36,  name: "Amul Kool Koko Chocolate",                                       image: "https://i.ibb.co/jZ5x671x/damulcl.jpg",           cat: "beverages",                subcat: "Amul",                        selectedVariant: "S",          variants: { "S":        { price: 35, count: 0, unit: "200ml" } } },
                         { id: 23,  name: "Amul Lassi",                                                     image: "https://i.ibb.co/dswYTxJ8/damull.jpg",            cat: "beverages",                subcat: "Amul",                        selectedVariant: "S",          variants: { "S":        { price: 25, count: 0, unit: "200ml" } } },
                         { id: 37,  name: "Amul Kool Cafe Milk 'n' Coffee-Can",                             image: "https://i.ibb.co/v681xtS0/damulcc.jpg",           cat: "beverages",                subcat: "Amul",                        selectedVariant: "S",          variants: { "S":        { price: 35, count: 0, unit: "200ml" } } },
                 
/*Water*/                { id: 24,  name: "Mineral Water",                                                  image: "https://i.ibb.co/DHh5kT2t/dwater.jpg",            cat: "beverages",                subcat: "Water & Soda",                selectedVariant: "S",          variants: { "S":        { price: 20, count: 0, unit: "1L" }, "L": { price: 70, count: 0, unit: "5L" } } },
                         { id: 25,  name: "Schweppes Indian Tonic Water",                                   image: "https://i.ibb.co/S71y2dXg/dschweppesi.jpg",       cat: "beverages",                subcat: "Water & Soda",                selectedVariant: "S",          variants: { "S":        { price: 60, count: 0, unit: "300ml" } } },
                         { id: 26,  name: "Duke's Club Soda Water",                                         image: "https://i.ibb.co/bgn7q7Vw/dsodad.jpg",            cat: "beverages",                subcat: "Water & Soda",                selectedVariant: "S",          variants: { "S":        { price: 20, count: 0, unit: "750ml" } } },
                         { id: 27, name: "O'cean Pink Guava Water",                                         image: "https://i.ibb.co/R4bch63r/dwog.jpg",              cat: "beverages",                subcat: "Water & Soda",                selectedVariant: "S",          variants: { "S":        { price: 60, count: 0, unit: "500ml" } } },
                         { id: 28, name: "O'cean Peach and Passion Water",                                  image: "https://i.ibb.co/hFCRWmrb/dwop.jpg",              cat: "beverages",                subcat: "Water & Soda",                selectedVariant: "S",          variants: { "S":        { price: 60, count: 0, unit: "500ml" } } },
                         { id: 29, name: "O'cean Crispy Apple Water",                                       image: "https://i.ibb.co/6cKSmWNw/dwoa.jpg",              cat: "beverages",                subcat: "Water & Soda",                selectedVariant: "S",          variants: { "S":        { price: 60, count: 0, unit: "500ml" } } },
                         { id: 30, name: "O'cean Lychee Flavoured Water",                                   image: "https://i.ibb.co/BKLBGwZH/dwol.jpg",              cat: "beverages",                subcat: "Water & Soda",                selectedVariant: "S",          variants: { "S":        { price: 60, count: 0, unit: "500ml" } } },
                         
            
/*Cadbury*/             { id: 2001, name: "Cadbury Dairy Milk Crackle Milk",                                image: "https://i.ibb.co/3y2cdqsd/ccadburyc.jpg",         cat: "chocolates",               subcat: "Cadbury",                     selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 50, count: 0, unit: "36g" } } },
                        { id: 2002, name: "Cadbury Dairy Milk Fruit and Nut",                               image: "https://i.ibb.co/XkCNFbhd/chfruitnnut.jpg",       cat: "chocolates",               subcat: "Cadbury",                     selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 100, count: 0, unit: "75g" } } },     
                        { id: 2003, name: "Cadbury Dairy Milk Roast Almond Milk",                           image: "https://i.ibb.co/XkCNFbhd/chfruitnnut.jpg",       cat: "chocolates",               subcat: "Cadbury",                     selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 50, count: 0, unit: "36g" } } },     
                        { id: 2004, name: "Cadbury Lickables",                                              image: "https://i.ibb.co/7tS9J1fm/clickables.jpg",        cat: "chocolates",               subcat: "Cadbury",                     selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 45, count: 0, unit: "20g" } } },
                        { id: 2005, name: "Cadbury Nutties",                                                image: "https://i.ibb.co/21xzz6TH/cnutties.jpg",          cat: "chocolates",               subcat: "Cadbury",                     selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 45, count: 0, unit: "30g" } } },
                        { id: 2006, name: "Cadbury Dairy Milk Crispello Milk",                              image: "https://i.ibb.co/60MRhfPF/chcrispello.jpg",       cat: "chocolates",               subcat: "Cadbury",                     selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 40, count: 0, unit: "35g" } } },
                        { id: 2007, name: "Cadbury Fuse Peanut and Caramel",                                image: "https://i.ibb.co/fdgNbC4B/chfuse.jpg",            cat: "chocolates",               subcat: "Cadbury",                     selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 50, count: 0, unit: "43g" } } },

                        

/*Amul*/                { id: 2008, name: "Amul Dark Chocolate",                                            image: "https://i.ibb.co/LDgTdJd9/chdc.jpg",              cat: "chocolates",               subcat: "Amul",                        selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 200, count: 0, unit: "150g" } } },
                        { id: 2009, name: "Amul Smooth and Creamy Milk",                                    image: "https://i.ibb.co/fGXDLDRV/camulsc.jpg",           cat: "chocolates",               subcat: "Amul",                        selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 160, count: 0, unit: "125g" } } },
                        { id: 2010, name: "Amul Belgian Smooth and Creamy Milk",                            image: "https://i.ibb.co/jPnMnYmq/camulbc.jpg",           cat: "chocolates",               subcat: "Amul",                        selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 200, count: 0, unit: "150g" } } },
                        { id: 2011, name: "Amul Velvett",                                                   image: "https://i.ibb.co/LX55th6C/chvelvett.jpg",         cat: "chocolates",               subcat: "Amul",                        selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 50, count: 0, unit: "35g" } } },

/*Hershey's*/           { id: 2012, name: "Hershey's Kisses Milk Pack",                                     image: "https://i.ibb.co/jvd75Gvm/ckissesmc.jpg",         cat: "chocolates",               subcat: "Hershey's",                   selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 55, count: 0, unit: "36g" } } },
                        { id: 2013, name: "Hershey's Kisses Almonds Milk Pack",                             image: "https://i.ibb.co/Z1t2V0Bj/ckissesa.jpg",          cat: "chocolates",               subcat: "Hershey's",                   selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 60, count: 0, unit: "34g" } } },
                        { id: 2014, name: "Hershey's Kisses Cookies n Creme Assorted",                      image: "https://i.ibb.co/0VJ48Y05/ckissescnc.jpg",        cat: "chocolates",               subcat: "Hershey's",                   selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 60, count: 0, unit: "34g" } } },

/*Nestle*/              { id: 2015, name: "Nestle Milkybar Creamy Milky Treat",                             image: "https://i.ibb.co/Y7rK8BXF/cnestlemb.jpg",         cat: "chocolates",               subcat: "Nestle",                      selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 40, count: 0, unit: "47g" } } },
                        { id: 2016, name: "Nestle Kitkat",                                                  image: "https://i.ibb.co/239zd5mW/chkitkat.jpg",          cat: "chocolates",               subcat: "Nestle",                      selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 30, count: 0, unit: "38g" } } }, 
                        { id: 2017, name: "Nestle Munch Max Nuts",                                          image: "https://i.ibb.co/YT1fJR1S/cnestlemm.jpg",         cat: "chocolates",               subcat: "Nestle",                      selectedVariant: "Wgt.",       variants: { "Wgt.":     { price: 30, count: 0, unit: "37g" } } }, 

             

/*Kids*/                { id: 2018, name: "Kinder joy",                                                     image: "https://i.ibb.co/N6GtbwPx/chkinderjoy.jpg",       cat: "chocolates",               subcat: "Kids",                       selectedVariant: "Wgt.",        variants: { "Wgt.":     { price: 45, count: 0, unit: "20g" } } },
                        { id: 2019, name: "Lotte Choco Pie Cake",                                           image: "https://i.ibb.co/fz1Wd8v0/clotte.jpg",            cat: "chocolates",               subcat: "Kids",                       selectedVariant: "Qty.",        variants: { "Qty.":     { price: 10, count: 0, unit: "1pc" } } },
                        { id: 2020, name: "Twix Cookie Caramel Filled Bar",                                 image: "https://i.ibb.co/PsWKM6Xv/ctwix.jpg",             cat: "chocolates",               subcat: "Kids",                       selectedVariant: "Qty.",        variants: { "Qty.":     { price: 100, count: 0, unit: "50g" } } },
                        { id: 2021, name: "Snickers Peanut Nougat and Caramel",                             image: "https://i.ibb.co/MxRy6BYS/csnickers.jpg",         cat: "chocolates",               subcat: "Kids",                       selectedVariant: "Wgt.",        variants: { "Wgt.":     { price: 30, count: 0, unit: "38.5g" } } },
                        { id: 2022, name: "Kinder Happy Hippo Cocoa Milk 5pc",                              image: "https://i.ibb.co/gFLRgPBP/ckhh.jpg",              cat: "chocolates",               subcat: "Kids",                       selectedVariant: "Wgt.",        variants: { "Wgt.":     { price: 600, count: 0, unit: "103g" } } },

                        { id: 2023, name: "Bounty Coconut Filled Bar",                                      image: "https://i.ibb.co/99XQCjxZ/cbc.jpg",               cat: "chocolates",               subcat: "Imported",                   selectedVariant: "Wgt.",        variants: { "Wgt.":     { price: 100, count: 0, unit: "50g" } } },
                        { id: 2024, name: "Hubba Bubba Fruit Flavour Chewing Gum",                          image: "https://i.ibb.co/CpLjgPVp/ccg.jpg",               cat: "chocolates",               subcat: "Imported",                   selectedVariant: "Wgt.",        variants: { "Wgt.":     { price: 100, count: 0, unit: "50g" } } },
                        
/*Imported*/            { id: 2025, name: "Ferrero Rocher Chocolate (24 piece)",                            image: "https://i.ibb.co/BKqPTHWF/cfr.jpg",               cat: "chocolates",               subcat: "Imported",                   selectedVariant: "Qty.",        variants: { "Qty.":     { price: 880, count: 0, unit: "300g" } } },
                        { id: 2026, name: "Mars Premium Nougat and Caramel Filled Bar",                     image: "https://i.ibb.co/ksnvzj6S/cm.jpg",                cat: "chocolates",               subcat: "Imported",                   selectedVariant: "Qty.",        variants: { "Qty.":     { price: 100, count: 0, unit: "51g" } } },
                        { id: 2027, name: "Toblerone Milk Chocolate Bar",                                   image: "https://i.ibb.co/bM7pz70z/ctob.jpg",              cat: "chocolates",               subcat: "Imported",                   selectedVariant: "Qty.",        variants: { "Qty.":     { price: 400, count: 0, unit: "100g" } } },
                        { id: 2028, name: "NERDS Grape and Strawberry Toffee",                              image: "https://i.ibb.co/bjgggC15/cngs.jpg",              cat: "candies",                  subcat: "Nerds",                      selectedVariant: "Qty.",        variants: { "Qty.":     { price: 270, count: 0, unit: "141g" } } },
                        { id: 2029, name: "NERDS Watermelon and Cherry Tofee",                              image: "https://i.ibb.co/8486tXMJ/cnwc.jpg",              cat: "candies",                  subcat: "Nerds",                      selectedVariant: "Qty.",        variants: { "Qty.":     { price: 180, count: 0, unit: "46g" } } },
                        { id: 2030, name: "Pocky Chocolate Biscuit Sticks",                                 image: "https://i.ibb.co/TDS4xCsN/cpockyred.jpg",         cat: "chocolates",               subcat: "Imported",                   selectedVariant: "Qty.",        variants: { "Qty.":     { price: 170, count: 0, unit: "47g" } } },
                        { id: 2031, name: "Pocky Strawberry Biscuit Sticks",                                image: "https://i.ibb.co/N2Mzzs9F/cpockys.jpg",           cat: "chocolates",               subcat: "Imported",                   selectedVariant: "Qty.",        variants: { "Qty.":     { price: 170, count: 0, unit: "45g" } } },
                        { id: 2032, name: "Pocky Double Chocolate Biscuit Sticks",                          image: "https://i.ibb.co/HTrTTXzX/cpockydc.jpg",          cat: "chocolates",               subcat: "Imported",                   selectedVariant: "Qty.",        variants: { "Qty.":     { price: 180, count: 0, unit: "47g" } } },
                        { id: 2033, name: "M M's Peanut Candy",                                             image: "https://i.ibb.co/prWWrqZL/cmnmp.jpg",             cat: "candies",                  subcat: "M&M's",                      selectedVariant: "Qty.",        variants: { "Qty.":     { price: 180, count: 0, unit: "45g" } } },
                        { id: 2034, name: "M M's Chocolate Candy",                                          image: "https://i.ibb.co/0jBtxPSs/cmnmc.jpg",             cat: "candies",                  subcat: "M&M's",                      selectedVariant: "Qty.",        variants: { "Qty.":     { price: 180, count: 0, unit: "45g" } } },
                        { id: 2035, name: "Skittles Wild Berry Bite Size Fruit Toffee",                     image: "https://i.ibb.co/0RLC0HHW/cskittlew.jpg",         cat: "candies",                  subcat: "Skittles",                   selectedVariant: "Qty.",        variants: { "Qty.":     { price: 50, count: 0, unit: "27g" } } },
                        { id: 2036, name: "Skittles Original Bite-size Fruit Toffee",                       image: "https://i.ibb.co/23HjW197/cskittler.jpg",         cat: "candies",                  subcat: "Skittles",                   selectedVariant: "Qty.",        variants: { "Qty.":     { price: 50, count: 0, unit: "27g" } } },
                        
                    
/*sunfest*/             { id: 3001, name: "Dark Fantasy Choco Fills",                                       image: "https://i.ibb.co/ZR7jfwQ9/bidf.jpg",              cat: "biscuits",                 subcat: "Sunfeast",                   selectedVariant: "L",           variants: { "L":        { price: 35, count: 0, unit: "69g" } } },
                        { id: 3002, name: "Dark Fantasy Choco Nut Fills",                                   image: "https://i.ibb.co/rfZm52y3/bdfcnf.jpg",            cat: "biscuits",                 subcat: "Sunfeast",                   selectedVariant: "L",           variants: { "L":        { price: 35, count: 0, unit: "69g" } } },
                        { id: 3003, name: "Dark Fantasy Dual Fills",                                        image: "https://i.ibb.co/LXb04ZNz/bdfdf.jpg",             cat: "biscuits",                 subcat: "Sunfeast",                   selectedVariant: "L",           variants: { "L":        { price: 45, count: 0, unit: "69g" } } },
                        { id: 3004, name: "Dark Fantasy Coffee Fills",                                      image: "https://i.ibb.co/tPQdTDfy/bdfcf.jpg",             cat: "biscuits",                 subcat: "Sunfeast",                   selectedVariant: "L",           variants: { "L":        { price: 40, count: 0, unit: "75g" } } },

/*Parle*/               { id: 3005, name: "Hide and Seek Coffee Chocolate",                                 image: "https://i.ibb.co/pFCWYYS/bihideandseekc.jpg",    cat: "biscuits",                 subcat: "Parle",                      selectedVariant: "L",           variants: { "L":        { price: 30, count: 0, unit: "100g" } } },
                        { id: 3008, name: "Parle-G",                                                        image: "https://i.ibb.co/bDgXr4M/biparleg.jpg",          cat: "biscuits",                 subcat: "Parle",                      selectedVariant: "L",           variants: { "L":        { price: 80, count: 0, unit: "800g" } } },
                        { id: 3006, name: "Hide and Seek",                                                  image: "https://i.ibb.co/vv31ZtS3/bihideandseek.jpg",     cat: "biscuits",                 subcat: "Parle",                      selectedVariant: "L",           variants: { "L":        { price: 30, count: 0, unit: "100g" } } },
                        { id: 3007, name: "Oreo",                                                           image: "https://i.ibb.co/NdhTLDy5/bioreo.jpg",            cat: "biscuits",                 subcat: "Parle",                      selectedVariant: "L",           variants: { "L":        { price: 40, count: 0, unit: "125g" } } },  
                        { id: 3009, name: "Cheese Craker",                                                  image: "https://i.ibb.co/NnKCc6hp/bipriyagoldck.jpg",     cat: "biscuits",                 subcat: "Parle",                      selectedVariant: "L",           variants: { "L":        { price: 25, count: 0, unit: "136g" } } },

/*Britannia*/           { id: 3010, name: "Good Day Cashew Almond",                                         image: "https://i.ibb.co/4ZJ1m2h9/bigooddayc.jpg",        cat: "biscuits",                 subcat: "Britannia",                  selectedVariant: "L",           variants: { "L":        { price: 40, count: 0, unit: "200g" } } },
                        { id: 3012, name: "Good Day Pista Badam",                                           image: "https://i.ibb.co/S7P3rq99/bigooddayp.jpg",        cat: "biscuits",                 subcat: "Britannia",                  selectedVariant: "L",           variants: { "L":        { price: 50, count: 0, unit: "200g" } } },
                        { id: 3013, name: "Good Day ChocoChip",                                             image: "https://i.ibb.co/Lz7WV385/bigooddaychoco.jpg",    cat: "biscuits",                 subcat: "Britannia",                  selectedVariant: "L",           variants: { "L":        { price: 100, count: 0, unit: "444g" } } },
                        { id: 3014, name: "Good Day Butter",                                                image: "https://i.ibb.co/GXVwmdS/bigooddaybutter.jpg",   cat: "biscuits",                 subcat: "Britannia",                  selectedVariant: "L",           variants: { "L":        { price: 40, count: 0, unit: "200g" } } },
                        { id: 3015, name: "Good Day Fruit and Nut Cookies",                                 image: "https://i.ibb.co/wNLfRjmc/bigooddayfn.jpg",       cat: "biscuits",                 subcat: "Britannia",                  selectedVariant: "L",           variants: { "L":        { price: 100, count: 0, unit: "450g" } } },
                        { id: 3016, name: "Britannia Bourbon ",                                             image: "https://i.ibb.co/VpvsjFJ5/bibritanniab.jpg",      cat: "biscuits",                 subcat: "Britannia",                  selectedVariant: "L",           variants: { "L":        { price: 35, count: 0, unit: "100g" } } },
                        { id: 3017, name: "Britannia Nice Time Coconut Biscuit",                            image: "https://i.ibb.co/chKpMQ6N/bibritanniant.jpg",     cat: "biscuits",                 subcat: "Britannia",                  selectedVariant: "L",           variants: { "L":        { price: 25, count: 0, unit: "136g" } } },
                        { id: 3018, name: "Britannia Croissant",                                            image: "https://i.ibb.co/99zFNsfK/ccroissant.jpg",        cat: "biscuits",                 subcat: "Britannia",                  selectedVariant: "L",           variants: { "L":        { price: 75, count: 0, unit: "240g" } } },
                        { id: 3019, name: "Britannia Marigold",                                             image: "https://i.ibb.co/35gsbdv0/bimari.jpg",            cat: "biscuits",                 subcat: "Britannia",                  selectedVariant: "L",           variants: { "L":        { price: 40, count: 0, unit: "208g" } } },
                        { id: 3020, name: "Britannia Milk Bikis",                                           image: "https://i.ibb.co/0yTGdf7n/bimb.jpg",              cat: "biscuits",                 subcat: "Britannia",                  selectedVariant: "L",           variants: { "L":        { price: 70, count: 0, unit: "500g" } }  },
                

/*Kurkure*/             { id: 4001, name: "Kurkure Chutney",                                                image: "https://i.ibb.co/p68ZTDKG/skurkurec.jpg",         cat: "snacks",                   subcat: "Kurkure",                    selectedVariant: "L",           variants: { "L":        { price: 25, count: 0, unit: "75g" } } },
                        { id: 4002, name: "Kurkure Chilli",                                                 image: "https://i.ibb.co/Fq0ZRnc3/skurkurecc.jpg",        cat: "snacks",                   subcat: "Kurkure",                    selectedVariant: "L",           variants: { "L":        {price: 25, count: 0, unit: "75g" } } },
                        { id: 4003, name: "Kurkure Masala",                                                 image: "https://i.ibb.co/PZH7fhfx/skurkurem.jpg",         cat: "snacks",                   subcat: "Kurkure",                    selectedVariant: "L",           variants: { "L":        { price: 25, count: 0, unit: "75g" } } },
                        { id: 4004, name: "Kurkure Puffcorn",                                               image: "https://i.ibb.co/3YmL2WFj/skurkurep.jpg",         cat: "snacks",                   subcat: "Kurkure",                    selectedVariant: "L",           variants: { "L":        { price: 25, count: 0, unit: "75g" } } },
                        { id: 4005, name: "Kurkure Schezwan Chutney",                                       image: "https://i.ibb.co/ZRL9ncch/skurkuresc.jpg",        cat: "snacks",                   subcat: "Kurkure",                    selectedVariant: "L",           variants: { "L":        { price: 25, count: 0, unit: "75g" } } },

/*Lays*/                { id: 4006, name: "Lay's India's M",                                                image: "https://i.ibb.co/FbB6d8vN/slaysb.jpg",            cat: "snacks",                   subcat: "Lays",                       selectedVariant: "L",           variants: { "L":        { price: 20, count: 0, unit: "200g" } } },
                        { id: 4007, name: "Lay's American",                                                 image: "https://i.ibb.co/S7DGs0wL/slaysg.jpg",            cat: "snacks",                   subcat: "Lays",                       selectedVariant: "L",           variants: { "L":        { price: 20, count: 0, unit: "200g" } } },
                        { id: 4008, name: "Lay's Classic",                                                  image: "https://i.ibb.co/fdfsp8DV/slaysy.jpg",            cat: "snacks",                   subcat: "Lays",                       selectedVariant: "L",           variants: { "L":        { price: 20, count: 0, unit: "200g" } } },
                        { id: 4009, name: "Lay's Chile Limon",                                              image: "https://i.ibb.co/VphxhMvZ/slaysc.jpg",            cat: "snacks",                   subcat: "Lays",                       selectedVariant: "L",           variants: { "L":        { price: 20, count: 0, unit: "200g" } } },
                        { id: 4010, name: "Lay's Crispz",                                                   image: "https://i.ibb.co/TD112t4Z/slayscr.jpg",           cat: "snacks",                   subcat: "Lays",                       selectedVariant: "L",           variants: { "L":        { price: 20, count: 0, unit: "200g" } } },
                        { id: 4011, name: "Lay's Spanish Tomato Tango",                                     image: "https://i.ibb.co/j9Xc9WwY/slayss.jpg",            cat: "snacks",                   subcat: "Lays",                       selectedVariant: "L",           variants: { "L":        { price: 20, count: 0, unit: "200g" } } },
                        { id: 4012, name: "Lay's Sizzlin Hot",                                              image: "https://i.ibb.co/Zpb914zD/slayssh.jpg",           cat: "snacks",                   subcat: "Lays",                       selectedVariant: "L",           variants: { "L":        { price: 20, count: 0, unit: "200g" } } },
                        { id: 4013, name: "Lay's Hot n sweet chilli",                                       image: "https://i.ibb.co/GNHL6q4/slaysw.jpg",            cat: "snacks",                   subcat: "Lays",                       selectedVariant: "L",           variants: { "L":        { price: 20, count: 0, unit: "200g" } } },

                        
/*Pingles */            { id: 4014, name: "Pringles Sour Cream and Onion Potato",                           image: "https://i.ibb.co/k6qV09Dh/spinglessc.jpg",        cat: "snacks",                   subcat: "Pingles",                    selectedVariant: "L",           variants: { "L":        { price: 136, count: 0, unit: "141g" } } },
                        { id: 4015, name: "Pringles Original Potato Chips",                                 image: "https://i.ibb.co/PvCRjVmJ/spingleo.jpg",          cat: "snacks",                   subcat: "Pingles",                    selectedVariant: "L",           variants: { "L":        { price: 110, count: 0, unit: "107g" } } },
                        { id: 4016, name: "Pringles Pizza Flavoured Potato Chips",                          image: "https://i.ibb.co/JWgvZTvz/spinglep.jpg",          cat: "snacks",                   subcat: "Pingles",                    selectedVariant: "L",           variants: { "L":        { price: 101, count: 0, unit: "102g" } } },
                        
/*Namkeen*/             { id: 4017, name: "Haldirams Punjabi Tadka",                                        image: "https://i.ibb.co/1G7RrZTW/spunjabi.jpg",          cat: "snacks",                   subcat: "Haldiram's",                 selectedVariant: "S",           variants: { "S":        { price: 20, count: 0, unit: "75g" }, "L": { price: 55, count: 0, unit: "210g" } } },
                        { id: 4018, name: "Haldirams Bhujia",                                               image: "https://i.ibb.co/hJWX7Hdh/sbhujia.jpg",           cat: "snacks",                   subcat: "Haldiram's",                 selectedVariant: "S",           variants: { "S":        { price: 20, count: 0, unit: "75g" }, "L": { price: 60, count: 0, unit: "200g" } } },
                        { id: 4019, name: "Haldirams Salted Peanuts",                                       image: "https://i.ibb.co/SXb2qQSF/ssalted.jpg",           cat: "snacks",                   subcat: "Haldiram's",                 selectedVariant: "S",           variants: { "S":        { price: 20, count: 0, unit: "75g" }, "L": { price: 55, count: 0, unit: "200g" } } },
                        { id: 4020, name: "Haldirams Gup Shup",                                             image: "https://i.ibb.co/HTVQtNZw/sgup.jpg",              cat: "snacks",                   subcat: "Haldiram's",                 selectedVariant: "S",           variants: { "S":        { price: 20, count: 0, unit: "75g" }, "L": { price: 55, count: 0, unit: "200g" } } },
                        { id: 4021, name: "Haldirams Moong Dal",                                            image: "https://i.ibb.co/ZzXRFRnF/shaldirammd.jpg",       cat: "snacks",                   subcat: "Haldiram's",                 selectedVariant: "S",           variants: { "S":        { price: 20, count: 0, unit: "75g" }, "L": { price: 60, count: 0, unit: "200g" } } },
                        { id: 4022, name: "Haldirams Lite Mixture",                                         image: "https://i.ibb.co/S42g85Nd/shaldiramlm.jpg",       cat: "snacks",                   subcat: "Haldiram's",                 selectedVariant: "S",           variants: { "S":        { price: 20, count: 0, unit: "75g" }, "L": { price: 40, count: 0, unit: "150g" } } },
                        { id: 4023, name: "Haldirams Lite Mixture",                                         image: "https://i.ibb.co/1GPv6y5G/shcb.jpg",              cat: "snacks",                   subcat: "Haldiram's",                 selectedVariant: "L",           variants: { "L":        { price: 50, count: 0, unit: "95gg" } } },

                        { id: 4024, name: "Crax Curls Chatpata Masala",                                     image: "https://i.ibb.co/Y4LmyRwT/scc.jpg",               cat: "snacks",                   subcat: "Crax",                       selectedVariant: "L",           variants: {  "L":       { price: 60, count: 0, unit: "88g" } } },
                        { id: 4025, name: "Crax Crunchy Pipes Salted ",                                     image: "https://i.ibb.co/3bv9wHV/sccp.jpg",              cat: "snacks",                   subcat: "Crax",                       selectedVariant: "L",           variants: { "L":        { price: 60, count: 0, unit: "73g" } } },
                        { id: 4026, name: "Crax Natkhat Classic",                                           image: "https://i.ibb.co/xqvkpHPG/scnk.jpg",              cat: "snacks",                   subcat: "Crax",                       selectedVariant: "L",           variants: { "L":        { price: 60, count: 0, unit: "73g" } } },
                

/*Hair*/                { id: 5001, name: "Comb 15cm",                                                      image: "https://i.ibb.co/v4pxYzjh/pccomb.jpg",            cat: "hair",                     subcat: "Comb",                       selectedVariant: "Size",        variants: { "Size":     { price: 50, count: 0, unit: "20cm" } } },
                        { id: 5002, name: "Almond Oil",                                                     image: "https://i.ibb.co/xKCV4kyp/pcalmond.jpg",          cat: "hair",                     subcat: "Oil",                        selectedVariant: "Bottle",      variants: { "Bottle":   { price: 85, count: 0, unit: "95ml" } } },
                        { id: 5003, name: "Head and Shoulders Anti Dandruff",                               image: "https://i.ibb.co/ksLH2nC4/pcshampoo.jpg",         cat: "hair",                     subcat: "Shampoo",                    selectedVariant: "Bottle",      variants: { "Bottle":   { price: 181, count: 0, unit: "180ml" } } },
                        { id: 5018, name: "L'Oreal Paris Total Repair 5 Shampoo",                           image: "https://i.ibb.co/4gYVDPrL/pcshampool.jpg",        cat: "hair",                     subcat: "Shampoo",                    selectedVariant: "Bottle",      variants: { "Bottle":   { price: 415, count: 0, unit: "340ml" } } },
                        { id: 5019, name: "Tresemme Keratin Smooth Shampoo",                                image: "https://i.ibb.co/xKS7LBP4/pcshampoot.jpg",        cat: "hair",                     subcat: "Shampoo",                    selectedVariant: "Bottle",      variants: { "Bottle":   { price: 175, count: 0, unit: "180ml" } } },
                        

/*Body*/                { id: 5004, name: "Pears Pack of 3",                                                image: "https://i.ibb.co/xSmWC0jk/pcpears.jpg",           cat: "bnb",                      subcat: "Soap",                       selectedVariant: "Piece",       variants: { "Piece":    { price: 200, count: 0, unit: "1pk" } } },
                        { id: 5005, name: "Lux Black Orchid and Juniper",                                   image: "https://i.ibb.co/N26BDFvS/pcbodywash.jpg",        cat: "bnb",                      subcat: "Body Wash",                  selectedVariant: "Piece",       variants: { "Piece":    { price: 90, count: 0, unit: "90ml" } } },
                        { id: 5006, name: "Bath Loofah",                                                    image: "https://i.ibb.co/LD6xkt2g/pcl.jpg",               cat: "bnb",                      subcat: "Loofah",                     selectedVariant: "Piece",       variants: { "Piece":    { price: 100, count: 0, unit: "1pc" } } },

/*Face*/                { id: 5007, name: "Cetaphil",                                                       image: "https://i.ibb.co/sd7kRY71/pccleanser.jpg",        cat: "face",                     subcat: "Cleanser",                   selectedVariant: "Piece",       variants: { "Piece":    { price: 405, count: 0, unit: "118ml" } } },
                        { id: 5008, name: "Minimilist Vitamin b5 10%",                                      image: "https://i.ibb.co/4wMN79ng/pcmoist.jpg",           cat: "face",                     subcat: "Moisturizer",                selectedVariant: "Piece",       variants: { "Piece":    { price: 350, count: 0, unit: "50g" } } },
                        { id: 5009, name: "Himalaya Lip Balm",                                              image: "https://i.ibb.co/FL8gtwGt/pclb.jpg",              cat: "face",                     subcat: "Lips",                       selectedVariant: "Piece",       variants: { "Piece":    { price: 350, count: 0, unit: "50g" } } },
                        { id: 5016, name: "Gillette Presto",                                                image: "https://i.ibb.co/Hptn9hr1/chgillet.jpg",          cat: "face",                     subcat: "Grooming.",                  selectedVariant: "Qty",         variants: { "Qty":      { price: 25, count: 0, unit: "1pc." } } },
                        { id: 5017, name: "Garnier Men Acno Fight Anti-Pimple Face Wash ",                  image: "https://i.ibb.co/rR8vQZjD/chgarniersh.jpg",       cat: "face",                     subcat: "Facewash",                   selectedVariant: "Qty",         variants: { "Qty":      { price: 125, count: 0, unit: "50g" } } },


/*Grooming*/            { id: 5010, name: "Scissors 2 X 4.25inch",                                          image: "https://i.ibb.co/TxmpJ36w/pcscissors.jpg",        cat: "g",                        subcat: "Grooming",                   selectedVariant: "Size",        variants: { "Size":     { price: 50, count: 0, unit: "2x4inch" } } },
                        { id: 5011, name: "Handkerchief pack of 3",                                         image: "https://i.ibb.co/Csb2vT4r/pchandkerchief.jpg",    cat: "g",                        subcat: "Grooming",                   selectedVariant: "Piece",       variants: { "Piece":    { price: 170, count: 0, unit: "1pk" } } },
                        { id: 5012, name: "Gillette Mac 3 Razor",                                           image: "https://i.ibb.co/N2YNhMXw/pcgillette.jpg",        cat: "g",                        subcat: "Grooming",                   selectedVariant: "Piece",       variants: { "Piece":    { price: 192, count: 0, unit: "1pc" } } },
                        { id: 5013,  name: "Nail Clipper",                                                  image: "https://i.ibb.co/pjyWzt7k/pcnc.jpg",              cat: "g",                        subcat: "Grooming",                   selectedVariant: "Piece",       variants: { "Piece":    { price: 80, count: 0, unit: "1pc" } } },


/*Dental*/              { id: 5014, name: "Colgate",                                                        image: "https://i.ibb.co/pjjW4nNp/pccolgate.jpg",         cat: "g",                        subcat: "Dental",                     selectedVariant: "Tube",        variants: { "Tube":     { price: 120, count: 0, unit: "180ml" } } },
                        { id: 5015, name: "Oral-B Pro Clean",                                               image: "https://i.ibb.co/7x71pWKN/pcoralb.jpg",           cat: "g",                        subcat: "Dental",                     selectedVariant: "Piece",       variants: { "Piece":    { price: 50, count: 0, unit: "1pc" } } },


/*cloths*/                { id: 6001, name: "Ariel Power Gel Front Load Liquid Detergent",                  image: "https://i.ibb.co/99F8WQp5/clarielb.jpg",          cat: "cleaningessentials",       subcat: "Detergent",                  selectedVariant: "Qty",         variants: { "Qty":      { price: 215, count: 0, unit: "950ml" } } },
                          { id: 6002, name: "Comfort After Wash Fabric Conditioner -Lily Fresh",            image: "https://i.ibb.co/TqmX2mSN/clcomforlf.jpg",        cat: "cleaningessentials",       subcat: "Detergent",                  selectedVariant: "Qty",         variants: { "Qty":      { price: 235, count: 0, unit: "860ml" } } },
                          { id: 6003, name: "Comfort After Wash Fabric Conditioner -Morning Fresh",         image: "https://i.ibb.co/wNRkXLP3/clcomfortmf.jpg",       cat: "cleaningessentials",       subcat: "Detergent",                  selectedVariant: "Qty",         variants: { "Qty":      { price: 235, count: 0, unit: "860ml" } } },

/*Toilet & Bathroom*/     { id: 6004, name: "Harpic Advanced Disinfectant Toilet Cleaner)",                 image: "https://i.ibb.co/7dFzzj5P/clharpic.jpg",          cat: "cleaningessentials",       subcat: "Toilet & Bathroom",         selectedVariant: "Qty",          variants: { "Qty":      { price: 235, count: 0, unit: "860ml" } } },
                          { id: 6010, name: "Harpic Disinfectant Bathroom Cleaner (Floral)",                image: "https://i.ibb.co/Q3gFy3C9/clharpicr.jpg",         cat: "cleaningessentials",       subcat: "Toilet & Bathroom",         selectedVariant: "Qty",          variants: { "Qty":      { price: 235, count: 0, unit: "860ml" } } },
                          { id: 6005, name: "Feather's 2 Ply Toilet Tissue Roll Ultra-soft",                image: "https://i.ibb.co/s9nxBsx4/cltp.jpg",              cat: "cleaningessentials",       subcat: "Toilet & Bathroom",         selectedVariant: "Qty",          variants: { "Qty":      { price: 450, count: 0, unit: "10pc" } } },

/*Room Freshners*/        { id: 6006, name: "Odonil Lavender Mist Room Freshener (Lavender)",               image: "https://i.ibb.co/NnpwXqR9/clodonill.jpg",         cat: "cleaningessentials",       subcat: "Room Freshners",            selectedVariant: "Qty",          variants: { "Qty":      { price: 170, count: 0, unit: "220ml" } } },
        
/*Surface Cleaners*/      { id: 6007, name: "Colin Glass Cleaner ",                                         image: "https://i.ibb.co/BhyZTnw/clcolin.jpg",           cat: "cleaningessentials",       subcat: "Surface Cleaners",          selectedVariant: "Qty",          variants: { "Qty":      { price: 120, count: 0, unit: "500ml" } } },
                          { id: 6008, name: "Lizol Disinfectant Surface and Floor Cleaner ",                image: "https://i.ibb.co/Z6HdTwmh/cllizol.jpg",           cat: "cleaningessentials",       subcat: "Surface Cleaners",          selectedVariant: "Qty",          variants: { "Qty":      { price: 260, count: 0, unit: "1L" } } },
                          { id: 6009, name: "Feather's Premium Paper Napkin(ply 2) ",                       image: "https://i.ibb.co/qMskyJGn/clfeathern.jpg",        cat: "cleaningessentials",       subcat: "Surface Cleaners",          selectedVariant: "Qty",          variants: { "Qty":      { price: 90, count: 0, unit: "105gm" } } },

   
  /*General*/             { id: 7003, name: "Moov Instant Pain Relief Spray",                               image: "https://i.ibb.co/4Z41s87c/chmoov.jpg",            cat: "g",                        subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 230, count: 0, unit: "50g" } } },
                          { id: 7004, name: "Volini Activ Pain Relief Spray",                               image: "https://i.ibb.co/dsR9N9ny/chvo.jpg",              cat: "g",                        subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 190, count: 0, unit: "50g" } } },
                          { id: 7005, name: "Dabur Glucoplus C - Orange",                                   image: "https://i.ibb.co/GvpCZYzg/chgo.jpg",              cat: "g",                        subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 190, count: 0, unit: "50g" } } },
                          { id: 7006, name: "Dabur Glucoplus C - Lemon ",                                   image: "https://i.ibb.co/fzJ3Qk1j/chgl.jpg",              cat: "g",                        subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 60, count: 0, unit: "120g" } } },
                          { id: 7018, name: "Vicks Inhaler Keychain",                                       image: "https://i.ibb.co/4RTPH115/chvi.jpg",              cat: "g",                        subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 60, count: 0, unit: "0.5ml" } } },
                          { id: 7019, name: "Cofsils Orange Flavour, 10 Lozenges",                          image: "https://i.ibb.co/DfnbK33J/chcough.jpg",           cat: "g",                        subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 35, count: 0, unit: "1pk" } } },
                          { id: 7020, name: "Control D N95 Mask",                                           image: "https://i.ibb.co/Ldhdn2nY/chn95.jpg",             cat: "g",                        subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 60, count: 0, unit: "1pc" } } },
                          { id: 7001, name: "KamaSutra Longlast Condom",                                    image: "https://i.ibb.co/1JJ43Nsy/chks.jpg",              cat: "g",                        subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 240, count: 0, unit: "12p" } } },
                          { id: 7002, name: "KamaSutra Skinfeel Condom",                                    image: "https://i.ibb.co/hxfPbG95/chkss.jpg",             cat: "g",                        subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 150, count: 0, unit: "12p" } } },
                          
/*Baby Care*/             { id: 7007, name: "Pampers (12-17 Kg: XL) 6pc.",                                  image: "https://i.ibb.co/HpFqFfnq/chpampers.jpg",         cat: "bc",                       subcat: "Diapers",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 230, count: 0, unit: "1pk." } } },
                          { id: 7008, name: "Pampers (9-14 Kg: L) 13pc.",                                   image: "https://i.ibb.co/HpFqFfnq/chpampers.jpg",         cat: "bc",                       subcat: "Diapers",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 210, count: 0, unit: "1pk." } } },
                          { id: 7009, name: "Pampers (7-12Kg: M) 8pc.",                                     image: "https://i.ibb.co/HpFqFfnq/chpampers.jpg",         cat: "bc",                       subcat: "Diapers",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 105, count: 0, unit: "1pk." } } },
                          { id: 7010, name: "Pampers (4-8 Kg: S) 40pc.",                                    image: "https://i.ibb.co/HpFqFfnq/chpampers.jpg",         cat: "bc",                       subcat: "Diapers",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 400, count: 0, unit: "1pk." } } },
                          { id: 7021, name: "Little's Soft Cleansing Baby Wipes-Wet Wipes.",                image: "https://i.ibb.co/BMQCdGc/chbabyw.jpg",           cat: "bc",                       subcat: "Wipes",                     selectedVariant: "Qty",          variants: { "Qty":      { price: 400, count: 0, unit: "1pk." } } },
                          
/*Femal Wellness*/        { id: 7011, name: "Prega News Pregnancy Test Kit,",                               image: "https://i.ibb.co/mFRDrM1h/chprega.jpg",           cat: "fw",                       subcat: "Female Wellness",           selectedVariant: "Qty",          variants: { "Qty":      { price: 60, count: 0, unit: "1pc" } } },
                          { id: 7012, name: "Unwanted-Mankind",                                             image: "https://i.ibb.co/fd2BT2rt/chunwanted.jpg",        cat: "fw",                       subcat: "Female Wellness",           selectedVariant: "Qty",          variants: { "Qty":      { price: 80, count: 0, unit: "60" } } },
                          { id: 7013, name: "VWash Plus Expert Hygiene Intimate Wash",                      image: "https://i.ibb.co/39krYyHm/chvw.jpg",              cat: "fw",                       subcat: "Female Wellness",           selectedVariant: "Qty",          variants: { "Qty":      { price: 200, count: 0, unit: "100ml" } } },
                          { id: 7014, name: "Whisper Choice Ultra Sanitary Pads (XL: 6pc)",                 image: "https://i.ibb.co/GhgHbG9/chwcu.jpg",             cat: "fw",                       subcat: "Female Wellness",           selectedVariant: "Qty",          variants: { "Qty":      { price: 50, count: 0, unit: "1pk." } } },
                          { id: 7015, name: "Whisper Ultra Soft Air Fresh Pores (XL+: 6pc)",                image: "https://i.ibb.co/3mzHJbKM/chsls.jpg",             cat: "fw",                       subcat: "Female Wellness",           selectedVariant: "Qty",          variants: { "Qty":      { price: 95, count: 0, unit: "1pk." } } },
                          { id: 7016, name: "Whisper Bindazzz Nights Sanitary Pads(XXL: 7pc)",              image: "https://i.ibb.co/PGgSs2j3/chbn.jpg",              cat: "fw",                       subcat: "Female Wellness",           selectedVariant: "Qty",          variants: { "Qty":      { price: 155, count: 0, unit: "1pk." } } },
                          { id: 7017, name: "Whispers No Gap No Leaks Sanitary Pads(XL+: 7pc)",             image: "https://i.ibb.co/PZmfyy5c/chngnl.jpg",            cat: "fw",                       subcat: "Female Wellness",           selectedVariant: "Qty",          variants: { "Qty":      { price: 95, count: 0, unit: "1pk." } } },

            
/*dal*/                  { id: 8001, name: "Arhar-Barik Dal",                                               image: "https://i.ibb.co/ccdLXbNC/rdar.jpg",              cat: "adc",                      subcat: "Dal",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 185, count: 0, unit: "1kg" } } },
                         { id: 8002, name: "Arhar-Moti",                                                    image: "https://i.ibb.co/ccdLXbNC/rdar.jpg",              cat: "adc",                      subcat: "Dal",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 175, count: 0, unit: "1kg" } } },
                         { id: 8003, name: "Chana-Dal",                                                     image: "https://i.ibb.co/5Wwn8K6k/rchana.jpg",            cat: "adc",                      subcat: "Dal",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 110, count: 0, unit: "1kg" } } },
                         { id: 8004, name: "Kale Chane",                                                    image: "https://i.ibb.co/99CrbGVd/rkalachana.jpg",        cat: "adc",                      subcat: "Dal",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 110, count: 0, unit: "1kg" } } },
                         { id: 8005, name: "Urad-Chilka",                                                   image: "https://i.ibb.co/fdZR79HX/ruradc.jpg",            cat: "adc",                      subcat: "Dal",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 150, count: 0, unit: "1kg" } } },
                         { id: 8006, name: "Urad-Sabut",                                                    image: "https://i.ibb.co/TDCtzrbZ/rurads.jpg",            cat: "adc",                      subcat: "Dal",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 155, count: 0, unit: "1kg" } } },
                         { id: 8007, name: "Urad-Dhuli",                                                    image: "https://i.ibb.co/TxRdGLm5/ruradd.jpg",            cat: "adc",                      subcat: "Dal",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 160, count: 0, unit: "1kg" } } },
                         { id: 8008, name: "Masoor-Barik",                                                  image: "https://i.ibb.co/0jGM4N9v/rmasoor.jpg",           cat: "adc",                      subcat: "Dal",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 120, count: 0, unit: "1kg" } } },
                         { id: 8009, name: "Masoor-Moti",                                                   image: "https://i.ibb.co/0jGM4N9v/rmasoor.jpg",           cat: "adc",                      subcat: "Dal",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 115, count: 0, unit: "1kg" } } },
                         { id: 8010, name: "Moong-Chilka",                                                  image: "https://i.ibb.co/3LQFydT/rmoongc.jpg",           cat: "adc",                      subcat: "Dal",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 130, count: 0, unit: "1kg" } } },
                         { id: 8011, name: "Moong-Dhuli",                                                   image: "https://i.ibb.co/4hJDfMB/rmoongd.jpg",           cat: "adc",                      subcat: "Dal",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 140, count: 0, unit: "1kg" } } },
                         { id: 8012, name: "Moong-Sabut",                                                   image: "https://i.ibb.co/SwGpfrRt/rmoongs.jpg",           cat: "adc",                      subcat: "Dal",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 125, count: 0, unit: "1kg" } } },
                         { id: 8013, name: "Rajma-Pahadi",                                                  image: "https://i.ibb.co/rGFBV8Lz/rrp.jpg",               cat: "adc",                      subcat: "Dal",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 210, count: 0, unit: "1kg" } } },
                         { id: 8014, name: "Rajma-Chitra",                                                  image: "https://i.ibb.co/DHGhjzjJ/rrc.jpg",               cat: "adc",                      subcat: "Dal",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 165, count: 0, unit: "1kg" } } },
                         { id: 8015, name: "Kulat",                                                         image: "https://i.ibb.co/qL2LgrKD/rkulat.jpg",            cat: "adc",                      subcat: "Dal",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 110, count: 0, unit: "1kg" } } },

/*Atta*/                 { id: 8016, name: "Chandan Bhog",                                                  image: "https://i.ibb.co/DDng0BHm/rchandan.png",          cat: "adc",                      subcat: "Atta",                      selectedVariant: "Qty",          variants: { "Qty":     { price: 250, count: 0, unit: "5kg" } } },
                         { id: 8017, name: "Fortune Atta",                                                  image: "https://i.ibb.co/dwkRtYFW/rfortune.jpg",          cat: "adc",                      subcat: "Atta",                      selectedVariant: "Qty",          variants: { "Qty":     { price: 240, count: 0, unit: "5kg" } } },
                         { id: 8018, name: "Ashirwad Atta",                                                 image: "https://i.ibb.co/ZRWzvNYD/rashirwad.jpg",         cat: "adc",                      subcat: "Atta",                      selectedVariant: "Qty",          variants: { "Qty":     { price: 255, count: 0, unit: "5kg" } } },

/*Rice*/                 { id: 8019, name: "Khanda Rice",                                                   image: "https://i.ibb.co/BHH48kCD/rrice.jpg",             cat: "adc",                      subcat: "Rice",                      selectedVariant: "Qty",          variants: { "Qty":     { price: 50, count: 0, unit: "1kg" } } },
                         { id: 8020, name: "Parmal Rice",                                                   image: "https://i.ibb.co/BHH48kCD/rrice.jpg",             cat: "adc",                      subcat: "Rice",                      selectedVariant: "Qty",          variants: { "Qty":     { price: 60, count: 0, unit: "1kg"        } } },
       
/*Oil*/                 { id: 8021, name: "Fortune Kachi Ghani Oil",                                        image: "https://i.ibb.co/4w7bbFqz/rfkg.jpg",              cat: "mo",                       subcat: "Oil",                       selectedVariant: "L",            variants: { "L":       { price: 220, count: 0, unit: "910g" } } },       
                        { id: 8022, name: "Fortune Soya Bean Oil",                                         image: "https://i.ibb.co/Z6gNPXTD/rsbo.jpg",              cat: "mo",                       subcat: "Oil",                       selectedVariant: "L",            variants: { "L":       { price: 145, count: 0, unit: "750g" } } },                     
                        { id: 8023, name: "Fortune Rice Bran Oil",                                         image: "https://i.ibb.co/pBVwWkxC/rrbo.jpg",              cat: "mo",                       subcat: "Oil",                       selectedVariant: "L",            variants: { "L":       { price: 200, count: 0, unit: "870g" } } },
                        { id: 8024, name: "Fortune Sunflower Oil",                                         image: "https://i.ibb.co/WNfFGtgd/rfsl.jpg",              cat: "mo",                       subcat: "Oil",                       selectedVariant: "L",            variants: { "L":       { price: 185, count: 0, unit: "800g" } } },

/*General*/              { id: 8025, name: "Poha",                                                          image: "https://i.ibb.co/KjBRtp4W/rpoha.jpg",             cat: "adc",                      subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 60, count: 0, unit: "1kg" } } },
                         { id: 8026, name: "Dalia",                                                         image: "https://i.ibb.co/ccNWSknG/rdalia.jpg",            cat: "adc",                      subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 55, count: 0, unit: "1kg" } } },
                         { id: 8027, name: "Besan",                                                         image: "https://i.ibb.co/b56mJCq2/rbesan.jpg",            cat: "adc",                      subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 110, count: 0, unit: "1kg" } } },
                         { id: 8028, name: "Maida",                                                         image: "https://i.ibb.co/x8FKcqX8/rmaida.jpg",            cat: "adc",                      subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 50, count: 0, unit: "1kg" } } },
                         { id: 8029, name: "Suji",                                                          image: "https://i.ibb.co/DH2g7Rdj/rsuji.jpg",             cat: "adc",                      subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 55, count: 0, unit: "1kg" } } },
                         { id: 8030, name: "Nutri",                                                         image: "https://i.ibb.co/8ndwfmd7/rnutri.jpg",            cat: "adc",                      subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 110, count: 0, unit: "1kg" } } },
                         { id: 8031, name: "Raw Penuts",                                                    image: "https://i.ibb.co/DPS292hP/rrawp.jpg",             cat: "adc",                      subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 180, count: 0, unit: "1kg" } } },
                         { id: 8032, name: "Salt",                                                          image: "https://i.ibb.co/twRb7Zbc/rtsalt.jpg",            cat: "adc",                      subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 25, count: 0, unit: "1kg" } } },
                         { id: 8033, name: "Sugar",                                                         image: "https://i.ibb.co/hTV9tQn/rsugar.jpg",            cat: "adc",                      subcat: "General",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 50, count: 0, unit: "1kg" } } },

/*Milk*/                 { id: 8034, name: "Ananda Full cream-Milk",                                        image: "https://i.ibb.co/jvyHHHHT/rananda.jpg",           cat: "dbm",                      subcat: "Milk",                      selectedVariant: "Qty",          variants: { "Qty":     { price: 36, count: 0, unit: "1pkt" } } },
                         { id: 8035, name: "Ananda-Milk",                                                   image: "https://i.ibb.co/jvyHHHHT/rananda.jpg",           cat: "dbm",                      subcat: "Milk",                      selectedVariant: "Qty",          variants: { "Qty":     { price: 22, count: 0, unit: "1pkt" } } },
                         { id: 8036, name: "Egg Crate",                                                     image: "https://i.ibb.co/rKnHDVzy/regg.jpg",              cat: "dbm",                      subcat: "Egg",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 190, count: 0, unit: "1crt" } } },
                         { id: 8037, name: "White Bread",                                                   image: "https://i.ibb.co/s96Vvtcx/rbreadw.jpg",           cat: "dbm",                      subcat: "Bread",                     selectedVariant: "Qty",          variants: { "Qty":     { price: 25, count: 0, unit: "350g" } } },

                                   
/*Noodles*/                { id: 9001, name: "Maggie",                                                      image: "https://i.ibb.co/qYMKhRWc/ifmaggie.jpg",           cat: "instant",                  subcat: "Noodles",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 10, count: 0, unit: "70g" } } },
                           { id: 9002, name: "Wai Wai Ready To Eat Veg Noodels",                            image: "https://i.ibb.co/tpn5S1Yv/iwiev.jpg",             cat: "instant",                  subcat: "Noodles",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 15, count: 0, unit: "65g" } } },
                           { id: 9003, name: "Wai Wai Non-Veg",                                             image: "https://i.ibb.co/chvq9nxZ/iwienv.jpg",            cat: "instant",                  subcat: "Noodles",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 15, count: 0, unit: "65" } } },
                           { id: 9004, name: "Yippee Magic Masala Noodles",                                 image: "https://i.ibb.co/xStWhVct/iy.jpg",                cat: "instant",                  subcat: "Noodles",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 25, count: 0, unit: "120g" } } },
                           { id: 9011, name: "Nissin Mazedar Masala Cup Noodles",                           image: "https://i.ibb.co/0j9C13FL/inn.jpg",               cat: "instant",                  subcat: "Noodles",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 55, count: 0, unit: "70g" } } },
                           { id: 9012, name: "Nissin Vegetable Manchow Cup Noodles",                        image: "https://i.ibb.co/60JXRY6T/innm.jpg",              cat: "instant",                  subcat: "Noodles",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 55, count: 0, unit: "70g" } } },
                           { id: 9013, name: "wickedgud Instant Desi Manchow Cup Noodles",                  image: "https://i.ibb.co/ccYXjGFJ/inwg.jpg",              cat: "instant",                  subcat: "Noodles",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 60, count: 0, unit: "70g" } } },
                           { id: 9014, name: "Good Seoul Korean Rice Cake Topokki Carbonara",               image: "https://i.ibb.co/SDD0jrZp/ings.jpg",              cat: "instant",                  subcat: "Noodles",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 600, count: 0, unit: "113g" } } },

/*Knorr*/                  { id: 9005, name: "Knorr Hot and Sour Soup",                                     image: "https://i.ibb.co/S4LXqJWF/ikhnsv.jpg",            cat: "instant",                  subcat: "Soup",                      selectedVariant: "Qty",          variants: { "Qty":     { price: 10, count: 0, unit: "11g" } } },
                           { id: 9006, name: "Knorr Sweet Corn Vegetable Soup",                             image: "https://i.ibb.co/mrNyt9D3/iksc.jpg",              cat: "instant",                  subcat: "Soup",                      selectedVariant: "Qty",          variants: { "Qty":     { price: 10, count: 0, unit: "11g" } } },

/*McCain*/                 { id: 9007, name: "MaCain Variety Pack",                                         image: "https://i.ibb.co/Hf7sMcbJ/imvp.jpg",              cat: "instant",                  subcat: "MaCain",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 180, count: 0, unit: "550g" } } },
                           { id: 9008, name: "MaCain Mini Samosa Cheese Pizza Style Filling",               image: "https://i.ibb.co/5WJ868vq/imminisamosa.jpg",      cat: "instant",                  subcat: "MaCain",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 160, count: 0, unit: "240g" } } },
                           { id: 9009, name: "MaCain French Fries",                                         image: "https://i.ibb.co/nVF6Hct/imff.jpg",              cat: "instant",                  subcat: "MaCain",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 120, count: 0, unit: "420g" } } },
                           { id: 9010, name: "MaCain Veggie Fingers",                                       image: "https://i.ibb.co/wF440c96/mcvf.jpg",              cat: "instant",                  subcat: "MaCain",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 180, count: 0, unit: "400g" } } },

                           { id: 9015, name: "Corn Flakes Kellogg's real strawberry puree",                 image: "https://i.ibb.co/wnvr9Y2/rcfs.jpg",              cat: "instant",                  subcat: "All",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 90, count: 0, unit: "251g" } } },
                           { id: 9016, name: "Corn Flakes Kellogg's original",                              image: "https://i.ibb.co/JXGrg5p/rcfo.jpg",              cat: "instant",                  subcat: "All",                       selectedVariant: "Qty",          variants: { "Qty":     { price: 90, count: 0, unit: "251g" } } },

/*bakery*/                { id: 1001,   name: "Atta Biscuit",                                               image: "https://i.ibb.co/7xDpRpFV/omiattab.jpg",          cat: "partneromi",               subcat: "Bakery",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 40, count: 0, unit: "1pkt" } } },
                          { id: 1002,   name: "Biscuit Round",                                              image: "https://i.ibb.co/5h5sdvqK/omibr.jpg",             cat: "partneromi",               subcat: "Bakery",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 40, count: 0, unit: "1pkt" } } },
                          { id: 1003,   name: "Salty Biscuit",                                              image: "https://i.ibb.co/ccKnGRk0/omibsalt.jpg",          cat: "partneromi",               subcat: "Bakery",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 40, count: 0, unit: "1pkt" } } },
                          { id: 1004,   name: "Rusk - Oval",                                                image: "https://i.ibb.co/cXFX3WTj/omiro.jpg",             cat: "partneromi",               subcat: "Bakery",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 40, count: 0, unit: "1pkt" } } },
                          { id: 1005,   name: "Rusk - Square",                                              image: "https://i.ibb.co/6JrqN7K8/omirsq.jpg",            cat: "partneromi",               subcat: "Bakery",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 40, count: 0, unit: "1pkt" } } },

                    
          /*Beveragese*/  { id: 1016,   name: "Buransh Squash",                                             image: "https://i.ibb.co/SwDJMJd0/omisb.jpg",             cat: "partneromi",               subcat: "Beverages",                 selectedVariant: "Qty",          variants: { "Qty":     { price: 100, count: 0, unit: "750ml" } } },
          /*Beveragese*/  { id: 1017,   name: "Lichi Squash",                                               image: "https://i.ibb.co/hRQk1QVP/omisl.jpg",             cat: "partneromi",               subcat: "Beverages",                 selectedVariant: "Qty",          variants: { "Qty":     { price: 100, count: 0, unit: "750ml" } } },
          /*Beveragese*/  { id: 1018,   name: "Pudina Squash",                                              image: "https://i.ibb.co/0ytgcj3H/omisp.jpg",             cat: "partneromi",               subcat: "Beverages",                 selectedVariant: "Qty",          variants: { "Qty":     { price: 100, count: 0, unit: "750ml" } } },
          /*Beveragese*/  { id: 1018,   name: "Malta Squash",                                               image: "https://i.ibb.co/qFgF1r63/omism.jpg",             cat: "partneromi",               subcat: "Beverages",                 selectedVariant: "Qty",          variants: { "Qty":     { price: 100, count: 0, unit: "750ml" } } },
          /*Beveragese    { id: 1019,   name: "Honey Ginger Lemon Squash",                                  image: "omipm.jpg",             cat: "partneromi",               subcat: "Beverages",                 selectedVariant: "Qty",          variants: { "Qty":     { price: 100, count: 0, unit: "750ml" } } },*/

        /*Namkeen*/       { id: 1020,   name: "Besan Sew",                                                  image: "https://i.ibb.co/6RN9tjyh/omibsew.jpg",           cat: "partneromi",               subcat: "Namkeen",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 60, count: 0, unit: "200g" } } },
                          { id: 1021,   name: "Traditional Namkeen",                                        image: "https://i.ibb.co/PGRDGDcB/omint.jpg",             cat: "partneromi",               subcat: "Namkeen",                   selectedVariant: "Qty",          variants: { "Qty":     { price: 70, count: 0, unit: "250g" } } },

              /*Desserts*/  { id: 1022,   name: "Gulab Jamun",                                              image: "https://i.ibb.co/hR042KZJ/omigj.jpg",             cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 25, count: 0, unit: "1pc" } } },
              /*Desserts*/  { id: 1023,   name: "Rasgulla Sponge",                                          image: "https://i.ibb.co/HTGWGwqk/omirs.jpg",             cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 25, count: 0, unit: "1pc" } } },
              /*Desserts*/  { id: 1024,   name: "Pastry Pineapple",                                         image: "https://i.ibb.co/7tqzMZDy/omipp.jpg",             cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 25, count: 0, unit: "1pc" } } },
              /*Desserts*/  { id: 1025,   name: "Pastry Truffle",                                           image: "https://i.ibb.co/jPyZsp9j/omitp.jpg",             cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 50, count: 0, unit: "1pc" } } },
              /*Desserts*/  { id: 1026,   name: "Brownie",                                                  image: "https://i.ibb.co/zT5HRygK/omib.jpg",              cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 80, count: 0, unit: "1pc" } } },
              /*Desserts*/  { id: 1027,   name: "Bal Mithai",                                               image: "https://i.ibb.co/Dg1m9bNB/omibm.jpg",             cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 300, count: 0, unit: "500g" }, "Qty.":        { price: 600, count: 0, unit: "1kg" } } },
              /*Desserts*/  { id: 1028,   name: "Pure Chocolate Barfi",                                     image: "https://i.ibb.co/pvS826Vm/omicb.jpg",             cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 300, count: 0, unit: "500g" }, "Qty.":        { price: 600, count: 0, unit: "1kg"         } } },
        
              /*Snacks*/  { id: 1029,   name: "Samosa",                                                     image: "https://i.ibb.co/RpFpVzJ8/omisam.jpg",            cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 25, count: 0, unit: "1pc" } } },        
              /*Snacks*/  { id: 1065,   name: "Aloo Patties",                                               image: "https://i.ibb.co/zWKNkMrH/omiap.jpg",             cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 30, count: 0, unit: "1pc" } } },        
              /*Snacks*/  { id: 1030,   name: "Bread Pakoda",                                               image: "https://i.ibb.co/WWqXzc7G/omibp.jpg",             cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 25, count: 0, unit: "1pc" } } },        
              /*Snacks*/  { id: 1031,   name: "Aloo Bonda",                                                 image: "https://i.ibb.co/sJb58nqT/omiab.jpg",             cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 50, count: 0, unit: "2pc" } } },        
              /*Snacks*/  { id: 1032,   name: "Vada Pav",                                                   image: "https://i.ibb.co/v4MKxwcH/omivp.jpg",             cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 50, count: 0, unit: "1pc" } } },        
              /*Snacks*/  { id: 1033,   name: "Samosa With Choley",                                         image: "https://i.ibb.co/dJVH0720/omics.jpg",             cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 50, count: 0, unit: "1pc" } } },        
              /*Snacks*/  { id: 1034,   name: "Pakodi",                                                     image: "https://i.ibb.co/whh9CRRn/omipak.jpg",            cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 60, count: 0, unit: "100gm" } } },        
              /*Snacks*/  { id: 1035,   name: "French Fries",                                               image: "https://i.ibb.co/Zp1XWZGT/omiff.jpg",             cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 100, count: 0, unit: "100gm" } } },        
              /*Snacks*/  { id: 1036,   name: "Peri Peri Fries",                                            image: "https://i.ibb.co/zH7bJnm2/omippf.jpg",            cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 120, count: 0, unit: "100gm" } } },        
              /*Snacks*/  { id: 1037,   name: "Honey Chilli Potatoes",                                      image: "https://i.ibb.co/JWQWB6sS/omihcp.jpg",            cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 200, count: 0, unit: "500gm" } } },        
              /*Snacks*/  { id: 1038,   name: "Choley Bhature",                                             image: "https://i.ibb.co/Q3C2VsHj/omicholeb.jpg",         cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 120, count: 0, unit: "2pc" } } },        
              /*Snacks*/  { id: 1039,   name: "Pav Bhaji",                                                  image: "https://i.ibb.co/mCCtW5bh/omipb.jpg",             cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 150, count: 0, unit: "1pc" } } },        
              /*Snacks*/  { id: 1040,   name: "Paneer Kulcha",                                              image: "https://i.ibb.co/JwNr6rLY/omipc.jpg",             cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 50, count: 0, unit: "1pc" } } },        
              /*Snacks*/  { id: 1041,   name: "Aloo Chips",                                                 image: "https://i.ibb.co/HfKcBwH5/omichip.jpg",           cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 60, count: 0, unit: "100gm" } } },        
              /*Snacks*/  { id: 1042,   name: "Matar / Shakarpare",                                         image: "https://i.ibb.co/BVy6t8M3/omims.jpg",             cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 60, count: 0, unit: "250gm" } } },        
              /*Snacks*/  { id: 1043,   name: "Mathri",                                                     image: "https://i.ibb.co/LDjSDxYX/omimathri.jpg",         cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 60, count: 0, unit: "250gm" } } },        
              /*Snacks*/  { id: 1044,   name: "Methi Mathri",                                               image: "https://i.ibb.co/LDjSDxYX/omimathri.jpg",         cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 70, count: 0, unit: "250gm" } } },
              /*Snacks*/  { id: 1045,   name: "Tikoni Mathri",                                              image: "https://i.ibb.co/v6HcG0GT/omitm.jpg",             cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 60, count: 0, unit: "250gm" } } },
              /*Snacks*/  { id: 1046,   name: "Moongra",                                                    image: "https://i.ibb.co/3mdmJ489/omibmong.jpg",          cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 60, count: 0, unit: "200gm" } } },
              /*Snacks*/  { id: 1047,   name: "Sweet Shakarpare",                                           image: "https://i.ibb.co/BVy6t8M3/omims.jpg",             cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 60, count: 0, unit: "250gm" } } },
              /*Snacks*/  { id: 1048,   name: "Papri / Suhali",                                             image: "https://i.ibb.co/60F23JWR/omips.jpg",             cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 60, count: 0, unit: "250gm" } } },
              /*Snacks*/  { id: 1049,   name: "Khasta Kachori",                                             image: "https://i.ibb.co/NdPR6jHW/omikk.jpg",             cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 90, count: 0, unit: "250gm" } } },
              /*Snacks*/  { id: 1050,   name: "Coctail Samosa",                                             image: "https://i.ibb.co/7x0g6PTT/omicsam.jpg",           cat: "partneromi",               subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 100, count: 0, unit: "250gm" } } },

                          { id: 1052,   name: "Kaju Katli",                                                 image: "https://i.ibb.co/JT632J5/omikkatli.jpg",         cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 300, count: 0, unit: "250g" }, "Qty.": { price: 600, count: 0, unit: "500gm" } } },
                          { id: 1053,   name: "Plain Khoya Barfi",                                          image: "https://i.ibb.co/fVWhbgyy/omipkb.jpg",            cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 300, count: 0, unit: "500gm" } } },
                          { id: 1054,   name: "Coconut Barfi",                                              image: "https://i.ibb.co/kggqGytX/omicbar.jpg",           cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 300, count: 0, unit: "500g" } } },
                          /*{ id: 1055,   name: "Mango Barfi",                                              image: "omimb.jpg",             cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 300, count: 0, unit: "500g" } } },*/
                          { id: 1056,   name: "Peda",                                                       image: "https://i.ibb.co/SDtHtN7D/omipeda.jpg",           cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 300, count: 0, unit: "500g" } } },
                          { id: 1057,   name: "Milk Cake",                                                  image: "https://i.ibb.co/tT3XWHG0/omimcake.jpg",          cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 340, count: 0, unit: "500g" } } },
                          { id: 1058,   name: "Desi Ghee Atta Pinni",                                       image: "https://i.ibb.co/99LWNW6S/omiapinni.jpg",         cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 180, count: 0, unit: "250g" }, "Qty.": { price: 360, count: 0, unit: "500g" } } },
                          { id: 1059,   name: "Kalajamun",                                                  image: "https://i.ibb.co/PzPGxYvK/omikj.jpg",             cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 100, count: 0, unit: "250g" }, "Qty.": { price: 200, count: 0, unit: "500g" } } },
                          { id: 1060,   name: "Rasbari",                                                    image: "https://i.ibb.co/wZpwxXMD/omirb.jpg",             cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 100, count: 0, unit: "250g" }, "Qty.": { price: 200, count: 0, unit: "500g" } } },
                          { id: 1061,   name: "Malai Chop",                                                 image: "https://i.ibb.co/kgy3rsMn/omimchop.jpg",          cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 35, count: 0, unit: "1pc" }, "Qty.": { price: 250, count: 0, unit: "500g" } } },
                          { id: 1062,   name: "Paan Petha",                                                 image: "https://i.ibb.co/XZvwt1RH/omippetha.jpg",         cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 20, count: 0, unit: "1pc" }, "Qty.": { price: 55, count: 0, unit: "250g" } } },
                          { id: 1063,   name: "Rasmalai",                                                   image: "https://i.ibb.co/nXSzXWT/omirmalai.jpg",         cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 50, count: 0, unit: "1pc" } } },
                          /*{ id: 1064,   name: "Boondi Ladoo",                                               image: "omibladoo.jpg",         cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 80, count: 0, unit: "250g" }, "Qty.": { price: 320, count: 0, unit: "1kg" } } },*/
                          { id: 1066,   name: "Imarti",                                                     image: "https://i.ibb.co/zC1fS3B/omiimarti.jpg",         cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 25, count: 0, unit: "1pc" }, "Qty.": { price: 370, count: 0, unit: "1kg" } } },
                          { id: 1067,   name: "Mix Sweets",                                                 image: "https://i.ibb.co/xSVCz15t/omimsweet.jpg",         cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 250, count: 0, unit: "500g" }, "Qty.": { price: 500, count: 0, unit: "1kg" } } },
                          { id: 1068,   name: "Motichoor Ladoo",                                            image: "https://i.ibb.co/Cs0X9Z78/omimcl.jpg",            cat: "partneromi",               subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":     { price: 50, count: 0, unit: "4pc" }, "Qty.": { price: 160, count: 0, unit: "500g" } } },

                /*Snacks*/  { id: 1100,   name: "Samosa",                                                   image: "https://i.ibb.co/RpFpVzJ8/omisam.jpg",            cat: "partneromif",              subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 25, count: 0, unit: "1pc" } } },
                            { id: 1101,   name: "Aloo Patties",                                             image: "https://i.ibb.co/zWKNkMrH/omiap.jpg",             cat: "partneromif",              subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 30, count: 0, unit: "1pc" } } },
                            { id: 1102,   name: "Paneer Kulcha",                                            image: "https://i.ibb.co/JwNr6rLY/omipc.jpg",             cat: "partneromif",              subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 50, count: 0, unit: "1pc" } } },
                            { id: 1103,   name: "Bread Pakoda",                                             image: "https://i.ibb.co/WWqXzc7G/omibp.jpg.jpg",             cat: "partneromif",              subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 25, count: 0, unit: "1pc" } } },
                            { id: 1104,   name: "Aloo Bonda",                                               image: "https://i.ibb.co/sJb58nqT/omiab.jpg",             cat: "partneromif",              subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 50, count: 0, unit: "2pc" } } },
                            { id: 1105,   name: "Vada Pav",                                                 image: "https://i.ibb.co/v4MKxwcH/omivp.jpg",             cat: "partneromif",              subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 50, count: 0, unit: "1pc" } } },
                            { id: 1106,   name: "French Fries",                                             image: "https://i.ibb.co/Zp1XWZGT/omiff.jpg",             cat: "partneromif",              subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 100, count: 0, unit: "100gm" } } },
                            { id: 1107,   name: "Peri Peri Fries",                                          image: "https://i.ibb.co/zH7bJnm2/omippf.jpg",            cat: "partneromif",              subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 120, count: 0, unit: "100gm" } } },
                            { id: 1108,   name: "Honey Chilli Potatoes",                                    image: "https://i.ibb.co/JWQWB6sS/omihcp.jpg",            cat: "partneromif",              subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 200, count: 0, unit: "500gm" } } },
                            { id: 1109,   name: "Pav Bhaji",                                                image: "https://i.ibb.co/mCCtW5bh/omipb.jpg",             cat: "partneromif",              subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 150, count: 0, unit: "1pc" } } },
                            { id: 1110,   name: "Choley Bhature",                                           image: "https://i.ibb.co/Q3C2VsHj/omicholeb.jpg",         cat: "partneromif",              subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 120, count: 0, unit: "2pc" } } },
                            { id: 1111,   name: "Cold Snadwich (Mayonnaise)",                               image: "https://i.ibb.co/21PqYx4C/omicsandwich.jpg",      cat: "partneromif",              subcat: "Snacks",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 70, count: 0, unit: "1pc" } } },

                            { id: 1112,   name: "Idli Sambhar",                                             image: "https://i.ibb.co/PGvRVbTz/omii.jpg",              cat: "partneromif",              subcat: "South Indian",              selectedVariant: "Qty",          variants: { "Qty":      { price: 120, count: 0, unit: "2pc" } } },
                            { id: 1113,   name: "Medu Vada",                                                image: "https://i.ibb.co/B2r3ZxZb/omimvada.jpg",          cat: "partneromif",              subcat: "South Indian",              selectedVariant: "Qty",          variants: { "Qty":      { price: 120, count: 0, unit: "2pc" } } },

                            { id: 1114,   name: "Momos Veg Steamed",                                        image: "https://i.ibb.co/s9jWTtfT/omivm.jpg",             cat: "partneromif",              subcat: "Chinese",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 100, count: 0, unit: "6pc" } } },
                            { id: 1115,   name: "Momos Veg Fried",                                          image: "https://i.ibb.co/VprH3FcT/omivf.jpg",             cat: "partneromif",              subcat: "Chinese",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 100, count: 0, unit: "6pc" } } },
                            { id: 1116,   name: "Veg Noodles",                                              image: "https://i.ibb.co/DfdcL3jv/omivn.jpg",             cat: "partneromif",              subcat: "Chinese",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 150, count: 0, unit: "1plt" } } },
                            { id: 1117,   name: "Fried Rice",                                               image: "https://i.ibb.co/spxTrGPx/omifr.jpg",             cat: "partneromif",              subcat: "Chinese",                   selectedVariant: "Qty",          variants: { "Qty":      { price: 180, count: 0, unit: "1plt" } } },

                            { id: 1118,   name: "Poha with Vegetables",                                     image: "https://i.ibb.co/7dVFHFkK/omipv.jpg",             cat: "partneromif",              subcat: "Poha",                      selectedVariant: "Qty",          variants: { "Qty":      { price: 180, count: 0, unit: "1plt" } } },
                            { id: 1119,   name: "Dalia with Vegetables",                                    image: "https://i.ibb.co/5WktTPVV/omidv.jpg",             cat: "partneromif",              subcat: "Poha",                      selectedVariant: "Qty",          variants: { "Qty":      { price: 150, count: 0, unit: "1plt" } } },

                            { id: 1120,   name: "Gulab Jamun",                                              image: "https://i.ibb.co/hR042KZJ/omigj.jpg",             cat: "partneromif",              subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 25, count: 0, unit: "1pc" } } },
                            { id: 1121,   name: "Rasgulla Sponge",                                          image: "https://i.ibb.co/HTGWGwqk/omirs.jpg",             cat: "partneromif",              subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 25, count: 0, unit: "1pc" } } },
                            { id: 1122,   name: "Rasmalai",                                                 image: "https://i.ibb.co/nXSzXWT/omirmalai.jpg",         cat: "partneromif",              subcat: "Sweets",                    selectedVariant: "S",            variants: { "S":        { price: 50, count: 0, unit: "1pc" } } },
                            { id: 1123,   name: "Pastry Pineapple",                                         image: "https://i.ibb.co/7tqzMZDy/omipp.jpg",             cat: "partneromif",              subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 25, count: 0, unit: "1pc" } } },
              /*Desserts*/  { id: 1124,   name: "Pastry Truffle",                                           image: "https://i.ibb.co/jPyZsp9j/omitp.jpg",             cat: "partneromif",              subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 50, count: 0, unit: "1pc" } } },
                            { id: 1125,   name: "Brownie",                                                  image: "https://i.ibb.co/zT5HRygK/omib.jpg",              cat: "partneromif",              subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 80, count: 0, unit: "1pc" } } },
                            { id: 1126,   name: "Bal Mithai",                                               image: "https://i.ibb.co/Dg1m9bNB/omibm.jpg",             cat: "partneromif",              subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 300, count: 0, unit: "500g" }, "Qty.":        { price: 600, count: 0, unit: "1kg" } } },
                            { id: 1127,   name: "Pure Chocolate Barfi",                                     image: "https://i.ibb.co/pvS826Vm/omicb.jpg",             cat: "partneromif",              subcat: "Sweets",                    selectedVariant: "Qty",          variants: { "Qty":      { price: 300, count: 0, unit: "500g" }, "Qty.":        { price: 600, count: 0, unit: "1kg" } } },

                            { id: 1128,   name: "Pasta White Sauce",                                        image: "https://i.ibb.co/fzWCgC6W/omiwsp.jpg",            cat: "partneromif",              subcat: "Pasta",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 200, count: 0, unit: "500g" } } },
                            { id: 1129,   name: "Pasta Red Sauce",                                          image: "https://i.ibb.co/Zp45TxBP/omirsp.jpg",            cat: "partneromif",              subcat: "Pasta",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 220, count: 0, unit: "500g" } } },
                            { id: 1130,   name: "Pasta Mamma Rosa",                                         image: "https://i.ibb.co/LTnh4sm/omimmp.jpg",            cat: "partneromif",              subcat: "Pasta",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 200, count: 0, unit: "500g" } } },

                            { id: 1131,   name: "Rajma Chawal",                                             image: "https://i.ibb.co/3mqBtkV8/omirc.jpg",             cat: "partneromif",              subcat: "Combo",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 250, count: 0, unit: "1plt" } } },
                            { id: 1132,   name: "Choley Chawal",                                            image: "https://i.ibb.co/5hHr93YN/omicc.jpg",             cat: "partneromif",              subcat: "Combo",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 250, count: 0, unit: "1plt" } } },
                            { id: 1133,   name: "Kadi Chawal",                                              image: "https://i.ibb.co/7drzLXQk/omikc.jpg",             cat: "partneromif",              subcat: "Combo",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 250, count: 0, unit: "1plt" } } },
                            { id: 1134,   name: "Dal Makhani Chawal",                                       image: "https://i.ibb.co/SwXtvCjH/omidmc.jpg",            cat: "partneromif",              subcat: "Combo",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 300, count: 0, unit: "1plt" } } },

                            { id: 1135,   name: "Aloo Zeera",                                               image: "https://i.ibb.co/fVSZVVJ9/omiaj.jpg",             cat: "partneromif",              subcat: "Sabzi",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 140, count: 0, unit: "500ml" } } },
                            { id: 1136,   name: "Choley",                                                   image: "https://i.ibb.co/23yKxzwG/omicholey.jpg",         cat: "partneromif",              subcat: "Sabzi",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 150, count: 0, unit: "500ml" } } },
                            { id: 1137,   name: "Aloo Matar",                                               image: "https://i.ibb.co/bgZMWRQc/omiam.jpg",             cat: "partneromif",              subcat: "Sabzi",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 160, count: 0, unit: "500ml" } } },
                            { id: 1138,   name: "Aloo Gobhi",                                               image: "https://i.ibb.co/3YVShH3b/omiag.jpg",             cat: "partneromif",              subcat: "Sabzi",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 170, count: 0, unit: "500ml" } } },
                            { id: 1139,   name: "Bhindi Masala",                                            image: "https://i.ibb.co/tpRQJ6gB/omibmasal.jpg",         cat: "partneromif",              subcat: "Sabzi",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 180, count: 0, unit: "500ml" } } },
                            { id: 1140,   name: "Mix Vegetables",                                           image: "https://i.ibb.co/yc83ZDJ7/omimv.jpg",             cat: "partneromif",              subcat: "Sabzi",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 200, count: 0, unit: "500ml" } } },
                            { id: 1141,   name: "Paneer Bhuji",                                             image: "https://i.ibb.co/9kQHFZjJ/omipbuji.jpg",          cat: "partneromif",              subcat: "Sabzi",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 290, count: 0, unit: "500ml" } } },

                            { id: 1142,   name: "Dal Tadka Yellow",                                         image: "https://i.ibb.co/Y7v1Yp2w/omiydt.jpg",            cat: "partneromif",              subcat: "Dal",                      selectedVariant: "Qty",           variants: { "Qty":      { price: 200, count: 0, unit: "500ml" } } },
                            { id: 1143,   name: "Dal Makhani",                                              image: "https://i.ibb.co/tMkkwfWs/omidmakhni.jpg",        cat: "partneromif",              subcat: "Dal",                      selectedVariant: "Qty",           variants: { "Qty":      { price: 220, count: 0, unit: "500ml" } } },
                            { id: 1144,   name: "Matar Mushroom",                                           image: "https://i.ibb.co/VchG4ssC/omimmushroom.jpg",      cat: "partneromif",              subcat: "Dal",                      selectedVariant: "Qty",           variants: { "Qty":      { price: 220, count: 0, unit: "500ml" } } },
                            { id: 1145,   name: "Mushroom Masala",                                          image: "https://i.ibb.co/rGwNNQcv/omimm.jpg",             cat: "partneromif",              subcat: "Dal",                      selectedVariant: "Qty",           variants: { "Qty":      { price: 220, count: 0, unit: "500ml" } } },
                            { id: 1146,   name: "Matar Paneer",                                             image: "https://i.ibb.co/ytHxyqg/omimp.jpg",             cat: "partneromif",              subcat: "Dal",                      selectedVariant: "Qty",           variants: { "Qty":      { price: 250, count: 0, unit: "500ml" } } },
                            { id: 1147,   name: "Kadai Paneer",                                             image: "https://i.ibb.co/mFR67sFV/omikp.jpg",             cat: "partneromif",              subcat: "Dal",                      selectedVariant: "Qty",           variants: { "Qty":      { price: 270, count: 0, unit: "500ml" } } },

                            { id: 1148,   name: "Plain Curd",                                               image: "https://i.ibb.co/qL7V3q40/omipcurd.jpg",          cat: "partneromif",              subcat: "Raita",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 70, count: 0, unit: "1cup" } } },
                            { id: 1149,   name: "Boondi Raita",                                             image: "https://i.ibb.co/3ypj86C7/omibraita.jpg",         cat: "partneromif",              subcat: "Raita",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 80, count: 0, unit: "1cup" } } },
                            { id: 1150,   name: "Mix Raita",                                                image: "https://i.ibb.co/5XsC3LrN/omimr.jpg",             cat: "partneromif",              subcat: "Raita",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 100, count: 0, unit: "1cup" } } },

                            { id: 1151,   name: "Boiled Plain Rice",                                        image: "https://i.ibb.co/LhPRKkDv/omirice.jpg",           cat: "partneromif",              subcat: "Rice",                     selectedVariant: "Qty",           variants: { "Qty":      { price: 80, count: 0, unit: "1plt" } } },
                            { id: 1152,   name: "Jeera Rice",                                               image: "https://i.ibb.co/mC25G30k/omiricej.jpg",          cat: "partneromif",              subcat: "Rice",                     selectedVariant: "Qty",           variants: { "Qty":      { price: 100, count: 0, unit: "1plt" } } },

                            { id: 1153,   name: "Plain Tawa Roti",                                          image: "https://i.ibb.co/TMJGgqg7/omitr.jpg",             cat: "partneromif",              subcat: "Roti",                     selectedVariant: "Qty",           variants: { "Qty":      { price: 20, count: 0, unit: "1pc" } } },
                            { id: 1154,   name: "Tawa Roti With Butter",                                    image: "https://i.ibb.co/FvpR6zg/omibroti.jpg",          cat: "partneromif",              subcat: "Roti",                     selectedVariant: "Qty",           variants: { "Qty":      { price: 25, count: 0, unit: "1pc" } } },

                            { id: 1155,   name: "Classic Margerita",                                        image: "https://i.ibb.co/Gv64jbqx/gcmp.jpg",              cat: "garrison",                 subcat: "Pizza",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 485, count: 0, unit: "1" } } },
                            { id: 1156,   name: "Pesto Veggie Delight Pizza",                               image: "https://i.ibb.co/TxQ5tZzj/gpvdp.jpg",             cat: "garrison",                 subcat: "Pizza",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 545, count: 0, unit: "1" } } },
                            { id: 1157,   name: "Loaded Veg Pizza",                                         image: "https://i.ibb.co/4Zf16mCW/gvlp.jpg",              cat: "garrison",                 subcat: "Pizza",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 520, count: 0, unit: "1" } } },
                            { id: 1158,   name: "Paneer Tikka Pizza",                                       image: "https://i.ibb.co/JWnCG0S9/gptp.jpg",              cat: "garrison",                 subcat: "Pizza",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 520, count: 0, unit: "1" } } },
                            { id: 1159,   name: "Chicken Tikka Pizza",                                      image: "https://i.ibb.co/N2nJhT6R/gctp.jpg",              cat: "garrison",                 subcat: "Pizza",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 525, count: 0, unit: "1" } } },
                            { id: 1160,   name: "Peri-Peri Chicken",                                        image: "https://i.ibb.co/Nd3WmxhJ/gppc.jpg",              cat: "garrison",                 subcat: "Pizza",                    selectedVariant: "Qty",           variants: { "Qty":      { price: 525, count: 0, unit: "1" } } },

                            { id: 1161,   name: "Walnut Fudge Brownie",                                     image: "https://i.ibb.co/dJtGLm5Z/gwfb.jpg",               cat: "garrison",                 subcat: "Desserts",                 selectedVariant: "Qty",           variants: { "Qty":      { price: 245, count: 0, unit: "1" } } },
                            { id: 1162,   name: "Lotus Biscoff Cheese Cake",                                image: "https://i.ibb.co/k2yBg2Pk/glbcc.jpg",              cat: "garrison",                 subcat: "Desserts",                 selectedVariant: "Qty",           variants: { "Qty":      { price: 275, count: 0, unit: "1" } } },
                            { id: 1164,   name: "Tres Leches",                                              image: "https://i.ibb.co/0VFZyyqj/gtl.jpg",                cat: "garrison",                 subcat: "Desserts",                 selectedVariant: "Qty",           variants: { "Qty":      { price: 265, count: 0, unit: "1" } } },
                            { id: 1165,   name: "Yuzu Cheese Cake",                                         image: "https://i.ibb.co/Sj8Ktxv/gycc.jpg",               cat: "garrison",                 subcat: "Desserts",                 selectedVariant: "Qty",           variants: { "Qty":      { price: 245, count: 0, unit: "1" } } },
                            { id: 1166,   name: "Chocolate Cake",                                           image: "https://i.ibb.co/gMT0PTvf/gck.jpg",                cat: "garrison",                 subcat: "Desserts",                 selectedVariant: "Qty",           variants: { "Qty":      { price: 200, count: 0, unit: "1" } } },
                            { id: 1167,   name: "Carrot Cheese Cake",                                       image: "https://i.ibb.co/tpCWb7vv/gccc.jpg",               cat: "garrison",                 subcat: "Desserts",                 selectedVariant: "Qty",           variants: { "Qty":      { price: 240, count: 0, unit: "1" } } },

/* need to know if omi is cool with this                { id: 1018,   name: "Hot Tea",                      image: "omiht.jpg",             cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 42, count: 0, unit: "300ml" } } },
                              { id: 1019,   name: "Black Cofee",                                            image: "omibc.jpg",             cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 52.5, count: 0, unit: "300ml" } } },
                              { id: 1017,   name: "Black Tea",                                              image: "omibt.jpg",             cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 31.5, count: 0, unit: "300ml" } } },
                              { id: 1020,   name: "Hot Milk",                                               image: "omiht.jpg",             cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 52.5, count: 0, unit: "300ml" } } },
                              { id: 1021,   name: "Hand Blend Coffee",                                      image: "omiht.jpg",             cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 84, count: 0, unit: "300ml" } } },
                              { id: 1022,   name: "Rich Hot Chocolate",                                     image: "omirhc.jpg",            cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 105, count: 0, unit: "300ml" } } },
                              { id: 1023,   name: "Honey Ginger Lemon Tea",                                 image: "omighl.jpg",            cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 73.5, count: 0, unit: "300ml" } } },

                              { id: 1025,   name: "Masala Coke",                                            image: "omimc.jpg",             cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 94.5, count: 0, unit: "300ml" } } },
                              { id: 1026,   name: "Mojito",                                                 image: "omim.jpg",              cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 94.5, count: 0, unit: "300ml" } } },
                              { id: 1024,   name: "Lemon Soda",                                             image: "omils.jpg",             cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 84, count: 0, unit: "300ml" } } },
                              { id: 1027,   name: "Shikanji",                                               image: "omis.jpg",              cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 94.5, count: 0, unit: "300ml" } } },
                              { id: 1028,   name: "Blue Ocean",                                             image: "omibl.jpg",             cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 105, count: 0, unit: "300ml" } } },
                              { id: 1029,   name: "Green Apple",                                            image: "omiga.jpg",             cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 105, count: 0, unit: "300ml" } } }, 

                          /*  { id: 1006,   name: "Kesar Milk",                                             image: "omikm.jpg",             cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 120, count: 0, unit: "300ml" } } },
                              { id: 1007,   name: "Thandai",                                                image: "omit.jpg",              cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 120, count: 0, unit: "300ml" } } },
                              { id: 1008,   name: "Strawberry Shake",                                       image: "omiss.jpg",             cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 120, count: 0, unit: "300ml" } } },
                              { id: 1009,   name: "Butter Scotch Shake",                                    image: "omibs.jpg",             cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 140, count: 0, unit: "300ml" } } },
                              { id: 1010,   name: "Tiramisu Shake",                                         image: "omits.jpg",             cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 140, count: 0, unit: "300ml" } } },
                              { id: 1011,   name: "Oreo Shake",                                             image: "omios.jpg",             cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 150, count: 0, unit: "300ml" } } },
                              { id: 1014,   name: "Rasmalai Shake",                                         image: "omirms.jpg",            cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 150, count: 0, unit: "300ml" } } },
                              { id: 1015,   name: "Pista Milk",                                             image: "omipm.jpg",             cat: "partneromi",               subcat: "Beverages",                selectedVariant: "Qty",           variants: { "Qty":      { price: 150, count: 0, unit: "300ml" } } },
                          */                  
    ];

    let recentAdditions = [];
    let activeCategory = "";
    let userCoords = null;
    const duadc = 1000;
    let currentIndex = 0;
    let startX = 0;
    let isDragging = false;

    // --- SPLASH SCREEN LOGIC ---
    if (window.innerWidth < 768) {
        if (splash) {
            body.classList.add('no-scroll');
            setTimeout(() => {
                splash.classList.add('fade-out');
                body.classList.remove('no-scroll');
                
                // --- TRIGGER THEME POPUP HERE ---
                const currentModeText = document.body.classList.contains('dark-mode') ? "☀️ Light Mode" : "🌙 Dark Mode";
                showThemePopup(currentModeText);
                
                setTimeout(() => { splash.remove(); }, 1000);
            }, 3300);
        }
    } else {
        if (splash) {
            splash.remove();
            // Show popup immediately on desktop since there is no splash
            const currentModeText = document.body.classList.contains('dark-mode') ? "☀️ Light Mode" : "🌙 Dark Mode";
            showThemePopup(currentModeText);
        }
    }
    // --- FAQ LOGIC ---
    const faqWrapper = document.getElementById('faq-wrapper');

    if (faqWrapper && typeof faqData !== 'undefined') {
        faqData.forEach((item) => {
            const faqItem = document.createElement('div');
            faqItem.className = 'faq-item';
            faqItem.innerHTML = `
                <button class="faq-question">
                    <span>${item.q}</span>
                    <div class="icon"></div>
                </button>
                <div class="faq-answer">
                    <p>${item.a}</p>
                </div>
            `;

            // Click Logic
            faqItem.querySelector('.faq-question').addEventListener('click', () => {
                const isOpen = faqItem.classList.contains('active');
                document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));
                if (!isOpen) faqItem.classList.add('active');
            });

            // THIS IS THE FIX: Put the append inside the loop!
            faqWrapper.appendChild(faqItem); 
        });
    }

    // --- NAVIGATION & HISTORY ---
    window.addEventListener('popstate', function (event) {
        const isSliderOpen = productSlider.classList.contains('active');
        const isCartOpen = orderSidebar.classList.contains('active');

        if (isSliderOpen || isCartOpen) {
            productSlider.classList.remove('active');
            orderSidebar.classList.remove('active');
        } else {
            if (sessionStorage.getItem('backPressedOnce')) {
                sessionStorage.removeItem('backPressedOnce');
                history.back();
            } else {
                sessionStorage.setItem('backPressedOnce', 'true');
                alert("Press the back button again to exit.");
                setTimeout(() => sessionStorage.removeItem('backPressedOnce'), 2000);
                history.pushState({ page: 'grid' }, document.title, location.href);
            }
        }
    });
    if (currentTheme === 'dark' && checkbox) {
    body.classList.add('dark-mode');
    checkbox.checked = true; // ✅ FIXED
}
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; 
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    
    const crowFlies = R * c;
    
    // Add a 30% buffer to simulate road winding/turns
    const estimatedRoadDistance = crowFlies * 1.5; 
    
    return estimatedRoadDistance; 
}
 function moveSlide(direction) {
        const targetIndex = currentIndex + direction;
        if (targetIndex >= 0 && targetIndex < slides.length) {
            currentIndex = targetIndex;
            updateUI();
        }
    }

    function updateUI() {
    // We use getBoundingClientRect for more precision than clientWidth
    const width = slider.getBoundingClientRect().width;
    
    // Apply the move
    slider.style.transform = `translateX(${-currentIndex * width}px)`;

    // Button states
    prevBtn.disabled = (currentIndex === 0);
    nextBtn.disabled = (currentIndex === slides.length - 1);
    
    // Debugging: Uncomment the line below to see the width in your console (F12)
    // console.log("Current Width:", width, "Index:", currentIndex);
}

// Ensure it runs only after images/styles are fully ready
window.addEventListener('load', updateUI);
window.addEventListener('resize', updateUI);

    const getX = (e) => e.touches ? e.touches[0].clientX : e.clientX;
    const startDrag = (e) => { startX = getX(e); isDragging = true; };
    const endDrag = (e) => {
        if (!isDragging) return;
        const endX = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;
        const distance = startX - endX;
        if (distance > 50) moveSlide(1);
        if (distance < -50) moveSlide(-1);
        isDragging = false;
    };

    // --- This is my collection card ---
    

    function renderCollections() {
    // Map the index to the heading you want displayed ABOVE that card
    const sectionHeadings = {
        0: "Drinks & Snacks",
        6: "Grocery & Kitchen",
        9: "Beauty and Personal Care",
        15: "House Hold Essentials",
        16: "Collaborate Stores"
    };

    collectionGrid.innerHTML = collections.map((c, i) => {
        let cardHtml = '';

        // Check if the current index has a defined heading in our map
        if (sectionHeadings[i]) {
            cardHtml += `<h2 class="grid-section-heading">${sectionHeadings[i]}</h2>`;
        }

        // Use only the first image from the previews array
        const displayImage = c.previews.length > 0 ? c.previews[0] : 'placeholder.jpg';

        cardHtml += `
            <div class="collection-card" data-id="${c.id}" data-name="${c.name}">
                <div class="image-preview-box">
                    <div class="image-preview-card">
                        <img src="${displayImage}" alt="${c.name}" loading="lazy">
                    </div>
                </div>
                <h3>${c.name}</h3>
            </div>
        `;

        return cardHtml;
    }).join('');
}
    function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // returns distance in km
    }   
    

    function startCounters() {
    let startTime = null;
    const duadc = 1500; // Ensure duadc is defined

    function update(currentTime) {
        if (!startTime) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duadc, 1);

        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const current = Math.floor(progress * target);
            counter.innerText = `${current}+`;
        });

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            counters.forEach(counter => {
                counter.innerText = `${counter.getAttribute('data-target')}+`;
            });
        }
    }
    requestAnimationFrame(update);
}

// --- ADD THE INTERSECTION OBSERVER HERE ---
const observerOptions = {
    threshold: 0.1 // Trigger when 50% of the counter section is visible
};

const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounters(); // Start the animation
            observer.unobserve(entry.target); // Stop observing after it runs once
        }
    });
}, observerOptions);

// Select the container of your counters to observe
const statsSection = document.querySelector('.stats-container'); 
if (statsSection) {
    counterObserver.observe(statsSection);
}

    function openCollection(catId, catName) {
    activeCategory = catId;
    const sliderTitle = document.getElementById('slider-title');
    
    if (sliderTitle) {
    // Checks if the category is Omi's Sweets or Omi's Food to append the GST notice
    if (catName === "Omi's Sweets" || catName === "Omi's Food"|| catName === "The Garrison") {
        sliderTitle.innerText = catName + " (Store GST 5% will be added)";
    } else {
        sliderTitle.innerText = catName;
    }
    }

    // Reset scroll position
    productSlider.scrollTop = 0; 

    renderProducts(catId);
    orderSidebar.classList.remove('active');
    productSlider.classList.add('active');
    updateSidebar();
    history.pushState({ page: 'slider' }, document.title, location.href);
}

    function renderProducts(catId) {
    const filtered = products.filter(p => p.cat === catId);
    if (filtered.length === 0) {
        productGrid.innerHTML = `<p class="empty-msg">Empty for now.</p>`;
        pgroupslider.innerHTML = "";
        return;
    }

    const subcatData = [];
    filtered.forEach(p => {
        if (!subcatData.find(s => s.name === p.subcat)) {
            subcatData.push({ name: p.subcat, image: p.image });
        }
    });

    subcatData.sort((a, b) => a.name.localeCompare(b.name));

    pgroupslider.innerHTML = subcatData.map(sub => `
        <div class="subcat-nav-item" data-target="sub-${sub.name.replace(/\s+/g, '')}">
            <img src="${sub.image}" alt="${sub.name}" loading="lazy">
            <span>${sub.name}</span>
        </div>
    `).join('');

    const sortedProducts = [...filtered].sort((a, b) => a.subcat.localeCompare(b.subcat));
    const usedSubcats = new Set();

    productGrid.innerHTML = sortedProducts.map(p => {
        const currentVar = p.variants[p.selectedVariant];
        const cleanSubName = p.subcat.replace(/\s+/g, '');
        let anchorIdAttr = "";
        if (!usedSubcats.has(cleanSubName)) {
            anchorIdAttr = `id="sub-${cleanSubName}"`;
            usedSubcats.add(cleanSubName);
        }

        return `
            <div class="card" ${anchorIdAttr} data-subcat="${cleanSubName}" data-prod-id="${p.id}">
                <div class="img-container">
                    <img src="${p.image}" class="iimg" alt="${p.name}" loading="lazy">
                </div>
                <h4>${p.name}</h4>
                <div class="variant-selector">
                    ${Object.keys(p.variants).map(v => `
                        <button class="variant-btn ${p.selectedVariant === v ? 'active' : ''}" 
                            data-product-id="${p.id}" data-variant="${v}">
                            <span>${v}</span>
                            <span class="unit-text">${p.variants[v].unit}</span>
                        </button>
                    `).join('')}
                </div>
                <p class="price-tag">Rs ${currentVar.price}</p>
                <div class="controls">
                    <button class="add-btn ${currentVar.count > 0 ? 'hidden' : ''}" data-product-id="${p.id}">Add</button>
                    <div class="qty-controls ${currentVar.count > 0 ? '' : 'hidden'}">
                        <button class="qty-btn" data-product-id="${p.id}" data-change="-1">-</button>
                        <span>${currentVar.count}</span>
                        <button class="qty-btn" data-product-id="${p.id}" data-change="1">+</button>
                    </div>
                </div>
            </div>`;
    }).join('');
}

    // --- SCROLL & SYNC ---
    pgroupslider.addEventListener('click', (e) => {
        const item = e.target.closest('.subcat-nav-item');
        if (item) {
            item.classList.add('subcat-active-highlight');
            setTimeout(() => item.classList.remove('subcat-active-highlight'), 1000);

            const targetId = item.getAttribute('data-target');
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerOffset = 85; 
                const elementPosition = targetElement.offsetTop;
                productSlider.scrollTo({
                    top: elementPosition - headerOffset,
                    behavior: "smooth"
                });
            }
        }
    });
    slider.addEventListener('touchstart', startDrag);
    slider.addEventListener('touchend', endDrag);
    slider.addEventListener('mousedown', startDrag);
    slider.addEventListener('mouseup', endDrag);
    
 

    productSlider.addEventListener('scroll', () => {
        const productScrollTotal = productSlider.scrollHeight - productSlider.clientHeight;
        if (productScrollTotal > 0) {
            const scrollPct = productSlider.scrollTop / productScrollTotal;
            const sliderScrollTotal = pgroupslider.scrollHeight - pgroupslider.clientHeight;
            pgroupslider.scrollTop = scrollPct * sliderScrollTotal;
        }

        const sections = productGrid.querySelectorAll('.card[id^="sub-"]');
        let currentSectionId = "";
        sections.forEach(sec => {
            const rect = sec.getBoundingClientRect();
            if (rect.top <= productSlider.getBoundingClientRect().top + 100) {
                currentSectionId = sec.id;
            }
        });

        document.querySelectorAll('.subcat-nav-item').forEach(nav => {
            nav.classList.toggle('active', nav.getAttribute('data-target') === currentSectionId);
        });
    });

    // --- UTILITIES ---
    
    function updateDate() {
        const now = new Date();
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = now.getFullYear();
        if (dateElement) dateElement.textContent = `📅 ${day}/${month}/${year}`;
    }

    function updateCount() {
        const randomPeople = Math.floor(Math.random() * 15) + 8;
        if (countElement) countElement.textContent = randomPeople;
    }

    function updateSidebar() {
    let itemsTotal = 0, totalItems = 0, totalTax = 0; // Added totalTax
    let html = "";

    products.forEach(p => {
        Object.keys(p.variants).forEach(vName => {
            const v = p.variants[vName];
            if (v.count > 0) {
                const lineTotal = v.count * v.price;
                itemsTotal += lineTotal;
                totalItems += v.count;

                // Calculate 5% GST only for Omi's Sweets
                let itemTax = 0;
                // Checks if the category matches Sweets (partneromi) or Food (partneromifood)
                if (p.cat === "partneromi" || p.cat === "partneromif" || p.cat === "garrison") {
                    itemTax = lineTotal * 0.05;
                    totalTax += itemTax;
                }

                html += `
                    <div class="order-item-detail">
                        <img src="${p.image}" alt="item">
                        <div>
                            <strong>${p.name} (${v.unit})</strong><br>
                            Rs ${v.price} ${itemTax > 0 ? `<span style="font-size:0.8rem; color:var(--accent);">(+₹${itemTax.toFixed(2)} GST)</span>` : ''}
                            <div class="sidebar-controls">
                                <button class="side-qty-btn" data-id="${p.id}" data-var="${vName}" data-chg="-1">-</button>
                                <span>${v.count}</span>
                                <button class="side-qty-btn" data-id="${p.id}" data-var="${vName}" data-chg="1">+</button>
                            </div>
                        </div>
                    </div>`;
            }
        });
    });

    // --- 1. BASE DELIVERY LOGIC ---
    // Standard rule: Under 300->50, 300-1000->100, 1000+ -> 200
    let baseDelivery = itemsTotal > 0 ? (itemsTotal < 0 ? 0 : (itemsTotal <= 0 ? 0 : 0)) : 0;

// --- 2. KM BASED CHARGES ---
let kmCharges = 0;

// Logic: Only calculate if items exist AND location is tagged
if (itemsTotal > 0 && locationTagged) {
    // Check if the location is Kharkuli or Bhatta first
    if (firstLocationWord === "kharkuli" || firstLocationWord === "bhatta") {
        kmCharges = 100;
    } else {
        // Standard distance-based logic
        if (currentDistance <= 1) kmCharges = 30;
        else if (currentDistance <= 2) kmCharges = 50; 
        else if (currentDistance <= 3) kmCharges = 80;
        else if (currentDistance <= 4) kmCharges = 90;
        else if (currentDistance <= 5) kmCharges = 100;
        else kmCharges = 120; 
    }
}

// --- 3. NIGHT CHARGES LOGIC (8PM to 7AM) ---
let nightCharges = 0;
const now = new Date();
const hour = now.getHours(); 

if (itemsTotal > 0) {
    if (hour >= 20) { 
        nightCharges = Math.min((hour - 19) * 10, 50);
    } else if (hour < 7) { 
        nightCharges = 50;
    }
}

const totalDelivery = baseDelivery + kmCharges + nightCharges;
const finalGrandTotal = itemsTotal + totalTax + (locationTagged ? totalDelivery : 0);

// --- UPDATE UI ---
document.getElementById('sidebar-content').innerHTML = html || "<p>Cart is empty</p>";
document.getElementById('subtotal-val').innerText = itemsTotal.toFixed(2);

const taxValDisplay = document.getElementById('tax-val');
const taxRow = document.getElementById('tax-row');
if (taxValDisplay) {
    taxValDisplay.innerText = totalTax.toFixed(2);
}

if (taxRow) {
    taxRow.style.display = totalTax > 0 ? "block" : "none";
}

const deliveryDisplay = document.getElementById('delivery-val');
deliveryDisplay.innerText = locationTagged ? totalDelivery : "Tag Location";
deliveryDisplay.style.color = locationTagged ? "" : "#ff9800"; 

document.getElementById('total-price').innerText = Math.round(finalGrandTotal);

// Store breakdown
window.deliveryBreakdown = { base: baseDelivery, km: kmCharges, night: nightCharges };

    // Update Cart Counter & Popup
    const cartCount = document.getElementById('cart-count');
    if (cartCount) cartCount.innerText = totalItems;
    document.body.style.paddingBottom = totalItems > 0 ? "7rem" : "0";

    if(totalItems > 0 && !orderSidebar.classList.contains('active')) {
        cartPopup.classList.remove('hidden');
        document.getElementById('popup-count').innerText = totalItems;
        document.getElementById('popup-images-container').innerHTML = [...new Set(recentAdditions)].slice(0, 5).map(img => `<img src="${img}" alt="recent">`).join('');
    } else { 
        cartPopup.classList.add('hidden'); 
    }
}

    function openAndHighlight(productId, catId) {
        const col = collections.find(c => c.id === catId);
        openCollection(catId, col.name);
        setTimeout(() => {
            const el = document.querySelector(`[data-prod-id="${productId}"]`);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                el.classList.add('highlight-search');
                setTimeout(() => el.classList.remove('highlight-search'), 1000);
            }
        }, 400);
    }

    // --- HANDLERS ---
    collectionGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.collection-card');
        if (card) openCollection(card.dataset.id, card.dataset.name);
    });

    productGrid.addEventListener('click', (e) => {
    const target = e.target;
    if (target.closest('.variant-btn')) {
        const btn = target.closest('.variant-btn');
        const p = products.find(prod => prod.id == btn.dataset.productId);
        p.selectedVariant = btn.dataset.variant;
        renderProducts(activeCategory);
    }

    if (target.classList.contains('add-btn') || target.classList.contains('qty-btn')) {
        const id = target.dataset.productId;
        const amount = parseInt(target.dataset.change || 1);
        const p = products.find(prod => prod.id == id);
        const v = p.variants[p.selectedVariant];
        
        v.count += amount;
        if (v.count < 0) v.count = 0;

        if (amount > 0) {
            // Add image to the start if increasing
            recentAdditions.unshift(p.image);
        } else if (amount < 0) {
            // Remove one instance of this image if decreasing
            const index = recentAdditions.indexOf(p.image);
            if (index > -1) {
                recentAdditions.splice(index, 1);
            }
        }

        // Keep the preview list clean (max 4-5 items)
        if (recentAdditions.length > 5) recentAdditions.pop();

        renderProducts(activeCategory);
        updateSidebar();
    }
});


   orderSidebar.addEventListener('click', (e) => {
    if (e.target.classList.contains('side-qty-btn')) {
        const btn = e.target;
        const p = products.find(prod => prod.id == btn.dataset.id);
        const change = parseInt(btn.dataset.chg);
        
        p.variants[btn.dataset.var].count += change;
        if (p.variants[btn.dataset.var].count < 0) p.variants[btn.dataset.var].count = 0;

        // Sync the recentAdditions images
        if (change < 0) {
            const index = recentAdditions.indexOf(p.image);
            if (index > -1) recentAdditions.splice(index, 1);
        } else {
            recentAdditions.unshift(p.image);
        }

        updateSidebar();
        if(activeCategory === p.cat) renderProducts(p.cat);
    }
});

    const toggleSidebar = () => {
        const opening = !orderSidebar.classList.contains('active');
        productSlider.classList.remove('active');
        orderSidebar.classList.toggle('active');
        if (opening) history.pushState({ page: 'cart' }, document.title, location.href);
        updateSidebar();
    };

    document.getElementById('cart-trigger').addEventListener('click', toggleSidebar);
    document.getElementById('cart-popup').addEventListener('click', toggleSidebar);
    document.getElementById('close-sidebar').addEventListener('click', () => history.back());
    document.getElementById('close-slider').addEventListener('click', () => history.back());

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        clearSearch.classList.toggle('hidden', !query);
        if (!query) { searchSuggestions.style.display = "none"; return; }
        const matches = products.filter(p => p.name.toLowerCase().includes(query)).slice(0, 6);
        if (matches.length > 0) {
            searchSuggestions.innerHTML = matches.map(p => `
                <div class="suggestion-item" data-id="${p.id}" data-cat="${p.cat}" data-name="${p.name}">
                    <img src="${p.image}" alt="suggest">
                    <span>${p.name}</span>
                </div>
            `).join('');
            searchSuggestions.style.display = "block";
        } else { searchSuggestions.style.display = "none"; }
    });
    checkbox.addEventListener('change', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light'); // Save preference
    showThemePopup(isDark ? "☀️ Light Mode" : "🌙 Dark Mode");
    });
    // --- CLICK HANDLER FOR SEARCH SUGGESTIONS ---
    searchSuggestions.addEventListener('click', (e) => {
        const item = e.target.closest('.suggestion-item');
        if (item) {
            const productId = item.dataset.id;
            const catId = item.dataset.cat;
            
            // 1. Execute your existing open and highlight logic
            openAndHighlight(productId, catId);
            
            // 2. Clear the search and hide suggestions
            searchInput.value = "";
            searchSuggestions.style.display = "none";
            clearSearch.classList.add('hidden');
        }
    });
    clearSearch.addEventListener('click', () => {
    // 1. Empty the input field
    searchInput.value = "";
    
    // 2. Hide the suggestions box
    searchSuggestions.style.display = "none";
    
    // 3. Hide the clear button itself
    clearSearch.classList.add('hidden');
    
    // 4. Return focus to the input (optional but better UX)
    searchInput.focus();
});

    // Variable to store the specific area name for pricing
let firstLocationWord = ""; 

document.getElementById('location-btn').addEventListener('click', async () => {
    const display = document.getElementById('location-display');
    
    if (navigator.geolocation) {
        let seconds = 0;
        display.innerText = `Locating... (0s)`;

        // Start the timer
        const timer = setInterval(() => {
            seconds++;
            display.innerText = `Locating... (${seconds}s)`;
        }, 1000);

        navigator.geolocation.getCurrentPosition(async (pos) => {
            // Stop the timer immediately upon success
            clearInterval(timer); 

            userCoords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
            
            currentDistance = calculateDistance(
                SHOP_COORDS.lat, SHOP_COORDS.lon, 
                userCoords.lat, userCoords.lon
            );

            locationTagged = true;

            try {
                const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`);
                const data = await res.json();
                
                const fullAddress = data.display_name || "";
                custAddressInput.value = fullAddress;

                // Extract the first word (e.g., "Kharkuli") and clean it
                if (fullAddress) {
                    firstLocationWord = fullAddress.split(/[ ,]+/)[0].toLowerCase();
                }

                updateSidebar();
                display.innerText = `✅ ${currentDistance.toFixed(1)} km from Wink It`;
            } catch (e) { 
                custAddressInput.value = `Lat: ${userCoords.lat}, Lon: ${userCoords.lon}`;
                display.innerText = `✅ Tagged (${currentDistance.toFixed(1)} km)`; 
                updateSidebar(); // Ensure sidebar updates even on fetch error
            }
        }, () => { 
            // Stop the timer if there is an error
            clearInterval(timer);
            display.innerText = "ℹ️ Please turn on Location/GPS and Try again"; 
        }, {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        });
    }
});
    function showThemePopup(text) {
    let popup = document.getElementById('theme-toast');
    if (!popup) {
        popup = document.createElement('div');
        popup.id = 'theme-toast';
        popup.className = 'theme-popup';
        document.body.appendChild(popup);
    }
    
    popup.innerText = text;
    popup.classList.add('show');
    
    // Remove after 2 seconds
    setTimeout(() => {
        popup.classList.remove('show');
    }, 2000);
}

// --- UPDATED THEME TOGGLE LOGIC ---
checkbox.addEventListener('change', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light'); // Save preference
    showThemePopup(isDark ? "☀️ Light Mode" : "🌙 Dark Mode");
});

whatsappBtn.addEventListener('click', () => {
    const name = custNameInput.value;
    const address = custAddressInput.value;
    const subtotal = document.getElementById('subtotal-val').innerText;
    const delivery = document.getElementById('delivery-val').innerText;
    const total = document.getElementById('total-price').innerText;
    
    
    if (total == "0" || total == "") { alert("Cart is empty!"); return; }
    if (!name || !address) { alert("Please enter both Name and Address."); return; }
    
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB'); 
    const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

    // FIX 1: Cleaned up the Google Maps link syntax
    const locationLink = userCoords ? `https://www.google.com/maps?q=${userCoords.lat},${userCoords.lon}` : `(Location not tagged)`;
    const divider = "--------------------------\n"; // Use actual newline here, encode later
    
    let msg = `🛍️ *NEW ORDER - WINK IT*\n`;
    msg += divider;
    msg += `📅 Date: ${dateStr} | ${timeStr}\n`;
    msg += `👤 Name: ${name}\n📍 Address: ${address}\n🗺️ Location: ${locationLink}\n\n`;
    msg += `🛒 *ITEMS:*\n`;
    
    let itemIndex = 1;
    let totalGst = 0; 

    // 1. Define the mapping of IDs to friendly names
const categoryNames = {
    "partneromi": "Omi's Sweets",
    "partneromifood": "Omi's Food",
    "omipartnerf": "Omi's Food", // Assuming these are similar
    "partneromif": "Omi's Sweets",
    "garrison": "The Garrison"
};

products.forEach(p => {
    // 2. Get the display name based on p.cat, or use a default
    const collectionName = categoryNames[p.cat] || "Store";

    Object.keys(p.variants).forEach(vName => {
        const v = p.variants[vName];
        if (v && v.count > 0) {
            const linePrice = v.price * v.count;
            let gstNote = "";

            // 3. Check if this category exists in our mapping for GST calculation
            if (categoryNames.hasOwnProperty(p.cat)) {
                const itemGst = linePrice * 0.05;
                totalGst += itemGst;
                
                // Uses the mapped name (e.g., "Omi's Sweets") for the GST note
                gstNote = ` (${collectionName} GST 5%: ₹${itemGst.toFixed(2)})`;
            }

            // 4. Prepend the mapped Collection Name to the start of the item line
            msg += `${itemIndex}. ${p.name} (${v.unit}) x${v.count} - ₹${linePrice}${gstNote}\n`;
            itemIndex++; 
        }
    });
});

    msg += divider;
    msg += `Subtotal: ₹${subtotal}\n`;
    
    if (totalGst > 0) {
        msg += `GST Total(5%): ₹${totalGst.toFixed(2)}\n`;
    }
    
    msg += `Delivery: ₹${delivery}\n`;
    msg += `*TOTAL AMOUNT: ₹${total}*\n`; 
    msg += divider;
    msg += `Cash on Delivery, our delivery partner will call you shortly.`;
    
    // FIX 3: encodeURIComponent is mandatory to prevent the structure from breaking
    const encodedMsg = encodeURIComponent(msg);
    window.location.href = `https://api.whatsapp.com/send?phone=917983427187&text=${encodedMsg}`;
});
    
    /** * Infinite Review Slider Module
 */
(function() {
    const container = document.getElementById('slider-container');
    const inner = document.getElementById('review-inner');

    // Safety check: Exit if the slider HTML isn't on this specific page
    if (!container || !inner) return;
/*☆*/
    const referenceDate = new Date("2026-02-19");
    const reviews = [
        { name: "-Mahi Chauhan-", img: "r2.jpg", stars: "★★★★★(5/5)", text: "Our location was far from the main town, and some wellness products were needed urgently...", from: "Hatipaon, Mussoorie", date: "2026-08-20" },
        { name: "-Rohit Bisht-", img: "r5.jpeg", stars: "★★★★★(5/5)", text: "Fast Delivery", from: "Manjakot", date: "2026-02-26" },
        { name: "-Arun K-", img: "r1.jpg", stars: "★★★★☆(4/5)", text: "Great Service! Mere parents ko urgent Meds. deni thi, they delivered to their door step.", from: "Mallingar, Landour", date: "2026-02-20" },
        { name: "-Mukul Thapli-", img: "r3.jpg", stars: "★★★★★(5/5)", text: "Late night delivery!.", from: "Nag Mandir, Mussoorie", date: "2026-02-23" },
        { name: "-Omkar-", img: "r4.jpg", stars: "★★★★☆(4/5)", text: "Kisi dost ne recomend kiya tha, wakey kafi achhi service h...", from: "Barlowganj, Mussoorie", date: "2026-02-25" }
        
    ];
    const reviewContainer = document.querySelector('.rbox');
const reviewWrap = document.querySelector('.rwrap');

reviewContainer.addEventListener('mousedown', () => {
    reviewWrap.style.animationPlayState = 'paused';
});

    function timeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date(); // Use actual current time
    
    // Calculate differences in calendar units
    const years = now.getFullYear() - date.getFullYear();
    const months = (now.getFullYear() - date.getFullYear()) * 12 + (now.getMonth() - date.getMonth());
    
    // Total difference in milliseconds for smaller units
    const diffInMs = now - date;
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    // Logic for returning the string
    if (years >= 1 && months >= 12) {
        return years + (years === 1 ? " Year Ago" : " Years Ago");
    }
    if (months >= 1) {
        return months + (months === 1 ? " Month Ago" : " Months Ago");
    }
    if (diffInDays >= 7) {
        const weeks = Math.floor(diffInDays / 7);
        return weeks + (weeks === 1 ? " Week Ago" : " Weeks Ago");
    }
    if (diffInDays >= 1) {
        return diffInDays + (diffInDays === 1 ? " Day Ago" : " Days Ago");
    }
    
    return "Today";
}

    function initSlider() {
        const content = reviews.map(rev => `
            <div class="rcard">
                <img src="${rev.img}" alt="${rev.name}">
                <h1>${rev.name}</h1>
                <div class="stars-container">
                    ${rev.stars.split('(')[0]} 
                    <p>(${rev.stars.split('(')[1]}</p>
                </div>
                <p class="review-text">${rev.text}</p>
                <p class="from-text">${rev.from}</p>
                <h6 class="time-ago">${timeAgo(rev.date)}</h6>
            </div>
        `).join('');
        
        inner.innerHTML = content; 
    }

    let speed = 1; 
    let isPaused = false;
    let resumeTimer;

    function loop() {
        if (!isPaused) {
            container.scrollLeft += speed;
            const maxScroll = inner.scrollWidth / 3;
            if (container.scrollLeft >= maxScroll * 2) {
                container.scrollLeft -= maxScroll;
            } else if (container.scrollLeft <= 0) {
                container.scrollLeft += maxScroll;
            }
        }
        requestAnimationFrame(loop);
    }

    // Event Listeners
    container.addEventListener('mousedown', () => isPaused = true);
    window.addEventListener('mouseup', () => isPaused = false);
    container.addEventListener('touchstart', () => {
        isPaused = true;
        clearTimeout(resumeTimer);
    }, {passive: true});

    container.addEventListener('touchend', () => {
        resumeTimer = setTimeout(() => { isPaused = false; }, 4000);
    }, {passive: true});

    // Fire it up
    initSlider();
    })();

    checkbox.addEventListener('change', () => {
  document.body.classList.toggle('dark-mode');
    });

    // --- STARTUP ---// --- STARTUP ---
    const savedTheme = localStorage.getItem('theme') || (currentTheme === 'dark' ? 'dark' : 'light');

    if (savedTheme === 'dark' && checkbox) {
        body.classList.add('dark-mode');
        checkbox.checked = true;
    }

    // Show the popup on first load
    setTimeout(() => {
        const currentModeText = document.body.classList.contains('dark-mode') ? "🌙 Dark Mode" : "☀️ Light Mode";
        showThemePopup(currentModeText);
    }, 500);
    updateCount();
    updateDate();
    setInterval(updateCount, 60000);
     window.addEventListener('resize', updateUI);
    updateUI();
    
    // Sort and Render
    products.sort((a, b) => a.name.localeCompare(b.name));
    renderCollections(); // This is the crucial call!

    // Corrected theme logic
    if (currentTheme === 'dark' && checkbox) {
    body.classList.add('dark-mode');
    checkbox.checked = true; // ✅ FIXED
}

});
