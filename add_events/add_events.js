document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form");
  const token = localStorage.getItem("token");

  const register_tab = document.getElementById("register");
  const login_tab = document.getElementById("login");
  const profile_tab = document.getElementById("profile");
  const logout_tab = document.getElementById("logout");
  const add_event = document.getElementById("add-event");

  // Check login status
  if (token) {
    if (register_tab) register_tab.style.display = "none";
    if (login_tab) login_tab.style.display = "none";
    if (logout_tab) logout_tab.style.display = "block";
    if (profile_tab) profile_tab.style.display = "block";
    if (add_event) add_event.style.display = "block";
  } else {
    if (register_tab) register_tab.style.display = "block";
    if (login_tab) login_tab.style.display = "block";
    if (logout_tab) logout_tab.style.display = "none";
    if (profile_tab) profile_tab.style.display = "none";
    if (add_event) add_event.style.display = "none";

    window.location.href = "../index.html";
    return;
  }

  // Logout functionality
  if (logout_tab) {
    logout_tab.addEventListener("click", () => {
      fetch("https://bloodbridgebackend.onrender.com/account/logout/", {
        method: "GET",
        headers: {
          Authorization: "Token " + token,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          console.log("Logout response:", data);
          localStorage.removeItem("token");
          alert("Logged out successfully!");
          window.location.href = "../index.html";
        })
        .catch((err) => console.error("Error logging out:", err));
    });
  }

  // Event form submission
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      addEvent();
    });
  }
});

// Add event functionality
const addEvent = () => {
  const token = localStorage.getItem("token");
  const formData = new FormData();

  formData.append("title", document.getElementById("title").value);
  formData.append("description", document.getElementById("description").value);
  formData.append("location", document.getElementById("location").value);
  formData.append("blood_group", document.getElementById("blood_group").value);

  // Send both date and time
  formData.append("time", document.getElementById("event-date").value);

  formData.append("status", document.getElementById("status").value);

  // Display submitted data
  for (let [key, value] of formData.entries()) {
    console.log(key + ":", value);
  }

  // Send event data to backend
  fetch("https://bloodbridgebackend.onrender.com/event/add_event/", {
    method: "POST",
    headers: {
      Authorization: "Token " + token,
    },
    body: formData,
  })
    .then((res) => {
      if (!res.ok) {
        throw new Error("HTTP error! Status: " + res.status);
      }
      return res.json();
    })
    .then((data) => {
      console.log("Event adding response:", data);
      alert("Event added successfully!");
      window.location.href = "../all_events/all_events.html";
    })
    .catch((err) => {
      console.error("Error adding event:", err);
      alert("Failed to add event. Please check the browser console.");
    });
};
