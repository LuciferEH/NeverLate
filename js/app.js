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