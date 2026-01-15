// This file contains the main application logic for FLEXIT, including UI rendering, modals, and state management.

// --- Global UI Elements --- //
// Get the profile dropdown button element
const profileDropdownBtn = document.getElementById('profileDropdownBtn');
// Get the profile dropdown menu element
const profileDropdownMenu = document.getElementById('profileDropdownMenu');
// Get the logout button element within the dropdown
const logoutBtn = document.getElementById('logoutBtn');
// Get the navigation bar profile avatar element
const navProfileAvatar = document.getElementById('navProfileAvatar');
// Get the navigation bar profile name element
const navProfileName = document.getElementById('navProfileName');

// Get the movie details modal element
const movieDetailsModal = document.getElementById('movieDetailsModal');
// Get the close button for the movie details modal
const closeModalBtn = document.getElementById('closeModalBtn');
// Get the movie thumbnail element within the modal
const modalMovieThumbnail = document.getElementById('modalMovieThumbnail');
// Get the movie title element within the modal
const modalMovieTitle = document.getElementById('modalMovieTitle');
// Get the movie year element within the modal
const modalMovieYear = document.getElementById('modalMovieYear');
// Get the movie rating element within the modal
const modalMovieRating = document.getElementById('modalMovieRating');
// Get the movie duration element within the modal
const modalMovieDuration = document.getElementById('modalMovieDuration');
// Get the movie description element within the modal
const modalMovieDescription = document.getElementById('modalMovieDescription');
// Get the movie genre element within the modal
const modalMovieGenre = document.getElementById('modalMovieGenre');
// Get the play button element within the modal
const modalPlayBtn = document.getElementById('modalPlayBtn');
// Get the 'My List' button element within the modal
const modalMyListBtn = document.getElementById('modalMyListBtn');

// --- Navigation Bar Functions --- //

// Function to initialize the navigation bar with current profile information.
function initNavbar() {
    // Get the current profile ID from localStorage.
    const currentProfileId = localStorage.getItem('currentProfileId');
    // Find the profile data matching the current profile ID.
    const currentProfile = profilesData.find(p => p.id === parseInt(currentProfileId));

    // If a current profile is found.
    if (currentProfile) {
        // Update the navigation bar profile avatar source.
        navProfileAvatar.src = currentProfile.avatar;
        // Update the navigation bar profile avatar alt text.
        navProfileAvatar.alt = `${currentProfile.name}'s Avatar`;
        // Update the navigation bar profile name text content.
        navProfileName.textContent = currentProfile.name;
    }

    // Add event listener to toggle the profile dropdown menu.
    profileDropdownBtn.addEventListener('click', () => {
        // Toggle the 'hidden' class to show/hide the dropdown menu.
        profileDropdownMenu.classList.toggle('hidden');
    });

    // Add event listener to close the dropdown when clicking outside.
    document.addEventListener('click', (event) => {
        // Check if the click occurred outside the dropdown button and menu.
        if (!profileDropdownBtn.contains(event.target) && !profileDropdownMenu.contains(event.target)) {
            // If so, hide the dropdown menu.
            profileDropdownMenu.classList.add('hidden');
        }
    });

    // Add event listener for the logout button.
    logoutBtn.addEventListener('click', () => {
        // Call the logoutUser function from auth.js.
        logoutUser();
    });
}

// --- Movie Card Rendering --- //

// Function to create a single movie card element.
function createMovieCard(movie) {
    // Create a div element for the movie card.
    const movieCard = document.createElement('div');
    // Apply Tailwind CSS classes for styling, including hover effects.
    movieCard.className = 'relative flex-shrink-0 w-48 h-72 rounded-lg overflow-hidden cursor-pointer group transition-transform duration-300 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-flexit-accent';
    // Set tabindex for keyboard accessibility.
    movieCard.setAttribute('tabindex', '0');
    // Store the movie ID as a data attribute.
    movieCard.dataset.movieId = movie.id;

    // Set the inner HTML of the movie card.
    movieCard.innerHTML = `
        <!-- Movie thumbnail image -->
        <img src="${movie.thumbnail}" alt="${movie.title} thumbnail" class="w-full h-full object-cover">
        <!-- Overlay for movie title and details on hover -->
        <div class="absolute inset-0 bg-black bg-opacity-70 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <!-- Container for title and genre -->
            <div>
                <!-- Movie title -->
                <h4 class="text-flexit-text-light text-lg font-bold mb-1 font-heading">${movie.title}</h4>
                <!-- Movie genre -->
                <p class="text-flexit-accent text-sm">${movie.genre.join(', ')}</p>
            </div>
        </div>
    `;

    // Add click event listener to open the movie details modal.
    movieCard.addEventListener('click', () => {
        // Open the modal with the current movie's data.
        openMovieDetailsModal(movie);
    });

    // Add keydown event listener for accessibility (Enter key).
    movieCard.addEventListener('keydown', (event) => {
        // Check if the pressed key is 'Enter'.
        if (event.key === 'Enter') {
            // Open the modal with the current movie's data.
            openMovieDetailsModal(movie);
        }
    });

    // Return the created movie card element.
    return movieCard;
}

// Function to render a horizontal row of movies for a given category.
function renderMovieRow(categoryName, movies) {
    // Create a div element for the movie row section.
    const categorySection = document.createElement('section');
    // Apply Tailwind CSS classes for styling the section.
    categorySection.className = 'mb-10';

    // Set the inner HTML for the category title and the scrollable movie container.
    categorySection.innerHTML = `
        <!-- Category title -->
        <h2 class="font-heading text-3xl text-flexit-text-light mb-6">${categoryName}</h2>
        <!-- Scrollable container for movie cards -->
        <div class="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
            <!-- Movie cards will be inserted here -->
        </div>
    `;

    // Get the div element that will contain the movie cards.
    const movieRowContainer = categorySection.querySelector('div.flex');
    // Iterate over each movie in the provided array.
    movies.forEach(movie => {
        // Create a movie card for each movie.
        const movieCard = createMovieCard(movie);
        // Append the movie card to the row container.
        movieRowContainer.appendChild(movieCard);
    });

    // Return the complete category section with its movie row.
    return categorySection;
}

// Function to render all movie categories on the home page.
function renderMovieCategories() {
    // Get the container where all movie categories will be rendered.
    const movieCategoriesContainer = document.getElementById('movieCategoriesContainer');
    // Clear any existing content in the container.
    movieCategoriesContainer.innerHTML = '';

    // Iterate over each category defined in data.js.
    categoriesData.forEach(category => {
        // Filter moviesData to get movies belonging to the current category.
        const moviesInCategories = moviesData.filter(movie => movie.genre.includes(category));
        // If there are movies in this category.
        if (moviesInCategories.length > 0) {
            // Create and append a movie row for the current category.
            const movieRow = renderMovieRow(category, moviesInCategories);
            movieCategoriesContainer.appendChild(movieRow);
        }
    });
}

// --- Movie Details Modal Functions --- //

// Function to initialize the movie details modal functionality.
function initMovieDetailsModal() {
    // Add event listener to the close button to hide the modal.
    closeModalBtn.addEventListener('click', closeMovieDetailsModal);
    // Add event listener to close the modal when clicking outside its content.
    movieDetailsModal.addEventListener('click', (event) => {
        // Check if the click target is the modal background itself, not its content.
        if (event.target === movieDetailsModal) {
            // If so, close the modal.
            closeMovieDetailsModal();
        }
    });
    // Add event listener for the Escape key to close the modal.
    document.addEventListener('keydown', (event) => {
        // Check if the Escape key was pressed and the modal is currently visible.
        if (event.key === 'Escape' && !movieDetailsModal.classList.contains('opacity-0')) {
            // If so, close the modal.
            closeMovieDetailsModal();
        }
    });
}

// Function to open the movie details modal with specific movie data.
function openMovieDetailsModal(movie) {
    // Update the modal's thumbnail image source and alt text.
    modalMovieThumbnail.src = movie.thumbnail;
    modalMovieThumbnail.alt = `${movie.title} thumbnail`;
    // Update the modal's movie title.
    modalMovieTitle.textContent = movie.title;
    // Update the modal's movie year.
    modalMovieYear.textContent = movie.year;
    // Update the modal's movie rating.
    modalMovieRating.textContent = movie.rating;
    // Update the modal's movie duration.
    modalMovieDuration.textContent = movie.duration;
    // Update the modal's movie description.
    modalMovieDescription.textContent = movie.description;
    // Update the modal's movie genre, joining array elements with a comma.
    modalMovieGenre.textContent = movie.genre.join(', ');
    // Set the play button's href to the watch page with the movie ID.
    modalPlayBtn.href = `watch.html?movieId=${movie.id}`;

    // Update the 'My List' button state (add/remove) based on whether the movie is in the list.
    updateMyListButton(modalMyListBtn, movie.id);

    // Remove any previous event listeners from the 'My List' button to prevent duplicates.
    const oldMyListBtn = modalMyListBtn;
    const newMyListBtn = oldMyListBtn.cloneNode(true);
    oldMyListBtn.parentNode.replaceChild(newMyListBtn, oldMyListBtn);
    // Re-assign the global variable to the new button element.
    modalMyListBtn = newMyListBtn;

    // Add a new event listener to the 'My List' button for the current movie.
    modalMyListBtn.addEventListener('click', () => {
        // Toggle the movie in 'My List' and update the button state.
        toggleMyList(movie.id);
        updateMyListButton(modalMyListBtn, movie.id);
        // If on the 'My List' page, re-render the list to reflect changes.
        if (window.location.pathname.includes('mylist.html')) {
            // Call renderMyList if it exists (only on mylist.html)
            if (typeof renderMyList === 'function') {
                renderMyList();
            }
        }
    });

    // Make the modal visible and animate its entry.
    movieDetailsModal.classList.remove('opacity-0', 'pointer-events-none');
    movieDetailsModal.classList.add('modal-active');
    // Prevent scrolling on the body when the modal is open.
    document.body.style.overflow = 'hidden';
}

// Function to close the movie details modal.
function closeMovieDetailsModal() {
    // Add the 'modal-exiting' class to trigger the exit animation.
    movieDetailsModal.classList.add('modal-exiting');
    // Remove the 'modal-active' class immediately.
    movieDetailsModal.classList.remove('modal-active');

    // After the animation completes, hide the modal and reset classes.
    movieDetailsModal.addEventListener('animationend', () => {
        // Ensure the modal is fully hidden after animation.
        movieDetailsModal.classList.add('opacity-0', 'pointer-events-none');
        // Remove the exiting class.
        movieDetailsModal.classList.remove('modal-exiting');
        // Re-enable scrolling on the body.
        document.body.style.overflow = '';
    }, { once: true }); // Ensure the event listener runs only once
}

// --- My List Functions (localStorage) --- //

// Function to get the current user's 'My List' from localStorage.
function getMyList() {
    // Get the current user's username from localStorage.
    const currentUser = localStorage.getItem('currentUser');
    // If no user is logged in, return an empty array.
    if (!currentUser) return [];
    // Construct the localStorage key for the user's list.
    const myListKey = `flexitMyList_${currentUser}`;
    // Retrieve the list from localStorage and parse it, or return an empty array if not found.
    return JSON.parse(localStorage.getItem(myListKey)) || [];
}

// Function to save the current user's 'My List' to localStorage.
function saveMyList(myList) {
    // Get the current user's username from localStorage.
    const currentUser = localStorage.getItem('currentUser');
    // If no user is logged in, do nothing.
    if (!currentUser) return;
    // Construct the localStorage key for the user's list.
    const myListKey = `flexitMyList_${currentUser}`;
    // Save the provided list to localStorage after stringifying it.
    localStorage.setItem(myListKey, JSON.stringify(myList));
}

// Function to add or remove a movie from 'My List'.
function toggleMyList(movieId) {
    // Get the current user's 'My List'.
    let myList = getMyList();
    // Check if the movie is already in 'My List'.
    const movieIndex = myList.indexOf(movieId);

    // If the movie is found in the list.
    if (movieIndex > -1) {
        // Remove the movie from the list.
        myList.splice(movieIndex, 1);
        // Alert the user that the movie was removed.
        alert('Removed from My List!');
    } else {
        // If the movie is not found, add it to the list.
        myList.push(movieId);
        // Alert the user that the movie was added.
        alert('Added to My List!');
    }
    // Save the updated 'My List' to localStorage.
    saveMyList(myList);
}

// Function to update the text and icon of the 'My List' button.
function updateMyListButton(buttonElement, movieId) {
    // Get the current user's 'My List'.
    const myList = getMyList();
    // Check if the movie is in 'My List'.
    const isInMyList = myList.includes(movieId);

    // Get the SVG icon element within the button.
    const svgIcon = buttonElement.querySelector('svg');

    // If the movie is in 'My List'.
    if (isInMyList) {
        // Update button text to 'Remove from My List'.
        buttonElement.innerHTML = `
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg>
            Remove from My List
        `;
    } else {
        // Update button text to 'Add to My List'.
        buttonElement.innerHTML = `
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 4v16m8-8H4"></path></svg>
            Add to My List
        `;
    }
}
