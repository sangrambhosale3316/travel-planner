package com.TripFinder.controller;

import com.TripFinder.dto.UserDto;
import com.TripFinder.entity.User;
import com.TripFinder.response.UserResponse;
import com.TripFinder.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin
@RequestMapping("/users")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping("/")
    public ResponseEntity<UserResponse<User>> getAllUsers(@RequestParam(defaultValue = "0") int skip,
            @RequestParam(defaultValue = "30") int limit) {

        List<User> allUsers = userService.getAllUsers();

        int fromIndex = Math.min(skip, allUsers.size());
        int toIndex = Math.min(limit + skip, allUsers.size());

        List<User> structuredList = allUsers.subList(fromIndex, toIndex);

        UserResponse<User> response = new UserResponse<>();
        response.setAllUsers(structuredList);
        response.setSkip(skip);
        response.setLimit(limit);
        response.setTotal(allUsers.size());

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getUserById(@PathVariable int id) {
        Optional<User> user = userService.getUserById(id);

        if (user.isEmpty()) {
            return new ResponseEntity<>("User not found", HttpStatus.NOT_FOUND);
        }

        return new ResponseEntity<>(user.get(), HttpStatus.OK);
    }

    @PostMapping("/signin")
    public ResponseEntity<User> signIn(@RequestBody UserDto userDto) {
        User user = new User();

        user.setFullName(userDto.getFullName());
        user.setEmail(userDto.getEmail());
        user.setPhone(userDto.getPhone());
        user.setPassword(userDto.getPassword());

        return new ResponseEntity<>(userService.saveUser(user), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@RequestBody UserDto userDto, @PathVariable int id) {
        Optional<User> existingUser = userService.getUserById(id);

        if (existingUser.isEmpty()) {
            return new ResponseEntity<>("User not found", HttpStatus.NOT_FOUND);
        }

        User user = existingUser.get();
        user.setFullName(userDto.getFullName());
        user.setEmail(userDto.getEmail());
        user.setPhone(userDto.getPhone());
        user.setPassword(userDto.getPassword());

        return new ResponseEntity<>(userService.saveUser(user), HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable int id) {
        Optional<User> existingUser = userService.getUserById(id);

        if (existingUser.isEmpty()) {
            return new ResponseEntity<>("User not found", HttpStatus.NOT_FOUND);
        }

        userService.deleteUserById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody UserDto userDto) {

        // Fetch all users
        List<User> allUsers = userService.getAllUsers();

        // Find user by email
        Optional<User> matchedUser = allUsers.stream()
                .filter(user -> user.getEmail().equals(userDto.getEmail()))
                .findFirst();

        if (matchedUser.isEmpty()) {
            return new ResponseEntity<>("User not found", HttpStatus.UNAUTHORIZED);
        }

        // Check password
        User user = matchedUser.get();
        if (!user.getPassword().equals(userDto.getPassword())) {
            return new ResponseEntity<>("Invalid password", HttpStatus.UNAUTHORIZED);
        }

        // Login successful → return user details
        return new ResponseEntity<>(user, HttpStatus.OK);
    }

}
