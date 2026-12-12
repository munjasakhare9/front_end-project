async function handleSubmit(event) {
  event.preventDefault();

  //get values

  const name = document.getElementById("name").value;
  const city = document.getElementById("city").value;
  const percentage = document.getElementById("percentage").value;

  const student = { name, city, percentage };
  console.log("this your student data : " + JSON.stringify(student));

  const baseUrl = "http://localhost:9500/addStudent";

  try {
    const response = await fetch(baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(student),
    });

    if (response.ok) {
      alert("Student added successfully...");
    }
  } catch (error) {
    console.log("error is comming while adding student " + error);
  }
}

function viewStudent() {
  window.location.href = "view-student.html";
}
