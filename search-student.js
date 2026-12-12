document.addEventListener("DOMContentLoaded", () => {
  console.log("JavaScript loaded successfully!");

  const search = document.getElementById("search");
  const tableBody = document.getElementById("tableBody");

  //   if (!search || !tableBody) {
  //     console.error("Search input or tableBody not found!");
  //     return;
  //   }

  async function searchStudent() {
    const searchValue = search.value.trim();

    // console.log("Searching for:", searchValue);

    if (!searchValue) {
      tableBody.innerHTML = "";
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:9500/search/${encodeURIComponent(searchValue)}`,
      );

      console.log("API Status:", response.status);

      if (!response.ok) {
        throw new Error("API request failed: " + response.status);
      }

      const students = await response.json();

      console.log("Students received:", students);

      tableBody.innerHTML = "";

      students.forEach((student) => {
        const row = document.createElement("tr");

        row.innerHTML = `
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.city}</td>
                    <td>${student.percentage}</td>
                `;

        tableBody.appendChild(row);
      });
    } catch (error) {
      console.error("Search error:", error);
    }
  }

  search.addEventListener("input", searchStudent);
});
