# Database Engine Comparison

This project demonstrates the behavioral differences between MySQL storage engines, specifically comparing MyISAM and InnoDB engines. It shows how transaction isolation and data visibility work differently across multiple database clients when using different storage engines, and includes performance benchmarking capabilities.

## Overview

The project creates two identical tables with different storage engines:
- `students_1` - Uses MyISAM engine
- `students_2` - Uses InnoDB engine

It then simulates database operations from multiple clients to demonstrate how each engine handles:
- Transaction isolation
- Data visibility before and after commits
- Concurrent access patterns
- **Performance characteristics** - Write operation benchmarking

## Project Structure

```
├── index.js      # Main application with simulation functions
├── db.js         # Database connection and operations class
├── Queries.sql   # SQL scripts to create test database and tables
├── package.json  # Node.js dependencies and project configuration
└── README.md     # Project documentation
```

## Features

### Transaction Behavior Demo
- Demonstrates transaction isolation differences
- Shows data visibility patterns across multiple clients
- Compares ACID compliance vs immediate visibility

### Performance Benchmarking
- Write operation performance testing
- Comparative analysis between MyISAM and InnoDB
- Execution time measurements for bulk insert operations

## Key Differences Demonstrated

### InnoDB Engine
- Full transaction support
- Row-level locking
- ACID compliance
- Changes only visible after commit in default isolation level
- Generally slower write performance due to transaction overhead

### MyISAM Engine
- Does not support transactions
- Table-level locking
- No ACID compliance
- Changes are immediately visible to all clients
- Faster write performance for simple operations

## Prerequisites

- Node.js (with ES modules support)
- MySQL server running locally
- Database credentials configured in `db.js`:
  - Host: localhost
  - User: root
  - Password: password
  - Database: test

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create the database and tables using the SQL scripts in `Queries.sql`:
   ```sql
   CREATE DATABASE test;
   
   CREATE TABLE students_1(
       id INT PRIMARY KEY, 
       name TEXT
   ) ENGINE=MyISAM;
   
   CREATE TABLE students_2(
       id INT PRIMARY KEY, 
       name TEXT
   ) ENGINE=InnoDB;
   ```

3. Update database credentials in `db.js` if needed

## Running the Demo

### Transaction Behavior Simulation
To run the transaction isolation demo, uncomment the simulation functions in `index.js`:
```javascript
await simulateInnoDB();
await simulateMyISAM();
```

Then run:
```bash
node index.js
```

### Performance Testing
The current configuration runs performance benchmarks by default. To switch between demos, comment/uncomment the appropriate function calls in `index.js`:
```bash
node index.js
```

## Available Test Modes

1. **Transaction Simulation** (`simulateInnoDB()` and `simulateMyISAM()`)
   - Shows data visibility differences
   - Demonstrates transaction isolation behavior

2. **Performance Benchmarking** (`performanceTest()`)
   - Measures write operation performance
   - Compares execution times between engines
   - Tests bulk insert operations (5000 records by default)

## Expected Output

### Transaction Simulation
The demo will show how:
- InnoDB maintains transaction isolation (changes not visible until commit)
- MyISAM shows immediate visibility of changes (no transaction support)

### Performance Test Results
The performance test will display:
- Execution time for InnoDB write operations
- Execution time for MyISAM write operations
- Comparative performance metrics in milliseconds

Example output:
```
Testing InnoDB Write Performance : 
[PERF] Query took 1234.567 ms
Testing MyISAM Write Performance : 
[PERF] Query took 987.123 ms
```

This helps understand when to choose each storage engine based on your application's requirements for consistency, performance, and concurrency. 