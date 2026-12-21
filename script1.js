// GLOBAL VARIABLES
const canteenName = "Campus Canteen";
const gstRate = 0.05;

const foodItems = [
    {id: 1, name: "Veg Fried Rice", price: 80},
    {id: 2, name: "Chicken Biryani", price: 150},
    {id: 3, name: "Masala Dosa", price: 60},
    {id: 4, name: "Sandwich", price: 50},
    {id: 5, name: "Fresh Juice", price: 40}
];

let cart = [];

function showText(id, message) {
    document.getElementById(id).textContent = message;
}

// MODULE 1: VARIABLES AND SCOPE

function exploreVariableScope() {

    var name = "Campus Canteen";
    let food = "Biryani";
    const gst = 5;

    function calculateBill() {
        let total = 500;
        return total;
    }

    let blockMessage = "";

    if (true) {
        let discount = 50;
        const tax = 5;

        blockMessage = `Block scope: Discount = ${discount}, GST = ${tax}%`;
    }

    function cartExample() {
        let total = 500;

        function displayTotal() {
            return total;
        }

        return displayTotal();
    }

    const result =
        `var: ${name}\n` +
        `let: ${food}\n` +
        `const GST: ${gst}%\n` +
        `Function scope: ${calculateBill()}\n` +
        `${blockMessage}\n` +
        `Lexical scope: ${cartExample()}\n` +
        `Global scope: ${canteenName}`;

    showText("scopeOutput", result);
    console.log(result);
}

// MODULE 2: FUNCTIONS

// Function Declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

// Function Expression
const calculateGST = function(amount) {
    return amount * gstRate;
};

// Arrow Function
const calculateDiscount = amount => amount * 0.10;

// Function without parameters
function welcome() {
    console.log("Welcome to Campus Canteen");
}

// Function with parameters
function addToCartExample(item, quantity) {
    return `${item} x ${quantity}`;
}

// IIFE
(function() {
    console.log("Canteen Application Initialized");
    showText("iifeResult", "IIFE executed successfully!");
})();

// MODULE 3: EVENTS

function setupEvents() {

    const mouse = document.getElementById("mouseTarget");

    mouse.addEventListener("mouseover", function() {
        mouse.classList.add("highlight");
        showText("mouseResult", "Mouse Over Event");
    });

    mouse.addEventListener("mouseout", function() {
        mouse.classList.remove("highlight");
        showText("mouseResult", "Mouse Out Event");
    });

    mouse.addEventListener("dblclick", function() {
        showText("mouseResult", "Double Click Event");
    });

    mouse.addEventListener("mousedown", function() {
        showText("mouseResult", "Mouse Down Event");
    });

    mouse.addEventListener("mouseup", function() {
        showText("mouseResult", "Mouse Up Event");
    });

    document.getElementById("keyboardInput")
        .addEventListener("keydown", function(event) {
            showText("keyboardResult",
                "Pressed key: " + event.key);
        });

    document.getElementById("demoName")
        .addEventListener("focus", function() {
            showText("formResult", "Name field focused");
        });

    document.getElementById("demoName")
        .addEventListener("blur", function() {
            showText("formResult", "Name field lost focus");
        });

    document.getElementById("demoQuantity")
        .addEventListener("input", function() {
            showText("formResult",
                "Quantity: " + this.value);
        });

    document.getElementById("demoForm")
        .addEventListener("submit", function(event) {

            event.preventDefault();

            const name =
                document.getElementById("demoName").value;

            const quantity =
                document.getElementById("demoQuantity").value;

            showText("formResult",
                `Hello ${name}. Quantity: ${quantity}`);
        });

    document.getElementById("foodSearch")
        .addEventListener("input", function() {

            const search = this.value.toLowerCase();

            document.querySelectorAll(".food-card")
                .forEach(function(card) {

                    card.hidden =
                        !card.textContent.toLowerCase()
                        .includes(search);
                });
        });
}

// MODULE 4: EVENT HANDLING

function inlineMessage() {
    showText("inlineResult",
        "Inline event executed!");
}

function setupEventTriggers() {

    // DOM Event Property
    document.getElementById("domPropertyBtn").onclick =
        function() {
            showText("domPropertyResult",
                "DOM Event Property executed");
        };

    // addEventListener
    document.getElementById("listenerBtn")
        .addEventListener("click", function() {
            showText("listenerResult",
                "Event Listener executed");
        });

    // removeEventListener
    const removeButton =
        document.getElementById("removeDemoBtn");

    function removeMessage() {
        showText("removeResult",
            "Listener is working");
    }

    removeButton.addEventListener("click", removeMessage);

    document.getElementById("removeListenerBtn")
        .addEventListener("click", function() {

            removeButton.removeEventListener(
                "click", removeMessage
            );

            showText("removeResult",
                "Event Listener Removed");
        });

    // click()
    document.getElementById("realAddBtn")
        .addEventListener("click", function() {

            addItemToCart(1);
            showText("triggerResult",
                "Test item added");
        });

    document.getElementById("autoAddBtn")
        .addEventListener("click", function() {

            document.getElementById("realAddBtn").click();

            showText("triggerResult",
                "Auto Add using click() executed");
        });

    // dispatchEvent()
    document.getElementById("cart")
        .addEventListener("cartUpdated", function() {
            showText("triggerResult",
                "Cart Updated Event Received");
        });

    document.getElementById("dispatchBtn")
        .addEventListener("click", function() {

            document.getElementById("cart")
                .dispatchEvent(new Event("cartUpdated"));
        });

    // Custom Event
    document.addEventListener("orderPlaced", function(event) {

        showText("customEventResult",
            `Order ${event.detail.orderId}: ${event.detail.status}`);
    });

    document.getElementById("customEventBtn")
        .addEventListener("click", function() {

            const event = new CustomEvent("orderPlaced", {
                detail: {
                    orderId: 101,
                    status: "Success"
                }
            });

            document.dispatchEvent(event);
        });
}

// MODULE 5: POPUP BOXES

function setupPopups() {

    document.getElementById("alertBtn")
        .addEventListener("click", function() {
            alert("Welcome to Campus Canteen!");
        });

    document.getElementById("confirmBtn")
        .addEventListener("click", function() {

            let result = confirm(
                "Do you want to place the order?"
            );

            if (result) {
                showText("confirmResult", "Order Confirmed");
            } else {
                showText("confirmResult", "Order Cancelled");
            }
        });

    document.getElementById("promptBtn")
        .addEventListener("click", function() {

            let customerName = prompt("Enter your name:");

            if (customerName === null) {
                showText("promptResult", "Prompt cancelled");
            } else if (customerName.trim() === "") {
                showText("promptResult", "Please enter your name");
            } else {
                showText("promptResult",
                    "Welcome " + customerName);
            }
        });
}

// SHOPPING CART

function addItemToCart(id) {

    const item = foodItems.find(food => food.id === Number(id));

    if (!item) return;

    const existing = cart.find(food => food.id === item.id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...item, quantity: 1});
    }

    renderCart();

    document.getElementById("cart")
        .dispatchEvent(new Event("cartUpdated"));
}

function changeQuantity(id, change) {

    const item = cart.find(food => food.id === Number(id));

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        renderCart();
    }
}

function removeItem(id) {

    cart = cart.filter(food => food.id !== Number(id));

    renderCart();
}

function renderCart() {

    const cartItems = document.getElementById("cartItems");

    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    showText("cartCount", count + " items");

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    } else {

        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    ₹${item.price} × ${item.quantity}
                </div>

                <div>
                    <button data-action="increase"
                        data-id="${item.id}">+</button>

                    <button data-action="decrease"
                        data-id="${item.id}">-</button>

                    <button data-action="remove"
                        data-id="${item.id}">Remove</button>
                </div>
            </div>
        `).join("");
    }

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const gst = calculateGST(subtotal);
    const discount = calculateDiscount(subtotal);
    const total = subtotal + gst - discount;

    showText("subtotal", "₹" + subtotal.toFixed(2));
    showText("gst", "₹" + gst.toFixed(2));
    showText("discount", "₹" + discount.toFixed(2));
    showText("grandTotal", "₹" + total.toFixed(2));
}

function setupCart() {

    document.querySelectorAll(".add-food-btn")
        .forEach(function(button) {

            button.addEventListener("click", function() {
                addItemToCart(this.dataset.id);
            });
        });

    document.getElementById("cartItems")
        .addEventListener("click", function(event) {

            const button = event.target.closest("button");

            if (!button) return;

            const id = button.dataset.id;
            const action = button.dataset.action;

            if (action === "increase") {
                changeQuantity(id, 1);
            }

            if (action === "decrease") {
                changeQuantity(id, -1);
            }

            if (action === "remove") {
                removeItem(id);
            }
        });

    document.getElementById("clearCartBtn")
        .addEventListener("click", function() {

            cart = [];
            renderCart();

            showText("orderResult", "Cart cleared");
        });

    document.getElementById("placeOrderBtn")
        .addEventListener("click", function() {

            if (cart.length === 0) {
                alert("Your cart is empty!");
                return;
            }

            const confirmOrder =
                confirm("Do you want to place the order?");

            if (!confirmOrder) {
                showText("orderResult", "Order Cancelled");
                return;
            }

            const customerName =
                prompt("Enter your name:");

            if (customerName === null ||
                customerName.trim() === "") {

                showText("orderResult",
                    "Please enter your name");
                return;
            }

            const total =
                document.getElementById("grandTotal").textContent;

            showText("orderResult",
                `Thank you ${customerName}! Total: ${total}`);

            alert("Order placed successfully!");

            document.dispatchEvent(
                new CustomEvent("orderPlaced", {
                    detail: {
                        orderId: Date.now(),
                        status: "Success"
                    }
                })
            );

            cart = [];
            renderCart();
        });
}

// FUNCTION DEMONSTRATION BUTTONS

function setupFunctionDemos() {

    document.getElementById("scopeBtn")
        .addEventListener("click", exploreVariableScope);

    document.getElementById("declarationBtn")
        .addEventListener("click", function() {

            showText("declarationResult",
                "Total = ₹" + calculateTotal(100, 2));
        });

    document.getElementById("expressionBtn")
        .addEventListener("click", function() {

            showText("expressionResult",
                "GST = ₹" + calculateGST(500));
        });

    document.getElementById("arrowBtn")
        .addEventListener("click", function() {

            showText("arrowResult",
                "Discount = ₹" + calculateDiscount(500));
        });

    document.getElementById("anonymousBtn")
        .addEventListener("click", function() {

            showText("anonymousResult",
                "Anonymous Function Executed");
        });

    document.getElementById("iifeBtn")
        .addEventListener("click", function() {

            (function() {
                showText("iifeResult",
                    "IIFE executed successfully!");
            })();
        });

    document.getElementById("parameterBtn")
        .addEventListener("click", function() {

            showText("parameterResult",
                addToCartExample("Biryani", 2) +
                "; Bill = ₹" + calculateTotal(100, 3));
        });
}

// INITIALIZE APPLICATION

document.addEventListener("DOMContentLoaded", function() {

    setupEvents();
    setupEventTriggers();
    setupPopups();
    setupCart();
    setupFunctionDemos();

    renderCart();

    console.log(canteenName + " is ready!");
});