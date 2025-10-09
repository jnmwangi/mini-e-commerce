/**
 * DOM - Document Object Model
 */

/**
 * Accept inputs in form of parameters
 * Give an out infor of a return value
 * 
 * a function is fast class object
 * */

let productCatalogue = [];

// Select the element that you want to add an event to
const addItemForm = document.getElementById("addItemForm");
addItemForm.addEventListener("submit", (evt) => {

    evt.preventDefault();
    const item = {
        name: addItemForm.itemname.value,
        price: addItemForm.price.value,
        instock: addItemForm.instock.value,
        image: addItemForm.itemimage.value
    }

    // Asyncronous
    const promise = fetch("http://localhost:3000/items", {
        method: "post",
        body: JSON.stringify(item),
        headers: {
            "Content-Type": "application/json"
        }
    }).then((response) => {
        console.log(response.status, response.statusText)
        if (response.status < 200 || response.status > 399) {
            // Error: tell the user what has happen
            //  exit
            throw new Error(response.statusText)
            // Make sure that the message can understood by the user
        }

        // read the response body
        return response.json();
    }).then(responseData => {
        displayItems();
    });

    console.log(item) // Loading the content
    console.log(JSON.stringify(item))

});

const itemsSection = document.querySelector("#items");
function displayItems() {
    fetch("http://localhost:3000/items").then(response => {
        return response.json();
    }).then(items => {
        console.log(items);
        productCatalogue = items;

        itemsSection.innerHTML = items.map((item, index) => {
            return `
                <div class="card col-4" style="width: 18rem;">
                    <img src="${item.image}" class="card-img-top" alt="...">
                    <div class="card-body">
                        <h5 class="card-title">${item.name}</h5>
                        <p class="card-text">Washing detagent</p>
                        <h4>${item.price}</h4>
                        <h4>${item.instock}</h4>
                        <button class="btn btn-sm btn-primary add-to-cart" item-index="${index}"><i class="bi bi-plus"></i> Cart</button>
                    </div>
                </div>
            `
        }).join("");

        bindEventsToCartButton();

    })
}

function bindEventsToCartButton() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    console.log(addToCartButtons);
    addToCartButtons.forEach((addToCartButton) => {
        addToCartButton.addEventListener("click", () => {
            const itemIndex = addToCartButton.getAttribute("item-index");
            const selecteditem = productCatalogue[Number(itemIndex)];

            shoppingCart.items.push({
                qty: 1,
                name: selecteditem.name,
                amount: selecteditem.price * 1
            });

            shoppingCart.subtotal = shoppingCart.items.reduce((a, b) => {
                return a + b.amount;
            }, 0);

            shoppingCart.tax = shoppingCart.subtotal * taxPercentage;
            shoppingCart.total = shoppingCart.subtotal + shoppingCart.tax;

            updateCartUI();

        });
    });
}

function updateCartUI() {
    const shoppingCartUI = document.querySelector("#shopping-cart-items tbody");
    shoppingCartUI.innerHTML = shoppingCart.items.map(item => `<tr>
                        <th scope="row">${item.name}</th>
                        <td>${item.qty}</td>
                        <td>${item.amount}</td>
                        <td>${item.amount}</td>
                    </tr>`).join("");

    document.querySelector("#subtotal").innerText = shoppingCart.subtotal.toFixed(2).toString();
    document.querySelector("#vat").innerText = shoppingCart.tax.toFixed(2).toString();
    document.querySelector("#total").innerText = shoppingCart.total.toFixed(2).toString();
    document.querySelector("#itemscounter").innerText = shoppingCart.items.length;
}

displayItems();

