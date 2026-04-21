let courses = [
  {
    title: "Frontend Development",
    faculty: "Mr. Sai Reddy",
    dept: "Computer",
    seats: 25,
  },

  {
    title: "Data Structures",
    faculty: "Dr. Sreekar Reddy",
    dept: "Computer",
    seats: 10,
  },

  {
    title: "Thermodynamics",
    faculty: "Dr. Amulya ",
    dept: "Engineering",
    seats: 5,
  },

  {
    title: "Organic Chemistry",
    faculty: "Dr. Sowmya",
    dept: "Science",
    seats: 18,
  },
];




function displayCourses(list) {
  let html = "";

  list.forEach((course, index) => {
    html += `

<div class="card">

<span class="tag">${course.seats} seats</span>

<h3>${course.title}</h3>

<p>${course.faculty}</p>

<p>${course.dept}</p>

<button class="enroll" onclick="enroll(${index})">
Enroll
</button>

</div>

`;
  });

  document.getElementById("courseList").innerHTML = html;
}

displayCourses(courses);





function addCourse() {
  let newCourse = {
    title: title.value,
    faculty: faculty.value,
    dept: dept.value,
    seats: Number(seats.value),
  };

  courses.push(newCourse);

  displayCourses(courses);

  title.value = "";
  faculty.value = "";
  seats.value = "";
}





function enroll(index) {
  if (courses[index].seats > 0) {
    courses[index].seats--;

    alert("Enrollment successful");
  } else {
    alert("No seats available");
  }

  displayCourses(courses);
}




searchInput.addEventListener("input", () => {
  let value = searchInput.value.toLowerCase();

  let filtered = courses.filter((c) => c.title.toLowerCase().includes(value));

  displayCourses(filtered);
});




deptFilter.addEventListener("change", () => {
  let value = deptFilter.value;

  if (value == "all") {
    displayCourses(courses);
  } else {
    displayCourses(courses.filter((c) => c.dept == value));
  }
});




availableOnly.addEventListener("change", () => {
  if (availableOnly.checked) {
    displayCourses(courses.filter((c) => c.seats > 0));
  } else {
    displayCourses(courses);
  }
});




function sortSeats(type) {
  if (type == "low") {
    courses.sort((a, b) => a.seats - b.seats);
  } else {
    courses.sort((a, b) => b.seats - a.seats);
  }

  displayCourses(courses);
}
