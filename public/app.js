// Persistent conversation session

let sessionId = localStorage.getItem("logiflow-session-id");

if (!sessionId) {
    sessionId = crypto.randomUUID();

    localStorage.setItem(
        "logiflow-session-id",
        sessionId
    );
}

// LogiFlow AI
// Fictional infrastructure logistics demonstration data

const shipments = [
    {
        id: "LF-1001",
        destination: "Toronto, CA",
        hardware: "Server racks",
        eta: "Dec 15",
        status: "In Transit",
        priority: "High",
        issue: "None",
        onTime: null
    },
    {
        id: "LF-1002",
        destination: "Chicago, US",
        hardware: "Network switches",
        eta: "Dec 12",
        status: "Delayed",
        priority: "Critical",
        issue: "Customs clearance delay",
        onTime: null
    },
    {
        id: "LF-1003",
        destination: "Dallas, US",
        hardware: "Optical modules",
        eta: "Dec 11",
        status: "Delivered",
        priority: "Medium",
        issue: "None",
        onTime: true
    },
    {
        id: "LF-1004",
        destination: "London, UK",
        hardware: "Server hardware",
        eta: "Dec 16",
        status: "At Risk",
        priority: "Critical",
        issue: "Carrier capacity constraints",
        onTime: null
    },
    {
        id: "LF-1005",
        destination: "Frankfurt, DE",
        hardware: "Power supplies",
        eta: "Dec 17",
        status: "In Transit",
        priority: "Medium",
        issue: "None",
        onTime: null
    },
    {
        id: "LF-1006",
        destination: "Singapore, SG",
        hardware: "Spare parts",
        eta: "Dec 12",
        status: "Delayed",
        priority: "High",
        issue: "Supplier documentation missing",
        onTime: null
    },
    {
        id: "LF-1007",
        destination: "Amsterdam, NL",
        hardware: "Network routers",
        eta: "Dec 18",
        status: "In Transit",
        priority: "High",
        issue: "None",
        onTime: null
    },
    {
        id: "LF-1008",
        destination: "Tokyo, JP",
        hardware: "SSD storage",
        eta: "Dec 10",
        status: "Delivered",
        priority: "Medium",
        issue: "None",
        onTime: true
    },
    {
        id: "LF-1009",
        destination: "Sydney, AU",
        hardware: "Server components",
        eta: "Dec 19",
        status: "In Transit",
        priority: "Medium",
        issue: "None",
        onTime: null
    },
    {
        id: "LF-1010",
        destination: "New York, US",
        hardware: "Cooling equipment",
        eta: "Dec 9",
        status: "Delivered",
        priority: "High",
        issue: "Previous carrier delay",
        onTime: false
    },
    {
        id: "LF-1011",
        destination: "Paris, FR",
        hardware: "Network cables",
        eta: "Dec 11",
        status: "Delivered",
        priority: "Low",
        issue: "None",
        onTime: true
    },
    {
        id: "LF-1012",
        destination: "Los Angeles, US",
        hardware: "Rack components",
        eta: "Dec 12",
        status: "Delivered",
        priority: "Medium",
        issue: "None",
        onTime: true
    }
];

// Calculate operational performance metrics

function updateMetrics() {
    const active = shipments.filter(
        s => s.status !== "Delivered"
    );

    const atRisk = active.filter(
        s => s.status === "Delayed" ||
             s.status === "At Risk"
    );

    const delivered = shipments.filter(
        s => s.status === "Delivered"
    );

    const onTime = delivered.filter(
        s => s.onTime === true
    );

    const critical = active.filter(
        s => s.priority === "Critical"
    );

    const onTimeRate = delivered.length
        ? Math.round(
            onTime.length / delivered.length * 100
          )
        : null;

    document.getElementById("active-count")
        .textContent = active.length;

    document.getElementById("risk-count")
        .textContent = atRisk.length;

    document.getElementById("on-time-rate")
        .textContent = onTimeRate === null
            ? "N/A"
            : `${onTimeRate}%`;

    document.getElementById("critical-count")
        .textContent = critical.length;
}

// Display shipment information

function renderShipments() {
    const table = document.getElementById(
        "shipment-table"
    );

    table.replaceChildren();

    shipments.forEach(shipment => {
        const row = document.createElement("tr");

        const values = [
            shipment.id,
            shipment.destination,
            shipment.hardware,
            shipment.eta,
            shipment.status,
            shipment.priority
        ];

        values.forEach((value, index) => {
            const cell = document.createElement("td");

            if (index === 4) {
                const badge = document.createElement("span");

                badge.className = "status " +
                    value.toLowerCase().replaceAll(" ", "-");

                badge.textContent = value;
                cell.appendChild(badge);
            } else {
                cell.textContent = value;
            }

            if (index === 5) {
                if (value === "Critical") {
                    cell.classList.add("danger");
                    cell.style.fontWeight = "700";
                } else if (value === "High") {
                    cell.classList.add("warning");
                }
            }

            row.appendChild(cell);
        });

        // Create shipment analysis action
const actionCell = document.createElement("td");

const analyzeButton = document.createElement("button");

analyzeButton.type = "button";
analyzeButton.className = "analyze-button";
analyzeButton.textContent = "Analyze";
analyzeButton.dataset.shipmentId = values[0];

analyzeButton.setAttribute(
    "aria-label",
    `Analyze shipment ${values[0]}`
);

actionCell.appendChild(analyzeButton);
row.appendChild(actionCell);
        table.appendChild(row);
    });
}
// Priority Action Center - Exception Scoring Engine

function calculateExceptionScore(shipment) {
    const priorityScores = {
        Critical: 100,
        High: 60,
        Medium: 30,
        Low: 10
    };

    const statusScores = {
        Delayed: 40,
        "At Risk": 20
    };

    const priorityScore =
        priorityScores[shipment.priority] || 0;

    const statusScore =
        statusScores[shipment.status] || 0;

    return priorityScore + statusScore;
}

function getPriorityExceptions() {
    return shipments
        .filter(shipment =>
            shipment.status === "Delayed" ||
            shipment.status === "At Risk"
        )
        .map(shipment => ({
            ...shipment,
            exceptionScore:
                calculateExceptionScore(shipment)
        }))
        .sort((a, b) =>
            b.exceptionScore - a.exceptionScore
        );
}
// Render Priority Action Center

function renderPriorityActionCenter() {
    const container = document.getElementById(
        "priority-action-list"
    );

    const exceptionCount = document.getElementById(
        "exception-count"
    );

    const exceptions = getPriorityExceptions();

    exceptionCount.textContent =
        `${exceptions.length} open exceptions`;

    container.innerHTML = "";

    if (exceptions.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-exceptions";
        emptyMessage.textContent =
            "No active exceptions. All shipments are on track.";

        container.appendChild(emptyMessage);
        return;
    }

    exceptions.forEach((shipment, index) => {
        const card = document.createElement("div");

        card.className =
            "exception-card " +
            (shipment.priority === "Critical"
                ? "critical-exception"
                : "high-exception");

        const header = document.createElement("div");
        header.className = "exception-card-header";

        const rank = document.createElement("span");
        rank.className = "exception-rank";
        rank.textContent = `#${index + 1}`;

        const shipmentTitle = document.createElement("h3");
        shipmentTitle.textContent =
            shipment.id || shipment.shipmentId;

        const priority = document.createElement("span");
        priority.className = "exception-priority";
        priority.textContent = shipment.priority;

        header.append(rank, shipmentTitle, priority);

        const destination = document.createElement("p");
        destination.className = "exception-destination";
        destination.textContent = shipment.destination;

        const issue = document.createElement("p");
        issue.className = "exception-issue";
        issue.textContent =
            shipment.issue || "No issue details provided";

        const details = document.createElement("div");
        details.className = "exception-details";

        const status = document.createElement("span");
        status.textContent = `Status: ${shipment.status}`;

        const score = document.createElement("span");
        score.textContent =
            `Urgency score: ${shipment.exceptionScore}`;

        details.append(status, score);

        const button = document.createElement("button");
        button.type = "button";
        button.className = "exception-analyze-button";
        button.dataset.shipmentId =
            shipment.id || shipment.shipmentId;

        button.textContent = "Analyze Exception";

        const draftButton = document.createElement("button");
        draftButton.type = "button";
        draftButton.className = "draft-action-button";
        draftButton.dataset.shipmentId = shipment.id;
        draftButton.textContent = "Draft actions with AI";

        card.append(
            header,
            destination,
            issue,
            details,
            button,
            draftButton
        );

        container.appendChild(card);
    });
}
// Corrective Action Management

let correctiveActions = [];
let reportReady = false;
let demoAnchor = null;
let editingActionId = null;
let activeDraft = null;
let savingAction = false;
const ACTION_STATUSES = [
    "Open",
    "In Progress",
    "Resolved"
];

function createCorrectiveAction(data) {

    const now = new Date().toISOString();

    return {
        id: crypto.randomUUID(),
        shipmentId: data.shipmentId,
title: data.description.trim(),
priority: data.priority,
        owner: data.owner.trim(),
        dueDate: data.dueDate,
        status: data.status || "Open",
        notes: (data.notes || "").trim(),
        createdAt: now,
        updatedAt: now,
        resolvedAt:
            data.status === "Resolved"
                ? now
                : null
    };

}

function isActionOverdue(action) {

    if (action.status === "Resolved") {
        return false;
    }

    if (!action.dueDate) {
        return false;
    }

    const deadline = new Date(
        `${action.dueDate}T23:59:59.999`
    );

    return deadline.getTime() < Date.now();

}

function getActionMetrics() {

    return {
        total: correctiveActions.length,

        open: correctiveActions.filter(
            action => action.status === "Open"
        ).length,

        inProgress: correctiveActions.filter(
            action => action.status === "In Progress"
        ).length,

        overdue: correctiveActions.filter(
            action => isActionOverdue(action)
        ).length,

        resolved: correctiveActions.filter(
            action => action.status === "Resolved"
        ).length
    };

}
// The fictional shipment snapshot is anchored to the date on which a new
// demo workspace is created. Dates do not shift on subsequent refreshes.
function applyDemoSnapshot(demo) {
    if (!demo || typeof demo.anchor !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(demo.anchor)) return;
    if (demo.anchor === demoAnchor) return;
    const base = new Date(demo.anchor + "T12:00:00.000Z");
    if (!Number.isFinite(base.getTime())) return;
    demoAnchor = demo.anchor;
    const offsets = {
        "LF-1001":3, "LF-1002":-2, "LF-1003":-3, "LF-1004":2,
        "LF-1005":4, "LF-1006":-1, "LF-1007":5, "LF-1008":-4,
        "LF-1009":6, "LF-1010":-7, "LF-1011":-2, "LF-1012":-1
    };
    shipments.forEach(shipment=>{
        if (!(shipment.id in offsets)) return;
        const date = new Date(base.getTime());
        date.setUTCDate(date.getUTCDate()+offsets[shipment.id]);
        shipment.eta = date.toISOString().slice(0,10);
    });
    const note = document.getElementById("demo-snapshot-note");
    note.hidden = false;
    note.textContent = "Fictional demonstration scenario · Shipment snapshot as of " + demo.anchor +
        " · Corrective actions are editable and tracked independently.";
    renderShipments();
    renderPriorityActionCenter();
}

// Corrective Action API Integration

async function loadCorrectiveActions() {

    const response = await fetch("/api/actions", {
        method: "GET",
        cache: "no-store"
    });

    if (!response.ok) {
        throw new Error("Unable to load corrective actions.");
    }

    const data = await response.json();

    if (!Array.isArray(data.actions)) {
        throw new Error("Invalid corrective action data.");
    }

    correctiveActions.splice(
        0,
        correctiveActions.length,
        ...data.actions
    );

    applyDemoSnapshot(data.demo);
    reportReady = true;
    return correctiveActions;

}

async function saveCorrectiveAction(action) {

    const response = await fetch("/api/actions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
body: JSON.stringify({ action })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error || "Unable to save corrective action."
        );
    }

    return data.action;

}

async function deleteCorrectiveAction(actionId) {

    const response = await fetch("/api/actions", {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            actionId: actionId
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error || "Unable to delete corrective action."
        );
    }

    return data;

}
// Render corrective action metrics

function renderActionMetrics() {

    const metrics = getActionMetrics();

    document.getElementById(
        "total-action-count"
    ).textContent = metrics.total;

    document.getElementById(
        "open-action-count"
    ).textContent = metrics.open;

    document.getElementById(
        "in-progress-action-count"
    ).textContent = metrics.inProgress;

    document.getElementById(
        "overdue-action-count"
    ).textContent = metrics.overdue;

    document.getElementById(
        "resolved-action-count"
    ).textContent = metrics.resolved;

}
// Render corrective action records
function renderCorrectiveActions() {
    const container = document.getElementById("corrective-action-list");
    const query = document.getElementById("action-search").value.trim().toLowerCase();
    const filter = document.getElementById("action-status-filter").value;
    const resultCount = document.getElementById("action-results-count");

    container.replaceChildren();
    renderActionMetrics();
    renderManagementReport();

    const visibleActions = correctiveActions.filter(action => {
        const shipment = shipments.find(item => item.id === action.shipmentId);
        const searchable = [
            action.shipmentId, shipment?.destination, action.title,
            action.owner, action.notes
        ].join(" ").toLowerCase();
        const matchesStatus = filter === "All" ||
            (filter === "Overdue" ? isActionOverdue(action) : action.status === filter);
        return matchesStatus && searchable.includes(query);
    }).sort((a, b) =>
        Number(isActionOverdue(b)) - Number(isActionOverdue(a)) ||
        String(a.dueDate || "").localeCompare(String(b.dueDate || ""))
    );

    resultCount.textContent =
        `Showing ${visibleActions.length} of ${correctiveActions.length} actions`;

    if (visibleActions.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-actions";
        const heading = document.createElement("strong");
        heading.textContent = correctiveActions.length === 0
            ? "No corrective actions yet"
            : "No matching corrective actions";
        const detail = document.createElement("p");
        detail.textContent = correctiveActions.length === 0
            ? "Create an action to assign ownership and track an operational issue."
            : "Try a different search or clear your filters.";
        empty.append(heading, detail);
        container.appendChild(empty);
        return;
    }

    function detailItem(label, value, extraClass = "") {
        const item = document.createElement("div");
        item.className = "action-detail";
        const name = document.createElement("dt");
        name.textContent = label;
        const text = document.createElement("dd");
        text.textContent = value || "—";
        if (extraClass) text.className = extraClass;
        item.append(name, text);
        return item;
    }

    visibleActions.forEach(action => {
        const overdue = isActionOverdue(action);
        const shipment = shipments.find(item => item.id === action.shipmentId);
        const card = document.createElement("article");
        card.className = "corrective-action-card";
        if (overdue) card.classList.add("action-overdue");

        const header = document.createElement("div");
        header.className = "action-card-header";
        const reference = document.createElement("div");
        reference.className = "action-reference";
        const id = document.createElement("strong");
        id.textContent = action.shipmentId;
        reference.appendChild(id);
        if (shipment) {
            const destination = document.createElement("span");
            destination.textContent = shipment.destination;
            reference.appendChild(destination);
        }

        const status = document.createElement("span");
        status.className = "action-status";
        status.classList.add({
            "Open": "action-status-open",
            "In Progress": "action-status-progress",
            "Resolved": "action-status-resolved"
        }[action.status] || "action-status-unknown");
        status.textContent = action.status;
        header.append(reference, status);

        const title = document.createElement("h3");
        title.textContent = action.title;

        const details = document.createElement("dl");
        details.className = "action-card-details";
        const priority = action.priority || shipment?.priority || "Unspecified";
        const formattedDueDate = action.dueDate
            ? new Date(action.dueDate + "T12:00:00").toLocaleDateString("en-CA", {
                month: "short", day: "numeric", year: "numeric"
            })
            : "—";
        details.append(
            detailItem("Responsible stakeholder", action.owner),
            detailItem("Priority", priority,
                priority === "Critical" ? "danger" : priority === "High" ? "warning" : ""),
            detailItem("Due date", formattedDueDate + (overdue ? " · OVERDUE" : ""),
                overdue ? "overdue-label" : "")
        );

        const notes = document.createElement("div");
        notes.className = "action-notes";
        const notesLabel = document.createElement("span");
        notesLabel.textContent = "Progress notes";
        const notesText = document.createElement("p");
        notesText.textContent = action.notes || "No notes added.";
        notes.append(notesLabel, notesText);

        const controls = document.createElement("div");
        controls.className = "action-card-controls";
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "edit-action-button";
        editButton.dataset.actionId = action.id;
        editButton.textContent = "Edit";

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-action-button";
        deleteButton.dataset.actionId = action.id;
        deleteButton.textContent = "Delete";

        controls.append(editButton, deleteButton);
        card.append(header, title, details, notes, controls);
        container.appendChild(card);
    });
}

// Search and status filters affect the list, not the overall KPIs.
document.getElementById("action-search").addEventListener("input", renderCorrectiveActions);
document.getElementById("action-status-filter").addEventListener("change", renderCorrectiveActions);
document.getElementById("clear-action-filters").addEventListener("click", () => {
    document.getElementById("action-search").value = "";
    document.getElementById("action-status-filter").value = "All";
    renderCorrectiveActions();
});

// Initialize corrective action tracker

async function initializeCorrectiveActions() {

    try {

        await loadCorrectiveActions();

        renderActionMetrics();

        renderCorrectiveActions();

    } catch (error) {

        console.error(
            "Failed to initialize corrective actions:",
            error
        );
        document.getElementById("report-status").textContent =
            "Action records could not be loaded. Refresh the page to retry.";
        document.getElementById("corrective-action-list").textContent =
            "Unable to load corrective actions. Refresh to retry.";

    }

}
// Corrective action form controls

const actionDialog = document.getElementById("action-dialog");

const createActionButton = document.getElementById(
    "create-action-button"
);

const correctiveActionForm = document.getElementById(
    "corrective-action-form"
);

createActionButton.addEventListener("click", () => {

    editingActionId = null;
    activeDraft = null;
    document.getElementById("action-shipment").disabled = false;

    correctiveActionForm.reset();

    populateActionShipments();

    document.getElementById("action-dialog-title")
        .textContent = "Create Corrective Action";

    document.getElementById("save-action-button")
        .textContent = "Create Action";

    actionDialog.showModal();

});
// Close corrective action dialog
const closeActionDialogButton = document.getElementById(
    "close-action-dialog"
);

closeActionDialogButton.addEventListener("click", () => {
    actionDialog.close();
});
// Cancel corrective action
const cancelActionButton = document.getElementById(
    "cancel-action-button"
);

cancelActionButton.addEventListener("click", () => {
    actionDialog.close();
});
// Populate shipment dropdown
function populateActionShipments() {
    const shipmentSelect = document.getElementById(
        "action-shipment"
    );

    shipmentSelect.innerHTML =
        '<option value="">Select a shipment</option>';

    shipments.forEach((shipment) => {
        const option = document.createElement("option");

        option.value = shipment.id;

        option.textContent =
            `${shipment.id} — ${shipment.destination}`;

        shipmentSelect.appendChild(option);
    });
}

// Submit corrective action form

correctiveActionForm.addEventListener("submit", async (event) => {

    event.preventDefault();
    if (savingAction) return;

    const shipmentId = document.getElementById("action-shipment").value;

    const selectedShipment = shipments.find(
        shipment => shipment.id === shipmentId
    );

    const data = {
        shipmentId: shipmentId,
        description: document.getElementById("action-description").value,
        owner: document.getElementById("action-owner").value,
        dueDate: document.getElementById("action-due-date").value,
        status: document.getElementById("action-status").value,
        notes: document.getElementById("action-notes").value,
        priority: selectedShipment?.priority || "Medium"
    };

    if (!data.description.trim() || !data.owner.trim()) {
        alert("Please complete all required fields.");
        return;
    }

    const saveButton = document.getElementById("save-action-button");

    savingAction = true;
    saveButton.disabled = true;
    closeActionDialogButton.disabled = true;
    cancelActionButton.disabled = true;
    saveButton.textContent = "Saving...";

    try {

        
let action;

if (editingActionId) {

    const existingAction = correctiveActions.find(
        item => item.id === editingActionId
    );

    if (!existingAction) {
        throw new Error("Corrective action not found.");
    }

    const now = new Date().toISOString();

    action = {
        ...existingAction,
        shipmentId: data.shipmentId,
        title: data.description.trim(),
        owner: data.owner.trim(),
        dueDate: data.dueDate,
        status: data.status,
        notes: data.notes.trim(),
        priority: data.priority,
        updatedAt: now,
        resolvedAt: data.status === "Resolved"
            ? existingAction.resolvedAt || now
            : null
    };

} else {

    action = createCorrectiveAction(data);
    if (activeDraft) action.id = activeDraft.actionId;

}


        const savedAction = await saveCorrectiveAction(action);
        // The API returns the persisted action. Update the local record immediately
        // so a secondary refresh failure cannot cause duplicate approvals.
        const record = savedAction || action;
        const existingIndex = correctiveActions.findIndex(item => item.id === record.id);
        if (existingIndex === -1) correctiveActions.push(record);
        else correctiveActions[existingIndex] = record;
        try {
            await loadCorrectiveActions();
        } catch (error) {
            console.warn("Action saved; unable to refresh all actions:", error);
        }
        renderCorrectiveActions();

        if (activeDraft) {
            activeDraft.saved = true;
            activeDraft = null;
            renderAIDrafts();
        }

        actionDialog.close();
editingActionId = null;
        correctiveActionForm.reset();

    } catch (error) {

        console.error("Failed to save corrective action:", error);

        alert(error.message || "Unable to save corrective action.");

    } finally {

        savingAction = false;
        saveButton.disabled = false;
        closeActionDialogButton.disabled = false;
        cancelActionButton.disabled = false;
        saveButton.textContent = editingActionId ? "Save Changes" :
            activeDraft ? "Approve & Create" : "Create Action";

    }

});

// Edit and delete corrective actions

document.getElementById("corrective-action-list")
    .addEventListener("click", async (event) => {

    const editButton = event.target.closest(
        ".edit-action-button"
    );

    const deleteButton = event.target.closest(
        ".delete-action-button"
    );

    // Edit an existing action

    if (editButton) {

        const action = correctiveActions.find(
            item => item.id === editButton.dataset.actionId
        );

        if (!action) return;

        editingActionId = action.id;
        activeDraft = null;
        document.getElementById("action-shipment").disabled = false;

        correctiveActionForm.reset();

        populateActionShipments();

        document.getElementById("action-shipment")
            .value = action.shipmentId;

        document.getElementById("action-description")
            .value = action.title;

        document.getElementById("action-owner")
            .value = action.owner;

        document.getElementById("action-due-date")
            .value = action.dueDate;

        document.getElementById("action-status")
            .value = action.status;

        document.getElementById("action-notes")
            .value = action.notes || "";

        document.getElementById("action-dialog-title")
            .textContent = "Edit Corrective Action";

        document.getElementById("save-action-button")
            .textContent = "Save Changes";

        actionDialog.showModal();

        return;

    }

    // Delete an existing action

    if (deleteButton) {

        const confirmed = window.confirm(
            "Are you sure you want to delete this corrective action?"
        );

        if (!confirmed) return;

        deleteButton.disabled = true;

        try {

            await deleteCorrectiveAction(
                deleteButton.dataset.actionId
            );

            await loadCorrectiveActions();

            renderCorrectiveActions();

        } catch (error) {

            console.error("Failed to delete action:", error);

            alert(error.message || "Unable to delete action.");

        } finally {

            deleteButton.disabled = false;

        }

    }

});


// AI-assisted corrective action creation (human approval required).
const aiDraftPanel = document.getElementById("ai-drafts-panel");
const aiDraftContext = document.getElementById("ai-drafts-context");
const aiDraftStatus = document.getElementById("ai-drafts-status");
const aiDraftList = document.getElementById("ai-drafts-list");
let aiDrafts = [];
let draftingShipment = null;
let draftRequest = null;

function suggestedDueDate(days) {
    const local = new Date();
    local.setDate(local.getDate() + days);
    return [
        local.getFullYear(),
        String(local.getMonth() + 1).padStart(2, "0"),
        String(local.getDate()).padStart(2, "0")
    ].join("-");
}

function renderAIDrafts() {
    aiDraftList.replaceChildren();
    const remaining = aiDrafts.filter(d => !d.saved).length;
    aiDraftStatus.textContent = aiDrafts.length
        ? `${remaining} of ${aiDrafts.length} drafts awaiting review. Nothing is saved until you approve it.`
        : "No drafts available.";
    aiDrafts.forEach(draft => {
        const card = document.createElement("article");
        card.className = "ai-draft-card";
        const label = document.createElement("span");
        label.className = "ai-draft-label";
        label.textContent = draft.saved ? "Action created" : "AI suggestion";
        if (draft.saved) label.classList.add("ai-draft-saved");
        const title = document.createElement("h4");
        title.textContent = draft.title;
        const owner = document.createElement("p");
        owner.textContent = `Suggested owner: ${draft.owner}`;
        const due = document.createElement("p");
        due.textContent = `Proposed due date: ${draft.dueDate}`;
        const reason = document.createElement("p");
        reason.className = "ai-draft-reason";
        reason.textContent = draft.reason;
        const review = document.createElement("button");
        review.type = "button";
        review.className = "create-action-button";
        review.textContent = draft.saved ? "Saved" : "Review & create";
        review.disabled = draft.saved;
        review.addEventListener("click", () => openDraftForReview(draft));
        card.append(label, title, owner, due, reason, review);
        aiDraftList.appendChild(card);
    });
}

function openDraftForReview(draft) {
    if (draft.saved || !draftingShipment || savingAction) return;
    editingActionId = null;
    activeDraft = draft;
    correctiveActionForm.reset();
    populateActionShipments();
    document.getElementById("action-shipment").value = draftingShipment.id;
    document.getElementById("action-shipment").disabled = true;
    document.getElementById("action-description").value = draft.title;
    document.getElementById("action-owner").value = draft.owner;
    document.getElementById("action-due-date").value = draft.dueDate;
    document.getElementById("action-status").value = "Open";
    document.getElementById("action-notes").value = "AI-suggested rationale: " + draft.reason;
    document.getElementById("action-dialog-title").textContent = "Review AI Corrective Action";
    document.getElementById("save-action-button").textContent = "Approve & Create";
    actionDialog.showModal();
}

actionDialog.addEventListener("cancel", event => {
    if (savingAction) event.preventDefault();
});
actionDialog.addEventListener("close", () => {
    document.getElementById("action-shipment").disabled = false;
    if (!savingAction) activeDraft = null;
});

document.getElementById("priority-action-list").addEventListener("click", async event => {
    const button = event.target.closest(".draft-action-button");
    if (!button || draftRequest) return;
    const shipment = shipments.find(item => item.id === button.dataset.shipmentId);
    if (!shipment) return;
    if (aiDrafts.some(draft => !draft.saved) &&
        !window.confirm("Replace the current unsaved AI drafts?")) return;

    const request = new AbortController();
    draftRequest = request;
    draftingShipment = shipment;
    aiDrafts = [];
    aiDraftPanel.hidden = false;
    aiDraftContext.textContent = `${shipment.id} · ${shipment.destination} · ${shipment.issue}`;
    aiDraftList.replaceChildren();
    aiDraftStatus.textContent = "Generating corrective action drafts…";
    button.disabled = true;
    button.textContent = "Drafting…";
    aiDraftPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });

    try {
        const response = await fetch("/api/action-drafts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ shipment }),
            signal: request.signal
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Unable to generate drafts.");
        if (data.shipmentId !== shipment.id || !Array.isArray(data.drafts) || !data.drafts.length) {
            throw new Error("Invalid AI drafts. Please try again.");
        }
        if (draftRequest !== request) return;
        aiDrafts = data.drafts.map(draft => ({
            ...draft,
            dueDate: suggestedDueDate(draft.dueInDays),
            actionId: crypto.randomUUID(),
            saved: false
        }));
        renderAIDrafts();
    } catch (error) {
        if (draftRequest === request) {
            aiDraftStatus.textContent = error.message || "Unable to generate drafts. Please try again.";
            aiDraftList.replaceChildren();
        }
    } finally {
        if (draftRequest === request) draftRequest = null;
        button.disabled = false;
        button.textContent = "Draft actions with AI";
    }
});

document.getElementById("dismiss-ai-drafts").addEventListener("click", () => {
    if (aiDrafts.some(draft => !draft.saved) &&
        !window.confirm("Discard the unsaved AI drafts? Saved actions will remain in the tracker.")) return;
    if (draftRequest) {
        draftRequest.abort();
        draftRequest = null;
    }
    aiDrafts = [];
    draftingShipment = null;
    aiDraftPanel.hidden = true;
    aiDraftList.replaceChildren();
});

// Management reporting — computed from saved actions, never from filtered cards.
let currentReport = null;
let currentReportKey = "";
let executiveSummary = "";
let summaryBusy = false;

function buildManagementReport(actions = correctiveActions, shipmentData = shipments, now = new Date()) {
    const validDate = value => typeof value === "string" && value.trim() && Number.isFinite(Date.parse(value));
    const deadline = action => {
        if (typeof action.dueDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(action.dueDate)) return null;
        const date = new Date(action.dueDate + "T23:59:59.999");
        if (!Number.isFinite(date.getTime())) return null;
        const [year, month, day] = action.dueDate.split("-").map(Number);
        return date.getFullYear() === year && date.getMonth() === month - 1 &&
            date.getDate() === day ? date.getTime() : null;
    };
    const overdue = action => {
        const due = deadline(action);
        return action.status !== "Resolved" && due !== null && due < now.getTime();
    };
    const resolved = actions.filter(a => a.status === "Resolved");
    const durations = resolved.filter(a => validDate(a.createdAt) && validDate(a.resolvedAt) &&
        Date.parse(a.resolvedAt) >= Date.parse(a.createdAt)
    ).map(a => (Date.parse(a.resolvedAt) - Date.parse(a.createdAt)) / 3600000);
    const timed = resolved.filter(a => validDate(a.resolvedAt) && deadline(a) !== null);
    const onTime = timed.filter(a => Date.parse(a.resolvedAt) <= deadline(a)).length;
    const owners = new Map();
    actions.forEach(a => {
        const owner = String(a.owner || "").trim() || "Unassigned";
        const key = owner.toLowerCase();
        if (!owners.has(key)) owners.set(key, { owner, total: 0, open: 0, inProgress: 0, resolved: 0, overdue: 0 });
        const row = owners.get(key);
        row.total++;
        if (a.status === "Open") row.open++;
        if (a.status === "In Progress") row.inProgress++;
        if (a.status === "Resolved") row.resolved++;
        if (overdue(a)) row.overdue++;
    });
    const exceptionMap = new Map();
    const openExceptions = shipmentData.filter(s => s.status === "Delayed" || s.status === "At Risk");
    openExceptions.forEach(s => {
        const issue = String(s.issue || "Not specified");
        exceptionMap.set(issue, (exceptionMap.get(issue) || 0) + 1);
    });
    const total = actions.length;
    return {
        total,
        open: actions.filter(a => a.status === "Open").length,
        inProgress: actions.filter(a => a.status === "In Progress").length,
        resolved: resolved.length,
        overdue: actions.filter(overdue).length,
        completionRate: total ? Math.round(resolved.length / total * 100) : null,
        averageResolutionHours: durations.length ? Math.round(durations.reduce((a,b) => a+b,0) / durations.length * 10) / 10 : null,
        resolutionSample: durations.length,
        onTimeRate: timed.length ? Math.round(onTime / timed.length * 100) : null,
        onTimeCount: onTime,
        onTimeSample: timed.length,
        stakeholders: Array.from(owners.values()).sort((a,b) => b.overdue - a.overdue ||
            (b.open+b.inProgress) - (a.open+a.inProgress) || a.owner.localeCompare(b.owner)),
        exceptions: openExceptions.map(s => ({ id:s.id, destination:s.destination, issue:s.issue, status:s.status, priority:s.priority })),
        exceptionBreakdown: Array.from(exceptionMap, ([issue,count]) => ({issue,count})).sort((a,b) => b.count-a.count || a.issue.localeCompare(b.issue))
    };
}

function renderReportBars(container, rows, total) {
    container.replaceChildren();
    if (!total) {
        const empty = document.createElement("p");
        empty.className = "report-note";
        empty.textContent = "No records to report.";
        container.appendChild(empty);
        return;
    }
    rows.forEach(row => {
        const item = document.createElement("div");
        item.className = "report-bar-item";
        const label = document.createElement("div");
        label.className = "report-bar-label";
        const name = document.createElement("span");
        name.textContent = row.label;
        const value = document.createElement("strong");
        value.textContent = row.count;
        label.append(name, value);
        const rail = document.createElement("div");
        rail.className = "report-bar-rail";
        rail.setAttribute("aria-hidden", "true");
        const bar = document.createElement("div");
        bar.className = "report-bar-fill " + row.color;
        bar.style.width = (total ? row.count / total * 100 : 0) + "%";
        rail.appendChild(bar);
        item.append(label, rail);
        container.appendChild(item);
    });
}

function renderManagementReport() {
    if (!reportReady) return;
    const report = buildManagementReport();
    const key = JSON.stringify(report);
    if (key !== currentReportKey) {
        executiveSummary = "";
        document.getElementById("report-ai-summary").hidden = true;
        document.getElementById("report-ai-summary").textContent = "";
        document.getElementById("report-ai-status").textContent = "Generate a summary for the current snapshot.";
    }
    currentReport = report;
    currentReportKey = key;
    const set = (id, value) => document.getElementById(id).textContent = value;
    const percent = n => n === null ? "—" : n + "%";
    set("report-status", "Current snapshot · " + report.total + " saved actions · " + report.exceptions.length + " active shipment exceptions");
    set("report-completion", percent(report.completionRate));
    set("report-completion-detail", report.resolved + " of " + report.total + " saved actions resolved");
    set("report-resolution", report.averageResolutionHours === null ? "—" : report.averageResolutionHours + " h");
    set("report-resolution-detail", report.resolutionSample + " resolved action(s) with valid timestamps");
    set("report-on-time", percent(report.onTimeRate));
    set("report-on-time-detail", report.onTimeCount + " of " + report.onTimeSample + " measurable closures on time");
    set("report-overdue", report.overdue);
    set("report-overdue-detail", report.overdue + " of " + (report.total - report.resolved) + " unresolved actions");
    renderReportBars(document.getElementById("report-action-breakdown"), [
        {label:"Open",count:report.open,color:"report-blue"},
        {label:"In Progress",count:report.inProgress,color:"report-amber"},
        {label:"Resolved",count:report.resolved,color:"report-green"}
    ], report.total);
    renderReportBars(document.getElementById("report-exception-breakdown"), report.exceptionBreakdown.map(r=>({label:r.issue,count:r.count,color:"report-amber"})), report.exceptions.length);

    const table = document.getElementById("report-stakeholders");
    table.replaceChildren();
    if (!report.stakeholders.length) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 6; cell.textContent = "No saved corrective actions.";
        row.appendChild(cell); table.appendChild(row);
    }
    report.stakeholders.forEach(owner => {
        const row = document.createElement("tr");
        [owner.owner, owner.total, owner.open, owner.inProgress, owner.overdue, owner.resolved].forEach((value,i)=>{
            const cell = document.createElement("td");
            cell.textContent = value;
            if (i === 4 && value > 0) cell.className = "danger";
            row.appendChild(cell);
        });
        table.appendChild(row);
    });
    document.getElementById("report-export-csv").disabled = false;
    document.getElementById("report-export-summary").disabled = false;
    document.getElementById("report-generate-summary").disabled = summaryBusy;
}

// Guard spreadsheet exports against user-entered formula prefixes.
function csvCell(value) {
    let text = value == null ? "" : String(value);
    if (typeof value === "string" && /^[\s\uFEFF]*[=+\-@]/.test(text)) text = "'" + text;
    if (typeof value === "string" && /^[\t\r\n]/.test(text) && text[0] !== "'") text = "'" + text;
    return '"' + text.replaceAll('"','""') + '"';
}

function makeActionCSV(actions = correctiveActions) {
    const headers = ["Action ID","Shipment ID","Corrective Action","Stakeholder","Priority","Status","Due Date","Created At","Resolved At","Progress Notes"];
    const rows = actions.map(a => [a.id,a.shipmentId,a.title,a.owner,a.priority,a.status,a.dueDate,a.createdAt,a.resolvedAt,a.notes]);
    return [headers,...rows].map(row => row.map(csvCell).join(",")).join("\r\n");
}

function downloadReport(filename, contents, mime) {
    const blob = new Blob([contents], {type:mime});
    const href = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = href; link.download = filename;
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
}

function makeReportText(report, summary = "") {
    const pct = x => x === null ? "N/A" : x + "%";
    return [
        "LOGIFLOW AI — OPERATIONAL PERFORMANCE REPORT",
        "Generated: " + new Date().toLocaleString(),
        "Scope: current fictional workspace snapshot; deleted records and historical trends are excluded.",
        "",
        "CORRECTIVE ACTION PERFORMANCE",
        "Total saved actions: " + report.total,
        "Open: " + report.open + " | In progress: " + report.inProgress + " | Resolved: " + report.resolved,
        "Overdue unresolved: " + report.overdue,
        "Completion rate: " + pct(report.completionRate),
        "Average resolution: " + (report.averageResolutionHours === null ? "N/A" : report.averageResolutionHours + " h") + " (n=" + report.resolutionSample + ")",
        "On-time resolution: " + pct(report.onTimeRate) + " (" + report.onTimeCount + "/" + report.onTimeSample + " measurable closures)",
        "",
        "STAKEHOLDER ACCOUNTABILITY",
        ...report.stakeholders.map(s => s.owner + ": total " + s.total + ", open " + s.open + ", in progress " + s.inProgress + ", overdue " + s.overdue + ", resolved " + s.resolved),
        "",
        "ACTIVE SHIPMENT EXCEPTIONS",
        ...report.exceptions.map(s => s.id + " | " + s.destination + " | " + s.status + " | " + s.priority + " | " + s.issue),
        "",
        "AI EXECUTIVE SUMMARY (review before use)",
        summary || "Not generated for this snapshot."
    ].join("\n");
}

document.getElementById("report-export-csv").addEventListener("click", () => {
    if (reportReady) downloadReport("LogiFlow_Actions.csv", "\uFEFF" + makeActionCSV(), "text/csv;charset=utf-8");
});
document.getElementById("report-export-summary").addEventListener("click", () => {
    if (reportReady) {
        renderManagementReport();
        downloadReport("LogiFlow_Management_Report.txt", makeReportText(currentReport, executiveSummary), "text/plain;charset=utf-8");
    }
});

document.getElementById("report-generate-summary").addEventListener("click", async () => {
    if (!reportReady || summaryBusy) return;
    renderManagementReport();
    const snapshot = currentReport;
    const key = currentReportKey;
    const button = document.getElementById("report-generate-summary");
    const status = document.getElementById("report-ai-status");
    const output = document.getElementById("report-ai-summary");
    summaryBusy = true; button.disabled = true;
    button.textContent = "Generating…";
    output.hidden = true;
    executiveSummary = "";
    status.textContent = "Generating executive summary…";
    try {
        const response = await fetch("/api/management-summary", {
            method:"POST", headers:{"Content-Type":"application/json"},
            body:JSON.stringify({report:{...snapshot, stakeholderCount:snapshot.stakeholders.length, stakeholders:snapshot.stakeholders.slice(0,15)}})
        });
        const data = await response.json();
        if (!response.ok || typeof data.summary !== "string" || !data.summary.trim()) {
            throw new Error(data.error || "Unable to generate summary.");
        }
        renderManagementReport();
        if (key !== currentReportKey) {
            status.textContent = "Records changed. Generate a fresh summary.";
            return;
        }
        executiveSummary = data.summary.trim();
        output.textContent = executiveSummary;
        output.hidden = false;
        status.textContent = "AI-generated interpretation of this snapshot. Review before sharing.";
    } catch (error) {
        status.textContent = error.message || "Unable to generate summary. Try again.";
    } finally {
        summaryBusy = false; button.disabled = false;
        button.textContent = "Generate summary with AI";
    }
});


// Initialize the dashboard

updateMetrics();
renderShipments();
renderPriorityActionCenter();
initializeCorrectiveActions();
// AI Operations Assistant

(() => {
    const chatForm = document.getElementById("chat-form");
    const chatInput = document.getElementById("chat-input");
    const chatMessages = document.getElementById("chat-messages");
    const sendButton = document.getElementById("send-button");
    const promptButtons = document.querySelectorAll(".prompt-button");

    let isProcessing = false;

    function addMessage(text, role) {
        const message = document.createElement("div");
        message.className = `message ${role}`;
        message.textContent = text;
        chatMessages.appendChild(message);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return message;
    }

    async function sendMessage(question) {
        if (!question.trim() || isProcessing) return;

        isProcessing = true;
        addMessage(question, "user");

        chatInput.value = "";
        chatInput.disabled = true;
        sendButton.disabled = true;
        sendButton.textContent = "Analyzing...";

        promptButtons.forEach(button => {
            button.disabled = true;
        });

        const loadingMessage = addMessage(
            "Analyzing logistics data...",
            "assistant"
        );

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
body: JSON.stringify({
    message: question,
    shipments: shipments,
    sessionId: sessionId
})
            });

            if (!response.ok) {
                throw new Error(`Request failed: ${response.status}`);
            }

            const data = await response.json();

            const answer = data.response || data.reply || data.answer;

            if (typeof answer !== "string") {
                throw new Error("Unexpected AI response format");
            }

            loadingMessage.textContent = answer;

        } catch (error) {
            loadingMessage.textContent =
                "Unable to connect to the AI assistant. Please try again.";
            console.error("AI connection error:", error);

        } finally {
            isProcessing = false;
            chatInput.disabled = false;
            sendButton.disabled = false;
            sendButton.textContent = "Send";

            promptButtons.forEach(button => {
                button.disabled = false;
            });

            chatMessages.scrollTop = chatMessages.scrollHeight;
            chatInput.focus();
        }
    }

    chatForm.addEventListener("submit", event => {
        event.preventDefault();
        sendMessage(chatInput.value.trim());
    });

    promptButtons.forEach(button => {
        button.addEventListener("click", () => {
            sendMessage(button.textContent.trim());
        });
    });
// Restore saved conversation history

async function restoreConversation() {
    try {
        const response = await fetch(
            `/api/history?sessionId=${encodeURIComponent(sessionId)}`,
            { cache: "no-store" }
        );

        if (!response.ok) {
            throw new Error("Unable to retrieve history.");
        }

        const data = await response.json();

        if (
            Array.isArray(data.history) &&
            data.history.length > 0
        ) {
            const chatMessages =
                document.getElementById("chat-messages");

            chatMessages.innerHTML = "";

            data.history.forEach(message => {
                addMessage(
                    message.content,
                    message.role
                );
            });
        }

    } catch (error) {
        console.error(
            "Failed to restore conversation:",
            error
        );
    }
}

const newConversationButton =
    document.getElementById("new-conversation-button");

newConversationButton.addEventListener("click", async () => {

    if (isProcessing) return;

    const confirmed = window.confirm(
        "Start a new conversation? Your current conversation history will be cleared."
    );

    if (!confirmed) return;

    isProcessing = true;
    newConversationButton.disabled = true;
    chatInput.disabled = true;
    sendButton.disabled = true;
    promptButtons.forEach(button => {
        button.disabled = true;
    });

    try {
        const response = await fetch("/api/clear-history", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                sessionId: sessionId
            })
        });

        if (!response.ok) {
            throw new Error("Unable to clear conversation.");
        }

        chatMessages.innerHTML = "";

        addMessage(
            "Welcome to LogiFlow AI.\n\n" +
            "I can analyze shipment risks, prioritize exceptions " +
            "and recommend actionable logistics solutions.\n\n" +
            "How can I assist you today?",
            "assistant"
        );

        chatInput.value = "";

    } catch (error) {
        console.error("Failed to clear conversation:", error);
        alert("Unable to start a new conversation. Please try again.");

    } finally {
        isProcessing = false;
        newConversationButton.disabled = false;
        chatInput.disabled = false;
        sendButton.disabled = false;
        promptButtons.forEach(button => {
            button.disabled = false;
        });
        chatInput.focus();
    }
});
// Connect shipment analysis buttons to AI assistant
document.addEventListener("click", event => {
  const button = event.target.closest(
    ".analyze-button, .exception-analyze-button"
);

    if (!button || isProcessing) return;

    const shipmentId = button.dataset.shipmentId;

    const question = `Analyze shipment ${shipmentId}. Provide a shipment summary, operational risk assessment, potential business impact, recommended corrective actions, responsible stakeholders, escalation criteria if applicable, and immediate next steps. Distinguish confirmed shipment facts from potential impacts and recommendations. If the shipment has already been delivered, do not treat it as an active exception.`;

    document.querySelector(".assistant-panel").scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

    sendMessage(question);
});

restoreConversation();
})();