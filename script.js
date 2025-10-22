///*const boton2 = document.getElementById("boton-importante"); */
// const boton = document.querySelector(".button-apply-job");
//const botones = document.querySelectorAll(".button-apply-job");
//botones.forEach((boton) => {
//  boton.addEventListener("click", () => {
//  boton.textContent = "¡Aplicado!";
//boton.classList.add("is-applied");
//boton.disabled = true;
//alert("¡Gracias por tu interés en aplicar a este empleo!");
//});
//});

const jobsListinSection = document.querySelector(".jobs-listings");
/* console.log(jobsListinSection); */

jobsListinSection?.addEventListener("click", function (event) {
  /* 
  console.log("click event detected"); */
  const element = event.target;
  if (element.classList.contains("button-apply-job")) {
    element.textContent = "¡Aplicado!";
    element.classList.add("is-applied");
    element.disabled = true;
    alert("¡Gracias por tu interés en aplicar a este empleo!");
  }
});

const filter = document.querySelector("#filter-location");

filter.addEventListener("change", function (event) {
  /* const selectedValue = event.target.value; */
  const selectedValue = filter.value;
  /*   console.log("Selected value:", selectedValue); */
});
const filter0 = document.querySelector("#filter-technology");

filter.addEventListener("change", function (event) {
  const selectedValue = event.target.value;
  /*   console.log("Selected value:", selectedValue); */
});

/* list=jobs-listings 
id="prevBtn"
id="nextBtn"
pageinfo=card
*/

const filterSelectedValueDiv = document.getElementById("filter-selected-value");
console.log(filterSelectedValueDiv);
filter.addEventListener("change", function () {
  const jobs = document.querySelectorAll(".job-listing-card");

  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const limit = 3;
  let currentPage = 1;
  const totalPages = Math.ceil(jobs.length / limit);

  const selectedValue = filter.value;

  filterSelectedValueDiv.textContent = `Ubicación seleccionada: ${selectedValue}`;

  function renderList() {
    const start = (currentPage - 1) * limit;
    console.log("Start: ", start);
    const end = start + limit;
    console.log("End: ", end);
    const jobsArray = Array.from(
      document.querySelectorAll(".job-listing-card")
    );

    const paginatedItems = jobsArray.slice(start, end);
    console.log("pag: ", paginatedItems);

    paginatedItems.forEach((job) => {
      console.log(job.dataset.modalidad);
      console.log(job.dataset.technology);
      const modalidad = job.getAttribute("data-modalidad");
      const isShown = selectedValue === "" || selectedValue === modalidad;
      job.classList.toggle("is-hidden", !isShown);
    });

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
  }

  prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      renderList();
    }
  });
  nextBtn.addEventListener("click", () => {
    if (currentPage < totalPages) {
      currentPage++;
      renderList();
    }
  });
  console.log(renderList());

  renderList();

  /* jobs.forEach((job) => {
      console.log(job.dataset.modalidad);
      console.log(job.dataset.technology);
      const modalidad = job.getAttribute("data-modalidad");
      const isShown = selectedValue === "" || selectedValue === modalidad;
      job.classList.toggle("is-hidden", !isShown);
    });
  } */
});

/* const searchInput = document.querySelector("#empleos-search-input");

searchInput.addEventListener("input", function () {
  console.log(searchInput.value);
});

searchInput.addEventListener("blur", function () {
  console.log("se dispara cuando el campo pierde el foco");
});

const searchForm = document.querySelector("#empleos-search-form");

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  console.log("submit");
});

document.addEventListener("keydown", function (event) {
  console.log(event.key);
  console.log("exatapulsada la tecla", event.shiftKey);
  console.log("exatapulsada la tecla", event.ctrlKey);
  console.log("exatapulsada la tecla", event.altKey);
}); */
const containner = document.querySelector(".jobs-listings");
fetch("./data.json")
  .then((response) => {
    return response.json();
  })
  .then((jobs) => {
    /*     console.log(jobs); */
    jobs.forEach((job) => {
      const article = document.createElement("article");
      article.className = "job-listing-card";
      article.dataset.modalidad = job.data.modalidad;
      article.dataset.nivel = job.data.nivel;
      article.dataset.technology = job.data.technology;
      /* titulo": "Product Manager",
    "empresa": "NextGen Technologies",
    "ubicacion": "Madrid",
    "descripcion": "Estamos buscando un Product Manager con experiencia en la definición y lanzamiento de productos digitales. Se requiere capacidad analítica, liderazgo y conocimiento en metodologías ágiles.",
    "data": {
      "technology": "mobile",
      "modalidad": "madrid",
      "nivel": "senior"
    } */
      article.innerHTML = `<div>
                            <h3>${job.titulo}</h3>
                            <small>${job.empresa} | ${job.ubicacion}</small>
                            <p>${job.descripcion}</p>
                          </div>
                          <button class="button-apply-job">Aplicar</button>`;

      containner.appendChild(article);
    });
  });
