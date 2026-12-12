function redirectToViewStudent() {
  window.location.href = "view-student.html";
}

function redirectToaddStudent() {
  window.location.href = "addStudent.html";
}

function redirectToUpdateStudent() {
  window.location.href = "view-student.html";
}

function redirectToDeleteStudent() {
  window.location.href = "view-student.html";
}
document.getElementById("year").textContent = new Date().getFullYear();

document.querySelector(".action-grid").addEventListener("click", (e) => {
  const btn = e.target.closest(".action-btn");
  if (!btn) return;
  const action = btn.dataset.action;
  // route to your existing handlers, e.g.:
  switch (action) {
    case "add":
      redirectToaddStudent();
      break;
    case "view":
      redirectToViewStudent();
      break;
    case "update":
      redirectToUpdateStudent();
      break;
    case "delete":
      redirectToDeleteStudent();
      break;
    case "find":
      /* ... */ break;
  }
});
