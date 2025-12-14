const form = document.forms["reservation"];

const today = new Date().toISOString().split("T")[0];

form["check-in"].setAttribute("min", today);
form["check-out"].setAttribute("min", today);

function createValidates() {
  return [
    {
      name: "name",
      validation: (value) => value != "",
      error: () => {
        return form["name"].value == "" ? "Musisz podać imię" : "";
      },
    },
    {
      name: "surname",
      validation: (value) => value != "",
      error: () => {
        return form["surname"].value == "" ? "Musisz podać nazwisko" : "";
      },
    },
    {
      name: "email",
      validation: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
      error: (value) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form["email"].value)
          ? ""
          : "Nieprawidłowy email";
      },
    },
    {
      name: "check-email",
      validation: (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) &&
        form["email"].value == form["check-email"].value,
      error: () => {
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form["check-email"].value)
          ? "Nieprawidłowy powtórzony email"
          : form["email"].value == form["check-email"].value
          ? ""
          : "Emaile muszą być takie same";
      },
    },
    {
      name: "check-in",
      validation: (value) =>
        value != "" && new Date(value) > new Date().setHours(0, 0, 0, 0),
      error: () => {
        return form["check-in"].value == ""
          ? "Data zameldowania nie może być pusta"
          : new Date(form["check-in"].value) > new Date().setHours(0, 0, 0, 0)
          ? ""
          : "Data musi być w poprawnym formacie";
      },
    },
    {
      name: "check-out",
      validation: (value) =>
        value != "" &&
        new Date(value) > new Date().setHours(0, 0, 0, 0) &&
        new Date(value) > new Date(form["check-in"].value),
      error: () => {
        return form["check-in"].value == ""
          ? "Data zameldowania nie może być pusta"
          : new Date(form["check-in"].value) < new Date().setHours(0, 0, 0, 0)
          ? "Data musi być w poprawnym formacie"
          : new Date(form["check-out"].value) <=
            new Date(form["check-in"].value)
          ? "Data wymeldowania musi być większa niż data zameldowania"
          : "";
      },
    },
    {
      name: "country",
      validation: (value) => value.length > 4,
      error: () => {
        return form["name"].value.length < 5 ? "Kraj nie może być pusty" : "";
      },
    },
    {
      name: "city",
      validation: (value) => value.length > 0,
      error: () => {
        return form["name"].value.length < 1 ? "Miasto nie może być puste" : "";
      },
    },
    {
      name: "postal",
      validation: (value) => /^\d{2}-\d{3}$/.test(value),
      error: () => {
        return !/^\d{2}-\d{3}$/.test(form["postal"].value)
          ? "Kod pocztowy musi być w poprawnym formacie"
          : "";
      },
    },
    {
      name: "street",
      validation: (value) => value.length > 0 && value.length < 31,
      error: () => {
        return form["street"].value.length == 0
          ? "Adres zamieszkania nie może być pusty"
          : form["street"].value.length > 31
          ? "Adres zmieszkania może mieć maksymalnie 30 znaków"
          : "";
      },
    },

    {
      name: "card-num",
      validation: (value) => /^(\d{4}[\s-]?){3}\d{4}$/.test(value),
      error: () => {
        return !/^(\d{4}[\s-]?){3}\d{4}$/.test(form["card-num"].value)
          ? "Numer karty musi być w odpowiednim formacie"
          : "";
      },
    },
    {
      name: "expiration",
      validation: (value) => /^(0[1-9]|1[0-2])\/\d{2}$/.test(value),
      error: () => {
        return !/^(0[1-9]|1[0-2])\/\d{2}$/.test(form["expiration"].value)
          ? "Data ważności musi być w odpowiednim formacie(MM/RR)"
          : "";
      },
    },
    {
      name: "CVC",
      validation: (value) => /^\d{3}$/.test(value),
      error: () => {
        return !/^\d{3}$/.test(form["CVC"].value)
          ? "Kod CVC musi mieć dokładnie 3 cyfry"
          : "";
      },
    },
  ];
}

let validates = createValidates();

for (let i = 0; i < validates.length; i++) {
  const input = form[validates[i].name];
  input.addEventListener("blur", (e) => {
    const label = document.querySelector("." + validates[i].name);
    if (validates[i].validation(input.value)) {
      label.classList.remove("error");
    } else label.classList.add("error");
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const errorList = [];
  const errorDivPath = document.querySelector("#error-div");

  errorUl = document.createElement("ul");

  for (let i = 0; i < validates.length; i++) {
    const msg = validates[i].error();
    const label = document.querySelector("." + validates[i].name);
    if (msg != "") label.classList.add("error");
    errorList.push(msg);
  }

  const table = document.querySelector("#guests-table");
  const rows = table.querySelectorAll("tr");

  for (const row of rows) {
    console.log(row);
    const select = row.querySelector("#age-select");
    const babysitter = row.querySelector("#babysitter");
    if (select !== null && babysitter !== null) {
      console.log(select);
      console.log(babysitter.value);

      if (select.value == "dziecko" && babysitter.value == "") {
        errorList.push("Każde dziecko musi mieć przypisanego opiekuna");
        console.log(errorList);
      }
    }
  }

  console.log(errorList);
  for (let i = 0; i < errorList.length; i++) {
    const li = document.createElement("li");
    li.textContent = errorList[i];
    if (li.textContent != "") errorUl.appendChild(li);
  }
  if (errorList.length > 0) {
    errorDivPath.innerHTML = "";
    errorDivPath.classList.add("err");
    errorDivPath.innerHTML = "<h3>Błędy formularza</h3>";
    errorDivPath.appendChild(errorUl);
  } else form.submit();
});

// guests
const tbody = document.getElementById("guests-body");

const addGuestBtn = document.querySelector("#add-guest-btn");
addGuestBtn.addEventListener("click", addRow);

function addRow() {
  const tr = document.createElement("tr");

  tr.innerHTML = `
  <tr>
                <td><input type="text" /></td>
                <td>
                  <select name="age" id="age-select">
                   <option value="">--puste--</option>
                    <option value="dziecko">Dziecko</option>
                    <option value="dorosly">Dorosły</option>
                  </select>
                </td>
                <td><input id="babysitter" type="text" disabled required/></td>
                <td>
                  <div id="sort-btns"><button id="up-btn">↑</button><button id="down-btn">↓</button></div><button id="delete-btn">Usuń</button>
                </td>
              </tr>`;

  const babysitter = tr.querySelector("#babysitter");
  const ageSelect = tr.querySelector("#age-select");
  ageSelect.addEventListener("change", () => {
    if (ageSelect.value == "dziecko") babysitter.disabled = false;
    else {
      babysitter.value = "";
      babysitter.disabled = true;
    }
  });

  const deleteBtn = tr.querySelector("#delete-btn");

  deleteBtn.addEventListener("click", () => {
    tr.remove();
    rowCountUpdate();
  });

  const upBtn = tr.querySelector("#up-btn");

  upBtn.addEventListener("click", () => {
    const previousElement = tr.previousElementSibling;

    if (previousElement) {
      tbody.insertBefore(tr, previousElement);
    }
  });

  const downBtn = tr.querySelector("#down-btn");

  downBtn.addEventListener("click", () => {
    const nextElement = tr.nextElementSibling;

    if (nextElement) {
      tbody.insertBefore(nextElement, tr);
    }
  });
  tbody.appendChild(tr);
  rowCountUpdate();
}

function rowCountUpdate() {
  const rowCount = document.querySelector("#row-count");
  const rowCountNum = document.querySelectorAll("#guests-table tr").length - 1;
  rowCount.textContent = rowCountNum;
}
