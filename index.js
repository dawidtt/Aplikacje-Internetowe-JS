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
        return form["name"].value.length < 1 ? "Miasto nie może być pusty" : "";
      },
    },
    {
      name: "postal",
      validation: (value) => /^\d{2}-\d{3}$/.test(value),
      error: () => {
        return !/^\d{2}-\d{3}$/.test(form["name"].value)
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
    console.log(msg);
    const label = document.querySelector("." + validates[i].name);
    if (msg != "") label.classList.add("error");
    errorList.push(msg);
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
