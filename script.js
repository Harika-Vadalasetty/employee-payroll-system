function calculateSalary(){

    let employeeName = document.getElementById("name").value;
    let basicSalary = Number(document.getElementById("salary").value);
    let bonus = Number(document.getElementById("bonus").value);
    let tax = Number(document.getElementById("tax").value);

    let finalSalary = basicSalary + bonus - tax;

    document.getElementById("result").innerHTML =
    `Employee : ${employeeName}<br>
     Final Salary : ₹${finalSalary}`;

}