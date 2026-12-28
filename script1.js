// GLOBAL VARIABLES
const canteenName = "Campus Canteen";
const gstRate = 0.05;

// FOOD DETAILS
const foodItems = [
    { id: 1, name: "Veg Fried Rice", price: 80 },
    { id: 2, name: "Chicken Biryani", price: 150 },
    { id: 3, name: "Masala Dosa", price: 60 },
    { id: 4, name: "Sandwich", price: 50 },
    { id: 5, name: "Fresh Juice", price: 40 }
];

let cart = [];

// COMMON OUTPUT FUNCTION
function showText(id, message) {
    document.getElementById(id).textContent = message;
}

// MODULE 1: VARIABLES AND SCOPE
function exploreVariableScope() {

    let studentName = "Student";
    const college = "Engineering College";

    if (true) {

        let message = "This is a block-scoped variable.";

        showText(
            "scopeOutput",
            studentName + " | " + college + " | " + message
        );
    }
}

document.getElementById("scopeBtn").addEventListener(
    "click",
    exploreVariableScope
);


// MODULE 2: FUNCTIONS

// FUNCTION DECLARATION
function calculateTotal(price, quantity) {
    return price * quantity;
}

document.getElementById("declarationBtn").addEventListener(
    "click",
    function() {

        showText(
            "declarationResult",
            "Total: ₹" + calculateTotal(80, 2)
        );

    }
);


// FUNCTION EXPRESSION
const calculateGST = function(amount) {
    return amount * 0.05;
};

document.getElementById("expressionBtn").addEventListener(
    "click",
    function() {

        showText(
            "expressionResult",
            "GST on ₹100 = ₹" + calculateGST(100)
        );

    }
);


// ARROW FUNCTION
const calculateDiscount = (amount) => amount * 0.10;

document.getElementById("arrowBtn").addEventListener(
    "click",
    function() {

        showText(
            "arrowResult",
            "Discount on ₹200 = ₹" + calculateDiscount(200)
        );

    }
);


// ANONYMOUS FUNCTION
document.getElementById("anonymousBtn").addEventListener(
    "click",
    function() {

        const welcomeMessage = function() {
            return "Welcome to " + canteenName;
        };

        showText("anonymousResult", welcomeMessage());

    }
);


// IIFE FUNCTION
(function() {

    const result = document.getElementById("iifeResult");

    if (result) {
        result.textContent = "IIFE executed automatically!";
    }

})();


// PARAMETERS AND RETURN
function welcome(name) {
    return "Welcome " + name + "!";
}

document.getElementById("parameterBtn").addEventListener(
    "click",
    function() {

        showText(
            "parameterResult",
            welcome("Student")
        );

    }
);


// MODULE 3: EVENTS

// MOUSE EVENTS
const mouseTarget = document.getElementById("mouseTarget");

mouseTarget.addEventListener("click", function() {
    showText("mouseResult", "Mouse click event occurred!");
});

mouseTarget.addEventListener("mouseover", function() {
    showText("mouseResult", "Mouse entered the box!");
});

mouseTarget.addEventListener("mouseout", function() {
    showText("mouseResult", "Mouse left the box!");
});


// KEYBOARD EVENTS
document.getElementById("keyboardInput").addEventListener(
    "keyup",
    function() {

        showText(
            "keyboardResult",
            "You typed: " + this.value
        );

    }
);


// FORM EVENTS
document.getElementById("demoForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const name = document.getElementById("studentName").value;

        showText(
            "formResult",
            "Hello " + name + "! Form submitted successfully."
        );

    }
);


// MODULE 4: EVENT TRIGGERS

// INLINE EVENT HANDLER
function inlineMessage() {
    showText("inlineResult", "Inline event handler executed!");
}


// DOM EVENT PROPERTY
document.getElementById("domBtn").onclick = function() {
    showText("domResult", "DOM event property executed!");
};


// ADD EVENT LISTENER
function listenerMessage() {
    showText("listenerResult", "Event listener is working!");
}

const listenerBtn = document.getElementById("listenerBtn");

listenerBtn.addEventListener("click", listenerMessage);


// REMOVE EVENT LISTENER
document.getElementById("removeBtn").addEventListener(
    "click",
    function() {

        listenerBtn.removeEventListener("click", listenerMessage);

        showText("removeResult", "Event listener removed!");

    }
);


// CLICK() METHOD
document.getElementById("realAddBtn").addEventListener(
    "click",
    function() {
        addItemToCart(1);
    }
);

document.getElementById("autoAddBtn").addEventListener(
    "click",
    function() {
        document.getElementById("realAddBtn").click();
    }
);


// DISPATCHEVENT AND CUSTOMEVENT
const cartElement = document.getElementById("cartItems");

document.getElementById("dispatchBtn").addEventListener(
    "click",
    function() {

        const customEvent = new CustomEvent("canteenMessage", {
            detail: {
                message: "Custom event dispatched successfully!"
            }
        });

        cartElement.dispatchEvent(customEvent);

    }
);

cartElement.addEventListener("canteenMessage", function(event) {

    showText("dispatchResult", event.detail.message);

});


// MODULE 5: POPUP BOXES

// ALERT
document.getElementById("alertBtn").addEventListener(
    "click",
    function() {
        alert("Welcome to Campus Canteen!");
    }
);


// CONFIRM
document.getElementById("confirmBtn").addEventListener(
    "click",
    function() {

        const answer = confirm("Do you want to continue?");

        if (answer) {
            showText("confirmResult", "You clicked OK!");
        } else {
            showText("confirmResult", "You clicked Cancel!");
        }

    }
);


// PROMPT
document.getElementById("promptBtn").addEventListener(
    "click",
    function() {

        const name = prompt("Please enter your name:");

        if (name !== null && name.trim() !== "") {
            showText("promptResult", "Hello " + name + "!");
        } else {
            showText("promptResult", "No name entered.");
        }

    }
);


// FOOD SEARCH
document.getElementById("foodSearch").addEventListener(
    "input",
    function() {

        const searchValue = this.value.toLowerCase();

        const cards = document.querySelectorAll(".food-card");

        cards.forEach(function(card) {

            const foodName = card.querySelector("h3")
                .textContent.toLowerCase();

            card.style.display =
                foodName.includes(searchValue) ? "block" : "none";

        });

    }
);


// SHOPPING CART FUNCTIONS

// ADD ITEM TO CART
function addItemToCart(id) {

    const food = foodItems.find(function(item) {
        return item.id === id;
    });

    if (!food) return;

    const existingItem = cart.find(function(item) {
        return item.id === id;
    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: food.id,
            name: food.name,
            price: food.price,
            quantity: 1
        });

    }

    renderCart();
}


// CHANGE QUANTITY
function changeQuantity(id, amount) {

    const item = cart.find(function(food) {
        return food.id === id;
    });

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        renderCart();
    }

}


// REMOVE ITEM
function removeItem(id) {

    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    renderCart();

}


// DISPLAY CART
function renderCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    }

    cart.forEach(function(item) {

        const itemTotal = item.price * item.quantity;

        subtotal += itemTotal;

        const cartRow = document.createElement("div");

        cartRow.className = "cart-item";

        cartRow.innerHTML = `
            <div>
                <strong>${item.name}</strong><br>
                ₹${item.price} × ${item.quantity} = ₹${itemTotal}
            </div>

            <div>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>

                <button onclick="changeQuantity(${item.id}, -1)">-</button>

                <button onclick="removeItem(${item.id})">Remove</button>
            </div>
        `;

        cartItems.appendChild(cartRow);

    });


    // BILL CALCULATION
    const gst = subtotal * gstRate;

    const discount = subtotal * 0.10;

    const grandTotal = subtotal + gst - discount;


    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discount.toFixed(2);

    document.getElementById("grandTotal").textContent =
        "₹" + grandTotal.toFixed(2);

}


// ADD FOOD BUTTONS
document.querySelectorAll(".add-food-btn").forEach(
    function(button) {

        button.addEventListener("click", function() {

            const id = Number(this.dataset.id);

            addItemToCart(id);

            alert("Food added to your cart!");

        });

    }
);


// CLEAR CART
document.getElementById("clearCartBtn").addEventListener(
    "click",
    function() {

        cart = [];

        renderCart();

    }
);


// PLACE ORDER
document.getElementById("placeOrderBtn").addEventListener(
    "click",
    function() {

        if (cart.length === 0) {

            alert("Your cart is empty! Please add food first.");

            return;

        }

        const total = document.getElementById("grandTotal").textContent;

        alert(
            "Your order has been placed!\nTotal Amount: " + total
        );

        cart = [];

        renderCart();

    }
);


// INITIAL CART DISPLAY
renderCart();