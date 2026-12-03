function getUsers() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())
    .then((data) => {
      let users = document.querySelector(".card-body");

      for (let i = 0; i < data.length; i++) {
        // users.innerHTML+= `<li>${data[i].name}</li>`
        users.innerHTML += `<div class="card-body">
        <h5 class="card-title">${data[i].name}</h5>
        <h6 class="card-subtitle mb-2 text-body-secondary">Card subtitle</h6>
        <p class="card-text">
          Some quick example text to build on the card title and make up the
          bulk of the card’s content.
        </p>
        <a href="#" class="card-link">Card link</a>
        <a href="#" class="card-link">Another link</a>
      </div>`;
      }
    });
}

getUsers();
