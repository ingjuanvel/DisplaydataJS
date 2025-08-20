const employees = [
  {id:1, name: "John Doe", age: 30, department: "IT", salary: 60000},
    {id:2, name: "Jane Smith", age: 25, department: "HR", salary: 50000},
    {id:3, name: "Alice Johnson", age: 28, department: "Finance", salary: 70000},
    {id:4, name: "Bob Brown", age: 35, department: "Marketing", salary: 55000},
    {id:5, name: "Charlie White", age: 40, department: "Sales", salary: 80000},
];

function displayEmployees(){
     // Function to display all employees
        const totalEmployees = employees.map((employee) => `<p>${employee.id}: ${employee.name}: ${employee.age} - ${employee.department} </p>`).join('');
        document.getElementById('employeesDetails').innerHTML = totalEmployees;
  }

function calculateTotalSalaries(){
    const totalSalaries = employees.reduce((acc, employee) => acc + employee.salary, 0);
    alert(`Total Salaries: $${totalSalaries}`);
}
function displayHREmployees(){
     const HrEmployees = employees.filter(employee => employee.department === "HR");
     displayHr= HrEmployees.map((employee) => `<p>${employee.id}: ${employee.name}: ${employee.age} - ${employee.department} </p>`).join('');
     document.getElementById('employeesDetails').innerHTML = displayHr ;
}

function findEmployeeById(employeeId) {
      const foundEmployee = employees.find(employee => employee.id === employeeId);
      if (foundEmployee) {
      document.getElementById('employeesDetails').innerHTML =`<p>${foundEmployee.id}: ${foundEmployee.name}: ${foundEmployee.name} - ${foundEmployee.department} - $${foundEmployee.salary}</p>`;
      }
      else{
        document.getElementById('employeesDetails').innerHTML = 'no employee has been found with this ID';
       }
   }