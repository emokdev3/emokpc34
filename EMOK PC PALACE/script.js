// WhatsApp Configuration
// WhatsApp number format: countrycode + number without + sign
// UAE number format: 0501950980 -> 971501950980 (971 country code + number without leading 0)
const WHATSAPP_NUMBER = '971501950980'; // 0501950980 converted to international format

// WhatsApp Group Link
const WHATSAPP_GROUP_LINK = 'https://chat.whatsapp.com/BlVShZgfm2pBbHq5PgshKE';

// Product Database with Detailed Descriptions
const products = {
    'gaming-laptop': {
        name: 'HP Folio 1020 G1',
        price: '₵3,050',
        shortDescription: 'Ultra slim laptop with Core m 5th generation processor',
        fullDescription: 'The HP Folio 1020 G1 is the perfect blend of portability and performance. This ultra-slim laptop features a powerful Core m 5th generation processor, making it ideal for professionals, students, and anyone who values both style and functionality. With its compact 12.5-inch display and premium build quality, it\'s designed for those on the go.',
        icon: 'fas fa-laptop',
        image: 'images/corem.jpg',
        type: 'in-stock',
        features: [
            'Intel Core m 5th Generation Processor for efficient performance',
            '8GB RAM for smooth multitasking and productivity',
            '256GB SSD for fast boot times and ample storage',
            '12.5" FHD 1080p Display for crisp, clear visuals',
            'Backlit Keyboard for comfortable typing in any lighting',
            'Fingerprint Scanner for secure and quick login',
            'Ultra-slim design for maximum portability',
            'Lightweight construction perfect for travel',
            'Premium build quality with durable materials'
        ],
        deliveryInfo: 'Available for immediate pickup at our store. Same-day delivery available for orders placed before 2 PM.'
    },
    'business-ultrabook': {
        name: 'HP ProBook x360 11 G3',
        price: '₵2,750',
        shortDescription: 'Convertible touchscreen laptop with Intel Quadcore Silver 7th generation',
        fullDescription: 'The HP ProBook x360 11 G3 is a versatile convertible laptop that adapts to your workflow. With its 360-degree hinge, you can use it as a laptop, tablet, tent, or stand mode. The touchscreen display and powerful Intel Quadcore Silver 7th generation processor make it perfect for students, professionals, and creative work.',
        icon: 'fas fa-laptop',
        image: 'images/probook.jpg',
        type: 'in-stock',
        features: [
            'Intel Quadcore Silver 7th Generation Processor for reliable performance',
            '8GB DDR4 RAM for smooth multitasking',
            '128GB SSD for fast boot times and responsive storage',
            '12" FHD 1080p Touchscreen Display for intuitive interaction',
            '360-degree Convertible Design - use as laptop, tablet, tent, or stand',
            'Intel UHD Graphics for smooth visuals and multimedia',
            'Comprehensive connectivity: Type-C, HDMI, 2x USB ports',
            'Built-in Bluetooth for wireless accessories',
            'Versatile 2-in-1 design for maximum flexibility',
            'Perfect for presentations, note-taking, and creative work'
        ],
        deliveryInfo: 'In-stock and ready for pickup. Express delivery available within 24 hours.'
    },
    'flagship-smartphone': {
        name: 'HP EliteBook 745 G6',
        price: '₵4,550',
        shortDescription: 'Professional laptop with Ryzen 5 Pro 8th generation and AMD Radeon Vega graphics',
        fullDescription: 'The HP EliteBook 745 G6 is a powerful professional laptop designed for demanding business users. With its Ryzen 5 Pro 8th generation processor and dedicated AMD Radeon Vega graphics with 2GB DDR5 memory, this laptop delivers exceptional performance for productivity, creativity, and multimedia tasks. The strong battery ensures all-day productivity.',
        icon: 'fas fa-laptop',
        image: 'images/5pro.jpg',
        type: 'in-stock',
        features: [
            'AMD Ryzen 5 Pro 8th Generation Processor for powerful performance',
            '8GB DDR4 RAM for smooth multitasking and productivity',
            '256GB SSD for fast boot times and responsive storage',
            '14" Full HD 1080p Display for crisp, clear visuals',
            'AMD Radeon Vega Graphics with 2GB dedicated DDR5 memory',
            'Fingerprint Scanner for secure and convenient login',
            'Backlit Keyboard for comfortable typing in any lighting',
            'Strong battery life for extended productivity',
            'Professional build quality with durable design',
            'Perfect for business professionals and power users'
        ],
        deliveryInfo: 'Available now! Pick up today or get same-day delivery in select areas.'
    },
    'budget-smartphone': {
        name: 'HP EliteBook 840 G6',
        price: '₵4,250',
        shortDescription: 'High-performance laptop with Intel Core i7 8th generation and turbo boost technology',
        fullDescription: 'The HP EliteBook 840 G6 is a premium business laptop that delivers exceptional performance. Powered by Intel Core i7 8th generation processor with base speed of 2.1GHz and turbo boost up to 4.6GHz, this laptop handles demanding tasks with ease. Perfect for professionals who need power, reliability, and portability.',
        icon: 'fas fa-laptop',
        image: 'images/g6.jpg',
        type: 'in-stock',
        features: [
            'Intel Core i7 8th Generation Processor for exceptional performance',
            '2.1GHz base speed with Turbo Boost up to 4.6GHz for power when needed',
            '8GB DDR4 RAM for smooth multitasking and productivity',
            '256GB SSD for fast boot times and responsive storage',
            '14" Full HD 1080p Display for crisp, clear visuals',
            'Type-C Port for modern connectivity and fast data transfer',
            'Built-in Webcam for video calls and conferences',
            'Professional build quality with durable design',
            'Perfect for business professionals and power users',
            'EliteBook reliability and enterprise-grade features'
        ],
        deliveryInfo: 'In-stock and ready to ship. Free shipping on all orders!'
    },
    'wireless-headphones': {
        name: 'Wireless Headphones',
        price: '$149.99',
        shortDescription: 'Premium sound quality with noise cancellation',
        fullDescription: 'Immerse yourself in crystal-clear audio with our premium Wireless Headphones. Featuring active noise cancellation, exceptional battery life, and comfort that lets you listen all day.',
        icon: 'fas fa-headphones',
        type: 'pre-order',
        features: [
            'Active Noise Cancellation (ANC) technology',
            '40mm dynamic drivers for rich, detailed sound',
            '30-hour battery life with quick charge (5 min = 3 hours)',
            'Bluetooth 5.3 with multipoint connectivity',
            'Comfortable over-ear design with memory foam pads',
            'Built-in microphone for clear calls',
            'Touch controls for easy operation',
            'Foldable design for easy storage',
            'Carrying case included',
            'Compatible with all Bluetooth devices'
        ],
        deliveryInfo: 'Pre-order now and receive in 5 business days. Free delivery to your door!'
    },
    'mechanical-keyboard': {
        name: 'Mechanical Keyboard',
        price: '$99.99',
        shortDescription: 'RGB backlit with tactile switches',
        fullDescription: 'Elevate your typing and gaming experience with our Mechanical Keyboard. Featuring customizable RGB lighting, premium switches, and a design built for performance and comfort.',
        icon: 'fas fa-keyboard',
        type: 'pre-order',
        features: [
            'Cherry MX Blue equivalent switches (tactile and clicky)',
            'Full RGB backlighting with customizable effects',
            '104-key full-size layout with numeric keypad',
            'Durable aluminum frame construction',
            'Detachable USB-C cable for easy transport',
            'N-key rollover for accurate gaming inputs',
            'Ergonomic design reduces wrist strain',
            'Customizable macro keys',
            'Windows/Mac/Linux compatible',
            '2-year warranty included'
        ],
        deliveryInfo: 'Pre-order available! Delivery in 5 business days, delivered straight to your door.'
    },
    'gaming-mouse': {
        name: 'Gaming Mouse',
        price: '$79.99',
        shortDescription: 'High DPI sensor for precision gaming',
        fullDescription: 'Take your gaming to the next level with our precision-engineered Gaming Mouse. Designed for competitive players who demand accuracy, speed, and reliability in every click.',
        icon: 'fas fa-mouse',
        type: 'pre-order',
        features: [
            'PixArt PMW3360 sensor up to 12,000 DPI',
            '7 programmable buttons for custom macros',
            'Adjustable weight system (5 weights included)',
            'RGB lighting with multiple effect modes',
            '1ms response time for ultra-low latency',
            'Ergonomic right-handed design',
            'Premium PTFE feet for smooth gliding',
            'Durable Omron switches (20 million clicks)',
            'On-board memory for profile storage',
            'Compatible with Windows, Mac, and Linux'
        ],
        deliveryInfo: 'Pre-order now! Expected delivery in 5 business days with free shipping.'
    },
    'usb-c-hub': {
        name: 'USB-C Hub',
        price: '$49.99',
        shortDescription: 'Multi-port adapter for all your devices',
        fullDescription: 'Expand your device\'s capabilities with our versatile USB-C Hub. Connect multiple peripherals, displays, and storage devices through a single, sleek adapter perfect for modern laptops and tablets.',
        icon: 'fas fa-tablet-alt',
        type: 'pre-order',
        features: [
            '4K HDMI output at 60Hz for crystal-clear displays',
            '3x USB 3.0 ports for fast data transfer (5Gbps)',
            'SD and MicroSD card readers',
            'USB-C Power Delivery passthrough (up to 100W)',
            'Ethernet port for wired internet connection',
            'Compact, portable aluminum design',
            'Plug-and-play, no drivers required',
            'Compatible with MacBook, iPad Pro, Windows laptops',
            'Supports USB-C Power Delivery',
            'LED indicator for connection status'
        ],
        deliveryInfo: 'Pre-order and receive in 5 business days. Free doorstep delivery included!'
    },
    'laptop-stand': {
        name: 'Laptop Stand',
        price: '$39.99',
        shortDescription: 'Ergonomic aluminum stand for better posture',
        fullDescription: 'Improve your workspace ergonomics with our premium Laptop Stand. Made from high-grade aluminum, it elevates your laptop to the perfect height, promoting better posture and improved airflow.',
        icon: 'fas fa-laptop-code',
        type: 'pre-order',
        features: [
            'Aerospace-grade aluminum construction',
            'Height adjustable with 6 angle positions',
            'Compatible with laptops 10" to 17"',
            'Ventilated design for better cooling',
            'Non-slip rubber pads protect your laptop',
            'Foldable design for easy storage',
            'Supports up to 44lbs (20kg)',
            'Ergonomic design reduces neck strain',
            'Portable and lightweight (1.2lbs)',
            'Stylish finish matches any workspace'
        ],
        deliveryInfo: 'Pre-order available! Get it delivered to your door in just 5 business days.'
    },
    'fast-charger': {
        name: 'Fast Charger',
        price: '$34.99',
        shortDescription: '65W PD charger for rapid device charging',
        fullDescription: 'Charge your devices faster and smarter with our Fast Charger. This compact power adapter delivers impressive charging speeds while remaining portable enough for travel.',
        icon: 'fas fa-bolt',
        type: 'pre-order',
        features: [
            '65W Power Delivery (PD) for fast charging',
            'USB-C port with Power Delivery 3.0',
            'Quick Charge 3.0 compatible USB-A port',
            'Charges laptops, phones, tablets simultaneously',
            'GaN technology for smaller, cooler operation',
            'Foldable plug for easy travel',
            'Universal voltage support (100-240V)',
            'Safety certifications (UL, CE, FCC)',
            'Compact design (smaller than standard chargers)',
            'Compatible with MacBook, iPhone, iPad, Android devices'
        ],
        deliveryInfo: 'Pre-order now! Delivery in 5 business days, shipped directly to your address.'
    }
};

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
});

// Join WhatsApp Group
function joinWhatsAppGroup() {
    // If you have a WhatsApp group link, use it
    if (WHATSAPP_GROUP_LINK && WHATSAPP_GROUP_LINK !== 'https://chat.whatsapp.com/YOUR_GROUP_LINK') {
        window.open(WHATSAPP_GROUP_LINK, '_blank');
    } else {
        // Otherwise, open a direct chat with your WhatsApp number
        const message = encodeURIComponent('Hi! I want to join the VIP Tech Community and get daily deals!');
        const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
        window.open(whatsappURL, '_blank');
    }
}

// Inquire about a Product
function inquireProduct(productName) {
    const message = encodeURIComponent(`Hi! I'm interested in the ${productName}. Is it still available?`);
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappURL, '_blank');
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll animation to product cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all product cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.product-card, .pre-order-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Add hover effect enhancement
document.querySelectorAll('.product-card, .pre-order-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Product Detail Modal Functions
function showProductDetails(productId) {
    const product = products[productId];
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }

    const modal = document.getElementById('productModal');
    const modalContent = {
        image: document.getElementById('modalProductImg'),
        badge: document.getElementById('modalBadge'),
        countdown: document.getElementById('modalCountdown'),
        name: document.getElementById('modalProductName'),
        price: document.getElementById('modalPrice'),
        description: document.getElementById('modalDescription'),
        features: document.getElementById('modalFeatures'),
        deliveryInfo: document.getElementById('modalDeliveryInfo'),
        chatBtn: document.getElementById('modalChatBtn'),
        buttonText: document.getElementById('modalButtonText')
    };

    // Set product image
    if (product.image) {
        modalContent.image.src = product.image;
        modalContent.image.alt = product.name;
        modalContent.image.style.display = 'block';
    } else {
        // Fallback to icon if no image
        modalContent.image.style.display = 'none';
    }

    // Set badge
    modalContent.badge.textContent = product.type === 'in-stock' 
        ? 'In-Shop / Ready for Pickup' 
        : 'Pre-order: 5-Day Delivery';
    modalContent.badge.className = 'modal-badge ' + product.type;

    // Set countdown (only for pre-orders)
    if (product.type === 'pre-order') {
        modalContent.countdown.style.display = 'flex';
        modalContent.countdown.innerHTML = '<i class="fas fa-clock"></i><span>5 Days</span>';
    } else {
        modalContent.countdown.style.display = 'none';
    }

    // Set product name
    modalContent.name.textContent = product.name;

    // Set price
    modalContent.price.textContent = product.price;

    // Set description
    modalContent.description.textContent = product.fullDescription;

    // Set features
    modalContent.features.innerHTML = '<h3>Key Features</h3><ul>' + 
        product.features.map(feature => `<li>${feature}</li>`).join('') + 
        '</ul>';

    // Set delivery info
    const deliveryIcon = product.type === 'in-stock' ? 'fas fa-store' : 'fas fa-truck';
    const deliveryClass = product.type === 'in-stock' ? 'in-stock' : 'pre-order';
    modalContent.deliveryInfo.className = 'modal-delivery-info ' + deliveryClass;
    modalContent.deliveryInfo.innerHTML = `<i class="${deliveryIcon}"></i><span>${product.deliveryInfo}</span>`;

    // Set button text and action
    if (product.type === 'pre-order') {
        modalContent.buttonText.textContent = 'Claim This Item';
        modalContent.chatBtn.className = 'modal-chat-btn pre-order';
    } else {
        modalContent.buttonText.textContent = 'Chat to Buy';
        modalContent.chatBtn.className = 'modal-chat-btn';
    }

    // Set button click handler
    modalContent.chatBtn.onclick = function() {
        inquireProduct(product.name);
    };

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling

    // Close modal handlers
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    };

    // Close button
    document.querySelector('.modal-close').onclick = closeModal;

    // Close on background click
    modal.onclick = function(e) {
        if (e.target === modal) {
            closeModal();
        }
    };

    // Close on ESC key
    const escapeHandler = (e) => {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escapeHandler);
        }
    };
    document.addEventListener('keydown', escapeHandler);
}
