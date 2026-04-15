# QA Automation Technical Task

## Overview

This project contains a solution to a QA Automation technical task implemented in **JavaScript (Node.js)**.

---

## How to Run

### Prerequisites

* Node.js (v14 or higher)
* VS Code (or any code editor)

### Steps

1. Open a terminal:

   * VS Code Terminal (Ctrl + ~)
   * PowerShell (Windows)
   * or Bash (Linux/macOS)

2. Clone the repository:

```bash
git clone https://github.com/aysunif/ismayilova-javascript.git
```

3. Navigate to the project folder:

```bash
cd ismayilova-javascript
```

4. Run the application:

```bash
npm install
npm start
```

---

## Tasks Description

### 1. Number Check

* If the entered number is greater than 7 → outputs: `"Hello"`
* Otherwise → outputs a corresponding message
* Includes validation for invalid inputs

### 2. Name Check

* If the entered name matches `"John"` → outputs: `"Hello, John"`
* Otherwise → `"There is no such name"`

The comparison is **case-insensitive**
(e.g. `john`, `JOHN`, `John` are all accepted)

### 3. Array Processing

* Accepts a list of numbers (comma-separated input)
* Outputs only numbers divisible by 3

Includes validation:

* requires comma-separated format (`1,2,3`)
* handles invalid values (`1,a,3`)
* prevents empty inputs

### 4. Bracket Sequence Validation

**Given sequence:**

```
[((())()(())]]
```

**Is it correct?**
No — the sequence is not balanced.

**Reason:**

* There is a mismatch in bracket pairing
* The number and order of opening/closing brackets are incorrect

**Corrected version:**

```
[((())()(()))]
```

**Implementation:**

* Uses a stack-based algorithm
* Validates proper opening/closing order of brackets

---

## Features

* Modular code structure (separation of concerns)
* Reusable functions
* Input validation and error handling
* Interactive console input (CLI)
* Menu-based navigation
* Clear and readable code style

---

## Project Structure

```
src/
  array.js
  brackets.js
  name.js
  number.js

index.js
```

---

## Assumptions

* Input is provided via console
* Name comparison is case-insensitive
* Array input must be comma-separated values
* Bracket validation uses a predefined sequence
* Invalid inputs are handled with error messages

---

## Design Decisions

* Console-based application for simplicity and testability
* Separation of logic and input/output
* Case-insensitive comparison for better user experience
* Validation added for handling incorrect inputs

---

## Example Usage

```bash
Choose an option:
1 - Number check
2 - Name check
3 - Array processing
4 - Bracket validation

Select option: 4

Sequence is INVALID
Given sequence: [((())()(())]]
Corrected sequence: [((())()(()))]
```

```bash
Select option: 3

Enter numbers (comma-separated): 1,2,3,6,a

Error: Invalid number in array
```

