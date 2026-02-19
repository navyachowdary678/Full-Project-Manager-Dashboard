// Modal Elements
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const closeBtn = document.getElementById("closeBtn");

// Open Modal Function
function openModal(title, content) {
    modalTitle.innerText = title;
    modalBody.innerHTML = content;
    modal.style.display = "block";
}

// Close modal
closeBtn.onclick = () => modal.style.display = "none";

window.onclick = (event) => {
    if (event.target === modal) modal.style.display = "none";
};

// BUTTON EVENTS
document.getElementById("btn-projects").onclick = () => {
    openModal("Active Project Details", `
        <ul>
            <li><strong>Project Alpha:</strong> 70% Completed</li>
            <li><strong>Project Beta:</strong> 45% Completed</li>
            <li><strong>Website Revamp:</strong> 90% Completed</li>
            <li><strong>Mobile App UI:</strong> 35% Completed</li>
        </ul>
    `);
};

document.getElementById("btn-tasks").onclick = () => {
    openModal("Task List", `
        <ul>
            <li>Fix login bug — <i>Assigned to John</i></li>
            <li>Homepage redesign — <i>Assigned to Emily</i></li>
            <li>Backend API integration — <i>Assigned to Michael</i></li>
            <li>Create documentation — <i>Not assigned</i></li>
        </ul>
    `);
};

document.getElementById("btn-calendar").onclick = () => {
    openModal("Meeting Schedule", `
        <h3>Today's Meetings</h3>
        <ul>
            <li>10:00 AM – UI/UX Review</li>
            <li>1:00 PM – Sprint Planning</li>
        </ul>

        <h3>Upcoming Meetings</h3>
        <ul>
            <li>Tomorrow – Client Presentation</li>
            <li>Friday – Development Retrospective</li>
        </ul>

        <h3>Past Meetings</h3>
        <ul>
            <li>Yesterday – Database Sync Discussion</li>
        </ul>
    `);
};
