const addStudentBtn = document.getElementById("addStudentBtn");
const modalTitle = document.getElementById("modalTitle");
const saveStudentBtn = document.getElementById("saveStudentBtn");
const nameInput = document.getElementById("nameInput");
const rollInput = document.getElementById("rollInput");
const classInput = document.getElementById("classInput");
const ageInput = document.getElementById("ageInput");
const emailInput = document.getElementById("emailInput");
const studentTableBody = document.getElementById("studentTableBody");



function saveToLocalStorage(){
  localStorage.setItem("students" , JSON.stringify(students));
}





// Prepare modal for "Add"
addStudentBtn.addEventListener("click", () => {
  modalTitle.textContent = "Add Student";
});




let students = [];

const storedStudents = localStorage.getItem("students");

if (storedStudents){
  students = JSON.parse(storedStudents);
  renderStudents();
}


function saveStudent(){
  if(
    nameInput.value.trim() === "" ||
     rollInput.value.trim() === "")
     {
    alert("Fill the required inputs.");
    return;
  }


  const age = Number(ageInput.value);

  if (ageInput.value && (isNaN(age) || age <= 0 || age > 100)){
    alert("Enter a valid age.");
    return;
  }

  const email = emailInput.value.trim();
  if(email && !email.includes('@')){
    alert("Enter a valid email address");
    return;
  };


  const isDuplicateRoll = students.some((student ,index) =>{
    if (isEditMode && index === editIndex) return false;
    return student.rollNo === rollInput.value;
  });


  if (isDuplicateRoll){
    alert("Roll no already exits");
    return ;  
  }

  const student = {
    name: nameInput.value,
    rollNo: rollInput.value,
    class: classInput.value,
    age: ageInput.value,
    email: emailInput.value
  };

  
  


  if(isEditMode){
    students[editIndex] = student
    isEditMode = false;
    editIndex = null;
  }else{
    students.push(student);
  }


  saveToLocalStorage();

  renderStudents();


    // ✅ CLEAR FORM INPUTS 👇
  nameInput.value = "";
  rollInput.value = "";
  classInput.value = "";
  ageInput.value = "";
  emailInput.value = "";


  bootstrap.Modal.getInstance(
    document.getElementById("studentModal")
  ).hide();
}


function renderStudents() {
  studentTableBody.innerHTML = "";

  if (students.length === 0 ){
    let tr = document.createElement("tr");
      tr.innerHTML = `
      <td colspan="6" style="text-align:center;">
        No students added yet. Click "Add Student" to begin.
      </td>
    `;
    studentTableBody.appendChild(tr);
    return;
  }






  students.forEach((student , index)=>{
    let tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${student.rollNo}</td>
      <td>${student.name}</td>
      <td>${student.class}</td>
      <td>${student.age}</td>
      <td>${student.email}</td>
      <td><button class="btn btn-sm btn-outline-danger" onclick="deleteStudent(${index})">Delete</button>  <button class="btn btn-sm btn-outline-primary me-2" onclick ="editStudent(${index})"> Edit</button></td>
    `;

    studentTableBody.appendChild(tr);
  });
}



saveStudentBtn.addEventListener("click", saveStudent);



function deleteStudent(index){
  const isConfirmed = confirm("Are you sure you want to delete this students?");
  
  if(!isConfirmed){
    return;
  }


  students.splice(index , 1);
  saveToLocalStorage();
  renderStudents()

}

let isEditMode = false;
let editIndex = null;

function editStudent(index){
  const student = students[index];
  modalTitle.textContent = "Edit Student";

  nameInput.value = student.name;
  rollInput.value = student.rollNo;
  classInput.value = student.class;
  ageInput.value = student.age;
  emailInput.value = student.email;

  isEditMode = true;
  editIndex = index;

  new bootstrap.Modal(document.getElementById("studentModal")).show();



}