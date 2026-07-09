// ===============================
// SUBJECTS MODULE
// ===============================

const subjectForm = document.getElementById("subject-form");

// Load all subjects
async function loadSubjects() {

    const { data: userData, error: userError } =
        await supabaseClient.auth.getUser();

    if (userError || !userData.user) return;

    const user = userData.user;

    const { data, error } = await supabaseClient
        .from("subjects")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

    if (error) {
        console.error(error);
        return;
    }

    const list = document.getElementById("subjects-list");

    if (!list) return;

    list.innerHTML = "";

    const counter = document.getElementById("subjects-count");

    if (counter) {
        counter.textContent = data.length;
    }

    data.forEach(subject => {

        list.innerHTML += `
            <div class="subject-card"
                style="background:${subject.subject_color};">

                <h3>${subject.subject_name}</h3>

              <div class="subject-actions">

    <button
        class="edit-btn"
        onclick="editSubject(${subject.id})">
        ✏️ Edit
    </button>

    <button
        class="delete-btn"
        onclick="deleteSubject(${subject.id})">
        🗑 Delete
    </button>

</div>

</div>
        `;

    });

}

// Add Subject
if (subjectForm) {

    subjectForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const subjectName = document
            .getElementById("subject-name")
            .value
            .trim();

        const subjectColor = document
            .getElementById("subject-color")
            .value;

        if (subjectName === "") {
            alert("Please enter a subject name.");
            return;
        }

        const { data: userData, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError || !userData.user) {
            alert("Please login again.");
            return;
        }

        const user = userData.user;

        const { error } = await supabaseClient
            .from("subjects")
            .insert([
                {
                    user_id: user.id,
                    subject_name: subjectName,
                    subject_color: subjectColor
                }
            ]);

        if (error) {
            alert(error.message);
            return;
        }

        subjectForm.reset();

        loadSubjects();

    });

}

// Delete Subject
async function deleteSubject(id) {

    const ok = confirm("Delete this subject?");

    if (!ok) return;

    const { error } = await supabaseClient
        .from("subjects")
        .delete()
        .eq("id", id);

    if (error) {
        alert(error.message);
        return;
    }

    loadSubjects();

}

// Start
loadSubjects();

// ===============================
// EDIT SUBJECT
// ===============================

async function editSubject(id) {

    const newName = prompt("Enter new subject name:");

    if (!newName || newName.trim() === "") return;

    const { error } = await supabaseClient
        .from("subjects")
        .update({
            subject_name: newName.trim()
        })
        .eq("id", id);

    if (error) {

        alert(error.message);

        return;

    }

    loadSubjects();

}