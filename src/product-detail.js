const products = [
    {
        id: 'gingembre-moulu',
        name: 'Gingembre Moulu',
        category: 'Épice pure',
        price: '5.00',
        unit: '100g',
        image: 'gingembre-moulu.jpg',
        badge: 'Bio',
        badgeColor: 'green',
        description: 'Notre gingembre moulu est obtenu à partir de racines de gingembre fraîches, soigneusement sélectionnées, séchées et broyées. Il offre un arôme puissant, citronné et légèrement piquant qui réveillera vos papilles. Idéal pour vos plats asiatiques, vos pâtisseries ou vos infusions.',
        benefits: [
            '100% Naturel et sans additifs',
            'Riche en antioxydants',
            'Emballage refermable pour une fraîcheur optimale'
        ]
    },
    {
        id: 'curcuma',
        name: 'Curcuma',
        category: 'Épice pure',
        price: '4.50',
        unit: '100g',
        image: 'Epice-Curcuma.jpg',
        badge: null,
        description: 'Le curcuma est une épice dorée aux propriétés anti-inflammatoires reconnues. Notre curcuma est cultivé sans pesticides et séché naturellement pour préserver toutes ses qualités nutritionnelles et gustatives.',
        benefits: [
            'Puissant anti-inflammatoire naturel',
            'Colore et parfume subtilement vos plats',
            'Origine garantie'
        ]
    },
    {
        id: 'ananas-seche',
        name: 'Ananas Séché',
        category: 'Fruit séché',
        price: '6.00',
        unit: '150g',
        image: 'ananas-sec.jpg',
        badge: 'Snack',
        badgeColor: 'orange',
        description: 'Nos tranches d\'ananas séché sont une véritable explosion de saveurs tropicales. Sans sucre ajouté, elles conservent le goût sucré et acidulé du fruit frais. Un encas sain et énergisant.',
        benefits: [
            'Sans sucre ajouté',
            'Riche en fibres et vitamines',
            'Séchage doux à basse température'
        ]
    },
    {
        id: 'papaye-sechee',
        name: 'Papaye Séchée',
        category: 'Fruit séché',
        price: '5.50',
        unit: '150g',
        image: 'papaye-sec.jpg',
        badge: null,
        description: 'La papaye séchée est une gourmandise exotique à la texture tendre et au goût délicat. Parfaite pour combler une petite faim ou pour agrémenter vos mueslis et yaourts.',
        benefits: [
            'Riche en vitamine C',
            'Favorise la digestion',
            'Texture moelleuse'
        ]
    },
    {
        id: 'ail-semoule',
        name: 'Ail Semoule',
        category: 'Condiment',
        price: '3.50',
        unit: '80g',
        image: 'ail-semoule-.jpg',
        badge: null,
        description: 'L\'ail semoule est un indispensable de la cuisine. Pratique et facile à doser, il apporte une saveur aillée intense à vos sauces, marinades et poêlées de légumes.',
        benefits: [
            'Facile à utiliser',
            'Longue conservation',
            'Goût intense'
        ]
    },
    {
        id: 'prune-sechee',
        name: 'Prune Séchée',
        category: 'Fruit séché',
        price: '4.00',
        unit: '120g',
        image: 'prune-sec.JPG',
        badge: null,
        description: 'Nos prunes séchées sont charnues et savoureuses. Elles sont idéales pour les sportifs grâce à leur apport énergétique rapide, ou simplement pour le plaisir.',
        benefits: [
            'Source d\'énergie naturelle',
            'Riche en minéraux',
            'Sans conservateurs'
        ]
    },
    {
        id: 'banane-douce',
        name: 'Banane Douce',
        category: 'Fruit séché',
        price: '3.80',
        unit: '100g',
        image: 'banane-douce.jpg',
        badge: null,
        description: 'Des bananes douces séchées à maturité pour un goût de bonbon naturel. Une texture fondante qui ravira les petits et les grands.',
        benefits: [
            'Goût naturellement sucré',
            'Riche en potassium',
            'Encas idéal pour les enfants'
        ]
    },
    {
        id: 'oignon-sec',
        name: 'Oignon Sec',
        category: 'Condiment',
        price: '3.00',
        unit: '90g',
        image: 'oignon-sec.jpg',
        badge: null,
        description: 'L\'oignon sec émincé est parfait pour donner du goût à vos plats sans la corvée d\'épluchage. Il se réhydrate dans vos sauces et mijotés.',
        benefits: [
            'Gain de temps en cuisine',
            'Saveur authentique',
            '100% oignon'
        ]
    },
    {
        id: 'avocat',
        name: 'Avocat',
        category: 'Fruit Frais',
        price: '2.50',
        unit: 'Pièce',
        image: 'Avocat.jpg',
        badge: 'Frais',
        badgeColor: 'green',
        description: 'Nos avocats sont cueillis à point pour vous garantir une chair crémeuse et savoureuse. Riches en bons gras, ils sont excellents pour la santé.',
        benefits: [
            'Chair crémeuse',
            'Riche en oméga-3',
            'Cultivé localement'
        ]
    },
    {
        id: 'ail-poudre',
        name: 'Ail Poudre',
        category: 'Condiment',
        price: '3.20',
        unit: '80g',
        image: 'ail-poudre.jpg',
        badge: null,
        description: 'L\'ail en poudre est très fin et se dissout instantanément dans vos préparations. Idéal pour assaisonner vos vinaigrettes et soupes.',
        benefits: [
            'Dissolution rapide',
            'Saveur concentrée',
            'Sans sel ajouté'
        ]
    },
    {
        id: 'huile-avocat',
        name: 'Huile d\'Avocat',
        category: 'Huile Naturelle',
        price: '8.50',
        unit: '250ml',
        image: 'huile-d-avocat-a-traiter.jpg',
        badge: 'Cosmétique',
        badgeColor: 'green',
        description: 'Une huile d\'avocat vierge, extraite à froid. Elle peut être utilisée en cuisine pour ses bienfaits nutritionnels ou en cosmétique pour nourrir la peau et les cheveux.',
        benefits: [
            'Extraction à froid',
            'Usage alimentaire et cosmétique',
            'Riche en vitamine E'
        ]
    },
    {
        id: 'bananes-sechees-bio',
        name: 'Bananes Séchées Bio',
        category: 'Fruit séché',
        price: '4.20',
        unit: '120g',
        image: 'bananes-sechees-bio-fournisseur-fruits-secs-bio.jpg',
        badge: 'Bio',
        badgeColor: 'green',
        description: 'Certifiées Bio, ces bananes séchées respectent les normes les plus strictes de l\'agriculture biologique. Un goût pur et authentique.',
        benefits: [
            'Certifié Agriculture Biologique',
            'Sans résidus de pesticides',
            'Emballage éco-responsable'
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');

    if (!productId) {
        console.log('No product ID found in URL');
        return;
    }

    const product = products.find(p => p.id === productId);

    if (product) {
        document.title = `${product.name} - MaFood`;

        // Breadcrumb
        const breadcrumbName = document.getElementById('breadcrumb-name');
        if (breadcrumbName) breadcrumbName.textContent = product.name;

        // Image
        const productImage = document.getElementById('product-image');
        if (productImage) {
            productImage.src = product.image;
            productImage.alt = product.name;
        }

        // Badge
        const badgeContainer = document.getElementById('badge-container');
        if (badgeContainer) {
            if (product.badge) {
                badgeContainer.innerHTML = `<span class="bg-${product.badgeColor === 'orange' ? 'orange-100 text-orange-800' : 'green-100 text-green-800'} text-sm font-bold px-3 py-1 rounded-full">${product.badge}</span>`;
            } else {
                badgeContainer.innerHTML = '';
            }
        }

        // Info
        const productName = document.getElementById('product-name');
        if (productName) productName.textContent = product.name;

        const productPrice = document.getElementById('product-price');
        if (productPrice) productPrice.innerHTML = `${product.price} € <span class="text-sm text-gray-400 font-normal">/ ${product.unit}</span>`;

        const productDescription = document.getElementById('product-description');
        if (productDescription) productDescription.textContent = product.description;

        // Benefits
        const benefitsContainer = document.getElementById('benefits-container');
        if (benefitsContainer) {
            benefitsContainer.innerHTML = product.benefits.map(benefit => `
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <span class="text-gray-700">${benefit}</span>
                </div>
            `).join('');
        }
    } else {
        console.log('Product not found for ID:', productId);
        document.getElementById('product-name').textContent = 'Produit non trouvé';
    }
});
