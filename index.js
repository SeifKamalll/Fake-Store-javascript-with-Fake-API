let container = document.querySelector(".container");
let thestatus = false;
let showphones = () => {
  if (thestatus == false) {
    thestatus = true;
    products.forEach((el, index) => {
      let cards = `<div class="card" style="width: 18rem">
      <img src="${el.images}" class="card-img-top" alt="..." />
      <div class="card-body">
        <h5 class="card-title">${el.title}</h5>
        <p class="card-text">${el.price}</p>
        <a href="#" class="btn btn-primary">Add To Cart</a>
      </div>
    </div>`;
      container.innerHTML += cards;
    });
  } else {
    thestatus = false;
    container.innerHTML = "";
  }
};