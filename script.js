// ADD Employee

var employees = JSON.parse(localStorage.getItem("employees")) || [];
var addForm = document.getElementById("addemployeeform");

if (addForm) {
    addForm.addEventListener("submit", function(event) {
        event.preventDefault();

        var firstname = document.getElementById("firstname").value;
        var lastname = document.getElementById("lastname").value;
        var email = document.getElementById("email").value;
        var department = document.getElementById("department").value;
        var salary = document.getElementById("salary").value;
        var hiredate = document.getElementById("hiredate").value;

        if (firstname === "" || lastname === "" || email === "" || department === "" || salary === "" || hiredate === "") 
            {
            document.querySelector(".addmessage").innerText = " All fields are not filled !!!";
            document.querySelector(".addmessage").style.color = "red";
            return;
        }

          var employee = {
            id: Date.now(),
            firstname: firstname,
            lastname: lastname,
            email: email,
            department: department,
            salary: salary,
            hiredate: hiredate,
            isActive: true 
        };


        employees.push(employee);
        localStorage.setItem("employees", JSON.stringify(employees));

        document.querySelector(".addmessage").innerText = "Employee details added successfully.";
        document.querySelector(".addmessage").style.color = "green";

        document.getElementById("addemployeeform").reset();    
    });
    }
    
// view employee

var tablebody = document.getElementById("tablebody");
if (tablebody) {
    var employees = JSON.parse(localStorage.getItem("employees")) || [];
    tablebody.innerHTML = "";
    for (var i = 0; i < employees.length; i++) {
         var status = "Inactive";
        if (employees[i].isActive === true) {
             status = "Active";
        }
            tablebody.innerHTML += `
                <tr>
                    <td>${employees[i].id}</td>
                    <td>${employees[i].firstname}</td>
                    <td>${employees[i].lastname}</td>
                    <td>${employees[i].email}</td>
                    <td>${employees[i].department}</td>
                    <td>${employees[i].salary}</td>
                    <td>${employees[i].hiredate}</td>
                    <td class="${employees[i].isActive ? 'active' : 'inactive'}">${status}</td>
                </tr>`;
        }
    }

// delete employee

var deleteform = document.getElementById("deleteEmployeeform");

if (deleteform) {
    deleteform.addEventListener("submit", function(event) {
        event.preventDefault();

        var deleteId = document.getElementById("employeeid").value;
        var employees = JSON.parse(localStorage.getItem("employees")) || [];
        var flag = false;
        for (var i = 0; i < employees.length; i++) {
            if (employees[i].id ==Number( deleteId)) {
                employees[i].isActive = false;  
                flag = true;
                break;
            }
        }
        localStorage.setItem("employees", JSON.stringify(employees));
        if (flag) {
            document.querySelector(".deletemessage").innerText = " !! Employee deleted successfully !!";
            document.querySelector(".deletemessage").style.color = "green";
        } else {
            document.querySelector(".deletemessage").innerText = " !! Employee ID not found !!";
            document.querySelector(".deletemessage").style.color = "red";
        }

        document.getElementById("deleteEmployeeform").reset();
    })
}


// update Employee

var oldemployeeId = null;
let searchform = document.getElementById("searchemployeeform");
if (searchform)
     {
    searchform.addEventListener("submit", function(event) {
        event.preventDefault();
        var searchId = document.getElementById("searchid").value;
        var employees = JSON.parse(localStorage.getItem("employees")) || [];
        var foundemployee = null;
        for (var i = 0; i < employees.length; i++) {
            if (employees[i].id == searchId) {
                foundemployee = employees[i];
                break;
            }
        }
        if (foundemployee)
             {
                oldemployeeId = foundemployee.id;
                document.getElementById("updatefirstname").value = foundemployee.firstname;
                document.getElementById("updatelastname").value = foundemployee.lastname;
                document.getElementById("updateEmail").value = foundemployee.email;
                document.getElementById("updatedepartment").value = foundemployee.department;
                document.getElementById("updatesalary").value = foundemployee.salary;
                document.getElementById("updatehiredate").value = foundemployee.hiredate;
                document.getElementById("updateEmployeeform").style.display = "block";
                 document.querySelector(".updatemessage").innerText = "";
        } 
         else {
            document.getElementById("updateEmployeeform").style.display = "none";
            document.querySelector(".updatemessage").innerText = "!! No Empoyee Found in this 'ID' !!";
            document.querySelector(".updatemessage").style.color = "red";
        }
    });
}
var updateform = document.getElementById("updateEmployeeform");
if (updateform) {
    updateform.addEventListener("submit", function(event) {
        event.preventDefault();
        var employees = JSON.parse(localStorage.getItem("employees")) || [];
        for (var i = 0; i < employees.length; i++) {
            if (employees[i].id == oldemployeeId) {
                employees[i].firstname = document.getElementById("updatefirstname").value;
                employees[i].lastname = document.getElementById("updatelastname").value;
                employees[i].email = document.getElementById("updateEmail").value;
                employees[i].department = document.getElementById("updatedepartment").value;
                employees[i].salary = document.getElementById("updatesalary").value;
                employees[i].hiredate = document.getElementById("updatehiredate").value;
                break;
            }
        }
        localStorage.setItem("employees", JSON.stringify(employees));

        document.querySelector(".updatemessage").innerText = " !!Employee details updated successfully !!";
        document.querySelector(".updatemessage").style.color = "green";
    });
}


//Get By id 

var getform = document.getElementById("getemployeeform");

if (getform) {
    getform.addEventListener("submit", function(event) {
        event.preventDefault();
        var searchId = document.getElementById("getemployeeid").value;
        var employees = JSON.parse(localStorage.getItem("employees")) || [];
        var getemployee = null;

        for (var i = 0; i < employees.length; i++) {
            if (employees[i].id == Number(searchId)) {
                getemployee = employees[i];
                break;
            }
        }

         if (getemployee == null) {
            document.querySelector(".getmessage").innerText = "!! Employee not found !!";
            document.querySelector(".getmessage").style.color = "red";
            document.getElementById("getTable").style.display = "none";
            return;
        }


        if (getemployee.isActive === false) {
            document.querySelector(".getmessage").innerText = "!! Employee is inactive !!";
            document.querySelector(".getmessage").style.color = "red";
            document.getElementById("getTable").style.display = "none";
            return;
        }

        document.querySelector(".getmessage").innerText = " !! Employee found successfully !!";
        document.querySelector(".getmessage").style.color = "green";

        var status = "Inactive";
        if (getemployee.isActive === true) {
            status = "Active";
        }
        document.getElementById("getTable").style.display = "table";
        document.getElementById("getbody").innerHTML = `
            <tr>
                <td>${getemployee.id}</td>
                <td>${getemployee.firstname}</td>
                <td>${getemployee.lastname}</td>
                <td>${getemployee.email}</td>
                <td>${getemployee.department}</td>
                <td>${getemployee.salary}</td>
                <td>${getemployee.hiredate}</td>
                <td>${status}</td>
            </tr>`;
    });
}















    