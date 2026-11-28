package com.dalim.employee_management_service.controller;

import com.dalim.employee_management_service.entity.Employee;
import com.dalim.employee_management_service.service.EployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
public class EmployeeController {

    @Autowired
    private EployeeService eployeeService;

    private List<Employee> employeeList = new ArrayList<>();

    @PostMapping("/employee")
    public void addEmployee(@RequestBody Employee employee) {
        eployeeService.addEmployee(employee);
    }

    @GetMapping("/employee")
    public List<Employee> getEmployeeList() {
        return eployeeService.getAllEmployee();
    }

    @GetMapping("/employee/{id}")
    public Employee getEmployeeById(@PathVariable int id) {
        return eployeeService.getEmployeeById(id);
    }

    @PutMapping("/employee/{id}")
    public void updateEmployee(@PathVariable int id, @RequestBody Employee updatedEmployee) {
        eployeeService.updateEmployee(id, updatedEmployee);
    }

    @DeleteMapping("/employee/{id}")
    public void deleteEmployee(@PathVariable int id) {
        eployeeService.deleteEmployee(id);
    }

    @GetMapping("employee/department/{department}")
    public List<Employee> getEmployeeByDepartment(@PathVariable String department) {
        return eployeeService.getEmployeeByDepartment(department);
    }

    @PutMapping("/employee/salary/{id}")
    public void incrementSalaryByPercentage(@PathVariable int id,
                                            @RequestParam int percentage) {

        eployeeService.incrementSalary(id,percentage);
    }

}
