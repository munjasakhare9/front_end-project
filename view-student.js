document.addEventListener("DOMContentLoaded", fetchStudent);

async function fetchStudent() {
  try {
    const response = await fetch("http://localhost:9500/getAll");

    if (response.ok) {
      const students = await response.json();
      const tableBody = document.getElementById("tableBody");
      tableBody.innerHTML = "";

      students.forEach((student) => {
        // Create a new table row
        const row = document.createElement("tr");

        row.innerHTML = `
          <td>${student.id}</td>
          <td>${student.name}</td>
          <td>${student.city}</td>
          <td>${student.percentage}</td>
          <td id="Container">
          <button onclick="deleteStudent(${student.id})">Delete</button>
          <button id="update" onclick="updateStudent(${student.id}, '${student.name}', '${student.city}', ${student.percentage})">Update</button>
          </td>
        `;

        tableBody.appendChild(row);
      });
    }
  } catch (error) {
    console.log("error is comming which fetching student data" + error);
  }
}

async function deleteStudent(id) {
  const baseUrl = "http://localhost:9500/deleteStudent/" + id;

  try {
    const response = await fetch(baseUrl, {
      method: "DELETE",
    });

    if (response.ok) {
      alert("Student deleted successfully...");
      fetchStudent();
    } else {
      alert("Unable to delete student");
    }
  } catch (error) {
    console.log("Error while deleting student:", error);
  }
}

function updateStudent(id, name, city, percentage) {
  window.location.href = `update-student.html?id=${id}&name=${name}&city=${city}&percentage=${percentage}`;
}
