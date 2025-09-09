let cars = [];

document.getElementById("carForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const model = document.getElementById("model").value.trim();
  const brand = document.getElementById("brand").value.trim();
  const price = document.getElementById("price").value.trim();
  const color = document.getElementById("color").value.trim();

  cars.push({ model, brand, price, color });

  this.reset();
  renderTable();
});

function renderTable() {
  const tbody = document.querySelector("#carTable tbody");
  tbody.innerHTML = "";

  cars.forEach((car, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${car.model}</td>
      <td>${car.brand}</td>
      <td>₹${car.price}</td>
      <td>${car.color}</td>
      <td>
        <button onclick="editCar(${index})">Edit</button>
        <button onclick="deleteCar(${index})">Delete</button>
      </td>
    `;

    tbody.appendChild(row);
  });
}

function editCar(index) {
  const tbody = document.querySelector("#carTable tbody");
  const row = tbody.rows[index];
  const car = cars[index];

  row.innerHTML = `
    <td><input type="text" id="editModel${index}" value="${car.model}"></td>
    <td><input type="text" id="editBrand${index}" value="${car.brand}"></td>
    <td><input type="number" id="editPrice${index}" value="${car.price}"></td>
    <td><input type="text" id="editColor${index}" value="${car.color}"></td>
    <td>
      <button onclick="saveCar(${index})">Save Changes</button>
      <button onclick="deleteCar(${index})">Delete</button>
    </td>
  `;
}

function saveCar(index) {
  const model = document.getElementById(`editModel${index}`).value.trim();
  const brand = document.getElementById(`editBrand${index}`).value.trim();
  const price = document.getElementById(`editPrice${index}`).value.trim();
  const color = document.getElementById(`editColor${index}`).value.trim();

  cars[index] = { model, brand, price, color };
  renderTable();
}

function deleteCar(index) {
  cars.splice(index, 1);
  renderTable();
}
