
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

function saveDeadlines() {
    var data = JSON.stringify(deadlines);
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

        // if saved data is incorrect, start with empty arrays
        deadlines = [];
        notifiedIds = [];
    }
}

// ADDING Deadline function

function addDeadline(event) {

    // preventing page from refreshing
    event.preventDefault();

    // getting values entered by the user

    var title = titleInput.value.trim();
    var course = courseInput.value.trim();
    var date = dateInput.value;
    var time = timeInput.value;

    // checking if any field is empty

    if (title === "" || course === "" ||
        date === "" || time === "") {

        alert("Please fill in every deadline field.");
        return;
    }

    // creating new deadline object

    var newDeadline = {

        id: Date.now() + "-" + Math.floor(Math.random() * 1000),

        title: title,

        course: course,

        dueDate: new Date(date + "T" + time),

        completed: false
    };

    // adding the object to the array
    deadlines.push(newDeadline);

    // saving updated deadlines
    saveDeadlines();

    // clearing the form
    form.reset();

    // displaying updated deadlines
    renderDeadlines();
}

// deleting deadline function

function deleteDeadline(id) {

    var newDeadlines = [];

    for (var i = 0; i < deadlines.length; i++) {

        if (deadlines[i].id !== id) {

            newDeadlines.push(deadlines[i]);
        }
    }

    deadlines = newDeadlines;

    saveDeadlines();

    renderDeadlines();
}

// marking deadline complete function

function toggleDeadline(id) {

    for (var i = 0; i < deadlines.length; i++) {

        if (deadlines[i].id === id) {

            deadlines[i].completed = !deadlines[i].completed;
        }
    }

    saveDeadlines();

    renderDeadlines();
}

// updating course filter 

function updateCourseFilter() {

    if (!filterCourse) {
        return;
    }

    var selectedCourse = filterCourse.value;

    var courses = [];

    for (var i = 0; i < deadlines.length; i++) {

        var course = deadlines[i].course;

        var found = false;

        for (var j = 0; j < courses.length; j++) {

            if (courses[j] === course) {
                found = true;
            }
        }

        if (!found) {
            courses.push(course);
        }
    }

    filterCourse.innerHTML = '<option value="all">All Courses</option>';

    for (var i = 0; i < courses.length; i++) {

        var option = document.createElement("option");

        option.value = courses[i];
        option.textContent = courses[i];

        filterCourse.appendChild(option);
    }

    filterCourse.value = selectedCourse;

    if (filterCourse.value !== selectedCourse) {
        filterCourse.value = "all";
    }
}

// getting deadline status

function getDeadlineState(deadline) {

    var now = new Date();

    var difference = deadline.dueDate - now;

    if (deadline.completed) {
        return "Completed";
    }

    if (difference < 0) {
        return "Overdue";
    }

    var hours = Math.floor(difference / (1000 * 60 * 60));

    if (hours < 24) {
        return "Due Soon";
    }

    return "Upcoming";
}

// displaying deadlines

function renderDeadlines() {

    updateCourseFilter();

    cardsDiv.innerHTML = "";

    var searchText = "";

    if (searchInput) {
        searchText = searchInput.value.toLowerCase();
    }

    var selectedCourse = "all";

    if (filterCourse) {
        selectedCourse = filterCourse.value;
    }

    var visibleDeadlines = [];