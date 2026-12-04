const api = "/employee";
const form = document.querySelector("#employee-form");
const search = document.querySelector("#search-form");
const rows = document.querySelector("#employees");
const statusMessage = document.querySelector("#status");
const title = document.querySelector("#form-title");
const save = document.querySelector("#save");
const cancel = document.querySelector("#cancel");
const clear = document.querySelector("#clear");
const idInput = form.elements.namedItem("id");
const employeeFields = ["id", "name", "department", "salary"];

let editingId = null;
let busy = false;

async function request(path = "", method = "GET", body) {
  const options = { method };

  if (body !== undefined) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(body);
  }

  const response = await fetch(api + path, options);

  if (!response.ok) {
    throw new Error(`API returned HTTP ${response.status}.`);
  }

  if (method !== "GET") return null;

  const content = await response.text();
  return content.trim() ? JSON.parse(content) : null;
}

function showMessage(text, isError = false) {
  statusMessage.textContent = text;
  statusMessage.classList.toggle("error", isError);
}

async function run(action) {
  if (busy) return;

  busy = true;
  save.disabled = true;
  cancel.disabled = true;
  showMessage("Working…");

  try {
    await action();
  } catch (error) {
    showMessage(error.message, true);
  } finally {
    busy = false;
    save.disabled = false;
    cancel.disabled = false;
  }
}

function resetEditor() {
  editingId = null;
  form.reset();
  idInput.readOnly = false;
  cancel.hidden = true;
  save.textContent = "Add employee";
  title.textContent = "Add employee";
}

function editEmployee(employee) {
  editingId = employee.id;

  for (const field of employeeFields) {
    form.elements.namedItem(field).value = employee[field] ?? "";
  }

  idInput.readOnly = true;
  cancel.hidden = false;
  save.textContent = "Save changes";
  title.textContent = "Edit employee";
  form.elements.namedItem("name").focus();
}

function renderEmployees(employees) {
  rows.replaceChildren();

  for (const employee of employees) {
    const row = rows.insertRow();

    for (const field of employeeFields) {
      row.insertCell().textContent = employee[field] ?? "";
    }

    const actions = row.insertCell();
    const buttons = [
      ["Edit", "secondary", () => editEmployee(employee)],
      ["Delete", "danger", () => deleteEmployee(employee)],
      ["Increase salary", "secondary", () => increaseSalary(employee)]
    ];

    for (const [label, style, action] of buttons) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = style;
      button.textContent = label;
      button.addEventListener("click", () => {
        if (!busy) action();
      });
      actions.append(button);
    }
  }
}

async function loadEmployees(successMessage) {
  const filters = new FormData(search);
  const id = filters.get("id");
  const department = filters.get("department").trim();
  let path = "";

  if (id) {
    path = `/${id}`;
  } else if (department) {
    path = `/department/${encodeURIComponent(department)}`;
  }

  const result = await request(path);
  let employees = Array.isArray(result) ? result : result ? [result] : [];

  if (id && department) {
    employees = employees.filter(employee => employee.department === department);
  }

  renderEmployees(employees);
  const count = employees.length;
  showMessage(successMessage ?? (
    count ? `${count} employee(s) found.` : "No employees found."
  ));
}

function deleteEmployee(employee) {
  if (!confirm(`Delete ${employee.name} (ID ${employee.id})?`)) return;

  run(async () => {
    await request(`/${employee.id}`, "DELETE");
    if (editingId === employee.id) resetEditor();
    await loadEmployees("Employee deleted.");
  });
}

function increaseSalary(employee) {
  const input = prompt(`Enter salary increase percentage for ${employee.name}:`);
  if (input === null) return;

  const percentage = Number(input);
  if (!Number.isInteger(percentage) || percentage < 1 ||
      percentage > 2147483647) {
    showMessage("Enter a positive whole percentage.", true);
    return;
  }

  run(async () => {
    await request(`/salary/${employee.id}?percentage=${percentage}`, "PUT");
    if (editingId === employee.id) resetEditor();
    await loadEmployees("Salary updated.");
  });
}

form.addEventListener("submit", event => {
  event.preventDefault();

  run(async () => {
    const values = new FormData(form);
    const employee = {
      id: Number(values.get("id")),
      name: values.get("name").trim(),
      department: values.get("department").trim(),
      salary: Number(values.get("salary"))
    };

    if (!employee.name || !employee.department) {
      throw new Error("Enter a name and department.");
    }

    const updating = editingId !== null;

    if (updating) {
      await request(`/${editingId}`, "PUT", employee);
    } else {
      const existing = await request(`/${employee.id}`);
      if (existing) {
        throw new Error("This employee ID already exists. Use Edit to update it.");
      }
      await request("", "POST", employee);
    }

    resetEditor();
    search.reset();
    await loadEmployees(updating ? "Employee updated." : "Employee added.");
  });
});

cancel.addEventListener("click", resetEditor);

search.addEventListener("submit", event => {
  event.preventDefault();
  run(loadEmployees);
});

clear.addEventListener("click", () => {
  if (busy) return;
  search.reset();
  run(loadEmployees);
});

run(loadEmployees);