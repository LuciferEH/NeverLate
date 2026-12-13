// Make sure to use these id elements in front end
var form = document.getElementById("deadline-form");
var titleInput = document.getElementById("title");
var courseInput = document.getElementById("course");
var dateInput = document.getElementById("due-date");
var timeInput = document.getElementById("due-time");
var searchInput = document.getElementById("search");
var filterCourse = document.getElementById("filter-course");
var reminderInput = document.getElementById("reminder-hours");
var notifyButton = document.getElementById("enable-notifications");
var cardsDiv = document.getElementById("cards");
var emptyMessage = document.getElementById("empty-message");

// Bro this is used for Data 
var deadlines = [];
var notifiedIds = [];

// used this for storage

function saveDeadlines() {
  localStorage.setItem("deadlines", JSON.stringify(deadlines));
}

function loadDeadlines() {
  var saved = localStorage.getItem("deadlines");
  if (saved) {
    deadlines = JSON.parse(saved);
    // dueDate was saved as text, so turn it back into a Date object
    for (var i = 0; i < deadlines.length; i++) {
      deadlines[i].dueDate = new Date(deadlines[i].dueDate);
    }
  }

  var savedNotified = localStorage.getItem("notifiedIds");
  if (savedNotified) {
    notifiedIds = JSON.parse(savedNotified);
  }

  var savedHours = localStorage.getItem("reminderHours");
  if (savedHours) {
    reminderInput.value = savedHours;
  } else {
    reminderInput.value = 5;
  }
}