document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);

  document.getElementById("id").value = urlParams.get("id");
  document.getElementById("name").value = urlParams.get("name");
  document.getElementById("city").value = urlParams.get("city");
  document.getElementById("percentage").value = urlParams.get("percentage");
});

async function updateStudent() {
  //prevent default

  event.preventDefault();

  const id = document.getElementById("id").value;
  const name = document.getElementById("name").value;
  const city = document.getElementById("city").value;
  const percentage = document.getElementById("percentage").value;

  const student = { id, name, city, percentage };

  console.log("this is student data : " + student);

  try {
    const response = await fetch("http://localhost:9500/updateStudent", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(student),
    });

    if (response.ok) {
      alert("student updated successfully...");
      window.location.href = "view-student.html";
    }
  } catch (error) {
    console.log("error is comming while updating the student : " + error);
  }
}
