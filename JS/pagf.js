document.addEventListener('DOMContentLoaded', function() {
    const maxPriceInput = document.getElementById('prix_max_input');
    const maxDistanceInput = document.getElementById('distance_max_input');
    const typeRadios = document.querySelectorAll('input[name="choix"]');
    const sortByPriceSelect = document.getElementById('order_prix_select');
    const sortByDistanceSelect = document.getElementById('order_distance_select');

    const filterButton = document.getElementById('filterButton');
    const resetButton = document.getElementById('resetButton');
    const allRooms = Array.from(document.querySelectorAll('.room'));
    const allRoomsContainer = document.querySelector('.list_room');
    const resultsNotFoundMessage = document.getElementById('resultats_optrouver');

    const errorPrixSpan = document.getElementById('erreurPrix');
    const errorDistanceSpan = document.getElementById('erreurDistance');
    function validateNumericalInput(inputElement, errorSpan) {
        const value = inputElement.value.trim();
        if (value === "") {
            errorSpan.style.display = 'none';
            return true;
        }
        if (!/^\d+$/.test(value) || parseInt(value) < 0) {
            errorSpan.textContent = 'Veuillez entrer un nombre entier positif.';
            errorSpan.style.display = 'block';
            return false;
        }
        
        errorSpan.style.display = 'none';
        return true;
    }
    function applyFiltersAndSort() {
        console.log("Appel de applyFiltersAndSort()");

        const isPriceValid = validateNumericalInput(maxPriceInput, errorPrixSpan);
        const isDistanceValid = validateNumericalInput(maxDistanceInput, errorDistanceSpan);
        if (!isPriceValid || !isDistanceValid) {
            console.log("Validation échouée. Arrêt du filtrage.");
            return;
        }
        const filterMaxPrice = maxPriceInput.value.trim() === "" ? Infinity : parseInt(maxPriceInput.value);
        const filterMaxDistance = maxDistanceInput.value.trim() === "" ? Infinity : parseInt(maxDistanceInput.value);
        
        let selectedType = '';
        typeRadios.forEach(radio => {
            if (radio.checked) {
                selectedType = radio.value;
            }
        });

        const sortOrderPrice = sortByPriceSelect.value;
        const sortOrderDistance = sortByDistanceSelect.value;

        let filteredRooms = [];
        allRooms.forEach(room => {
            const roomPrice = parseInt(room.dataset.price);
            const roomDistance = parseInt(room.dataset.distance);
            const roomType = room.dataset.type;

            const priceMatches = roomPrice <= filterMaxPrice;
            const distanceMatches = roomDistance <= filterMaxDistance;
            const typeMatches = selectedType === '' || (roomType && roomType.toLowerCase() === selectedType.toLowerCase());
            if (priceMatches && distanceMatches && typeMatches) {
                filteredRooms.push(room);
            }
        });
        filteredRooms.sort((a, b) => {
            const priceA = parseInt(a.dataset.price);
            const priceB = parseInt(b.dataset.price);
            const distanceA = parseInt(a.dataset.distance);
            const distanceB = parseInt(b.dataset.distance);

            let comparison = 0;
            if (sortOrderPrice === 'croissant') {
                comparison = priceA - priceB;
            } else if (sortOrderPrice === 'decroissant') {
                comparison = priceB - priceA;
            }
            if (comparison === 0 && sortOrderDistance !== '') {
                if (sortOrderDistance === 'croissante') {
                    comparison = distanceA - distanceB;
                } else if (sortOrderDistance === 'decroissante') {
                    comparison = distanceB - distanceA;
                }
            }
            return comparison;
        });
        allRoomsContainer.innerHTML = ''; 

        if (filteredRooms.length > 0) {
            filteredRooms.forEach(room => {
                room.style.display = 'block';
                allRoomsContainer.appendChild(room); 
            });
            resultsNotFoundMessage.style.display = 'none'; 
        } else {
            resultsNotFoundMessage.style.display = 'block'; 
        }
        requestAnimationFrame(() => {
            document.getElementById('photo').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    function resetFilters() {
        console.log("Appel de resetFilters()");
        
        maxPriceInput.value = '';
        maxDistanceInput.value = '';
        const radioTout = document.getElementById('radioTout');
        if (radioTout) {
            radioTout.checked = true; 
        } else {
            typeRadios[0].checked = true;
        }

        sortByPriceSelect.value = '';
        sortByDistanceSelect.value = ''; 

        errorPrixSpan.style.display = 'none';
        errorDistanceSpan.style.display = 'none';

        applyFiltersAndSort();
    }

    filterButton.addEventListener('click', applyFiltersAndSort);
    resetButton.addEventListener('click', resetFilters);

    maxPriceInput.addEventListener('input', () => validateNumericalInput(maxPriceInput, errorPrixSpan));
    maxDistanceInput.addEventListener('input', () => validateNumericalInput(maxDistanceInput, errorDistanceSpan));

    applyFiltersAndSort();
});