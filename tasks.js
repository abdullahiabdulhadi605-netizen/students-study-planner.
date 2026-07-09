// ===============================
// TASKS MODULE
// ===============================

const taskForm = document.getElementById("task-form");

if (taskForm) {

    taskForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const taskName = document
            .getElementById("task-name")
            .value
            .trim();

        const subjectId = document
            .getElementById("task-subject")
            .value;

        if (taskName === "" || subjectId === "") {

            alert("Please fill all fields.");

            return;

        }

        const { data: userData } =
            await supabaseClient.auth.getUser();

        const user = userData.user;

        const { error } = await supabaseClient
            .from("tasks")
            .insert([
                {
                    user_id: user.id,
                    subject_id: subjectId,
                    task_name: taskName
                }
            ]);

        if (error) {

            alert(error.message);

            return;

        }

        taskForm.reset();
        
        loadTasks();

    });

}
// ===============================
// LOAD SUBJECTS INTO DROPDOWN
// ===============================

async function loadTaskSubjects() {

    const { data: userData } =
        await supabaseClient.auth.getUser();

    const user = userData.user;

    const { data, error } = await supabaseClient
        .from("subjects")
        .select("*")
        .eq("user_id", user.id)
        .order("subject_name");

    if (error) {
        console.log(error);
        return;
    }

    const select =
        document.getElementById("task-subject");

    select.innerHTML =
        `<option value="">Select Subject</option>`;

    data.forEach(subject => {

        select.innerHTML += `
            <option value="${subject.id}">
                ${subject.subject_name}
            </option>
        `;

    });

}
loadTaskSubjects();
loadTasks();

// ===============================
// TOGGLE TASK
// ===============================

async function toggleTask(id, completed) {

    const { error } = await supabaseClient
        .from("tasks")
        .update({
            completed: completed
        })
        .eq("id", id);

    if (error) {

        alert(error.message);

        return;

    }

    loadTasks();

}
// ===============================
// DELETE TASK
// ===============================

async function deleteTask(id) {

    const ok = confirm("Delete this task?");

    if (!ok) return;

    const { error } = await supabaseClient
        .from("tasks")
        .delete()
        .eq("id", id);

    if (error) {

        alert(error.message);

        return;

    }

    loadTasks();

}

// ===============================
// LOAD TASKS
// ===============================

async function loadTasks() {

    const { data: userData } =
        await supabaseClient.auth.getUser();

    const user = userData.user;

    const { data, error } = await supabaseClient
        .from("tasks")
        .select(`
            *,
            subjects(subject_name, subject_color)
        `)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

    if (error) {
        console.log(error);
        return;
    }

    const list = document.getElementById("tasks-list");

    list.innerHTML = "";
    
    // Dashboard Statistics
const tasksCount = document.getElementById("tasks-count");

if (tasksCount) {
    tasksCount.textContent = data.length;
}

const completedCount = document.getElementById("completed-count");

if (completedCount) {
    completedCount.textContent =
        data.filter(task => task.completed).length;
}
    const progress = document.getElementById("progress-percent");

if (progress) {

    const total = data.length;

    const completed = data.filter(task => task.completed).length;

    const percent =
        total === 0 ? 0 : Math.round((completed / total) * 100);

    progress.textContent = percent + "%";

}

    data.forEach(task => {

        list.innerHTML += `
            <div class="subject-card"
                 style="background:${task.subjects.subject_color};">

                <div style="display:flex;align-items:center;gap:10px;">

    <input
        type="checkbox"
        ${task.completed ? "checked" : ""}
        onchange="toggleTask(${task.id}, this.checked)">
        
        <div style="flex:1;">

    <h3>${task.task_name}</h3>

    <p>${task.subjects.subject_name}</p>

</div>

<button
    class="delete-btn"
    onclick="deleteTask(${task.id})">

    🗑

</button>

</div>

            </div>
        `;

    });

}