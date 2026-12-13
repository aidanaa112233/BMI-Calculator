# BMI Calculator

## Student Information
- Name:  Tumenbai Aidana
- Group: SE-2511

## Objective

The purpose of this assignment is to create a BMI Calculator using Node.js and Express.

## Steps

### 1. Project Setup

I created a Node.js project using npm init -y and installed Express.

### 2. Express Server

I created server.js. The server listens on port 3000.

I used express.urlencoded() to read form data.

![alt text](image.png)

### 3. HTML Form

I created a form where users can enter their weight and height.

The form sends data to the server using POST.

![alt text](image-1.png)

### 4. Routing

I created two routes:

- GET / displays the calculator.
- POST /calculate-bmi calculates BMI.

![alt text](image-2.png)

### 5. BMI Calculation

I used this formula:

BMI = weight / (height * height)

The application displays the BMI value and category.

![alt text](image-3.png)

### 6. Input Validation

The server checks that both values are present, finite and greater than zero.

![alt text](image-4.png)

### 7. CSS Styling

I added CSS for the form, button and BMI result.

I also added different colours for each category and responsive design.

![alt text](image-5.png)
## How to Run

1. Open the project folder.
2. Run npm install.
3. Run npm start.
4. Open http://localhost:3000.

## Summary

I learned how to create an Express server, use GET and POST requests, validate form data and calculate BMI.

