async function login() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username,
            password
        })
    });

    const data = await response.json();

    console.log(data);

    if (data.success === true) {

        alert("Login Successful!");

        window.location.href = "dashboard.html";

    } else {

        alert(data.message);

        document.getElementById("message").innerHTML = data.message;

    }

}


async function addEmployee() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const department = document.getElementById("department").value.trim();
    const salary = document.getElementById("salary").value;

    // Validation
    if (name === "") {
        alert("Enter Employee Name");
        return;
    }

    if (email === "") {
        alert("Enter Email");
        return;
    }

    if (!email.includes("@")) {
        alert("Please enter a valid Email");
        return;
    }

    if (department === "") {
        alert("Enter Department");
        return;
    }

    if (salary === "" || Number(salary) <= 0) {
        alert("Salary must be greater than 0");
        return;
    }

    const response = await fetch("http://localhost:3000/addEmployee", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            email,
            department,
            salary
        })
    });

    const data = await response.json();

    if (data.success) {

        document.getElementById("message").innerHTML = data.message;
        document.getElementById("message").style.color = "green";

        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("department").value = "";
        document.getElementById("salary").value = "";

    } else {

        document.getElementById("message").innerHTML = data.message;
        document.getElementById("message").style.color = "red";

    }
}
async function loadEmployees() {

    const response = await fetch("http://localhost:3000/employees");

    const employees = await response.json();

    let rows = "";

    employees.forEach(emp => {

   rows += `
<tr>

<td>${emp.id}</td>
<td>${emp.name}</td>
<td>${emp.email}</td>
<td>${emp.department}</td>
<td>${emp.salary}</td>

<td>
<button onclick="editEmployee(
${emp.id},
'${emp.name}',
'${emp.email}',
'${emp.department}',
${emp.salary}
)">
Edit</button>

<button onclick="deleteEmployee(${emp.id})">
Delete
</button>
</td>

</tr>
`;

    });

    document.getElementById("employeeTable").innerHTML = rows;

}
function editEmployee(id, name, email, department, salary){

    const newName = prompt("Enter Name", name);
    const newEmail = prompt("Enter Email", email);
    const newDepartment = prompt("Enter Department", department);
    const newSalary = prompt("Enter Salary", salary);

    updateEmployee(id, newName, newEmail, newDepartment, newSalary);

}
async function updateEmployee(id,name,email,department,salary){

    const response = await fetch("http://localhost:3000/updateEmployee",{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            id,
            name,
            email,
            department,
            salary
        })

    });

    const data = await response.json();

    alert(data.message);

    loadEmployees();

}
async function deleteEmployee(id) {

    const confirmDelete = confirm("Are you sure you want to delete this employee?");

    if (!confirmDelete) return;

    const response = await fetch("http://localhost:3000/deleteEmployee/" + id, {

        method: "DELETE"

    });

    const data = await response.json();

    alert(data.message);

    loadEmployees();

}
async function searchEmployee() {

    const keyword = document.getElementById("search").value.toLowerCase();

    const rows = document.querySelectorAll("#employeeTable tr");

    rows.forEach(row => {

        const text = row.innerText.toLowerCase();

        if(text.includes(keyword)){
            row.style.display="";
        }else{
            row.style.display="none";
        }

    });

}
function logout() {

    if (confirm("Are you sure you want to logout?")) {
        window.location = "login.html";
    }

}