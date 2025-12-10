function createCard(title, cName, views, monthsOld, duration, thumbnail) {
    let viewsNumber = views;
    if(views >= 1000000) {
        viewsNumber = (views / 1000000) + "M";
    }
    else if(views >= 1000) {
        viewsNumber = (views / 1000) + "K";
    }

    let html = `
    <div class="card">
            <div class="image">
                <img src="${thumbnail}" alt="Card Image">
                <div class="capsule">${duration}</div>
            </div>
            <div class="text">
                <h1>${title}</h1>
                <p>${cName} . ${viewsNumber} views . ${monthsOld} months ago</p>
            </div>
        </div>
    `;
    document.body.innerHTML += html;
}

createCard("Introduction to Backend | Sigma Web Dev video #2", "WelcomeAJ", 1500000, 3, "12:34", "https://i.ytimg.com/vi/gRLdHSabW3o/hqdefault.jpg?s…AIYBjgBQAE=&rs=AOn4CLBOkIyACIrUQH4WItgmM-x89Ebw2Q");
createCard("Promises - Official Music Video | Iqlipse Nova ft. @aditivoicesharma", "WelcomeAJ", 24500, 3, "5:28", "https://i.ytimg.com/vi/kdv8o6B1dZ0/hqdefault.jpg?s…AIYBjgBQAE=&rs=AOn4CLCqu-O-zWZeQNwVJGZK8zXj5MKv9A");