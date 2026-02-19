let menuItems = [];

function adminLogin() {
    let password = document.getElementById("adminPassword").value;

    if (password === "1234") {
        alert("Login Successful");
        document.getElementById("dashboard").style.display = "block";
    } else {
        alert("Wrong Password");
    }
}

function addMenuItem() {
    let name = document.getElementById("itemName").value;
    let price = document.getElementById("itemPrice").value;

    if (name === "" || price === "") {
        alert("Please enter item details");
        return;
    }

    menuItems.push({ name: name, price: price });
    displayMenu();
}

function displayMenu() {
    let menuList = document.getElementById("menuList");
    menuList.innerHTML = "";

    menuItems.forEach((item, index) => {
        menuList.innerHTML += `
            <p>
                ${item.name} - ₹${item.price}
                <button onclick="deleteItem(${index})">Delete</button>
            </p>
        `;
    });
}

function deleteItem(index) {
    menuItems.splice(index, 1);
    displayMenu();
}
