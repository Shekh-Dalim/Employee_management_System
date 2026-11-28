package com.dalim.employee_management_service.service;

import com.dalim.employee_management_service.entity.Employee;
import com.dalim.employee_management_service.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EployeeService {

    @Autowired
    private com.dalim.employee_management_service.repository.EmployeeRepository employeeRepository;

    public void addEmployee(Employee employee) {
        employeeRepository.save(employee);

    }

    public List<Employee> getAllEmployee() {
        return employeeRepository.findAll();
    }

    public Employee getEmployeeById(int id) {
        Optional<Employee> employeeOptional = employeeRepository.findById(id);
        return employeeOptional.orElse(null);
    }

    public void updateEmployee(int id, Employee updatedEmployee) {
        Optional<Employee> employeeOptional = employeeRepository.findById(id);
        if (employeeOptional.isPresent()) {
            Employee employee = employeeOptional.get();
            employee.setDepartment(updatedEmployee.getDepartment());
            employee.setName(updatedEmployee.getName());
            employee.setSalary(updatedEmployee.getSalary());

            employeeRepository.save(employee);
        } else {
            System.out.println("Employee not found");
        }
    }

    public void deleteEmployee(int id) {
        employeeRepository.deleteById(id);
    }

    public List<Employee> getEmployeeByDepartment(String department) {
        return employeeRepository.findByDepartment(department);
    }

    public void incrementSalary(int id, int percentage) {
        Optional<Employee> employeeOptional = employeeRepository.findById(id);
        if (employeeOptional.isPresent()) {
            Employee employee = employeeOptional.get();
            double currentSalary = employee.getSalary();
            double increment = currentSalary * percentage / 100;
            employee.setSalary(currentSalary + increment);
            employeeRepository.save(employee);

        } else {
            System.out.println("Employee not found");
        }
    }
}
