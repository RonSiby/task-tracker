package com.task.tasktracker.controller;

import com.task.tasktracker.model.Task;
import com.task.tasktracker.model.TaskStatus;
import com.task.tasktracker.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin
public class TaskController {

    @Autowired
    private TaskRepository taskRepository;

    // CREATE TASK
    @PostMapping
    public ResponseEntity<Task> createTask(@RequestBody Task task) {
        task.setStatus(TaskStatus.TODO);
        task.setCreatedAt(LocalDateTime.now());
        return ResponseEntity.ok(taskRepository.save(task));
    }

    // GET ALL TASKS
    @GetMapping
    public ResponseEntity<List<Task>> getAllTasks() {
        return ResponseEntity.ok(taskRepository.findAll());
    }

    // UPDATE STATUS
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(
            @PathVariable Long id,
            @RequestParam TaskStatus status) {

        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        // RULE: TODO → DONE not allowed
        if (task.getStatus() == TaskStatus.TODO && status == TaskStatus.DONE) {
            return ResponseEntity.badRequest()
                    .body("Cannot move directly from TODO to DONE");
        }

        task.setStatus(status);
        taskRepository.save(task);
        return ResponseEntity.ok(task);
    }

    // DELETE TASK
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTask(@PathVariable Long id) {

    if (!taskRepository.existsById(id)) {
        return ResponseEntity.badRequest().body("Task not found");
    }

    taskRepository.deleteById(id);
    return ResponseEntity.ok("Task deleted successfully");
    }

}
