function calculateTax() {
    let salary = document.getElementById("salary").value;
    let tax = 0;

    if (salary <= 15600) {
        tax = salary * 0.105;
    }
    else if (salary <= 53500) {
        tax = salary * 0.175;
    }
    else if (salary <= 78100) {
        tax = salary * 0.30;
    }
    else if (salary <= 180000) {
        tax = salary * 0.33;
    }
    else {
        tax = salary * 0.39;
    }

    document.getElementById("result").innerText =
        "Your tax is: $" + tax.toFixed(2);
}      