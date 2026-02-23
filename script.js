document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll(".dish-card");

    const prices = [
        5.99, 4.50, 3.25,
        10.99, 9.99, 7.50,
        3.00, 6.75, 4.25
    ];

    let total = 0;

    const summary = document.createElement("section");
    summary.id = "favorites-summary";

    const title = document.createElement("h2");
    title.textContent = "Your Favorites";

    const list = document.createElement("ul");

    const totalText = document.createElement("p");
    totalText.textContent = "Total: $0.00";

    summary.appendChild(title);
    summary.appendChild(list);
    summary.appendChild(totalText);

    document.body.insertBefore(summary, document.querySelector("footer"));


    cards.forEach(function (card, index) {

        const name = card.querySelector("h3").textContent;
        const price = prices[index];

        card.dataset.name = name;
        card.dataset.price = price;

        const priceElement = document.createElement("p");
        priceElement.textContent = "$" + price.toFixed(2);

        const button = document.createElement("button");
        button.textContent = "Add to Favorites";
        button.classList.add("favorite-btn");

        card.appendChild(priceElement);
        card.appendChild(button);

        button.addEventListener("click", function () {

            if (button.textContent === "Add to Favorites") {

                card.classList.add("selected");
                button.textContent = "Remove from Favorites";

                const item = document.createElement("li");
                item.textContent = name + " - $" + price.toFixed(2);
                item.dataset.name = name;

                list.appendChild(item);

                total += price;

            } else {

                card.classList.remove("selected");
                button.textContent = "Add to Favorites";

                const items = list.querySelectorAll("li");

                items.forEach(function (li) {
                    if (li.dataset.name === name) {
                        list.removeChild(li);
                    }
                });

                total -= price;
            }

            totalText.textContent = "Total: $" + total.toFixed(2);
        });

    });

});
