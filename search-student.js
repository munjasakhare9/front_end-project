document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("search");
  const tableBody = document.getElementById("tableBody");

  async function searchStudent() {
    try {
      const searchValue = search.value.trim();

      // Clear table if search is empty
      if (!searchValue) {
        tableBody.innerHTML = "";
        return;
      }

      const response = await fetch(
        "http://localhost:9500/search/" + encodeURIComponent(searchValue),
      );

      if (!response.ok) {
        throw new Error("Failed to fetch students");
      }

      const students = await response.json();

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
      console.error("Error fetching students:", error);
    }
  }

  search.addEventListener("input", searchStudent);
});
