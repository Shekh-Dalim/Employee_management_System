package com.dalim.employee_management_service;

import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
public class EmployeeController {

    private List<Employee> employeeList = new ArrayList<>();

    @PostMapping("/employee")
    public void addEmployee(@RequestBody Employee employee) {

        employeeList.add(employee);
    }

    @GetMapping("/employee")
    public List<Employee> getEmployeeList() {
        return employeeList;
    }

    @GetMapping("/employee/{id}")
    public Employee getEmployeeById(@PathVariable int id) {
        for (Employee emp : employeeList) {
            if (emp.getId() == id) {
                return emp;
            }
        }
        return null;
    }

    @PutMapping("/employee/{id}")
    public void updateEmployee(@PathVariable int id, @RequestBody Employee updatedEmployee) {
        for (Employee emp : employeeList) {
            emp.setDepartment(updatedEmployee.getDepartment());
            emp.setName(updatedEmployee.getName());
            emp.setSalary(updatedEmployee.getSalary());

        }
    }

    @DeleteMapping("/employee/{id}")
    public void deleteEmployee(@PathVariable int id){
        employeeList.removeIf( emp -> emp.getId() == id);
    }



}
