const STORAGE_KEY = "studenthub_records_v1";

const starterStudents = [
  { id: "STU1001", name: "Ananya Kumar", email: "ananya@example.com", department: "Information Technology", status: "Active" },
  { id: "STU1002", name: "Rahul Sharma", email: "rahul@example.com", department: "Computer Science", status: "Active" },
  { id: "STU1003", name: "Meera S", email: "meera@example.com", department: "Electronics", status: "Inactive" },
  { id: "STU1004", name: "Karthik Raj", email: "karthik@example.com", department: "Mechanical", status: "Active" }
];

const $ = (id) => document.getElementById(id);
const dialog = $("studentDialog");
let students = loadStudents();

function loadStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : starterStudents;
  } catch {
    return starterStudents;
  }
}
function saveStudents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}
function makeId() {
  return "STU" + Date.now().toString().slice(-7);
}
function render() {
  const query = $("searchInput").value.trim().toLowerCase();
  const department = $("departmentFilter").value;
  const filtered = students.filter(s =>
    (!department || s.department === department) &&
    [s.name, s.email, s.id, s.department].some(v => v.toLowerCase().includes(query))
  );

  $("studentTable").innerHTML = filtered.map(s => `
    <tr>
      <td><span class="student-name">${escapeHtml(s.name)}</span><span class="student-sub">Student profile</span></td>
      <td>${escapeHtml(s.id)}</td>
      <td>${escapeHtml(s.department)}</td>
      <td>${escapeHtml(s.email)}</td>
      <td><span class="pill ${s.status === "Active" ? "active" : "inactive"}">${escapeHtml(s.status)}</span></td>
      <td><div class="actions"><button class="small-btn" data-edit="${escapeHtml(s.id)}">Edit</button><button class="small-btn delete-btn" data-delete="${escapeHtml(s.id)}">Delete</button></div></td>
    </tr>`).join("");

  $("emptyState").classList.toggle("hidden", filtered.length !== 0);
  $("totalStudents").textContent = students.length;
  $("activeStudents").textContent = students.filter(s => s.status === "Active").length;
  $("departmentCount").textContent = new Set(students.map(s => s.department)).size;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}
function openAdd() {
  $("studentForm").reset();
  $("studentKey").value = "";
  $("dialogTitle").textContent = "Add student";
  dialog.showModal();
}
function openEdit(id) {
  const s = students.find(item => item.id === id);
  if (!s) return;
  $("studentKey").value = s.id;
  $("name").value = s.name;
  $("email").value = s.email;
  $("department").value = s.department;
  $("status").value = s.status;
  $("dialogTitle").textContent = "Edit student";
  dialog.showModal();
}
$("addStudentBtn").addEventListener("click", openAdd);
$("closeDialog").addEventListener("click", () => dialog.close());
$("cancelBtn").addEventListener("click", () => dialog.close());
$("searchInput").addEventListener("input", render);
$("departmentFilter").addEventListener("change", render);

$("studentForm").addEventListener("submit", event => {
  event.preventDefault();
  const key = $("studentKey").value;
  const record = {
    id: key || makeId(),
    name: $("name").value.trim(),
    email: $("email").value.trim(),
    department: $("department").value,
    status: $("status").value
  };
  const duplicate = students.some(s => s.email.toLowerCase() === record.email.toLowerCase() && s.id !== key);
  if (duplicate) {
    alert("A student with this email address already exists.");
    return;
  }
  if (key) students = students.map(s => s.id === key ? record : s);
  else students.push(record);
  saveStudents();
  render();
  dialog.close();
});

$("studentTable").addEventListener("click", event => {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;
  if (editId) openEdit(editId);
  if (deleteId) {
    const student = students.find(s => s.id === deleteId);
    if (student && confirm(`Delete ${student.name}'s record?`)) {
      students = students.filter(s => s.id !== deleteId);
      saveStudents();
      render();
    }
  }
});

$("exportBtn").addEventListener("click", () => {
  const header = ["Student ID", "Name", "Email", "Department", "Status"];
  const rows = students.map(s => [s.id, s.name, s.email, s.department, s.status]);
  const csv = [header, ...rows].map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "student-records.csv";
  link.click();
  URL.revokeObjectURL(url);
});

render();
