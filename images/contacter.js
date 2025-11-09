
// filter_price_distance_script.js

document.addEventListener('DOMContentLoaded', function() {
    // --- Récupération des éléments du DOM ---
    const allRooms = Array.from(document.querySelectorAll('.room')); // Toutes les chambres
    const allRoomsContainer = document.querySelector('.list_room'); // Le conteneur où les chambres sont affichées
    const resultsNotFoundMessage = document.getElementById('resultats_optrouver'); // Message "Aucune chambre trouvée"

    // Inputs de filtrage (IMPORTANT: Ces IDs DOIVENT correspondre à votre HTML)
    const maxPriceInput = document.getElementById('prix_max_input');
    const maxDistanceInput = document.getElementById('distance_max_input');
    const typeRadios = document.querySelectorAll('input[name="choix"]'); // Radios pour le type

    // Selects de tri
    const sortByPriceSelect = document.getElementById('order_prix_select');
    const sortByDistanceSelect = document.getElementById('order_distance_select');

    // Boutons
    const filterButton = document.getElementById('filterButton');
    const resetButton = document.getElementById('resetButton');

    // --- Fonction Principale de Filtrage et Tri ---
    function applyFiltersAndSort() {
        console.log("Fonction applyFiltersAndSort appelée."); // Pour le débogage
        
        // 1. Récupérer les valeurs des filtres
        // parseInt() convertit la chaîne en nombre. || Infinity gère les cas où l'input est vide (pas de limite).
        const filterMaxPrice = parseInt(maxPriceInput.value) || Infinity;
        const filterMaxDistance = parseInt(maxDistanceInput.value) || Infinity;
        
        let filterSelectedType = '';
        typeRadios.forEach(radio => {
            if (radio.checked) {
                filterSelectedType = radio.value;
            }
        });

        const sortOrderPrice = sortByPriceSelect.value;
        const sortOrderDistance = sortByDistanceSelect.value;

        let filteredAndSortedRooms = [];

        // 2. Filtrer les chambres
        allRooms.forEach(room => {
            // Récupérer les valeurs numériques des attributs data-*
            // C'est ICI que le script va lire data-price et data-distance
            const roomPrice = parseInt(room.dataset.price); 
            const roomDistance = parseInt(room.dataset.distance);
            const roomType = room.dataset.type; // Ex: "Chambre", "Studio". Peut être undefined.

            // Conditions de correspondance
            // roomPrice <= filterMaxPrice : La chambre DOIT être INFÉRIEURE ou ÉGALE au prix max entré.
            // roomDistance <= filterMaxDistance : La chambre DOIT être INFÉRIEURE ou ÉGALE à la distance max entrée.
            const matchesPrice = roomPrice <= filterMaxPrice;
            const matchesDistance = roomDistance <= filterMaxDistance;
            const matchesType = filterSelectedType === '' || (roomType && roomType === filterSelectedType);

            if (matchesPrice && matchesDistance && matchesType) {
                filteredAndSortedRooms.push(room);
            } else {
                // Masquer les chambres qui ne correspondent pas. Important si elles étaient visibles avant.
                room.style.display = 'none'; 
            }
        });

        // 3. Trier les chambres filtrées
        filteredAndSortedRooms.sort((a, b) => {
            const priceA = parseInt(a.dataset.price);
            const priceB = parseInt(b.dataset.price);
            const distanceA = parseInt(a.dataset.distance);
            const distanceB = parseInt(b.dataset.distance);

            let comparisonResult = 0;

            // Tri par prix (prioritaire)
            if (sortOrderPrice === 'croissant') {
                comparisonResult = priceA - priceB;
            } else if (sortOrderPrice === 'decroissant') {
                comparisonResult = priceB - priceA;
            }

            // Si les prix sont égaux OU si le tri par prix n'est pas sélectionné, trier par distance
            if (comparisonResult === 0 && sortOrderDistance !== '') {
                if (sortOrderDistance === 'croissante') {
                    comparisonResult = distanceA - distanceB;
                } else if (sortOrderDistance === 'decroissante') {
                    comparisonResult = distanceB - distanceA;
                }
            }
            return comparisonResult;
        });

        // 4. Afficher les résultats dans le DOM
        allRoomsContainer.innerHTML = ''; // Vider le conteneur des résultats avant de les ajouter
        
        if (filteredAndSortedRooms.length > 0) {
            filteredAndSortedRooms.forEach(room => {
                room.style.display = 'block'; // S'assurer qu'elle est visible
                allRoomsContainer.appendChild(room); // Ajouter la chambre au conteneur
            });
            resultsNotFoundMessage.style.display = 'none'; // Masquer le message "non trouvé"
        } else {
            resultsNotFoundMessage.style.display = 'block'; // Afficher le message "non trouvé"
        }

        // 5. Faire défiler la page vers la section des résultats
        document.getElementById('photo').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // --- Fonction de Réinitialisation ---
    function resetFilters() {
        console.log("Fonction resetFilters appelée."); // Pour le débogage
        // Réinitialiser les champs du formulaire
        document.getElementById('filterForm').reset();
        document.getElementById('tout').checked = true; // Coche "Tout" pour le type par défaut
        sortByPriceSelect.value = ''; // Réinitialiser le tri par prix
        sortByDistanceSelect.value = ''; // Réinitialiser le tri par distance
        
        // Appliquer les filtres pour réafficher toutes les chambres (puisque les inputs sont vides)
        applyFiltersAndSort(); 
    }

    // --- Attacher les écouteurs d'événements aux boutons ---
    filterButton.addEventListener('click', applyFiltersAndSort);
    resetButton.addEventListener('click', resetFilters);

    // --- Exécuter le filtrage au chargement initial de la page ---
    // Cela affichera toutes les chambres au départ si les inputs de prix/distance sont vides.
    applyFiltersAndSort(); 
});

/*-----------------------------------------------------*/
// Fonction de réinitialisation des filtres et de l'affichage
function resetFilters() {
    console.log("--- Réinitialisation des filtres ---");
    // Le rechargement de la page est la méthode la plus simple pour un reset complet,
    // car elle restaure l'état initial du DOM et toutes les chambres.
    window.location.reload(); 
}
