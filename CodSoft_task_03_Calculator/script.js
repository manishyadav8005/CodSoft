let input = document.querySelector("input");
let buttons = document.querySelectorAll("button");
let string = "";
let btnarr = Array.from(buttons);

btnarr.forEach(function (btn) {
  btn.addEventListener("click", function () {
    if (btn.innerHTML == "AC") {
      string = "";
      input.value = string;
    } else if (btn.querySelector(".fa-delete-left")) {
      string = string.slice(0, -1);
      input.value = string;
    } else if (btn.innerHTML === "()") {
      // auto insert bracket
      let open = (string.match(/\(/g) || []).length;
      let close = (string.match(/\)/g) || []).length;

      if (open === close || string.slice(-1) === "(") {
        string += "(";
      } else if (open > close && string.slice(-1) !== "(") {
        string += ")";
      }
      input.value = string;
    } else if (btn.innerHTML === "=") {
      try {
        let expression = string.replace(/%/g, "/100");
        result = eval(expression).toString();
        string = result;
        input.value = string;
      } catch (err) {
        input.value = "Error";
        string = "";
      }
    } else {
      string = string + btn.innerHTML;
      input.value = string;
    }
  });
});
