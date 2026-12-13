// Getting HTML Elements
var form = document.getElementById("deadline-form");

var titleInput = document.getElementById("title");
var courseInput = document.getElementById("course");
var dateInput = document.getElementById("due-date");
var timeInput = document.getElementById("due-time");

var searchInput = document.getElementById("search");

var filterCourse = document.getElementById("filter-course");

if (!filterCourse) {
    filterCourse = document.getElementById("filter");
}

var reminderInput = document.getElementById("reminder-hours");
var notifyButton = document.getElementById("enable-notifications");

var cardsDiv = document.getElementById("cards");
var emptyMessage = document.getElementById("empty-message");

// variables
var deadlines = [];
var notifiedIds = [];

// saving deadline function

function saveDeadline(deadline) {
    var data = JSON.stringify(deadline);
    localStorage.setItem("deadlines", data);
}

// loading deadline function

function loadDeadlines() {

    try {

        // getting saved deadlines
        var saved = localStorage.getItem("deadlines");

        // checking if deadlines exist
        if (saved) {

            // converting string into array of objects
            deadlines = JSON.parse(saved);

            // converting dueDate strings into Date objects
            for (var i = 0; i < deadlines.length; i++) {

                deadlines[i].dueDate =
                    new Date(deadlines[i].dueDate);
            }
        }

        // loading notified IDs
        var savedNotified = localStorage.getItem("notifiedIds");

        if (savedNotified) {
            notifiedIds = JSON.parse(savedNotified);
        }

        // Load reminder hours
        var savedHours = localStorage.getItem("reminderHours");

        if (reminderInput) {

            if (savedHours) {
                reminderInput.value = savedHours;
            } else {
                reminderInput.value = 5;
            }
        }

    } catch (error) {

        // if saved data is incorrec I will start with empty arrays
        deadlines = [];
        notifiedIds = [];
    }
}
