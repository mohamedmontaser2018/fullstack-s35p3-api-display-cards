var mohamed = [];   // all photos
var shown = 0;
var PAGE = 60;

function getApi() {
  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function () {
    // inside the handler "this" is the request itself (same as xhttp)
    if (this.readyState == 4 && this.status == 200) {
      var result = this.responseText;          // string
      mohamed = JSON.parse(result);            // string to json (array of object)
      document.getElementById("info").textContent = mohamed.length + " photos from jsonplaceholder";
      showMore();
    }
  };
  xhttp.open("GET", "https://jsonplaceholder.typicode.com/photos", true);
  xhttp.send();
}

function showMore() {
  var basket = "";
  var end = Math.min(shown + PAGE, mohamed.length);
  for (var i = shown; i < end; i++) {
    // template literal: backticks + ${ } instead of "..." + x + "..."
    var cartoona = `
      <div class="col-md-4 col-lg-3 text-center">
        <div class="card h-100 shadow-sm">
          <img src="${mohamed[i].url}" class="w-100" alt="${mohamed[i].title}">
          <div class="card-body">
            <h4 class="h6">${mohamed[i].title}</h4>
            <h6 class="text-muted">ID: ${mohamed[i].id} · album ${mohamed[i].albumId}</h6>
          </div>
        </div>
      </div>`;
    basket = basket + cartoona;
  }
  document.querySelector(".test").insertAdjacentHTML("beforeend", basket);
  shown = end;
  document.getElementById("more").classList.toggle("d-none", shown >= mohamed.length);
}

document.getElementById("more").onclick = showMore;
getApi();
