/* ============================================
   JAVASCRIPT FOR LOGIN.HTML
   ============================================
   This file handles the login form functionality.
   It processes the form submission when user clicks "Sign In".
*/

/* ============================================
   LOGIN FORM SUBMISSION HANDLER
   ============================================
   This code runs when the user submits the login form.
   
   addEventListener: Waits for an event (like form submission)
   'submit': The event type we're listening for
   (e) => { }: Arrow function that runs when event happens
   e: The event object containing information about what happened
*/
document.getElementById('loginForm').addEventListener('submit', (e) => {
    /* preventDefault stops the browser from doing its default action.
       By default, forms reload the page. We want custom behavior instead. */
    e.preventDefault();
    
    /* Show a success message to the user.
       alert() displays a popup message. */
    alert('Login successful! Redirecting to home...');
    
    /* Redirect the user back to the home page.
       window.location.href changes the URL and loads a new page. */
    window.location.href = 'index.html';
});

