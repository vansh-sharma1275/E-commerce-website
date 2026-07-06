
//--home page--//

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize cart count from LocalStorage safely
  let cartCount = parseInt(localStorage.getItem("cartCount")) || 0;

  // 2. Select the specific target elements
  const cartBadge = document.getElementById("cart-count");
  const addToCartButtons = document.querySelectorAll(".add-cart");
  const removeFromCartButtons = document.querySelectorAll(".remove-cart"); // Added selector

  // 3. Helper function to update UI and LocalStorage uniformly
  const updateCartUI = (count) => {
    if (cartBadge) {
      cartBadge.textContent = count;
    }
    localStorage.setItem("cartCount", count);
  };

  // 4. Render the initial preserved counter value immediately
  updateCartUI(cartCount);

  // 5. Bind event listeners to increment buttons
  addToCartButtons.forEach(button => {
    button.addEventListener("click", () => {
      cartCount++;
      updateCartUI(cartCount);
    });
  });

  // 6. Bind event listeners to decrement buttons
  removeFromCartButtons.forEach(button => {
    button.addEventListener("click", () => {
      // Prevents the cart from going below 0
      if (cartCount > 0) {
        cartCount--;
        updateCartUI(cartCount);
      }
    });
  });
});





//--contact page---//

// --- CONTACT FORM SUBMISSION & VALIDATION ---
// 1. Target the actual form element by its ID
// Listen to the proper "submit" event of the form
document.getElementById("contactForm").addEventListener("submit", function(e) { 
    e.preventDefault(); 

    // Fetch and trim form field values
    let name = document.getElementById("name").value.trim(); 
    let phone = document.getElementById("phone").value.trim(); 
    let email = document.getElementById("email").value.trim(); 
    let query = document.getElementById("query").value.trim(); 

    // 1. Name Validation
    if (name === "") { 
        alert("Please enter your name."); 
        return; 
    } 

    // 2. Email Validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
    if (!emailPattern.test(email)) { 
        alert("Please enter a valid email address."); 
        return; 
    } 

    // 3. Phone Validation
    let phonePattern = /^[0-9]{10}$/; 
    if (!phonePattern.test(phone)) { 
        alert("Please enter a valid 10-digit phone number."); 
        return; 
    } 

    // 4. Query Validation
    if (query === "") { 
        alert("Please enter your message."); 
        return; 
    } 

    // Success action
    alert("Form submitted successfully!"); 
    
    // Explicitly reset the form via its ID to prevent context binding errors
    document.getElementById("contactForm").reset(); 
});

// --categories---/

// Route all individual clicks through a single, clean handler
function handleCategoryClick(categoryName) {
    console.log(`Navigating to category: ${categoryName}`);
    
    // Smooth transition or redirect logic here
    window.location.href = `shop.html?category=${categoryName}`;
}

// Map your HTML inline onclicks to the dynamic handler
function shoes() { handleCategoryClick('shoes'); }
function watch() { handleCategoryClick('watches'); }
function jeans() { handleCategoryClick('jeans'); }
function t_shirt() { handleCategoryClick('t-shirts'); }
function shorts() { handleCategoryClick('shorts'); }
function perfume() { handleCategoryClick('perfume'); }
function jewel() { handleCategoryClick('jewellery'); }
function sandos() { handleCategoryClick('sandos'); }
function pants() { handleCategoryClick('pants'); }
function shirts() { handleCategoryClick('shirts'); }

// ==========================================
    // 2. LOGIN PAGE FUNCTIONALITY
    // ==========================================
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault(); // Prevent page refresh

            // Get login inputs
            const loginUser = document.getElementById("user").value.trim();
            const loginEmail = document.getElementById("mail").value.trim();
            const loginPassword = document.getElementById("pass").value.trim();

            // Validation
            if (!loginUser || !loginEmail || !loginPassword) {
                alert("Please fill in all fields.");
                return;
            }

            // Retrieve registered user data from localStorage
            const storedUserString = localStorage.getItem("registeredUser");

            if (!storedUserString) {
                alert("No registered user found. Please register first.");
                window.location.href = "index5.html";
                return;
            }
         
            

            // Parse back into an object
            const registeredData = JSON.parse(storedUserString);

            // Compare entered values with stored values
            // (Comparing Username, Email, AND Password based on your Form requirements)
            if (
                loginUser === registeredData.username &&
                loginEmail === registeredData.email &&
                loginPassword === registeredData.password
            ) {
                alert("Login Successful! Welcome, " + registeredData.username);
                window.location.href = "index.html"; // Redirect to home page
            } else {
                alert("Invalid Username, Email, or Password. Please try again.");
            }
        });
    }


// ==========================================
// REGISTER PAGE FUNCTIONALITY
// ==========================================
const registerForm = document.getElementById("regi");

if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
        event.preventDefault(); // Page refresh roko

        // Form values nikalo
        const regUser = document.getElementById("ruser").value.trim();
        const regEmail = document.getElementById("rmail").value.trim();
        const regPhone = document.getElementById("rphone").value.trim();
        const regPass = document.getElementById("rpass").value.trim();

        // Validation
        if (!regUser || !regEmail || !regPhone || !regPass) {
            alert("Please fill in all fields.");
            return;
        }

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
        if (!emailPattern.test(regEmail)) { 
            alert("Please enter a valid email address."); 
            return; 
        } 

        let phonePattern = /^[0-9]{10}$/; 
        if (!phonePattern.test(regPhone)) { 
            alert("Please enter a valid 10-digit phone number."); 
            return; 
        }

        if (regPass.length < 6) {
            alert("Password must be at least 6 characters long.");
            return;
        }

        // User data object banao
        const userData = {
            username: regUser,
            email: regEmail,
            phone: regPhone,
            password: regPass
        };

        // LocalStorage mein save karo - Login page yahi check karega
        localStorage.setItem("registeredUser", JSON.stringify(userData));

        alert("Registration Successful! Please login now.");
        registerForm.reset();
        
        // Login page pe bhej do
        window.location.href = "index4.html"; 
    });
}













//--shop page--//

// Wait for the DOM content to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
    // Select the cart count badge
    const cartCountBadge = document.getElementById("cart-count");
    
    // Initialize the cart count
    let cartCount = 0;

    // Select all Add to Cart buttons
    const addButtons = document.querySelectorAll(".add-cart");
    
    // Select all Remove from Cart buttons
    const removeButtons = document.querySelectorAll(".remove-cart");

    // Add click event listeners to "Add to Cart" buttons
    addButtons.forEach(button => {
        button.addEventListener("click", () => {
            cartCount++;
            updateCartBadge();
        });
    });

    // Add click event listeners to "Remove from Cart" buttons
    removeButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Prevent the cart count from going below 0
            if (cartCount > 0) {
                cartCount--;
                updateCartBadge();
            } else {
                alert("Your cart is already empty!");
            }
        });
    });

    // Function to update the badge text in the UI
    function updateCartBadge() {
        if (cartCountBadge) {
            cartCountBadge.textContent = cartCount;
        }
    }
});










