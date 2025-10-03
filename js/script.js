let tasks = [];
let currentPage = 1;
const itemsPerPage = 5;

// ====== Local Storage Functions ======
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
    renderTasks();
}

// ====== Add Task ======
function addTask() {
    const taskInput = document.getElementById("taskInput");
    const dateInput = document.getElementById("dateInput");
    const task = taskInput.value.trim();
    const date = dateInput.value;

    if (task === "" || date === "") {
        alert("Isi tugas dan tanggal terlebih dahulu!");
        return;
    }

    tasks.push({ task, date, status: "Belum Selesai" });
    saveTasks(); // simpan ke localStorage
    taskInput.value = "";
    dateInput.value = "";
    renderTasks();
}

// ====== Render Tasks + Pagination ======
function renderTasks() {
    const tbody = document.getElementById("todoTableBody");
    tbody.innerHTML = "";

    // Hitung pagination
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedTasks = tasks.slice(startIndex, endIndex);

    paginatedTasks.forEach((t, index) => {
        const row = `
      <tr>
        <td>${t.task}</td>
        <td>${t.date}</td>
        <td>${t.status}</td>
        <td>
          <button class="action-btn" onclick="toggleStatus(${startIndex + index})">
            <i class="fa-solid fa-check"></i>
          </button>
          <button class="action-btn" onclick="deleteTask(${startIndex + index})">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `;
        tbody.innerHTML += row;
    });

    renderPagination();
}

function renderPagination() {
    const pagination = document.getElementById("pagination");
    pagination.innerHTML = "";

    const totalPages = Math.ceil(tasks.length / itemsPerPage);

    if (totalPages <= 1) return;

    // tombol Prev
    if (currentPage > 1) {
        const prevBtn = `<button onclick="changePage(${currentPage - 1})">Prev</button>`;
        pagination.innerHTML += prevBtn;
    }

    // nomor halaman
    for (let i = 1; i <= totalPages; i++) {
        pagination.innerHTML += `
      <button onclick="changePage(${i})" ${i === currentPage ? "style='background:#ff6fae;color:#fff;'" : ""}>
        ${i}
      </button>
    `;
    }

    // tombol Next
    if (currentPage < totalPages) {
        const nextBtn = `<button onclick="changePage(${currentPage + 1})">Next</button>`;
        pagination.innerHTML += nextBtn;
    }
}

function changePage(page) {
    currentPage = page;
    renderTasks();
}

// ====== Task Actions ======
function toggleStatus(index) {
    tasks[index].status =
        tasks[index].status === "Belum Selesai" ? "Selesai" : "Belum Selesai";
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    if ((currentPage - 1) * itemsPerPage >= tasks.length && currentPage > 1) {
        currentPage--; // jika halaman kosong, geser ke halaman sebelumnya
    }
    saveTasks();
    renderTasks();
}

function deleteAll() {
    if (confirm("Yakin mau hapus semua tugas?")) {
        tasks = [];
        currentPage = 1;
        saveTasks();
        renderTasks();
    }
}

function filterTasks() {
    const filtered = tasks.filter(t => t.status === "Selesai");
    const tbody = document.getElementById("todoTableBody");
    tbody.innerHTML = "";

    filtered.forEach((t, index) => {
        const row = `
      <tr>
        <td>${t.task}</td>
        <td>${t.date}</td>
        <td>${t.status}</td>
        <td>
          <button class="action-btn" onclick="toggleStatus(${index})">
            <i class="fa-solid fa-check"></i>
          </button>
          <button class="action-btn" onclick="deleteTask(${index})">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `;
        tbody.innerHTML += row;
    });

    document.getElementById("pagination").innerHTML = ""; // filter tidak ada pagination
}

// ====== Load tasks saat halaman pertama kali dibuka ======
window.onload = function () {
    loadTasks();
};
