package com.example.demo.controller;

import com.example.demo.entity.Student;
import com.example.demo.entity.Course;
import com.example.demo.repository.StudentRepository;
import com.example.demo.repository.CourseRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/enroll")
@CrossOrigin(origins = "http://localhost:3000")
public class EnrollmentController {

    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;

    public EnrollmentController(StudentRepository studentRepository,
                                CourseRepository courseRepository) {
        this.studentRepository = studentRepository;
        this.courseRepository = courseRepository;
    }

    @PostMapping("/{studentId}/{courseId}")
    public String enrollStudent(
            @PathVariable Long studentId,
            @PathVariable Long courseId) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        student.getCourses().add(course);
        studentRepository.save(student);

        return "Student enrolled successfully";
    }
}
