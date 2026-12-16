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

    // NEW: less than 1 hour left
    if (difference < 1000 * 60 * 60) {
        return "Urgent";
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

    // ffiltering deadlines

    for (var i = 0; i < deadlines.length; i++) {

        var deadline = deadlines[i];

        var matchesSearch =
            deadline.title.toLowerCase().includes(searchText) ||
            deadline.course.toLowerCase().includes(searchText);

        var matchesCourse =
            selectedCourse === "all" ||
            deadline.course === selectedCourse;

        if (matchesSearch && matchesCourse) {

            visibleDeadlines.push(deadline);
        }
    }

    // sorting deadlines using bubble sort

    for (var i = 0; i < visibleDeadlines.length; i++) {

        for (var j = 0; j < visibleDeadlines.length - 1; j++) {

            if (visibleDeadlines[j].dueDate >
                visibleDeadlines[j + 1].dueDate) {

                var temp = visibleDeadlines[j];

                visibleDeadlines[j] = visibleDeadlines[j + 1];

                visibleDeadlines[j + 1] = temp;
            }
        }
    }

    // showing empty message

    if (visibleDeadlines.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";
    }

    // creating deadline cards

    for (var i = 0; i < visibleDeadlines.length; i++) {

        var deadline = visibleDeadlines[i];

        var card = document.createElement("div");

        card.className = "deadline-card";

        // NEW: add a colour class depending on the status
        var state = getDeadlineState(deadline);

        if (state === "Completed") {
            card.className += " done";
        } else if (state === "Overdue" || state === "Urgent") {
            card.className += " urgent";
        } else if (state === "Due Soon") {
            card.className += " soon";
        } else {
            card.className += " later";
        }

        var heading = document.createElement("h3");

        heading.textContent = deadline.title;

        var course = document.createElement("p");

        course.textContent = "Course: " + deadline.course;

        var date = document.createElement("p");

        date.textContent = "Due: " + deadline.dueDate.toLocaleString();

        var status = document.createElement("p");

        status.textContent = "Status: " + getDeadlineState(deadline);

        var completeButton = document.createElement("button");

        completeButton.textContent =
            deadline.completed ? "Undo" : "Complete";

        completeButton.addEventListener("click", function(id) {

            return function() {
                toggleDeadline(id);
            };

        }(deadline.id));

        var deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function(id) {

            return function() {
                deleteDeadline(id);
            };

        }(deadline.id));

        card.appendChild(heading);
        card.appendChild(course);
        card.appendChild(date);
        card.appendChild(status);
        card.appendChild(completeButton);
        card.appendChild(deleteButton);

        cardsDiv.appendChild(card);
    }
}

// NOTIFICATIONS

function enableNotifications() {

    if (!("Notification" in window)) {

        alert("Your browser does not support notifications.");
        return;
    }

    Notification.requestPermission().then(function(permission) {

        if (permission === "granted") {

            alert("Notifications enabled!");

        } else {

            alert("Notification permission denied.");
        }
    });
}


// CHECKING DEADLINE REMINDER

function checkReminders() {

    if (!("Notification" in window)) {
        return;
    }

    if (Notification.permission !== "granted") {
        return;
    }

    var reminderHours = 5;

    if (reminderInput) {

        reminderHours = Number(reminderInput.value);
    }

    for (var i = 0; i < deadlines.length; i++) {

        var deadline = deadlines[i];

        if (deadline.completed) {
            continue;
        }

        var difference = deadline.dueDate - new Date();

        var hoursLeft = difference / (1000 * 60 * 60);

        if (hoursLeft > 0 && hoursLeft <= reminderHours) {

            if (!notifiedIds.includes(deadline.id)) {

                new Notification("Upcoming Deadline", {

                    body: deadline.title + " is due soon!"

                });

                notifiedIds.push(deadline.id);

                localStorage.setItem(
                    "notifiedIds",
                    JSON.stringify(notifiedIds)
                );
            }
        }
    }
}

// Event listners

form.addEventListener("submit", addDeadline);

if (searchInput) {

    searchInput.addEventListener("input", renderDeadlines);
}

if (filterCourse) {

    filterCourse.addEventListener("change", renderDeadlines);
}

if (notifyButton) {

    notifyButton.addEventListener("click", enableNotifications);
}

if (reminderInput) {

    reminderInput.addEventListener("change", function() {

        localStorage.setItem("reminderHours", reminderInput.value);

    });
}

// STARTING APPLICATION

loadDeadlines();

renderDeadlines();

setInterval(checkReminders, 60000);

// NEW: refresh the cards every minute so the colours update with time
setInterval(renderDeadlines, 60000);