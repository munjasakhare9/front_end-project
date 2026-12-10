
document.addEventListener("DOMContentLoaded", function () {
  const apiUrl = "http://localhost:9500/getAll";
  const tableBody = document.getElementById("tableBody");

  fetch(apiUrl)
    .then((response) => response.json())
    .then((data) => {
      data.forEach((students) => {
        // Create a new table row
        const row = document.createElement("tr");

        row.innerHTML = `
          <td>${students.id}</td>
          <td>${students.name}</td>
          <td>${students.city}</td>
          <td>${students.percentage}</td>
        `;

        tableBody.appendChild(row);
      });
    })
    .catch((error) => {
      console.log("Error while API calling:", error);
    });
});
