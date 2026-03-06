// Save the API key in a variable
const apiKey = "live_et0KhVIGXIFk98VvrjkEHFIpCCVsihHUxiJudfwRRJsWQEKC5NGzL5TR9SJhnDtH";

// Get important HTML elements from the page

// the search form
const dogForm = document.getElementById("dogForm"); 

// where dog cards will appear
const resultsSection = document.getElementById("results"); 


// FUNCTION 1: onFormSubmit()
// This function runs when the user submits the form
// It gets the user inputs and calls the API function
function onFormSubmit(event){

	// Prevent the page from refreshing
	event.preventDefault();

	// Get the breed name typed by the user
	// It's converted to lowercase to make searching easier
	const breedNameInput = document
		.getElementById("breedName")
		.value
		.trim()
		.toLowerCase();

	// Get the temperament selected from the dropdown
	const selectedTemperament = document
	.getElementById("temperament")
	.value
	.trim()
	.toLowerCase();

	// Call the API function and pass the search values
	getDogs(breedNameInput, selectedTemperament);
}


// FUNCTION 2: getDogs()
// This function calls The Dog API and filters the results

function getDogs(breedNameInput, selectedTemperament){

	// Fetch dog breed data from The Dog API
	// We include our API key in the headers so the request is allowed
	fetch("https://api.thedogapi.com/v1/breeds", {
		headers: {
			"x-api-key": "live_et0KhVIGXIFk98VvrjkEHFIpCCVsihHUxiJudfwRRJsWQEKC5NGzL5TR9SJhnDtH"
		}
	})

	// Convert the response into JSON format
	.then(function(response){
		return response.json();
	})

	// When the dog data arrives from the API
	.then(function(dogs){

		// Log the dog data in the console (helps for debugging)
		console.log("Dog data:", dogs);

		// Filter the dog array based on the user search
		const filteredDogs = dogs.filter(function(dog){

			// Convert the dog name to lowercase for easier comparison
			const dogName = dog.name.toLowerCase();

			// Some dogs do not have temperament information
			// If it exists, convert it to lowercase
			// If not, use an empty string
			const dogTemperament = dog.temperament
				? dog.temperament.toLowerCase()
				: "";

			// Check if the breed name matches the user input
			// If the user did not type anything, allow all breeds
			const matchesBreed =
				breedNameInput === "" || dogName.includes(breedNameInput);

			// Check if the temperament matches the dropdown selection
			// If no temperament was selected, allow all dogs
			const matchesTemperament =
				selectedTemperament === "" ||
				dogTemperament.includes(selectedTemperament);

			// Return only dogs that match both conditions
			return matchesBreed && matchesTemperament;
		});

		// Send the filtered dogs to the display function
		displayDogs(filteredDogs);
	})

	// If something goes wrong (API error or network problem)
	.catch(function(error){
		console.log("Error:", error.message);
	});
}

// FUNCTION 3: displayDogs()
// This function creates dog cards and displays them
function displayDogs(dogs){

	// Clear previous results if user searches again
	resultsSection.innerHTML = "";

	// If no dogs were found
	if(dogs.length === 0){

		resultsSection.innerHTML = `
	<div class="no-results">No breeds found.</div>
`;

		return;
	}
	// Loop through each dog in the filtered array
	dogs.forEach(function(dog){

		// Some dogs do not have an image
		const imageUrl =
			dog.image && dog.image.url
				? dog.image.url
				: "https://via.placeholder.com/300x200?text=No+Image";

		// Some dogs may not have life span information
		const lifeSpan = dog.life_span
			? dog.life_span
			: "Life span unknown";

		// Some dogs may not have temperament information
		const temperament = dog.temperament
			? dog.temperament
			: "Temperament unknown";

		// Create the card container
		const dogCard = document.createElement("div");
		dogCard.classList.add("dog-card");

		// Insert the dog information inside the card
		dogCard.innerHTML = `
			<img src="${imageUrl}" alt="${dog.name}">
            <div class="dog-card-content">
			<h2>${dog.name}</h2>
			<p><strong>Life Span:</strong> ${lifeSpan}</p>
			<p><strong>Temperament:</strong> ${temperament}</p>
		`;

		// Add the card to the results section
		resultsSection.appendChild(dogCard);
	});
}

// EVENT LISTENER
// When the user submits the form
dogForm.addEventListener("submit", onFormSubmit);