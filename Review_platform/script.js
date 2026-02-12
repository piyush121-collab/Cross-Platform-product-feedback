/* ============================================
   JAVASCRIPT FOR INDEX.HTML
   ============================================
   This file contains all the interactive JavaScript code.
   JavaScript makes the page interactive - handling searches, 
   user inputs, and updating content dynamically.
*/

/* ============================================
   1. SAMPLE PRODUCT DATA
   ============================================
   This is an array of products. Each product is an object with:
   - id: unique identifier
   - name: product name
   - category: what category it belongs to
   - img: image URL from an image service
*/
const products = [
    { 
        id: 1, 
        name: "ASUS Vivobook Go 14", 
        category: "Laptop", 
        img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400" 
    },
    { 
        id: 2, 
        name: "iPhone 15 Pro", 
        category: "Mobile", 
        img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400" 
    },
    { 
        id: 3, 
        name: "Sony WH-1000XM5", 
        category: "Headphones", 
        img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" 
    }
];

/* ============================================
   2. SAMPLE REVIEWS DATA
   ============================================
   This array stores all reviews. Each review has:
   - user: name of the person who wrote the review
   - product: which product they reviewed
   - rating: how many stars (1-5)
   - text: the review text
   - img: product image
*/
let reviews = [
    { 
        user: "Andrew H.", 
        product: "ASUS Vivobook Go 14", 
        rating: 4, 
        text: "Great value for the price. Battery life is stellar!", 
        img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400" 
    }
];

/* ============================================
   3. SEARCH FUNCTION
   ============================================
   This function runs whenever the user types in the search box.
   It filters products based on what the user searches for.
*/
function handleSearch() {
    // Get the text from the search input box
    const query = document.getElementById('search-bar').value.toLowerCase();
    
    // Get the div where search results will be shown
    const resultsDiv = document.getElementById('search-results');
    
    // If search box is empty, hide the results dropdown
    if (query.length < 1) {
        resultsDiv.style.display = 'none';
        return; // Exit the function
    }

    /* Filter: Go through all products and keep only those whose name 
       contains the search query */
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query)
    );
    
    /* Create HTML for each search result.
       The `map` function transforms each product into HTML.
       The backticks (`) allow us to write HTML with variables using ${} */
    resultsDiv.innerHTML = filtered.map(p => `
        <div class="result-item" onclick="selectProduct('${p.name}')">
            <strong>${p.name}</strong> <small>in ${p.category}</small>
        </div>
    `).join(''); // .join('') combines all results into one string
    
    // Show the results dropdown only if there are matching products
    resultsDiv.style.display = filtered.length ? 'block' : 'none';
}

/* ============================================
   4. SELECT PRODUCT & POST REVIEW
   ============================================
   This function runs when a user clicks on a search result.
   It asks the user to write a review for that product.
*/
function selectProduct(name) {
    // Show a prompt dialog asking user to write a review
    const text = prompt(`Write your review for ${name}:`);
    
    // If the user actually wrote something (not clicked Cancel)
    if (text) {
        // Create a new review object
        const newReview = {
            user: "Guest User",
            product: name,
            rating: 5, // Default to 5 stars
            text: text, // The review text user typed
            // Find the image for this product and use it
            img: products.find(p => p.name === name).img
        };
        
        // Add the new review to the beginning of the reviews array
        reviews.unshift(newReview);
        
        // Update the display to show the new review
        renderReviews();
        
        // Clear the search box
        document.getElementById('search-bar').value = '';
        
        // Hide the search results dropdown
        document.getElementById('search-results').style.display = 'none';
    }
}

/* ============================================
   5. RENDER REVIEWS - Display All Reviews
   ============================================
   This function takes all reviews from the array and
   creates HTML cards to display them on the page.
*/
function renderReviews() {
    // Get the feed container where reviews will be displayed
    const feed = document.getElementById('review-feed');
    
    /* Map through each review and create HTML for it.
       For each review, we create a card with the image,
       rating, product name, review text, and reviewer name */
    feed.innerHTML = reviews.map(r => `
        <!-- START: Individual Review Card -->
        <div class="review-card">
            <!-- Product image -->
            <img src="${r.img}" class="review-img">
            
            <!-- Review text and info -->
            <div class="review-content">
                <!-- Star rating (always 5 stars in this example) -->
                <div class="stars">★★★★★</div>
                
                <!-- Product name as heading -->
                <h3>${r.product}</h3>
                
                <!-- The actual review text in quotes -->
                <p style="font-size: 0.9rem; color: #666">"${r.text}"</p>
                
                <!-- Separator line -->
                <hr style="border:0; border-top:1px solid #eee; margin: 10px 0;">
                
                <!-- Who wrote the review -->
                <small>Review by <strong>${r.user}</strong></small>
            </div>
        </div>
        <!-- END: Individual Review Card -->
    `).join(''); // Combine all review HTML into one string
}

/* ============================================
   6. INITIAL LOAD
   ============================================
   When the page first loads, display all reviews.
   This runs automatically when the page is ready.
*/
renderReviews();
