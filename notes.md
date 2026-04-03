This is a lecture on which I am going to be quizzed. Please make a detailed set of notes that I can use to control F during the open note quiz. This should include all concepts and key words with definitions taught in this video.

This video introduces a multi-week project focused on building a web application that ties together ASP.NET (back-end) and React (front-end) (0:14). Unlike previous weeks that involved setting up new projects repeatedly, this project allows for continued development over a number of weeks (1:30).### Project Overview: The Water Project

Goal: Create a simple version of the Water Project website (thewaterproject.org) to handle donations and project updates (7:10).
Functionality: Allow users to make one-time donations or monthly subscriptions (2:41).
Impact Tracking: Users should be able to view updates on specific projects in specific villages, including project reports and pictures (3:34).
Key Features to Emulate:
Live Impact Reports: Detailed reports on water projects (e.g., Tulon Secondary School) (3:51).
Project Details: Include project type (e.g., rainwater catchment, dug well), regional program name, impact (number of people served), and functionality status (3:55-4:35).
Project Features: Listed items such as local leadership, community engagement, handwashing stations, and hygiene and sanitation training (4:35-4:55).
Photos/Map: Visual representations of projects and their locations (4:56-5:25).### Goals of the Project
Real-world Application: To use technology for doing good by facilitating charitable donations (7:36).
Technical Skill Building: To gain deeper experience in connecting a .NET backend with a React frontend within a single, continuous project (1:15).
Next Steps: The next video will begin with the setup of the project (8:05).

Lecture Notes: React & .NET Water Project - Phase 01 Setup

Overview: This video demonstrates how to set up a new project using a .NET API backend and a React frontend using Vite, entirely through the terminal/command line rather than a GUI.

1. Project Setup & Architecture
Goal: Create a website for a simulated Water Charity organization.
Main Folder: A root folder named Water Project (1:24) is created to hold both backend and frontend projects.
Terminal Usage: The project structure is initialized using the terminal (1:42) for better understanding of the underlying commands.
2. Backend Setup (.NET)
Command: dotnet new webapi -n WaterProject.API -o backend --use-controllers --framework net8.0 (2:12 - 3:41)
Template: webapi (ASP.NET Core Web API).
Project Name: WaterProject.API (2:38). It is a convention to add .API to the project name to clarify its role.
Output Directory: -o backend creates a folder named backend (3:05).
Options:
--use-controllers: Explicitly tells .NET to use Controller-based APIs (3:24) instead of Minimal APIs.
--framework net8.0: Specifies the use of .NET 8.0 (3:38).
3. Frontend Setup (React with Vite)
Command: npm create vite@latest front-end (4:28 - 4:42)
Framework: React (4:47).
Variant: TypeScript (4:53).
Installation: After scaffolding, the user must navigate into the folder (cd front-end) and run npm install (5:10) to generate the node_modules folder.
4. Tooling Installation (Prettier & ESLint)
Installed in the front-end folder to ensure code consistency.

Prettier: npm install prettier --save-dev (5:43).
ESLint/Prettier Compatibility: npm install --save-dev eslint-config-prettier eslint-plugin-prettier (6:01).
5. Frontend Configuration (Visual Studio Code)
File: .prettierrc.json (7:03).
Configuration Settings (7:13 - 8:15):
semi: true (Enforces semicolons).
singleQuote: true (Uses single quotes).
jsxSingleQuote: false (Uses double quotes in JSX).
trailingComma: es5 (Adds trailing commas where valid in ES5).
printWidth: 80 (Line length limit).
tabWidth: 2 (Indentation size).
File: .eslintrc.cjs (8:26).
Settings: Added plugin:prettier/recommended to the extends array to ensure Prettier and ESLint play well together (8:26 - 9:44).
Next Steps: The video concludes with verifying if the setup works in the next installment (9:48).

Here are detailed notes based on the lecture to help with your open-note quiz. The video focuses on setting up the database connection for a React and .NET project.

Project Setup and Verification
Frontend (React/Vite): (0:06) Verified the React app is running by navigating to the frontend folder in the terminal and running npm run dev (0:14).
Backend (.NET): (0:40) Opened the solution file (.sln) in Visual Studio/Rider.
Running the Project: (1:12) Opened the terminal in the backend project folder (where the .csproj file is located).
dotnet build (1:52): Compiles the solution to check for errors.
dotnet run (2:04): Runs the server. The video notes it usually hosts on a local address, such as http://localhost:5276 (2:12).
Debugging vs. Running: (3:23) dotnet run is used for testing, but does not allow for debugging (setting breakpoints, stepping through code) like pressing the 'Play' button in an IDE (3:26).
Database Setup
Project Structure: (4:31) A new folder named Data was added to the project to organize data-related files.
Database Type: The project uses an SQLite database (.sqlite) (6:48).
Data Structure: (7:20) The database contains 25 records regarding different water projects. The fields include:
Project ID: Primary key (integer).
Project Name
Project Type
Regional Program
Impact
Phase
Functionality Status (e.g., Working, Not Working, Under Construction).
Connecting to the Database
appsettings.json: (8:02) The configuration file used to store database connection details.
Connection String: (8:06) A key-value pair added to appsettings.json to define how the app connects to the database.
Example: "ConnectionStrings": { "WaterConnection": "Data Source=water_project.sqlite" } (8:11)

Here are detailed notes based on the lecture to help with your open-note quiz:

Phase 01: Wiring Up Data - Overview
This lecture covers the process of connecting a .NET API to an existing SQLite database using Entity Framework Core (EF Core).

1. Database Configuration (0:20)
Connection String: Located in the configuration file (appsettings.json), this string tells the application where the database is located.
water_connection: The specific name assigned to this data source connection.
2. Data Modeling (0:41)
Model: A class that defines the structure and shape of the data retrieved from the database table.
Project.cs (Class): Represents a single record in the database.
Mapping: Property names, types, and restrictions must match the database table exactly (1:16).
[Key] Attribute (1:52): Data annotation used to identify the primary key of the model.
Not Null Restriction (2:05): Fields marked as not null in the database must be treated as required in the model.
3. Data Context (4:06)
DBContext (4:58): The main class from Entity Framework Core that coordinates EF functionality for the data model. It acts as a bridge between the domain/entity classes and the database.
WaterDBContext (4:53): A custom class inheriting from DBContext specifically for this database.
DBSet (8:37): A property within the context class representing the collection of Project entities in the database (table).
4. Required NuGet Packages & Tools (5:41)
To interact with the database, the following packages were installed via the terminal:

Entity Framework Core: microsoft.entityframeworkcore (6:54)
SQLite Provider: microsoft.entityframeworkcore.sqlite (7:16)
EF Core Tools: dotnet-ef (globally installed to manage migrations) (5:47)
5. Registering the Service (9:13)
Program.cs: The context must be registered in the dependency injection container.
AddDbContext (9:33): Method used to register the WaterDBContext with the application.
UseSqlite (9:43): Specifies that SQLite is the database provider being used.

Here are detailed notes based on the video to help you prepare for your quiz:

Overview: Connecting .NET and React
This video covers establishing the back-end controller in an ASP.NET API to serve JSON data from a SQLite database to the front-end.

Key Concepts & Definitions
Controller (WaterController): A class that inherits from ControllerBase, responsible for handling incoming HTTP requests and returning responses (like JSON data) to the client. (2:32)
Database Context (WaterDBContext): A class that acts as a bridge between the LINQ queries in the application and the underlying database. It manages the connection and maps database tables to C# objects. (0:12, 0:55)
Constructor (public WaterController(...)): A special method inside a class that is called when an instance of that class is created. It is used here to inject the database context into the controller. (3:05, 3:19)
Dependency Injection (Implicit): While not explicitly named, the process of passing the WaterDBContext into the controller's constructor allows the controller to use the established database connection. (3:40)
Route Attribute ([Route("api/[controller]")]): An attribute that defines the URL path for the controller. [controller] is a placeholder that automatically uses the name of the class (minus the word "Controller"). (2:43, 9:02)
API Controller Attribute ([ApiController]): Enables API-specific behaviors like automatic model validation and requirement of attribute routing. (2:52)
IEnumerable: A collection type used to return a list of project records from the database table. (7:27)
Lambda Expression: A concise way to represent a method using the => operator. Used here to set the local context variable in the constructor without curly braces. (6:02, 6:54)
_context.Projects.ToList(): A method call that executes a query to fetch all records from the Projects table and converts them into a list. (7:52)
Steps for Setting Up the Controller
Create Controller: Add a new API Controller named WaterController in the Controllers folder. (1:49)
Define Context Variable: Create a private field within the controller class to hold the WaterDBContext instance. (4:56)
Implement Constructor: Build the constructor to accept WaterDBContext as a parameter and assign it to the private field. (3:00, 6:44)
Create Action Method: Define a method (e.g., GetProjects) with an HttpGet attribute to return data. (7:24)
Run Application: Use dotnet run in the terminal to start the server. (7:58)
Access Endpoint: Navigate to localhost:[port]/api/water in the browser to view the JSON data. (9:02)

Course Project - Errors and Troubleshooting (Phase 01-06)
This video outlines the process of troubleshooting, identifying, and fixing common errors when connecting an ASP.NET backend to a React frontend.

1. Key Troubleshooting Steps & Commands
Rerunning the Application (1:30 - 2:00): Unlike React, changes in ASP.NET (.NET) are not automatically updated. You must stop the application (Ctrl+C in terminal) and rerun it using dotnet run from the directory containing the .csproj file to apply changes.
Cleaning the Solution (3:37 - 7:16): If you encounter persistent errors, especially regarding caching or bin/obj folders, perform a Clean Solution in your IDE to remove cached files, followed by a Rebuild Solution.
Manual Folder Deletion (6:19 - 7:06): If the IDE cannot clean the solution properly, manually delete the bin and obj folders inside the project directory while the IDE is closed, then restart the IDE to rebuild the project.
2. Common Errors and Solutions
A. Null Reference Errors (data is null at ordinal X) (2:20 - 4:45)
Issue: Data being returned is null, causing the application to crash because it cannot call methods on null values.
Solution (Nullability in C#): In C#, non-nullable properties (public type Name { get; set; }) require a value. If the database might return a null value for a field, you must explicitly mark the property as nullable by adding a question mark (?) to the type (e.g., public string? Description { get; set; }).
B. Project Routing/API Issues (0:01 - 8:15)
Issue: Inability to access data via the API endpoint.
Solution: Ensure the Controller follows the expected routing pattern. While simply naming a method GetProjects might work if it's the only method, it is best practice to map specific routes (e.g., [HttpGet("api/water")]).
3. Key Technical Concepts
dotnet run: Command used to compile and start an ASP.NET application.
dotnet build: Command to compile the project without running it, used to check for compilation errors.
bin Folder: Contains the compiled binary files (.dll) of the application.
obj Folder: Contains temporary object files used during the compilation process.
Stop Button/Debugging (2:59 - 3:06): Used to halt execution to inspect variables at a specific point in the code.
4. Controller Functionality (8:50 - 9:55)
IEnumerable: A collection that can be enumerated (looped through), often used to return lists of data from a controller.
Filtering Data: Demonstrated by using a WHERE statement (.Where(p => p.Status == "Functional")) in the controller to limit the data returned by the API based on specific criteria.
Here are detailed notes covering the concepts and keywords taught in this video for your quiz. You can use Ctrl+F to search for these specific terms.

API Routing & Controller Setup (0:00 - 5:54)
Goal: Configure API routes to handle multiple actions within a single Controller.
Problem - Ambiguous Match (1:24): Occurs when the program has multiple [HttpGet] methods without explicit route definitions, causing a conflict because the system doesn't know which method to call.
Solution - Attribute Routing (2:30): Using attributes at the top of controller actions to define specific paths.
[HttpGet("path")]: An attribute used to map an HTTP GET request to a specific action method.
Project Example (2:51):
[HttpGet("allProjects")]: Maps a request to this action to get all projects.
[HttpGet("functionalProjects")]: Maps a request to this action to get only functional projects.
Route Structure (3:43): API/ControllerName/ActionRoute
Note: The API/ prefix depends on the [Route("api/[controller]")] configuration at the class level.
Data Format (5:33): APIs send and receive data using JSON (JavaScript Object Notation) objects.
Workflow:
Make changes to the code.
Save All files (crucial to avoid cached errors) (2:06).
Run dotnet run in the terminal to compile and host the API (0:52).
Access the specific route in the browser to test the API endpoint.
This video covers setting up a React interface to define the structure of data fetched from a JSON API. The instructor demonstrates creating a TypeScript file to define this shape and then integrating it into a React component.

Detailed Notes
1. Setting up the Project List Component (0:02 - 1:05)

A new file named ProjectList.tsx is created in the source folder.
A functional component is defined using function ProjectList() {}.
The component must return a react fragment (<>) containing the UI elements.
Export Default: export default ProjectList; is required to use this component elsewhere in the application.
Initial Structure: An ``).
Rendering Specific Fields: The video covers displaying the projectName, projectType, projectRegionalProgram, and projectImpact (with extra text like "individuals served").
This video covers Phase 01 of building a water project application, specifically focusing on consuming a JSON API on the React front end from a .NET back end.

React Component Development
Card Structure: A is created to act as a container (card) for each project's information (0:05).
Mapping Data: The application maps over a state variable named projects, which holds an array of project objects, to display them (1:05, 6:12).
Project Details: Inside the card, the project name, phase, and status are displayed (0:14-0:47).
Fetching API Data
useEffect Hook: Used to grab data only when needed rather than constantly updating (1:28).
fetchProjects Function: An async function defined inside useEffect (1:57).
fetch: Calls the specific API address to retrieve the JSON data (2:23).
JSON Parsing: The response is awaited and parsed into JSON format (2:52).
State Management (useState): The fetched data is stored in the projects state variable using a setter function (setProjects) (4:06).
Empty Array Default: An empty array is passed as a default to prevent errors if no data comes back (3:37).
Front End Configuration
App.tsx: The ProjectList component is imported and called inside the main application return statement, replacing default Vite template content (7:13).
index.html: The page title is updated to "Water Project" (7:56).
Back End (.NET) Configuration
CORS (Cross-Origin Resource Sharing): Essential for allowing the React front end to make requests to the .NET back end (8:23).
builder.Services.AddCors(): Added to Program.cs to register the service (8:46).
app.UseCors(): Enabled in the application pipeline with configured origins (specifically http://localhost:5173) (9:00).

Video Overview: Fixing Infrastructure Issues (0:00 - 9:29)
In this video, Professor Spencer highlights the importance of taking the time to do development work correctly rather than rushing, using an analogy of building steady shelves (0:25). The focus is on fixing configuration errors in the React front end and ASP.NET back end to ensure they communicate correctly.

Key Concepts & Fixes

Securing the Infrastructure: Proper foundation is necessary for stability. Similar to taking down wobbly shelves to frame a wall (0:53), code must be structured properly to work reliably.
Port Consistency: To make the application predictable, specific ports were assigned for testing:
React Port: Set to 3000 in the vite.config.ts file (2:55).
ASP.NET Port: Set to 5000 (HTTPS) and 4000 (HTTP) in the launchSettings.json file (4:50).
Configuring Data Fetching: Updated the React project (ProjectList.tsx) to call the correct ASP.NET URL (https://localhost:5000) for data (5:50).
Linting and Formatting: Ran npm install --save-dev eslint prettier eslint-plugin-prettier to fix ESLint and formatting issues occurring in the project (3:40).
Troubleshooting: The professor emphasizes the importance of using Save All (Ctrl+K, Ctrl+S in VS Code) in both projects to ensure changes are applied before restarting servers (1:31, 7:55).
Key Takeaways

If something is worth doing, it is worth doing right (0:59).
Predictable ports make testing much easier (2:37).
ASP.NET requires configuration in launchSettings.json to handle different profiles (4:32).
React (using Vite) requires configuration in vite.config.ts (2:49).
The application was successfully retrieving data from the database at the end of the video (8:25).

This video covers the process of initializing a local Git repository, committing the initial code for a React and ASP.NET application, and pushing it to GitHub via the command line to ensure incremental version control (0:01 - 3:10).

Git Commands & Concepts
git init (3:10): Command to initialize a new, empty Git repository on the local machine within the current folder.
git add . (3:49): Stages all files in the current directory and subdirectories to be committed.
git commit -m "message" (3:10): Commits the staged files to the local repository with a descriptive message.
**git remote add origin ** (3:59): Connects the local repository to a remote repository on GitHub using the provided URL.
git branch (4:15): Lists the branches in the repository. The default branch is typically named Master or Main.
**git push -u origin ** (7:15): Pushes the local commits to the remote repository and sets the upstream tracking for the current branch.
GitHub Workflow & Branching
Remote Repository (2:01): A version of the project hosted on the internet or a network, in this case, GitHub.
Branching (8:31): Creating a new line of development. The instructor creates a Phase 1 branch and then a Phase 2 branch to separate different stages of development.
**git checkout -b ** (8:36): Creates a new branch and switches to it simultaneously.
Windows vs. Mac Differences
Remote URL Types (3:50): On Windows, HTTPS is generally used, while on Mac, SSH is preferred.
Hidden Files (5:48): The .git folder is hidden by default. On Windows, it requires enabling 'Hidden items' in File Explorer to see it.
Troubleshooting
Deleting the .git folder (6:08): If the Git configuration is corrupted, deleting the hidden .git folder effectively resets the repository connection, requiring the user to run git init again.
Course Project Setup and Phase 2 Overview
The video outlines setting up the development environment for Phase 2 of a React and .NET water project, specifically focusing on adding pagination to a project list and applying Bootstrap styling. The video instructs to switch to the phase-2 branch in the terminal (1:36) before beginning work.

Project Environment Setup
Development Tools: The instructor utilizes Visual Studio Code for the React front-end and Visual Studio for the .NET back-end (1:49). Both applications must be open and running.
Branch Management: It is critical to ensure the project is on the correct branch, in this case, phase-2 (1:36).
Terminal Navigation: Commands must be run in the correct terminal directories. The .NET backend runs in the root folder, while the React frontend commands must be run within the frontend folder (3:52).
Backend and Frontend Execution
Back-end: Right-click the project in Visual Studio, open the terminal, and run dotnet run to start the server (2:21).
Front-end: Navigate to the frontend folder in the terminal and run npm run dev to start the React application (2:44).
Implementing Bootstrap Styling
To improve the visual appearance of the project list, the instructor installs and configures Bootstrap.

Installation: In the frontend terminal, run npm install bootstrap (3:58-4:10).
Importing: To apply Bootstrap styles globally, import it into the main.tsx file (4:23).
Bootstrap Import Path: import 'bootstrap/dist/css/bootstrap.min.css'; (4:37).
Bootstrap Component Styling
Cards: Apply the card class to the container div to create a box around project items (6:00).
Card Body: Use the card-body class for the inner div to style the content container (6:28).
Card Title: Apply the card-title class to header tags () to style the project name (6:40).
List Unstyled: Use the list-unstyled class on tags to remove default bullet points (7:37).
Formatting: Use `` tags for highlighting key fields (e.g., project data labels) to make them bold (7:53).
React Mapping and Keys
Mapping: When rendering a list of components from data, use the .map() function (9:04).
Keys: It is required to provide a unique key prop to the top-level element being mapped (e.g., key={p.projectId}) to help React identify which items have changed, are added, or removed (9:06-9:33).

Here are detailed notes based on the lecture to help you study and navigate the quiz.

Overview: Pagination in Projects List
Goal: Improve app performance and user experience by loading smaller subsets of data rather than one massive list (0:26).
Method: Implement pagination to allow users to navigate through pages of results (1:00).
Key .NET Concepts & Techniques
LINQ (Language Integrated Query): Used to query the database and manipulate data (1:13).
.Skip(n): LINQ function used to bypass a specific number of records (n) from the beginning of the result set (4:55).
.Take(n): LINQ function used to select a specific number of records (n) from the current position in the result set (1:51).
Combined Use: Skip and Take are used together to create pages of data (e.g., skip 10, take 5) (5:47).
dotnet watch run: A terminal command that automatically restarts the server when code changes are saved, eliminating the need to manually stop and restart (4:15).
Hot Reload: The feature enabled by dotnet watch run that updates the running application instantly upon saving changes (5:21).
React Frontend Implementation
useEffect Hook: A React hook used to fetch data from the server. It triggers when dependencies change, such as component mounting or DOM updates (3:01).
Data Synchronization: After changing backend data (like Skip/Take), a page refresh in the browser is necessary to fetch the updated data from the server (3:33).
HTML `` Element: Used to create a dropdown menu allowing users to choose how many results to display per page (6:46).
`` Tags: Individual items within the dropdown with defined value attributes (e.g., 5, 10, 20) (7:17).
Future Goal
Dynamic Pagination: The next phase involves creating interactive navigation (page 1, page 2, next, previous) to dynamically update Skip and Take values based on user input (8:26).
Here are the detailed notes from the lecture on pagination and query parameters to help you prepare for your quiz:

Overview & Goal (0:00 - 0:15)
Goal: Implement pagination in a React/ASP.NET application.
Functionality: Allow users to select the number of results per page and navigate between pages using buttons.
Client-Side Setup (React) (0:32 - 1:47)
Passing Information to Server: Data is passed from the client to the server using query parameters in the URL.
Query Parameter Syntax: The URL structure uses a question mark (?) followed by key=value pairs.
React State (useState): Instead of a regular variable, a State variable (pageSize) is used to retain the user's selection while navigating between pages.
Default Value: The useState hook is initialized with a default value (e.g., 10) to determine how many items are shown initially (2:44).
Handling User Input (3:03 - 4:49)
onChange Event: An inline Arrow Function (or Lambda function) is used to handle changes in the selection box.
Anonymous Function: A function defined without a name is used for efficiency as it's not reused elsewhere.
e.target.value: This retrieves the string value selected by the user.
Data Conversion: Since the HTML input returns a string, it must be cast to a Number using the Number() function before being stored in the state (4:42).
Building the API Request (5:30 - 7:17)
Template Literals (Backticks): To embed variable values directly into a string for the API request URL, use backticks (`) instead of regular quotes.
URL Construction: The final URL includes the query parameter key and the variable value: `.../projects?pageHowMany=${pageSize}`.
Server-Side Setup (ASP.NET) (7:18 - 8:39)
Controller Action: The server controller must be updated to accept the query parameter as an argument.
Parameter Name Matching: The variable name in the C# controller method must exactly match the key used in the API request URL (e.g., pageHowMany).
Pagination Logic: The received parameter represents the number of items to take from the database (8:14).
Troubleshooting (8:45 - 9:52)
CORS Configuration: Ensure the ASP.NET CORS (Cross-Origin Resource Sharing) policy is configured to allow requests from the React application's specific port (e.g., 3000, 3001) (9:23)
This video covers troubleshooting connection issues between a React frontend and a .NET backend, setting up default controller parameters, and implementing pagination dependency arrays.

Key Concepts & Troubleshooting
Port Conflicts: If a server (like React on port 3000) is already running or didn't shut down properly, you may need to use an alternative port (e.g., 3001) (0:21).
Environment Setup: Ensuring the frontend and backend are running on the correct, compatible ports to allow communication (2:01).
Controller Parameters: How to receive data from the client in a controller action (1:05).
Default Parameter Values: You can assign a default value directly in the method signature (e.g., int pageHowMany = 5). If the client doesn't send that specific parameter, the controller will use this default value (3:40).
Failed to Fetch Error: An error in the console indicating the client cannot reach the server, often caused by port mismatches or server configuration issues (5:53).
React Frontend Implementation
UseEffect Dependency Array: The array in the useEffect hook ([]) determines when the hook reruns. If it is empty, it only runs once on load (6:52).
Missing Dependency: If you want to fetch new data when a variable changes (like pageSize), you must add that variable to the dependency array (e.g., [pageSize]). Without it, the useEffect will not trigger a new API call when that variable updates (7:14).
Steps Taken in the Video
Restarting Servers: Shut down the browser, stopped the .NET server, and closed Visual Studio to clear port 3000 (0:10).
Setting Port 3000: Configured the application to run on port 3000 (0:52).
Setting Default Parameter: Updated the water controller to receive pageHowMany with a default of 10 (4:50).
Debugging Connections: Used F12 to open the console and inspect network errors (5:53).
Fixing React Hook: Added pageSize to the useEffect dependency array so the project list updates when the dropdown changes (7:55).
Next Steps: Planning to resolve the final port/connection issue in the next video (9:45).

Here are the detailed notes based on the lecture to help you prepare for your open-note quiz.

Lesson Overview: Pagination in React & .NET
This video covers updating the application to support pagination by passing multiple parameters from the React client to the ASP.NET back-end to control which subset of data is displayed.

Key Concepts & Definitions
Pagination: The process of dividing a large dataset into discrete pages, allowing the user to view data in smaller, manageable chunks.
API Request Parameters: Data sent from the client to the server via the URL query string to filter or limit the results (e.g., ?page=1&size=10).
URL Query String: The part of a URL that contains data to be passed to web applications. It starts after the ? symbol.
Amperstand (&): Used in a URL to separate multiple parameters (e.g., url?param1=value¶m2=value).
Dependency Array (useEffect): An array in the useEffect hook that tells React to re-run the effect function only if the variables in the array have changed (1:56).
Skip (.Skip()): A LINQ method in .NET used to bypass a specified number of elements in a sequence and then return the remaining elements (7:15).
Take (.Take()): A LINQ method in .NET used to return a specified number of contiguous elements from the start of a sequence (2:54).
Technical Implementation
1. Front-End (React)
State Management: Added a pageNumb state variable using useState to track the current page number, defaulting to 1 (4:00-4:38).
URL Construction: Updated the API fetch call to include the page number and page size using template literals and ampersands to separate them (5:00-6:23).
Dependency Array Update: Added pageNumb to the dependency array of the useEffect hook to ensure the API is called again when the page changes (9:10-9:42).
2. Back-End (.NET)
Controller Parameter: Updated the controller action method to accept int pageNum alongside int pageSize (6:29).
Pagination Logic: Implemented formula to calculate how many records to skip based on the page number and size: (pageNum - 1) * pageSize (6:51-8:15).
Example: For Page 1, Size 10: (1 - 1) * 10 = 0 (Skip 0, Take 10).
Example: For Page 2, Size 10: (2 - 1) * 10 = 10 (Skip 10, Take 10).
Important Troubleshooting Tips
Reserved Words: Do not name parameters page in the back-end, as it is a reserved word (5:42).
Data Saving: Ensure all files are saved in the IDE to prevent the application from running outdated code (0:45).
Port Consistency: Ensure the front-end and back-end ports (e.g., 3000, 5000) are configured correctly for communication (0:32).
Here are detailed notes covering the concepts and techniques discussed in this lecture regarding returning multiple data points from a server API to a client-side application.

Core Problem: Returning Multiple Data Types
The Dilemma: The current setup returns a list of projects (IEnumerable) to the front-end. However, to implement dynamic pagination (calculating buttons based on the total number of records), the client needs to know the total count of projects, not just the subset being displayed (0:10-2:27).
Constraint: A single API action can generally only return one object at a time. Therefore, the list of projects and the total count must be combined into one container object (3:13-3:33).
Solution 1: Returning a Generic Anonymous Object
Technique: Create a new anonymous object within the return statement that holds both the list and the total count (3:35).
Structure: return new { projects = something, totalNumProjects = totalNumProjects }; (3:48-4:03).
Requirement: The return type of the controller action must be changed from IEnumerable to IActionResult to allow returning diverse object types (4:27-4:38).
API Response: Use the Ok() method to return a 200 HTTP Status Code (success) along with the combined object (5:15-5:34).
Solution 2: Creating a Dedicated Data Model
Technique: Create a specific C# class in the project to act as a container for the data (6:04-6:36).
Implementation: Define a class (e.g., ProjectListData) with properties for the list of projects and the total count integer (7:02-7:18).
Usage: Instantiate this class in the controller, populate it, and return it within the Ok() method (7:29-8:00).
Best Practice: This method is preferred for reusability if this combined data structure is needed in multiple parts of the application (8:24-8:41).
Key Concepts & Definitions
IAction Result: A return type for controller actions that enables returning HTTP status codes and various data objects (e.g., Ok(), NotFound()) (4:34).
Ok(): An IActionResult helper method that generates a 200 OK response, indicating the request was successful (5:23).
Pagination: The process of dividing a large dataset into discrete pages (1:13).
Dynamic Pagination: Generating UI elements (like page buttons) based on the total number of results returned from the server, rather than hardcoding a fixed number of buttons (1:16-1:59).
ViewBag (Mentioned context): A temporary data container used in MVC views, not suitable for passing data to a React front-end via an API (2:52).
Here are detailed notes covering the concepts and keywords from the video, designed for quick searching during your quiz.

API Controller Data Handling (0:01)
Goal: Return a structured object from the .NET backend to the React frontend in JSON format.
IActionResult (Generic): Preferred method for returning data; ensures a 200 OK status code is sent to the client (0:56).
Project List Data Structure: The controller now sends a combined object containing both the list of projects and the total count.
projects: The list of project data.
totalNumProjects: The total count of projects in the database (3:07).
React Frontend - State Management (3:34)
Total Items State: Used a useState hook to keep track of the total number of projects returned by the API.
javascript
const [totalItems, setTotalItems] = useState(0);

Total Pages State: Used a useState hook to store the calculated number of pages needed for pagination.
javascript
const [totalPages, setTotalPages] = useState(0);

Data Fetching and JSON Parsing (4:25)
Handling API Response: When fetching data, it must be updated to handle the new JSON structure containing multiple fields.
JSON Property Naming (Case Sensitivity): Crucial concept. The .NET backend often uses PascalCase (e.g., TotalNumProjects), but the JSON serializer converts this to camelCase (e.g., totalNumProjects) for the frontend (5:24).
TypeScript Matching: In React/TypeScript, the names used to access data from the JSON object must exactly match the camelCase names coming from the server (5:51).
Calculating Pages (6:51)
Formula: Total Pages = Ceiling(Total Items / Page Size)
Math.ceil(): JavaScript function used to round the result of the division up to the nearest whole number (7:57).
Example: If there are 25 total items and a page size of 10, the calculation is 2.5. Using Math.ceil() rounds this up to 3 pages to ensure all items are displayed (7:49).
This video covers building dynamic page buttons for a React application (0:23) based on a server-side calculation of the total number of projects (0:15). The goal is to create pagination buttons (Previous, 1, 2, 3, Next, etc.) that update the data displayed on the screen.Key Concepts and Implementation Details:

Dynamic Button Generation (1:32): Instead of hardcoding buttons, the speaker uses the map function on an array generated from the totalPages count to create buttons dynamically (1:42).
Array Spreading (1:57): The speaker creates an array of the required size using [...Array(totalPages)] to facilitate mapping over it (2:03).
Map Function Mapping (2:09): map((_, index) => ...) is used to iterate through the array. The underscore (_) is a convention to indicate the value is ignored, while the index (0-based) is used to calculate the page number (2:09).
Button Key (2:46): key={index + 1} is assigned to each button, which is essential for React to uniquely identify elements in a list.
onClick Handler (2:53): The onClick handler is set to a function that updates the current page state using setPageNum(index + 1) (2:58).
Previous/Next Buttons (6:59): Specific onClick functions are added to Previous (setPageNum(pageNum - 1)) and Next (setPageNum(pageNum + 1)) buttons to navigate sequentially (7:15 - 7:48).
Button Disabling Logic (8:50):
Disable Previous: The button is disabled when pageNum === 1 (8:53 - 9:26).
Disable Next: The button is disabled when pageNum === totalPages (9:31 - 9:50).
hase 02 Wrap-Up: Pagination Implementation
This lecture covers the final steps in implementing pagination for the project list, including fixing bugs and refining the user experience. It highlights key principles in React state management and ASP.NET interaction.

Key Concepts and Fixes
Pagination State Control (0:15 - 0:40):

Disable Next Button: The "Next" button is disabled when the current pageNumber equals the totalNumberPages (0:17).
Disable Previous Button: The "Previous" button is disabled when the pageNumber is 1 (0:30).
Dynamic Button Highlighting (0:54 - 2:15):

Individual page buttons are generated dynamically.
To visually indicate the active page, the disabled property is set on the button tag if the pageNumber matches the current button's index + 1 (1:09). This provides a clear visual cue to the user regarding which page is active.
Resetting Page Number on Page Size Change (3:02 - 4:40):

The Problem: If a user changes the pageSize (e.g., from 5 items per page to 10) while on a high page number (e.g., page 5), the app might try to load a page that no longer exists in the new configuration (3:04).
The Fix: When the pageSize changes, the pageNumber must be reset to 1 (4:09). This is handled in the onChange event of the page size dropdown (3:13).
Key Vocabulary and Principles
State Management: Utilizing useState to track pageNumber and pageSize (3:19).
Side Effects (useEffect): Used to trigger a new request to the server when pageNumber or pageSize changes (5:28).
Dependency Array: Crucial for managing when the useEffect hook runs, ensuring new data is fetched only when specific parameters change (5:30).
Client-Server Interaction: Passing information up to the server to change the request parameters and receiving data back to update the React client (5:04 - 5:20).
 
okay we've learned how to build a base
app in asp.net hopefully we feel fairly
comfortable with that basic kind of crud
app and we started to learn how to build
a basic app in react as well what we're
going to do now is tie the two together
and we and we showed how to tie them
together in the previous set of videos
but now we're going to just embark on a
journey together we're going to be oh do
you see that my uh little Bing desktop
just switched in the middle of that
statement we went from the beautiful
beach to the Moon where did we go this
looks like some sort of northern lights
but it looks deserty I don't know what
this is anyway oh let's learn more about
this
picture uh Northern Lights in the sapi
re region of Finland Finland so this is
what we're looking at as Finland
beautiful all right um anyway back to
what I was talking about so we're going
to we're going to take a journey
together we're going to go
uh you know speaking of this picture
change this trip this scenic view that
we're looking at we're going to go on a
Scenic trip of uh asp.net and react and
uh tying them together to make an app so
we're just going to do a bunch of
different things in one project so
dissimilar to what we've done in the
past where we've kind of hit a new topic
each week and and new uh you know uh
technology and and and uh start a new
project over and over again again we're
just going to stick on the same project
and go for a number of weeks and so we
can get much further that way by
continuing in one project then
consistently starting over again and uh
going through setup over and over again
which I think you'll like so I was
trying to think of what to do for a
project a number of years back and uh a
while back I was looking for a good
charity to donate to and uh as you go
and read about Charities there's a lot
of problems with corruption and and uh
not a lot of money making it to the end
of the row they say and so I went and
looked up information about good
Charities to contribute to and one of
them that was on the list was this one
called the water project.org so we'll go
there the
water project.org
and so uh this charity was one that came
up and there were others this is not
meant to be a you know a a promotion for
this particular charity there's lots of
good ones but this one's one that just
kind of you know touched my heart and uh
um anyway so I I'll uh just give you a
little run through so you go in you
donate you can either do a onetime
donation or you can subscribe for a
monthly donation and this is a good one
that has been vetted that a lot of money
makes it to the end of the row and um
and so what is it well it's getting
water to places that don't have good
clean water which seems like it's a
pretty if you're looking at the basics
you know needs of a a human being clean
water has to be one of those most
important things and so uh this
particular group is in Africa and uh so
together we we'll provide access to
clean safe and reliable water across
subsaharan Africa one community at a
time so you can go in and donate but the
thing that I really liked about that's
going to work well for uh as we try to
kind of emulate this website is that uh
you can go in and and when I donated uh
you get an update and it says your money
went to this specific project in this
specific Village and by the way here's
an update here's where we're at on the
project and here's some pictures of of
the project and so if you go in and look
at um this tab that says our work and
then click into live impact reports maps
and pics these are the types of things
you get updates in an email so you can
go in Click into to explore a program
area they've got them you can see
they've done a lot a lot of good and so
you click into one of these
places uh I'll click into this tulon
secondary school and so you go see the
full project report and in this report
it shows that this is a rainwater
catchment program type the regional
program is called Western Kenya wash
program the impact is estimated 500
served this has been in service since
December 2017 it's functional
functionality status is functional and
the last checkup was in December of 2025
and it has all these different project
features it's a rainwater catchment
there's local leadership involved
Community engagement there's handwashing
stations uh ventilated improved pit
latrines there hygiene and sanitation
training and monitoring and resolution
so these are all features of this
particular project then you can go in
and look at the photos and you can see
uh this project and how it's impacted
these individuals and so we'll just
click through some of these photos this
is the school that it's
helping and
Community uh the kids in class and so I
think this is really neat there's
there's a picture of one of the pumps to
to get water out and uh anyway so this
is just one of the projects and then you
can go back to the map and
um so we'll go back to
uh the map here find another let's
scroll way out
whoa scroll way out and uh go in over
here Uganda click down here take a look
at this
project and see what it says so this is
a Doug well and hand pump was the
project type the program is Wells for
masindi
uh Jinga Uganda the impact is 252
estimated served right and what phase
are we at this is a community managed
project now um and then the initial
installation was December 20 2012 they
have here dugwell and hand pump as the
features local leadership Community
engagement and hygiene and sanitation
training that have gone gone on there
and there's photos of this uh well that
was
dug um to be able to again get clean
water which uh you know so many of these
individuals spend time
large chunks of their day going to get
water and it's not clean water in many
cases they're they're walking for miles
to go get clean to get water and bring
it back and so this is not only saving
uh lives through through clean water and
good hygiene um but it is also helping
uh to free up time to complete other uh
tasks that they have be you know in
their lives and so I think you know for
for a group of people that have been
pretty blessed uh whatever it is whether
it's this charity or other Charities to
look at you know our brothers and
sisters around the world and try to make
a difference is a big deal so what I
decided to do for this project is
pretend this never existed and you have
been tasked with building something
similar to be able to allow people to go
in and say hey you know what this
connected with me I want to donate and
to give the ability for users to put in
donations to to check out to uh you know
all of those different steps you know uh
we can do some good that's one of the
things I love about technology is we can
use it for all sorts of different things
but one of those things is to do some
good in the world so anyway that's my
idea is that we'll take and build a much
more simple version of this website um
but but pretending that this didn't
exist and we have been um tasked with
writing this website so that we can help
uh these individuals and so our skills
are going to do some good so we're going
to get rolling um and I and I will do
that with starting with setting up the
project in the next video should be fun
Spencer out
all right our task is laid before us so
again we're pretending that we have been
contracted there's this group this that
wants to put together this Water charity
and they don't have a website yet and
they need a way to be able to tell their
story to have users you know driven to
this website to have them connect with
it and to to to buy in and want to help
and then it has to have a way for for
users to be able ble to uh actually
donate and to fund raise and and to be
able to make this project happen and so
uh we're pretending that the client has
ACT asked us to create this website so
how are we going to do it well we're
going to use a net backend and a react
front end which is a powerful
combination it gives us a good stable
robust back end with a Cutting Edge
technology fast reactive front end that
should work really well for this project
so let's get to it where do we start
well we want to create a folder to hold
all our projects so I'll just create one
on the desktop again it's easy here to
create this you might want to create it
somewhere else and what are we going to
call it well this isn't the Water
Project there's there's already a the
Water Project the one and only uh we're
going to create a water project so I'll
just name this folder Water
Project all right so what I'm going to
do is a little bit different than what
we've done before I'm going to open this
folder but rather than going
into uh Visual Studio or ryer or VSS
code to create these projects I'm just
going to do it at the terminal I want to
show you it can be done that way there
is method to my madness uh trying to
show you different ways to accomplish
things and and then we get a different
point of view and sometimes that helps
us to understand it a little bit better
and that's what I'm always driving
toward is trying to get you to be able
to understand this stuff so in this
folder I'm going to right click and say
open it in terminal or I could open
Terminal and navigate to this folder
either way I want to be at this
folder so in here I'm going to run this
command that says net now this comes by
virtue of the fact that we've installed
the net SDK that's why I can type out a
net command here so net new web API so
this is the API template that normally
would' be going in in Visual Studio
writer and clicking on to select our
template but instead now we're typing it
out and it says what do you want the
name of the project to be so I'm going
to call this water
project and then a
convention out there in the world is to
put on a API that doesn't mean anything
to net but it's just a way for us as
humans to say oh this is the API portion
as we're looking at all the different
little components of our project so I
Dro that AP on there I say uh hyphen o
to indicate where do we want to create
this what is the output is what that's
saying and I say well I want to create a
folder called backend and then within
that folder I'll have on a a project
called water project. ap.
API I want to add on a little modify
here and I say I want to hyphen hyphen
use hyphen controllers in this project I
do want to have controllers you can do
them without but we want to have them so
I'm going to say use controllers and the
framework if we need to add this in and
I I want to in this case is net 8.0 so I
want net
8.0 so big old long command saying
here's the template here's the name I
want to give it here's the output I want
to use controllers and here's the
framework I hit enter it creates the
project and if I go look at uh in the
project I can come in here and see that
there's a backend folder I click into it
I see the web API folder I've created
and there's my project set up just like
if I done it at the um the gooey in
Visual Studio or
Rider all right so that's set up now the
front end or back end set up how do we
set up the front end well same thing I
can come in here we know how to do this
uh because we've just done it recently
in react in the folder the main folder
Water Project I'm going to run a command
that is n
PM uh
create V at
latest and then where do I want to
create this I want to create it in a
folder called front
end I run that
command it says which which framework do
you want to use I'll use
react which variant do you want to use
we can again choose JavaScript we can
choose typescript I'm going to choose
typescript and then that that builds
that so then I say I want to see CD into
that front end folder and then if I do a
list or a dur then I can see that
there's all those files that we
typically have in our project and it
says to run next after you've cded into
front end run an npm install so I'll do
an npm install which will go build all
those supporting files it'll build the
node modules folder and get all the
content we need
in and that'll take just a
minute we get the install completed and
then I can say after that I could I
could do a um mpm run Dev like it says
to get the website to come up but I want
to get make sure we get prettier
installed as well and do the other
things we've done in terms of setup so
I'll say uh npm this is inside the front
end folder npm install prettier hyphen
hyphen save
Dev that will install prettier and um I
can I can as long as I'm the command
line I can run this other command npm
install and then say hyphen hyen save
Dev
eslint space
prettier space yes lint config this is
again this
little uh prettier this this is this
little setup to make sure that these two
get along well es lint
plug-in
prettier can hit enter on that
and we've got that done so we could
continue to modify files and do stuff at
the command at the terminal um but it's
going to be easier at this point to
switch over to one of the the other
programs so I'm going to open Visual
Studio
code open a folder I'll go out to my
desktop I'll grab this water project
folder select that main folder rather
than going into the front end folder or
the backend folder specifically and then
we're going to add those special files
in so I'm going to come into front end
at the front end level I'm going to add
a folder uh sorry a
file prettier
rc.
Json so prer rc. Json I can put in those
entries and if we're doing this over and
over again we could just build a front
end folder template drop it out on our
project folder somewhere on the desktop
or wherever and then copy it in when we
create a new project but I'll just type
these things in real quick so we again
get a few of these options that are very
normal
semicolons um
true single
quote
true jsx single quote
false uh trailing
comma es5
print
width
80 and I got to stop doing that I was
doing that in the last video wasn't I
tab width two I got to press over and
then comma instead of just pressing
comma and then end of line uh Auto okay
so those are just some common options
you can go research and add others if
you want to I'll save this so it's there
and then in our um es lint config I need
to tell it about prettier so I'm going
to come into this
extends entry and I add in here es
lint config prettier and I jumped over
the Imports we need to do so I need to
import prettier from eslint hyphen
plugin
hyphen prettier so we're going to import
prettier from there import and if you
haven't installed prettier you need to
install the extension but if you've done
it once then it's in your project
eslint
config prettier
prettier from
eslint config
prettier okay and then we have an entry
down here uh a little further in this
plug-in section we say after this line
we say
prettier
prettier and we're not going to worry
too much about what each of these things
are doing just know that we're setting
it up so that these two will play nice
together after this yellow bracket we
say prettier SL
prettier and then that's going to be an
error I save that file and now I should
be all set up so we're set up and ready
to go we're going to find out in the
next video if this worked because we are
out of time Spencer out
okay we were moving right along in that
last video so hopefully we got
everything set up right let's test it so
if I go into terminal new terminal
window and I CD into my front end folder
and I run an mpm
runev will this actually do something I
follow the link and sure enough we've
got our default V react set up awesome
we can close that again closing doesn't
do anything we need to press contrl C
which is inconvenient by the way control
C copies and sometimes you're wanting to
copy and instead you stop your process
from running which I end up doing a lot
in in on the net side so then I'll open
up visual studio or writer I'll come in
I'll go look in so open a project or a
solution and I'm going to go find on my
desktop our water project and there's a
solution file there that I can
open so so that'll open up this uh
solution with all of my files there and
how do I get this to run now again
typically what we've done is press the
play button right but uh as long as
we're in the same folder as the CSR file
so let's go in and do this I'm going to
open up right click on the project I'm
going to say open in
terminal and in here I can do a dur or
LS and I can see that there's the Cs
project file that that's for the
individual project and sometimes we have
many different projects that are part of
one big software and so that's why we
have that solution file the solution
file handles the
overarching solution all of that stuff
together but this is for an individual
project I can see that CS project file
there and as long as I'm in that same
folder I can say net build which will go
compile the solution make sure there are
no errors and whatnot
so it's going through and doing all that
and then once that's done I can do a net
run actually if you do a net run it will
do a build first and then run so I can
say netr run it runs this app and it
says it's hosted on
HTTP uh 5276 now this is the part I was
saying that it's annoying because I want
to do a contrl c but if I press contrl C
it's going to shut the server down and
so I do this all the time you'll get
annoyed at it too cuz I just forget netr
run it's running again and then what you
can do if you're on the Windows machine
is right click and that will copy or you
can click this little copy button and uh
there's something similar in in ryer um
to be able to copy it and so I've got
this link now this server is running so
if I come back into my uh window here
and I put in this address Local Host I
click on it doesn't find anything well
that's annoying well that's because if
we go look at it what it's doing is it's
setting up that same default weather
forecast thing so if I say slash weather
forecast then it pulls up the Json for
that weather forecast um following the
link in the controller and so it looks
like both of our sides are running well
so uh Some people prefer uh the command
line now what's the difference here in
net between this and pressing Play If I
want to have the debugging ability if I
want to be able to put in stops and step
through lines of code and hover over
variables and whatnot then then the net
run doesn't work but if I'm just trying
to run the server so I can test
something and react and I can just type
in here netrun down in the the terminal
and that will uh work for me okay I'll
control SE to stop that I think I
already did it for the visual studio
side and then we just have to decide
what to do next where do we even
start we have this whole you know
website to build where do you even
start and so um do you start with uh you
know the views do you start with models
do you start with the controllers where
do you start building this app and
really the idea is we could do any of
the
above um or if we're working on a team
and we split it up we can do all of the
above at the same time everybody just
goes a different direction starts
working on their thing but I think a
pretty logical place for us is to start
by uh working with the data what data is
going to go into this project so I'm
going to open up the net side and I'm
going to add a folder in here in the
project add
folder called
data and in there I'm going to start
thinking about what data do I want
hooked up now in our case I you know
what I want to store is if we look at
this website is there's all these
different projects so that's where we're
going to start is looking at these
different projects so each of these
little dots and all the projects that
are uh
held within those dots and so if we
click on an individual Dot and look at
this I think didn't I go this exact same
one last time I have to go back and
watch the videos it seems very familiar
let's pick a different
one I'm trying to get one that's just
kind of
out somewhere there are a ton of
projects out there let's click in
here try and find one that's a little
bit different so in this case um well
look at this one zero being served
currently this is a Boro well and hand
pump but um monitoring data is
unavailable uh in initial installation
March 2010 so something's going on with
that one um that we don't have current
data
for so let's try and find a different
one I'm going to try and find one that's
got a different color so there's red one
here click on the full project report
this
one well rehab in Kenya 500 served it's
been in service since March
2014 um and so all these kind of have
the same I we're getting different types
of Wells which is good that you can see
and different impacts and different
project phases but there are different
functionality statuses too some are
being built currently some are not
working for whatever reason and so this
is the data that I'm going to
start uh with
checking and so what I've done rather
than having you type in a whole bunch of
data is I have given you I I'll give you
a link to a database that you can go
download the
data so I've got a database like I said
I'll provide the link if you go I've
just downloaded it and I've got this
water project. sqlite so I'll copy this
and drop it into my project so I'll come
in here and paste this so it's part my
project so I have now the water project
sqlite if I double click on this the
reason I'm giving this to you is I
didn't want have to type in all this
data I've got a bunch of data input for
25 different uh
projects and that's great um we have it
in there um it's looking good and we
could obviously add a lot more data but
let's just start with this so the fields
I chose to collect just to try and make
our lives easy is one to create a
primary key that's uh
integer uh for the project ID then
what's the project name what's the
project type the regional program the
impact the phase and the functionality
status so those are the things we're
going to keep track of for now and
obviously we could add more stuff in
later all right so I have an existing
database if I have an existing database
how do I connect in the data um and so
we just go through the steps that we've
done before and I'll just kind of run
through them quickly we've done this a
number of times we need to have in our
app settings. Json file an entry for
connection
strings setting up where is this data
located and so I'm going to make a
connection called the water
connection and I'm that is going to
point to a data source just here locally
again on my machine equals water
project. sqlite pointing to that
database all right so that's our first
step in getting the data in and um
I think what I'll do just looking at the
clock
is we'll continue on this process in in
the next video of getting the data into
this project and we'll do it all in one
shot so starting in the next video
Spencer out
so I started to run through that data
process but realized very quickly we
were not going to have time to get
through the whole thing but hopefully in
this video we can go very quickly you
know start to finish in getting this
data connected up because we've done it
now a few times hopefully we're used to
it I won't have to explain as much as I
go through uh so first step again we
downloaded in this database we uh made
the connection string this doesn't have
to be the second step but it is a step
that needs to occur before this works
and so I've added added in an entry here
in our configuration file for the
connection string to one called water
connection and then I've pointed it to
this for the data source all right
what's next well I'm going to build a
model next to hold the data as it's
brought in from the database and so I'm
going to go into the data folder I'm
going to add a new
class and this is going to hold the
information for one project so I'm going
to name it project
singular uh so what does a project look
like what's the shape I say of the
project so what is the shape of a
project well if I go look at the
database it tells me so if I'm I'm
pulling from a database that already
exists I need to make let me let me
maybe do this I need to make this data
match exactly what's in the table which
fields are in the table and so I need to
have that same EX exact setup same names
same types same restrictions if there
are any and so I'm going to make this
match so I come in here I say public
class project uh
public uh and our first one is an INT
project ID and then I say Get Set okay
and this is the key so I'm going to go
up above that and add in the key
attribute so that we know that this is
the primary key next field public string
project name
this one if we look at any restrictions
this one has a not null next to it keys
are not null by default but this one
says not null which means that project
name is required when we create a new
project we have to give uh the project
name but the rest of them don't have the
not NES on there so that means they're
not required so let's go in and just
follow the pattern so public uh string
project type
it's get set
public uh re uh string
project
Regional
program with its git set okay next one
is Project impact which is an integer so
public int project
impact some people have this philosophy
that you shouldn't put the word project
as your naming Fields because uh you
just end up typing it so much more over
and over again as you're creating the
database but the problem is is if you if
you just name stuff name type ID then
you're going to get many fields many
tables that have that same name type ID
so it's nice to have it on there as
you're actually writing queries to pull
the data out if we actually include that
project name even though it feels pretty
repetitive right here so we have project
impact next one is uh public string for
the project phase get set and then we
have
public uh
string project
functionality status with its git set
all right just do a quick verification
I'll save that we have 1 2 3 4 5 6 seven
things over here 1 2 3 4 5 6 s things
over here do the names match does
everything look right CU if not it's not
going to work right
I think we look good so there's the
model so I'll save that
excellent
um so I've got that that model set up
now what do I need well I have to have a
context file in order to be able
to get this information out of this
database and so I'm going to go into the
data folder I'm going to add a new
item and the new item is going to to be
um in this
case uh a context file and so you don't
have to have context in the name but man
it sure makes it nice when you're trying
to find which one is the context file if
it has it in the name c doesn't care but
Spencer cares and so um anyway so I'll
name this our water DB
context uh. CS file I add that in and I
inherit
this from the general DB context now
it's not going to recognize it at first
and so I click in here I say what's
going on and one of the options actually
is to install Microsoft Entity framework
core which is ultimately what we want to
do but I want to point out again a real
quick easy way to do this uh is at the
command line we can go into um new get
to download it but we can just run this
command to add the package so uh just to
make sure that we're all on the same
page what I'm going to do is say net
and it does this little funny thing
where it jumps windows and so if I make
this a little bigger or smaller well
it's just being weird generally huh uh I
can say net um tool to make sure we have
the right tool installed net tool
install hyphen hyen Global so we're
installing this globally across all our
projects something called netf which
allows us to type in this netf
migrations or netf database or whatever
it that it's giving us that set of
commands
so what I actually want to do is make
sure to uninstall it so I missed that
uninstall whatever version you have in
currently which will uninstall it and
then we can say net tool in
tool
install globally to make sure we're on
the right version so we don't get these
version issues that I've seen with some
students so I say netf and then hyphen
hyen version space 8 Point Aster 8 point
Aster will just give us the latest
version of
whatever is available so I click on that
hit enter it installs to 8.0.3 that's
the most updated version of net 8 which
is what we're using and then I can go in
at that point and and add in these uh
packages that I'm going to need to be
able to set this thing up so I know that
in order to set up the DB context I need
to net add package
microsoft. Entity framework core and the
version again is going to be 8 Aster
install so that's going to install
Entity framework core I know I'm going
to need SQL light and so I can run that
same command by pressing the up arrow
and then just add on here on the end dot
SQL light enter it installs those
packages and so packages are installed
now we don't need tools and we don't
need design because we're not migrating
and we're not scaffolding we're just
connected to database the database
manually and so now that these packages
packages are installed when I click on
the fix for this it says oh do you want
to import Microsoft Entity framework
core which has already been installed
and I say why yes I do and then it'll go
in and build I can start typing out here
and it will just give me the code for
the default
Constructor um
it's not liking something what did I
do method must have a return
type hang
on this is a Constructor though it
doesn't have return type what did I
do water DB context oh I killed a brace
you probably didn't do that there we go
so that's all set up and then I say what
tables are in my database well what
tables in my database if I go look at it
is a table
called projects so I'm going to make an
entry here saying public DB set of type
project right project this is a One
Singular project so go the type I want
is a
project and I'm going to put a set of
them together and call it projects
plural and so this is setting up my
table name
struggling with the braces today this is
setting up my table name that is going
to be connected with this particular
database it knows where to go look if I
had another table I would go put in
another entry for the other table okay
last thing is we go to our program CS
file and we add in this entry above our
little build statement that we say um
Builder dot
Services dot we want to add or sorry um
use SQ
no we don't want to we want to add a DB
context of type what well the one I just
created so the water DB context and it
builds my little statement here for me
which is good because I'm running out of
time but instead of using SQL Server I
want to use SQL light and then uh the
name of the connection is the water
connection all right we are going to
check in the next video to see if this
works Spencer out
Transcript
I was working so hard to keep it under
that 10 minute mark that I didn't notice
we got an error here so what's this
error we just need to bring in um it
doesn't recognize what Water Project
context is probably because that's not
the name of it it's called water DB
context that's what I named it so we're
going to
say water DB context there instead and
then that one it still doesn't recognize
but it says hey do you want to bring in
the API water project
api. data folder
do you want to import that into this
class and I say yes I do and then it'll
recognize that okay so we've got the
different steps done we we brought in
the database we put an entry in the app
settings. Json to make sure that there
was a connection string there pointing
to the database we built a model to
represent what one record is going to
look like and then we built a DB context
file which says hey by the way what I
want to do ultimately is go out to this
projects table in the database we're
going to bring those in the entries to a
DB set of type
project that looks like this so each row
goes into one of these project classes
and we have many instances of these
classes right so each row comes into one
of these and we put those together in a
set and that's what we're going to be
accessing later on when we say
underscore context do projects in fact
we're going to do that right now um by
loading this this up in the
controller and so I'm going to go into
our controller now it built this default
controller but again that's not going to
be super helpful for us that's a weather
forecast we're not doing weather
forecast in this case so I'm going to
build a new
controller and I want to make sure that
the type I choose is API which by the
way you could just do an empty
controller and type in the information
this just gives us a little bit of stuff
in it and so I'll call this my water
control
controller all right so water controller
it's an API controller empty I add that
and it gives me the little basic setup
that I could just type in this is just a
text file so I could just type this
stuff in if I couldn't find that exact
template all right so let's again take a
look at this and just remember what's
going on here so we see that it's got a
couple of imports the name space for the
overall project is Water Project API
this folders controllers
it has a water controller class that
inherits from a controller base which is
a general controller so it has all the
functionality of a general
controller and then it's got these two
attributes on it one is a route that
says API slash and then in Brackets
controller and you'll recall that this
is our path and then I just indicate
that this is an API
controller all right so let's build an
instance of that context file so I do
that by coming in and saying uh similar
to what we've done in the
past public water
controller uh this is the so this is the
Constructor this is the special method
that's run when the the controller is
built the first time which is when the
program starts so that's the benefit
here we're getting this happens as soon
as the program begins these controllers
get built and so we're going to get an
instance of the database from the
beginning that we can work with and so
we build this Constructor and we say hey
when you're when you're building this uh
controller I need you to create an
instance of our
water DB context that I'm just going to
refer to as temp for a
minute and so that's going to go in and
take the entry that we put in the
program CS
file and load up when we call this water
DB
context um it's going to create an
instance of a DB context we're going to
pass in the
option that has this connection string
to our water DB
context so when it's set up it's going
to use cql light at that path in order
to build what I refer to as an instance
of the database in C that we can use so
now I go back to my water controller
this is getting loaded up but our
problem is we're going to have other
methods down here public some other uh
public void some other some
method this method can't see what
happened in this method this method's
scope is between there and there this
method's scope is between here and here
and so I can't see temp if I try to
refer to Temp here it doesn't know what
I'm talking
about so I have to change the level of
visibil visibility for this particular
um variable so I come in I say
um this one can be
private private and uh I want an
instance of a water DB
context that I'll refer to as whatever I
want now we've just done context or
whatever we can say uh water
context and then that's that but then in
our Constructor we can say hey when you
receive this water context go set it
equal to the water context that's
visibility is here and now that I've
done that if I want to type in down here
water context it knows exactly what it
is because it can see it they're in the
same level of visibility this variable
is for the whole class and as long as
the controller is around which is the
the life of the program then this
database is going to be alive and we can
do something with it all right the other
thing I was going to show you just
really quick is you know a lot of times
we worry about this Lambda function that
we end up losing using quite a bit if I
wanted to I could do this with a Lambda
statement just saying
Lambda take that statement and put it up
here instead and then not have any
braces so it's just a inline statement
one thing I say the result of this
method is going to
be setting that or returning that or
whatever um if we were returning
something uh this is the exact same
thing as this those two things do the
exact same thing
um whether I have that Lambda there or
not and so for this one I'm actually
going to leave it that way uh just to
show you a different way of doing it
that we can uh set water context equal
to Temp there and the program will still
just work fine without these
braces right so that's the Lambda
function we're saying the the result of
this uh function this uh method is uh
we're going to receive this stuff and
the result is this so a lot of times
instead of saying return whatever if
it's a return statement we don't type
that in we just say the result is and
then it gets automatically returned and
so I just wanted to hit up the the
Lambda function okay let's make this do
something quick because we're running
out of time here so I'm going to say
public um let's do uh so public this is
going to return an i innumerable which
again is is just a set of data like a
list or whatever that's easy to
enumerate through of type project and
I'll just follow the defaults get
project and it even built it for me this
is helping me try to stay in under my
time it
says Uh there's a method called get
projects and what we're going to return
out of this method is going to the
database going to the projects table
getting all the entries and putting them
to a
list all right so let's run this I'll
just do a net run down here the bottom
netrun it builds and then it runs and
now if I pull up a
website so if I come here I don't know
if it's the same number it was okay I
shouldn't have closed
it oh I did a control C see I'll do this
all dang semester long don't do control
C I highlight this I won't need to soon
because we're going to use a
real uh set IP address
or URL I guess is a better way of saying
that so Local Host now how do I get to
this I I could do the weather forecast
just fine and we get that data how do I
get the data out of this
one well the route is API and then
whatever the name of the controller is
well let me try slash API
slash uh whatever the name of the
controller is water
controller oh nothing there
that's because in the net way it doesn't
want you to type in the word controller
it knows it's a controller just give me
the name of the
controller so I come back in here and I
say API Slater instead whoops water
instead and we still didn't get are we
running we are running so API
controller what did I
miss AP I water oh weather forecast haha
okay let's delete that so it should be
whatever the path is SL API SL the name
of the controller again I'll just
demonstrate real quick if I have the
word controller in there it's not going
to find it but if I take the word
controller off and run it
again it still doesn't find
it okay
Cliffhanger I don't even know what's
going to happen we'll find out in the
next video Spencer out
I lied I do know exactly what's going on
so this is something I was going to show
later but I I did it by accident early
so when I hit the tab here it it said uh
get projects but what I was thinking we
were doing is saying get so let's try
this so if I change this to get instead
of get projects so the generic get and I
save this now saving in.net is not the
same as saving in react it doesn't just
automa update the project I need to stop
it from running and rerun with the new
build so
net run with the new
build uh let's see I'm getting an
error water DB context this is in the
water controller
CS oh no water context water DB context
does not let me let me do a
net
build and it's getting that same
error um so I don't see an error in here
and so if we're seeing that again if we
want to debug then we can run this way
but we can also say build build solution
which will not run the project it will
just build uh our project for us and if
there's an
error well we got oh did I not save it
let me try saving
all well we'll get it to work one way or
the other um let's try again
so uh let me close I've
got Powershell and Powershell open I
don't need a bunch of them open right
click on the project open in
terminal okay so let's try again a net
run from the folder that has the Cs Pro
File in
it and this one ran fine so I think it
just wasn't that I saved maybe all right
I'll
highlight not contrl C right click to
copy and then up here in the browser
we'll go back to our page which is going
to be the same thing is it the same
location I won't even change the browser
if it is 5276 it is so I'm going to
click on this and sure enough we get a
different method or or different error
so that's good um not exactly what I
wanted but it's saying the data is null
at ordinal one the method can't be
called on null values something we're
getting is not uh do we have data in
there and so I'm going to put a stop
here on the program
oh um well let's let's do put a stop
this is where I like to to separate out
these processes so create a VAR called
something and put that there and then
return something instead so that it's
not happening in the return statement
we're not executing anything in the
return statement I'll put a stop on here
and then run this using the Run button
because I want it to stop with the net
run it won't do
that so we're going to run
this it's going to take its sweet
time and it's getting a bunch of Errors
so this is unusual this was not planned
but always good to to have these
sessions where we get an error uh other
than extends the videos out a little bit
but hopefully it's helpful so what I'm
going to do is I'm going to clean the
solution this gets rid of um previous
files uh cached files that are used to
try and help speed up asp.net and so
I'll uh do a clean solution and then
build and build the
solution so these are non-nullable
properties and maybe that's the issue as
I that's right man okay this is good
sorry rookie
mistake if you're in Java and you say
you know public whatever it it assumes
it's not
required and um if you're in
C like we are then on the project if we
don't put a question mark on here it
assumes it is required so I need to make
all of these statements nullable and
that's why we weren't matching the
data get confused between languages so
these ones this is required so really we
don't need to put oh project name is is
required so
we actually don't need to put that
attribute on because it's going to
assume it's required if we don't have
the question mark but it's not bad to be
explicit and specif
so now we've got this updated to have
those question marks on to say it's okay
if there's a null in this field that
that's what that question mark indicates
and so we've got that on all these
fields that are optional I save that
back to my uh water project I'm going to
build again and see if we get those same
errors I'm hoping we
[Music]
don't and it says non-mobile prop
property project name but that's just a
warning sorry excuse me that's just a
warning saying
that but see it's doing the same thing
whenever it refers to these bin
folders and uh object folders it has to
do with these cached
files so I did a clean solution right
let me clean
again unable to delete a bunch of stuff
and notice it's in the bin
folder um and so this is as good a time
as I need to show you this I was not
expecting any of this as we got into
this project but as I come in here and
look at um so in my desktop I go into
the water project I go into that backend
portion then in there there's these
object and Bin folders and sometimes
they get messed up and so whenever I'm
seeing these errors that contain
anything about object or bin we just
delete those folders now we're not going
to be able to do it while the Project's
open so I'll have to close out of it
delete those
folders and sometimes you get errors
with the VSS folders as well which is a
level up that you can delete that as
well these are all settings and whatnot
in the project sorry uh configuration
that it will
rebuild as we re-enter the
project and so if you're ever getting
wacky
errors it just seems like that's a good
solution is to go in and delete those
object when you think everything else is
it should be working you've you've
looked at every other possibility
sometimes it's good to go try that as an
option and then again run that build
clean
solution and then build rebuild
solution which looks a lot better so now
let me try again if we go to our
terminal so right click on the project
open in
terminal do a net run and you you may
not have been getting those errors now
that I'm thinking about it run the net
run all right so now we're running
okay copy that we're to that same
address using that same uh there we go
there's our
data this is why programmers get paid
the big
bucks trying to work through errors like
that now again if I if I say water
controller here it's not going to get it
if I just say water it's not going to
get it it wants to follow that specific
pattern of
apiwat with the get and so uh back to
visual studio here what I wanted to show
you if it was called get
projects and I am going to stop it from
running so control c. netr run to run it
again grab that address which should be
the same come up here and run this
it it actually still does or that works
okay the git projects but that's what I
wanted to show you so that was not the
issue the the issue was whatever was
going on behind the scenes with Git
projects it will just default to it
because it's the only uh method here
inside this controller but as soon as I
create a second one so public I
numerable of type
project called get
uh functional project so we only want to
get the ones that are
functional and wow look at it right the
code for us beautiful so in this case
we're going to add a wear statement to
only get the ones where the project
functionality status is functional now
when I am and running this so contrl
c.net
run now when I'm running this if I go to
this website and try and hit that same
link
I didn't get an
error all right today's a great day so
far
oh I the things I'm wanting to work are
not working and the things I'm not
wanting to work are working and so we're
going to work through the the this
little idea in the next video Spencer
out
you know what it is it's recording in
the afternoon I never do this I told
myself I should never do this whenever I
record in the afternoon it's it's never
good and you're probably saying well
yeah it's never good but uh it's
slightly better than than not good when
I am uh recording in the morning like
first thing I get up the brain's active
it's working good get in and record some
videos whenever I try the afternoon
recording most of the time out of
desperation then uh it just does not
work and so what we've got here is the
program is working when it's not
supposed to be working that was our
Cliffhanger we left off on now I
realized I haven't closed this window in
a while so let's do that let's stop this
let's save everything and let's rerun
this so net
run and we've got our website so I'm
going to take this address copy it and
then pull up a browser window
drop that address in there do SL
apiwat okay that's what we're supposed
to get so it must have been something me
not saving
cashed uh you know in the in the
browser um
cache you know some settings there or
whatnot but now it's not working this is
what I wanted to get so if I have just
get projects in there so I'll comment
this out for a
second say save all stop from
running run
again go back to that same
address and enter Then it gives me
data but and it's doing that because
there's only one method in here what
else can we
call and so as soon as I introduce the
idea of uh
two Act being in here right um then the
problem is when I when I run this so
control c.net oh let me save all I I do
think that's what I failed to do and and
you can see we'll have to go back and
look at the video it has a little Aster
as soon as you make a change to the file
that it hasn't been saved yet so netr
run come back to the same website and
try this path again and I'm it says
ambiguous match I don't know where to go
and so this is where we can go in
customize our routes to go to the
specific API that we want to go to as we
start to have many actions inside our
One
controller so let's fix it so I'm going
to go into my program and what I'm going
to do is add in a little St uh attribute
at the top of each of these and say HTTP
get and then in parenthesis I'm going to
give the path that I want to use so if I
want them to this one to be all projects
then I'll put that in there if I want
this one to be HTTP get only functional
projects then I'll put that in there and
now when I save all and then uh go back
to my
browser when I run this if I just go to
water it's still getting ambiguous
requests but uh am I running did I okay
me let me contrl c run
again let me make sure it's the
afternoon I'm telling you
um so now we we come into our browser
and uh I try this again doesn't get the
same error it gets a different error
which makes me feel better and then in
there I can say I want to get all
projects so I've got here the API slash
the controller name slash the name of
the HTTP get now it will go get the
information for all
projects and then if I only want the
functional projects I can go to that
route functional
projects and it will give me less data
because they're some of them are being
eliminated because they're not um
functional and so this is our way of
routing as we try to determine paths for
our different apis to go get different
data all right and if we don't want to
have the API in there then we can do a
save all on that contrl c. netr run
back to our browser and if we go get uh
now if I say this address it's going to
get an error because the API is in there
I can go take that API out and then go
look at the functional projects it will
pull up that data go get all
projects with only two L's
preferably
afternoon and then we get our our data
we wanted
all right so we've got data our next
step is going to be go going to hook
this up uh to react and getting it to
actually display and that'll be the last
thing we do in this little series of
videos for phase one before we move on
to phase two so I just want you to you
know see what we've done here we built
this little controller it has two
different actions and these actions we
we're calling different HTTP gets this
is our
routing and so this is the way we work
we provide data using apis we send it
back and forth using Json objects and
that's how we connect in and get the
data so what I want you to think every
time you type net run I want you to
thinket
fun got it okay Spencer out
all right let's see if we can get this
data to show up on the react side now so
I'm going to jump over to VSS code and
we have our basic react project here uh
I'm going to go into the source folder
and add a new file that I'm just going
to call Project
list. TSX so this is a new component
that I'm building and we'll just start
out with the the shell or the framework
of that so function project list same
name as the file name list open and
closing parentheses in case we're going
to pass anything in
braces uh and then we need to have a
return statement it has to return
something out of it semicolon on the
return statement and then down below I
need to export this functional component
if it's going to be the thing that's
coming out of this I can have other
functions in here that aren't being
exported but if ultimately I'm going to
use this as a tag somewhere else in the
program then I need to have this export
statement in so export
default project
list all right what am I going to return
for the project list well let's return a
I'll just put in here
uh get my react fragment and then inside
the react fragment I'll have my first
thing as just a H1 tag that says water
projects and then uh after that I'll
have a break and then I'm going to
create the little list of water projects
so I have to to do that but how how am I
going to put that together right just
like we did in in net you have to have
that uh model for the data to come
into and so we did this in the previous
program in the source folder we created
a new folder called
types and in that types folder we add a
new file that I'm going to refer to as a
project. TS not a TSX just a TS file
typescript file that creates a little uh
project file for us and what I'm going
to say here is
export an interface you've heard that
word before interface is a template for
a
project and the project is going to have
these fields now the field names need to
match exactly what's coming through in
that Json file so if I go back and
sayet now we're saying net run but we're
thinking net fun so we run this we go
back to that
site oh I almost control
C it's already up here I could have just
pulled up the window in here we need to
match these names so project
ID project type and so on and so forth
that's what it's going to be looking for
in this interface that we have that
we're building it's going to be looking
for those exact Fields so it needs to
match the names exactly so I say here
project ID which is a
number semicolon project name which is a
string so I call Project type which is a
string project
Regional
program which is a
string
uh project
impact which which is a
number project
phase which is a string and then
project
functionality status which is a string
all right so this is what the object
that's coming in the Json object is
going to look like this is the shape of
it right we can't leave off some fields
we can't have a square peg going into
the round hole they need to match I need
to have a place for all those pieces of
information that are coming in from our
Json to
land
in uh in our in our react app and so
that's why we're building this little
template all right so we save
that it likes it a lot better after the
save and now we go back now that we have
this template set up we go back to our
project list and similar to what we've
uh done before we want to uh use this
project object now as um you know
something to store the information in as
it comes in so I'm going to use the used
state to store this information in an
array as it comes from the API I'm going
to store in an array in react so I say
here const I'm I'm going to call it um
in square brackets here I set up the two
pieces of our set State here we're
setting up the state of this project
project list object it's going to go
with this project list object so I set
up the state here and I say I want to
have a con I'll just call it projects
and then I'm going to create a set
projects to be able to update
it a method to be able to update the
projects so this is the actual data this
is a method to be able to update the
actual data to something else and I'll
say this uses State now as soon as I do
that it's going to say I don't know what
you're talking about with state so this
error let me finish out the statement
and then we'll go fix all the errors so
use State and I say the type of
information we're going to be using here
is of type project this is the thing I
just created over here and in fact it's
going not to be one project it's going
to be an array of
projects and the initial state which is
what goes in these parentheses is just a
blank we're going to start with a blank
and then we're going to load up a
project array so the default is a blank
array and then we're going to eventually
have a project array is which is what
we're going to be using to load this up
semicolon on the
end so it's not going to recognize some
of this stuff it doesn't know what a
project is and so if I go to the quick
fix it says oh did you want to oh it's
not there as an option we need to import
the project type that we just created
into this particular component so I say
uh import and then in parentheses I give
it the name
project from where where is that located
and if I go start typing do slash in my
types
folder under
project all right so we're importing
that that error goes away we we already
had
oh did I already have that in there the
import used state that came in I that
was what I thought the next error was
going to be that it wasn't recognizing
used State and I could go import the
used State and now we're getting error
saying hey this is
assigned but never
read all right so I need to fix
that uh how do I read in these variables
right so now they're getting um well
they're not getting set we need to set
them to something as we print them out
but now that I have the variables I can
actually go lay out what it's going to
look like so I'm going to take
below the the water projects and we're
going to use our mapping function just
like we've done before I'm going to call
these projects and I'm going to say do
map and then I go put put the
information to map so I'm going to have
a variable called M or F no P for
project why did I do F in my notes I
must have been building these notes in
the
afternoon
um let's see so we don't want this
closing brace yet because what we're
going to do here is a
function and this function is going to
go build uh so maybe I'll just have like
a I'm going to call this I'm going to
create a
div and I'm going to say the ID of this
div is going to be called a project
card so I can later format this the way
that I want to and as part of this card
I want to have an H3 tag that says name
of the project so I'm going to say uh P
do uh project
name but if I do that it's going to try
and take it literally so I want to take
in these
braces to have it use it as a uh string
interpolation to be able to go grab the
variable that's in there instead all
right and then after the project name
I'm just going to do like a little list
so I'm going to do an unordered list um
with each of these things being a list
item so different than we've done with a
a table array so I'm going to say
project type and then I'm going to bring
in P do
project and you can see it's coming up
here because it's uh basing it off that
model that we created in the types next
item Li uh the regional
program and then string interpolation
I'll say p. project Regional
program closing
brace so we're going to get one of these
little list items for each so we're
going to have the name of the project
and then just a bunch of bullet points
below it with the information about it
the
impact I'm going to say
p. project
impact but then I'm going to add on the
words after it individuals
served all right and I was uh hoping to
finish up in this video but we're not
going to get to it so we're going to
finish up in the next video fingers
crossed Spencer out
all right let's see if we can get this
data to display so I was in the middle
of creating this uh little what I call
card um that has the information for
each project so we have uh a div that's
going to be the the card and then in
there we we say the project name and
then we just have a bullet pointed list
with each of these pieces of information
so we were wrapping this up so Li uh and
we have here the project
phase and then P do project
phase and the last one we have is the
LI
project
status and p. project functionality
status okay so now we've got save that
so it likes the formatting now we've got
the the basic structure of this what a
project looks like set
up and it's pulling the information from
this uh State variable this projects
which is a project array um that's
what you know that's where we're
grabbing the data from but currently if
we run this the the projects is blank
it's not going to do
anything and so how do we go pull the
data that's our next task is how do we
go get the data and so you remember from
last time we use this thing called use
effect which only goes and grabs the
data when it needs to rather than
constantly going and getting and
updating uh all the time and so I'm
going to use
effect make sure I get all my correct
parentheses and braces in here so use
effect opening brace and as part of this
use effect I'm going to do two things
one is I'm going to create a const
called
projects and that is going to be equal
to
async and then Lambda
function and then as part of that what
we're going to do is uh we're going to
get a const that is a
response we're going to set that equal
to await Fetch and then the address
where we're going to go get this data
now where is the address for all the
data well we have it
here so I'm going to copy
that and drop it in
here in some
quotes so that's where it's going to go
look for that Json
okay I create another const called Data
this is actually going to hold the data
and I'm going to set it equal to a I'm
going to wait the
response and then get the Json out of it
that's going to go into my
data all right so we go look for the
data we wait till it comes in and then
we're going to set this data to the
response once we have it go getting
going and getting the Json out of it and
then uh that's the setup so this is
fetch projects right so then I'll call
as part of this use effects that
function I'll say fetch the
projects and then um if nothing comes
back so after this blue brace here I'm
going to put a comma and say look if
nothing comes back just feed in an empty
array all right so that almost Works our
one little trick is that um the data
that we're using to populate this little
card comes from
projects how
does this process how how do we get
something into projects and so we have
to remember to go set that
project
um with the new data once we've made
this call and received the data from the
API so where do we do that well once we
have the data and it's telling us here
this is declared but never used once we
have the data we want to go in and
set the projects
and pass in that data that we have so
that this projects variable gets set
with the updated
data all right it doesn't recognize use
effect I need to go in with that and
import from react use effect with used
State and so again in summary what we're
going to do here is we're going to uh
we've got this project list
component as part of it we're going to
associate some data with this project
list component and it's going to use
state to keep track of this data as
we on the page as part of its like
self-enclosed component we're using
State like I say we're going to set this
projects which is a project
array and we're going to uh have create
a function to be able to update projects
as needed if nothing is in at first
we're just going to pass in a default
array okay then we use we build this
little or we use use effect we build a
little function called Fetch projects it
has a few parts it goes and first awaits
a fetch from this address and then it
goes tries to pull the Json out of that
into a variable called data and then
once we have that data we're going to go
set projects to hold the data that's
come in okay so then after we've created
this little use effect we actually
call or it's part of the use effect we
call this uh method use project or fetch
projects it goes and tries to pull the
data and if it pulls it great if it
doesn't it's going to pass back an empty
array so we don't get an error and then
we go in with that data that's now
sitting in projects we map it out which
means we go in and take all the data and
spread it out so it's individual rows
and then we go through in like a for
each Loops essentially and drop it into
these different uh spots here
so let's see if this actually works it's
not going to by the
way why because it's the afternoon uh
okay so I'm going to contrl
C let's uh make sure this is running
good I'll save
all.net fun but really
run okay so now we've got our server
running and we come back here we say
okay perfect let's let's run this app so
we might want to make sure we're in the
front end folder npm runev
we go to this
website NADA well there's that wasn't
the reason I was thinking it wasn't
going to show but we're still seeing the
V stuff we we should probably go get rid
of that default stuff so in the app TSX
I'll get rid of
um all this stuff inside the return
statement and instead I'm just going to
call my uh project
list component that I've just
built we're not going to be using State
anymore so we can get rid of
that
um we can get rid of these
Imports which we're no longer
using and save that and see if it likes
it so it can't find name project list I
need to import that component into this
element so now it can see project list
so we're all good here and then like I
say we probably in the index HTML we
probably don't want to leave V and react
Plus Ts so we want to say uh Water
Project save that make sure we've saved
all
actually so that we've got everything
and then let's go back to our running
page and it prints out water projects
but it doesn't bring in any of that data
well why not what was the last thing we
needed to do we needed to tell net that
it was okay for requests from this page
to come in and so I'm going to close out
of this close that
that and we're going to go into our net
program in the program Cs and make a
couple of entries there as you'll recall
all right one of the entries is to say
we want to in the Builder Services we
want to say builder.
services. add
cores okay so we're going to use
something called cores which allows us
to get requests from specific uh Origins
and then down here
we have app.use
cores and we
say
uh we're
okay with any request with
origins of and then we have to decide
where we're coming from now we're
running currently we've been running
from
um where are we running from
5173 and so I can jump into
drop that in there I don't want all that
stuff see I'm trying to hurry and
whenever I try to hurry it is just bad I
should just give up on the trying to
hurry um so with those
Origins and it was
52
5273 all right we're going to have to
see if this works in the last video
Spencer out
it's just never good when I try to hurry
I just need to stop doing it I mean my
my intention is I don't want to make you
watch a bazillion video so I'm always
trying to try you know move through as
efficiently as possible and make sure
I'm clear on everything but man when I
start feeling that pressure of trying to
get this video done combined with the
pressure of not trying to create another
video it's bad news and we just had this
in my house I built some shelves in my
basement in the storage room and and
they just were not they were wobbly cuz
they weren't secured to the wall there
was no wall to secure them too and so uh
I build them just freestanding and they
were just not they were just a little
wobbly I didn't like it and so I was my
son had helped me and my wife was
helping me as I was building these
shelves and I just said I just don't
like him and my son was like what are
you going to do take him down I was like
yes exactly that's what I'm going to do
my mom told me since I was young you
know if something's worth doing it's
worth doing right
and so if we're going to do it let's do
it right so I took down the shelves I
framed in some walls I put the shelves
back up we nailed them into the wall and
now it is very
steady and uh good and so same thing
here let's do this right so I was
hustling at the end I was trying to grab
this address
5173 and so I'll show you so we I I got
it was close 5273 so I say as long as
it's coming from 5173 we're okay with it
so so we save all this I'm going to do a
save all this is important in both of
these both in react and net to be
constantly doing save alls as we make
changes I'll stop it from running we'll
do a net fun
again don't really type fun and then um
we'll get this server up and
running okay so that's our address
5276 oh I almost did it and then uh we
go to the website site uh oh sorry
that's where we're running from and so
5276 was our
address over here water all projects we
click on that we are getting data so
that's good and now when we go back into
vs code and we say
npm
runev we load this up and sure enough we
get some data
and so this is what we're shooting for
now you can make it so much easier on
yourself by making it more predictable
by changing the ports and so we did that
we went into the
um the TS
config let's see remind myself of which
one it actually
is not TS config but V config and in
here we can say after the plugins entry
we can
say server
colon and then we can have it we can say
the port we want to use is 3,000 now
obviously we can change this later on
when we go into production but while I'm
testing we uh to be able to have
predictable ports sure makes our life a
lot easier I'm getting a ton of these
little errors where it's not uh I think
I'm going to run this command
again um where we connected in bootstrap
and L there's just eslint there's just
some funny stuff going on so as we're
trying to make these shelves right I
want to run this one more time so I'm
going to say mpm
install save
Dev yes lint prettier yes lint I don't
have this memorized by the way I just
scrolled up in my notes prettier space
yes lint plugin prettier I just feel
like we're getting a lot more errors
than normal with our formatting
so I want to make sure we've got this
connected in right and these two are
working well together uh we we did this
before we made the entry in our eslint
config file and so I wonder if we needed
to do this you know adding these lines
in first and then run this command if
that makes a difference Okay so we've
changed the port here in the um Visual
Studio code side on the react side but
on the net side do you remember how to
do
it so in the properties folder there's a
launch settings. Json and it has some
different profiles and what we did was
we just took out this HTTP profile and
made a different profile that's going to
account for both HTTP and
https and I'll just call this my default
profile and I'm going to say look if
we're running an
https let's use the port 5000 if we're
running in the Local Host let's use the
port 4,000
and that
way uh and I'll save this that way we
know which ports we're coming from um
now as it turns out it's going to be
using https because we have this
statement
saying use https redirection if we don't
want to use https let's take out that
statement and now I can I know which
ports I don't have to go look them up I
don't have to guess I just know that
look if we're going to get a request
from Port 3000 because that's what we
set it to save that and on the visual uh
on the vs code side with react then in
our app or our project I'm getting lost
now project list. TSX
afternoon
uh here we can change our Port because
we know if it's
https it's going to be coming in on Port
5,000 all right so let's get that server
up and running again
again net
run IE
fun we've got our server up and running
it's uh on both um 5,000 for https and
4,000 for
HTTP server up and running let's go over
to the react side npm
runev all right
no
data that was from before let me do this
again okay no data
interesting let me try changing it oh
let's make sure my address is
Right 5,000 water all projects that's
right and if I follow the link it is
getting
data what did I change my port to 3,000
oh no I did it over
here with Origins Local Host
3000 okay interesting well let's do this
I'm going to do a save all I'm going to
stop this from running we're going to
restart it net fun and now I really I'm
going to type it wrong every time now
netrun
we are getting these
links set up
correctly project list is going to call
5,000 for https which is
right we are getting data
there so let's do
another so let's close out of that oh
did I do a save all in here I bet you I
didn't save all here getting killed by
the save
all classic
mistake let's try it
mpm run de it is 50:01 and if you're
wondering what time it is when I'm
recording this
video
ah okay we didn't really like address
this too much last time because we were
trying to hurry it is so nice when the
data actually comes up it's so nice and
now we have all these projects listed
from the database we made that happen
this program didn't exist a minute ago
but through our efforts we've written
some code and now it actually is doing
something all right well uh that was a
lot that was a lot but hopefully I'm
glad we did this last video to kind of
go in and with some more time tie up
these loose ends and make sure
everything's set up right so that we're
ready to go from here everything we've
done to this point in the video we've
done before in previous
videos what we're going to do now is uh
you know turn off the the paved Road
onto the the dirt road and go on a
little adventure together as we uh work
through some of the different features
in both net and react to make this
website be what it needs to be and so uh
we'll look forward to that and I will
promise you that I will not be recording
in the afternoon again anytime
soon okay Spencer out
all right we've started an app from
scratch we've set up the structure we
built brought in the database and built
the models and the context file U set up
the configuration got the service set up
in the program CS file then we created
an instance of the database using the
context file and uh then went to react
and built the the the front end to be
able to print out the results we
connected the two together pulled the
data from the API inet and displayed it
in react so we've got a pretty good
start here so we're going to continue on
but before we do I need to do something
important which is I failed to in the
last set of videos get this code to to
get in GitHub and I've done a terrible
job of modeling this because I'm always
just pressing to get to the next thing
the next thing but we really ought to be
pushing on a regular basis the the the
benefits come from those incremental um
pushes that you do that allow you to go
revert code incrementally rather than
having to go way back to the beginning
and then recode a bunch of stuff if
you're pushing on a regular basis then
you're you have the ability to go back
and undo those changes incrementally and
so we want to be better about that so
I'll do I'll do my best to do better but
we definitely need to create a new
Branch as we move into this next phase
of the project and so I want to get this
up to GitHub so what I'm going to do is
I'm just just going to show you again a
different way of doing it I'm on my
desktop the Project's on the desktop I'm
going to open in
terminal and if you if you know if you
just pull up a terminal window and
you're not there you can navigate to
this path and then I'm going to CD into
that Water Project
folder and um now I'm inside my folder
now on GitHub so if I pull open uh
GitHub
and go in there I can create a new
repository to hold this so again this is
just a different approach than what
we've done so water
project and uh public repo in my case
and then we'll go ahead and create the
repository now when we do that it just
kind of lists out a few of the
instructions and so if we're um working
from the command line here then we can
come in and we can say well the first I
want to do is a get and knit and so this
will create the repository on the local
machine for that whole Water Project
folder so it initialized an empty get
repository and then I can do uh it
doesn't have it on here but if I want to
Stage uh the files that I want to select
and I can do the get ad period we've
done that before but in Visual Studio or
in Visual Studio code we've done in the
terminal notice we're not in either of
those programs we haven't even opened
them up yet
so I can add those files to be staged it
gives me some warnings about some things
but that's fine warnings are
okay and then I can do a get commit I'm
going to skip over the ad read me uh but
uh get commit hph M and then whatever
the message is so I can say initial
commit here run that and it goes in and
does the initial commit and now I have
to give it uh we only have one branch so
I don't need to figure out which branch
it is but um like it's saying here but
what I do want to do is to set up this
repository so I need to do the get
remote add origin and then it gives you
the the address there or you can copy it
up from up here now what I've found is
on Windows it likes
https and on Mac it likes
SSH and so I'm going to grab this I'm on
Windows I'm going to copy that and so
I'm going to add the origin the remote
origin to be this repository that I've
built
online it sets that and now I'm ready to
push and so I can say get and and if I'm
curious about which branch I'm in um
let's see if I can remember how to do
this
Branch so mine's called Master uh you
may yours may be called Main and so
whatever one it is um and I don't know
why mine's Master uh so apparently it
was called Master since the history of
GitHub but that isn't as inclusive so
they changed the name to m in one of the
previous versions I'm on a newer version
so I don't know why it's still using
master and I think actually we can
change that let me see if I can figure
that out real
quick all right I just looked it up so
we can do uh get
config if yours is not showing main we
can say get config
Global init default Branch this is the
setting to see what yours
is
oh okay so it's defaulting the master
because it came back empty that's what
it's saying so what I can do is run that
same command but then at the end say I
want main instead and this is just for
consistency so we don't have to guess
each time now when I say which git
Branch are
we well
that's for the initial one uh so let me
show you something else as long as we're
showing stuff here with Git as I've
started to build this what it's done is
in our folder so if I pull up our
folder uh just on the desktop here and I
go to desktop Water Project it's built
a.get folder there now it's a hidden
folder and so on Windows if you want to
see it you have to click on view and
then show and then hidden items if
you're on a Mac there's some special
combination of keys you press I can't
remember what it is off the top of my
head but you can look it up if you ever
need to reset your git connection then
you can always go in here and
delete that git and yes we'll need to uh
rerun the commands now but that that is
reset the connection and so I can come
back in excuse me come back in here just
like I you know start over again I can
say there's no G repository anymore
where I can say get a
nit and then I can do my
get
add I can do my get
commit I can run the origin which I I
think it's already set so this will just
tell me it's already set well okay and
then um now let's see if I can run that
same command to find out which branch
I'm on and now we're using main instead
of Master but the point there is you can
always delete this dogit folder if you
need to reset your git connection if
something's gone wrong or whatever okay
so I think we're finally ready that was
a bunch of stuff I hadn't planned on
sharing but we we're now ready to push
to origin and so I can say
get uh push you origin Main and hit
enter now in my experience in messing
around with this there are some files in
there that are still big and this is a
big project net runs big um
and react can be big as well and so this
just takes some time uh it's super slow
it gets stuck for me on this file 50 and
51 and then it moves a little faster as
I've messed around and tested with it so
uh what I'm going to do is just pause I
don't know how long yours is take maybe
your yours is done maybe it's already
done mine is going to take a little
while so rather than have you sit here
for 20 minutes and watch this tick up
I'm just going to pause and then we'll
come back and create a new
branch and voila we're done for me it
took about 18 minutes and so I think
there's some ways we can speed it up if
you go look at you know check AI or
whatever there'll be uh ways to speed it
up but I just went and got some lunch
and came back and so anyway which means
we're into the afternoon this could be
bad
all right let's see if we can create a
branch so what we do is we look and see
um first of all we can look and see what
branches there are so if we say get
Branch we only have the main branch and
so if we want to create a branch we say
get check out and then uh hyphen B for
the branch and then we give it a name so
in my case I want to call it phase
two so this is the phase two we had
phase one so
um well in fact maybe I'll leave that
one let's create a branch 4 phase one
first and then uh get push U origin and
then to phase one all these changes so
everything that's in the the local
repository let's push to that phase one
and then I'll get check out a branch for
phase
two that will start working
from all right so we switch to a new
Branch Phase 2 and we can push all these
changes to that um Branch so get push
but this time I'll do uh
sorry phase
two and now we've got that new branch
that we can work
in I can see all these branches Now by
doing get branch and then we can use the
checkout to go to specific Branch but
phase two is the one I want to be in now
to work in all right we'll start work in
the next video Spencer out
okay so we got our branches set up um
through the
terminal and we're good to go now again
we didn't open Visual Studio code or
Visual Studio yet and so let's go ahead
and do that I'll close out here we can
run commands like net run we can do mpm
runev we can do all of that at the
terminal um just so you're aware all
right let's close out of some of these
windows open up visual studio code
my project is already I think loaded
up uh get repositor found the parent
folders and yes we would like to open
that I think that's the first time I've
seen that message and maybe it's because
I was already
open okay let's so so
well I was going to say we can close out
and and come back in it looks like I
don't have anything open right now so
I'm going to open the folder go out to
my
desktop water project and then just at
the top level water project but you'll
notice in that folder there was
uh our dogit file in there that's going
to contain all the information for this
project and as well as our solution f
file all right well what do we want to
do we've got our and by the way make
sure that that we're on the right Branch
here we can choose a different branch if
we're
not butth we want to make sure we're on
the phase 2 Branch
now all right so where do we want to
start if we look at what we've done so
far let's go ahead and run our app so
I'm going to open Visual Studio as
well which I think will probably have my
old project loaded up so I'm actually
going to open projector solution and I'm
going to navigate out to my Water
Project folder and open the solution
file all right so we've got that opened
up and if I run this now by going to the
I'll right click on the project opening
terminal
net I started typing fun now so I got to
just remember to say Run net run so our
server running in the background waiting
for requests well it will be in a second
all right so now it's running on um
these two
different addresses two different URLs
and then I come into my water project
and I can run here I got a CD into the
front end folder first and mpm run
Dev and so now we can go to the website
this is where we left off last time um
so we we're getting our data it just
doesn't look very good
let's make it look a little bit better
right let's put some styling in here and
I'm no expert on styling at all but at
least we can do some minimum styling to
make this look a little bit
better so I'll come back to my program
we'll come into the the front end folder
into our source folder and into our
project list folder and what we want to
do is just get basic bootstrap into this
project and so we can do that by U going
up to the terminal
so in the terminal we can
say uh npm
install
bootstrap and we want to be in the same
folder oh okay glad I didn't run that
yet hopefully you didn't either we want
to be into the front end folder so we
always want to be in the folder that has
the the package.json in it when we're
doing these types of commands because
that's applies to this project that's
kind of the main file in the world of
react so
npm install
bootstrap and that'll take a
minute to get that installed and then
I'm going to go I want bootstrap for the
entire project if I just wanted it for
this file I could do an import in this
file but I'm actually going to go to the
main TSX which is our
overall uh file for the the project and
and I can say in here
import and then we got to find where
bootstrap is well it's in the node
modules folder so I say
bootstrap
slis SL
CSS
bootstrap.min.css is the name of the
file okay so I
save and we're all set there and so now
bootstrap is going to be imported into
our overall project
but how do we make it I want to turn
these into actual card looking things so
each one has a box around it and it
looks a little more
Cardy and so what do I do for that so I
can come in and I'm actually going to
work in side by side mode
here so we can see these changes
reflected and I'm actually going to
reverse I want this one over
here and then this one over here all
right so excuse me so in here I've got
bootstrap installed in the OR imported
into the the main now it'll apply to all
those um components that are in here
including app which app contains our
project list so in the actual project
list now I want to give some styling as
we build these little
cards so this div that I wrapped
around that I had an idea of project
card I'm going to give a class name
of card so this alone will turn it into
that
box and um and then I'll for uh the
stuff that comes under the project name
so we have the project name the stuff
that comes under it I'm going to create
a new div and I'm going to grab all this
unordered list inside that div and that
way I can apply styling to this list and
I'll say that the class name for this is
the card body
got spell class right and then uh even
in this H3 tag I can say that this is
the class name is equal
to the card title and hopefully you'll
recall from hopefully you've had some
experience with CSS bootstrap is just
one big list of CSS files and it says if
I see an H3 that has a class name of
card title this is the way I'm going to
style that and if I find one that says
card
body it just has a list of sorry I'm
coughing obviously something at lunch
it's making me cough um so card body in
this big list of um CSS file says Hey
make it look like this and so we save
that it looks largely the same to me but
uh anyway and then I don't like these
bullets I don't like the way that this
looks and so is there something I can do
about that well sure enough enough I in
the unordered list tag I can say class
name equals
list
unstyled
so save that and now I've gotten rid of
my bullet points but I still have that
in there it still doesn't look great I'd
like these to stick out a little bit
more and so I can go in and put some
inline stuff I can say put in a strong
tag and then drag this stuff drag this
stuff over inside that strong tag or
copy paste so each of these I can put a
strong in front of which is going to
make it I'll show you after I do the
next
one so you can contrl X and contrl V
whatever we want to do when we save that
it's going to make these little things
bold and so um oh I said string see too
used to writing the word string we'll do
strong instead how about so
strong all right save that so now you
can see that we're making those bold we
can do that on these last fews
and I'm going to be typing fast here
this is always when things go south more
south than normal you're saying and yeah
that's true ouch but yeah that's true
okay so then we drag that in come on we
can do
it strong and drag this
in okay and then save and now it looks a
little more like uh it did on the other
website on the actual
website okay and then the other thing we
didn't do that we ought to do is that
we're doing this mapping thing and it
always wants to know what is the key
what is the what is the main thing here
and so in our case what is the key we
have a project ID but we're not using it
yet so as we print these out as we
create this div that's going to hold the
card we want to add on here and say the
key is equal to what well it's going to
be equal to the p
project ID and that way each card will
have a unique identifier with it as we
try to access them later and that's what
we want okay this is looking a little
bit better uh we'll continue on in the
next video Spencer out
all right are we ready to have some
fun get your brains revved up uh some of
this stuff just it's not hard there's
just a lot and and it takes you know a
little bit to to get it to sink in and
so let's get going so currently we've
got all the projects showing up in just
one big list and this is 25 if we had
100 projects or 300 projects or whatever
they're all just going to come in into
the list and if you have photos attached
to them if you have other stuff it can
get really slow to try to bring in a
huge list all together uh and get it
loaded up uh we want this to be
reactive right see what I did there and
so um we want it to be
fast and we also don't want you know we
want to be able to You' seen it like
just to have pages and go to different
pages instead of uh you know just having
one big giant list
and so that's what we're going to work
on let's see if we can get this to where
it goes by
pages and currently we're just selecting
all and so in link so let's go back
toet so in
link which by the way hopefully you you
recognize that we could edit it here in
if we wanted to go into our uh
controllers and into our water
controller we can edit the code in
Visual Studio code and maybe we'll do
that for this one just for fun fun all
right so in Visual Studio code I can
come in and edit um and like I say
currently what we're doing is we're
getting the entire list of all the
projects well we can do that but but
something we can do is uh we can come in
and
say I only want to
take
five so that's whoops that's a command
is to only take five um
and that means just get the first five
right now it working this is why it's
kind of nice to have them up side by
side because now I in order to run it
I'm going to have to change folders into
the um backend folder and do a net run
and I'll have to come back here and so
even though I can edit here and make
small changes and everything it is nice
to have the two programs up side by side
so I saved that so it should show up
over here on this side and it does but
what I'm going to do is I'm going to
stop this from running so command C and
I'm going to do another net run any
changes you make to the the program CS
controllers whatnot uh almost always you
have to restart the server so I'm going
to restart the
server and then once I've restarted the
server then even though I'm running over
here I need to refresh the page to go
get that new connection because now
react is constantly watching but it's
not looking to see if different data has
come in this use effect that we wrote
in in react wherever we went I'm going
to close this I like having the two
programs open I just wanted to show you
you can edit in the other one um in this
use effect it's going to look for
changes in the Dom in order to be
triggered so as soon as something
changes in the Dom the user enter
something or you know something's
updated or whatever then it then it does
that use effect but it's not going to go
look at the server and see if that data
changed um until we trigger that and so
that's why we need to refresh so I
refreshed over here and now we only get
five projects and we could say in the
net
side we could say take two and save that
well again we got to stop it from
running run it again doesn't that get
kind of
annoying it does right so we can
actually run I'm going to show you a
different command here well let's let's
look at this and then I'll do it so if I
refresh here we only see two projects
now and then uh what I was going to show
you is if we want
to we can stop that from running and we
can run a different command we can say
net watch
run and if we say net watch run it will
watch for any changes so now when I make
this next change it's going to refresh
that
server once it gets going
so this again Watch What Happens down
here when as I start making changes so
the other thing we can do is not just
take so so again I can say take you know
10 or whatever take 10 projects well
let's do let's do uh two because it'll
make it more obvious but I can say and
Skip well before we take
two so here let's skip the first
three and then take two so this is going
to skip the first three entries in the
list and then take the next two and put
those into a list and so if we look at
what was up there before we have St
Paul's Roman Catholic Primary School and
Lungi
tentor uh saying those in a very
American way I'll save this now when I
save it it updates it says file was
updated hot reload succeeded so then
over here I can refresh and it'll pop in
the next two schools so it skipped three
and then it took the next two and so
this gives us the ability to go in and
customize to be able to have these
Pages um so I'm going to put in here
let's skip
10 and take five if I do that just think
in your head what am I doing there so if
we're getting five at a time this is
going to skip ahead 10 projects and then
over here when we get this we're going
to get five uh projects but it's going
to be starting with number 10 does that
make sense so we can use the Skip and
take uh very conveniently to get us to
different pages well how do we get the
information
from so on the page obviously I can go
in and maybe I had to do this part first
this is getting out of order of my notes
which we know never goes good but I'm
going to do it anyway because I have
some time left in this video
so I can down at the bottom after I've
printed out all these projects so after
this closing brace I can come in and say
well let's do a Break Tag and then I'm
going to have here um some a select
option so I'm going to say
select um well let's do this let's put
this inside a label that's the way I did
it and inside the label I and the
label's going to say how many results
do you want per
page and then in there I can then have a
select option so
select and um for now I'll just I won't
put anything in that
initial uh value but then I'll put in
different options so I'll have an option
tag in here and this option will be
five we'll have one option that will be
10 if they want to see 10 at a time time
or option 20 if they want to see 20
projects at a time and then for each of
these I'll just pop in a value so we
know what they're selecting so in this
case the value is going to be a
five in this case the value is going to
be a 10 in this case the value is going
to be uh 20 so we save that we go back
to our project and now at the bottom we
should have a little box that we can
drop down and select a 10 or a 20 to
tell how many projects we want to see at
a time does that make
sense all right so let's see if there's
anything else I wanted to do before we
get to the next
video and I think that's it so we've got
this little option box in here we want
to go make it so when we choose 10 it
goes and
tells uh the results we want we want to
have 10 of these
instead and um and then we're also going
to add an event
uh page one page two page three with
previous and next like you would
typically see on a website that's our
goal for this little phase that we're
going to work on so we'll start that
process or we'll continue that process
in the next video Spencer out
so again our goal is to get it to where
it says this many results per page to
have it change and then to have some
buttons here that allow us to click on
different pages to move around in this
process of what we call pagination
that's what we're trying to do is create
get pagination into this uh app which
will teach us some really good
principles of uh react working with net
along the way so how do I get I I've got
the user selecting something here how do
I get that information up to the server
obviously we have moved information down
from the server to react using this use
effect
call and and going to that address and
receiving some Json that's how we're
getting the data how do we send
information up and you may remember that
in just a net MVC app we use the slug to
pass information when we need to well
it's the same concept here although this
is a single page application so there's
not really we're not really you know
going to a new URL we're making a
request to the server but in this
request we can pass information up to
the server as we make the request and so
again what we're going to do is use the
question
mark to indicate this additional
information well what do we need to know
we need to know what is the page size
right and so we have to have a variable
named name page size to hold this
information and where do we create
variables well we can just create a
variable a
const called page
size and set it equal to whatever and
then set this and and uh have that work
fine but we're dealing with this issue
of State in HTML and as we move from
page to page when we come back you know
do we want to retain what was on that
page or is it going to be reset right
and so typically we like using these
State variables because then everything
stays consistent As you move back and
forth between pages and so instead of
just setting up a very a regular
variable like we
could then we want to just use the same
idea of creating a state variable so
we'll call this one this is going to be
the page size and then we'll have a set
page
size size and then we have to go in and
say we're going to use State here what
type of information is Page size going
to be well in this case it's a number
and then after the number we say what is
the default value and so we can just
make up a value here how many do we want
our default to be if we don't pass
anything so I'm going to say 10
here as a default size now these
warnings are just because we aren't
using it yet so that's fine but now when
the user um actually selects that that
box down here we can take and uh choose
what they select so the value is going
to be whatever the page size is to
start and then on change is the name of
the method we want to use we can write a
little function so when we change and
and again this is just an inline
function uh using the Lambda or the
arrow function so we don't we we could
create a separate function up here and
then call that function down here but
instead we're choosing to just we're
never going to reuse this function
anywhere else we're choosing just to
make it more efficient and write it out
in line instead so this is what's being
passed in in our case nothing's being
passed in um well I guess on the change
we do want to create a variable so that
we can use it um so I'll say I'll just
call it p and you'll see how we're using
this in a second so uh Arrow function
and we're going to call our so when the
user selects one of these options we're
going to call our set page size so I'll
say set page
size and then I'm going to set page size
equal to the P that's coming in is going
to be what the user
selected.
Target do value this will give us the
value of whatever they selected the only
issue is that this is a
number and that this is going to come in
as a string the way that that value
works and so I just need to convert this
and the way that I can cast it is just
by saying
number P Target value all right so we're
learning a lot of principles along the
way here again some of these things
you're only going to see once and so pay
attention so we're readdressing this
idea of an arrow function an anonymous
function that doesn't have a name or
anything we just call this function this
is what's coming into us uh with that
change that occurred and then we're
calling the set page size method and
we're passing in this converted to a
number on that change all right so then
page size get set notice that these
aren't red anymore because both of them
are being used we're using page size in
this value and we're uh calling the set
page size all right so we need to get
this information up back to where we
were with this question mark I want to
pass a a value and so the first thing I
do is say uh the name of the thing
that's going to come up is going to be
page
um do I want to use page size again this
is something different what else can I
call it
page
uh I'm tempted to call it something
different so you don't get it confused
page how many page how many is going to
be equal to and then I put in a dollar
sign to indicate this is going to be a
value and then the the braces and Page
size now it's not working right it's not
treating this at a value because it's
between uh
quotes and so I have to figure out how
to turn this into a value and the way
that uh react has chosen to to do this
this is to use a back tick and this is
common in different programming
languages to do this if I'm going to
have a mix of not just a string one big
string but I'm going to have variables
inside of the string that instead of
using the regular quote next to the
enter key I'm going to use the back tick
which is usually on the top left hand
side of the
keyboard I call it a backward
apostrophe and when we do that did you
notice how it changes Now using this
back tick we call it it recognizes this
as a variable as it's being passed up
and
so now as we make the request it's going
to go grab whatever is in this page size
variable at the time and pass that to
the
server all right let's save that on the
server side I need to in my controller
make a way to receive that and so just
like we did when we were doing the the
Slugs with the URLs we are going to
create an integer here and what does it
need to be named it needs to be named
the exact same thing it was down here
which is what why I named it so page how
many so I can call this page how mini
and now when the request is made it's
going to pass up that information all
right let's see if we can watch this
work I'll put a stop here um with this
server well I have to run it in
well uh what should we I guess we need
to to modify the code first let me let
me do this so the how many represents
what how many we're going to have at a
time so is that the skip or is that the
take that's the take right so I'm going
to say page how many is how many I'm
going to take at a time okay does that
make sense so I'll save this and when I
do it's going to update our reload and
then um over here let's just watch and
see if this part this much works I
actually don't know if it's going to I'm
doing things out of order different from
my notes but we're going to try it so
let's do a npm
runev I'm going to do a save all to make
sure I haven't missed anything I have so
okay so we're running oh but we already
had one running apparently let's close
for a minute I want to stop everything
close yes I think I opened two terminal
Windows accidentally
so I'm going to close that
one and close that one terminal new
terminal all right let's try this again
npm run
Dev oh I we need a CD into the front end
folder first npm run
Dev let's see it's using 3001 which
isn't going to work for
us because our our uh cores if you
recall is set up to only get 3,000 so I
can change this to
3001 and it did reload so let's try
it but we didn't get any
results okay so we're going to have to
figure this out in the next video
Spencer out
okay this is where we left off another
Cliffhanger now I knew that this drop
Down's not going to work I knew that
part I don't know why it's not loading
so I'm going to to try and Rule
everything out we're going to shut down
the browser I'm going to stop the server
from running in fact I'm going to close
out a visual studio and uh stop the
server from running here because we're
running in Port 3001 because Port 3000
is in use I'm not sure exactly how that
happened but it was obviously something
I did so I'm going to close out of each
of those things and uh then we'll reopen
so I'm going to set up the
server now this time I want to watch it
work and so instead of doing a net
run I'm going to so I'm going to put
this back to
3000
save and then instead of doing a net run
I'm actually going to run it because I
want to in my water controller I want to
see what
happens in
this controller in this
action when the user passes something in
all right so I'm going to run
this
okay
now I'm trying to decide which is the
best way to do this I can call this I
can get all projects and it wants a
parameter saying well how many how many
were there page how
many um so I could put something in
there well let's try it
out and say
three and then it it popped in three
there so we can watch that working that
wasn't exactly what I wanted to happen
um so I'm going to leave the stop in
there and then I'm going to open Visual
Studio code which hopefully will now be
running in the right
place okay so I'm going to CD in the
front
end and let's try our mpm run Dev
again Port 3000 is in
use how is it in
use that's what I want to know
H okay well this is this is where the
videos get exciting
right why is my port 3000 in use after
I've shut everything
down well let's try so I'm okay you know
we'll need to go back in here in the in
the program CS test file and change this
to be 3001
again where the heck is Shetler when you
need
him um and we're not doing the hot run
so let's run
this with using
3001 and then uh try pulling this up
again now what I wanted to show you we
just stopped there and that's perfect
that's what I wanted and so if I hover
over this it says page how many 10 so we
are getting something what I wanted to
show you was you can put in a default
value if by chance there's an error
which is what I was wondering if there
was we can say as we make the
Declaration so we're going to create an
in uh or receive an INT called page how
many but I want to put in a default of
five
here and that way if nothing comes
through then it will put something in
that variable so we don't ever end up
with an error and so we can put a
default value in here if there's
something in there it'll take the
something if there's not anything in
there it'll take the default
value all right so let's save
that I'm going to stop and run again and
then over
here now it was interesting to me that
when I loaded this up it acted like we
were still on the same session so if I
do contrl c to shut that down but that's
not the 3000
mpm
runev okay we'll rock with 3001 so this
should have now
the let me run this and when I get
something I should get results and it's
giving me 10 results because that that's
what came in in the page how many and so
that is one thing that I wanted to
demonstrate in this process page how
many is taking 10 even though we didn't
set anything
in the drop-down what did we do we said
we were going to use this default value
of 10 and so that's the thing that's
being received when we make this page
size request is the 10 that was in there
for the default value before we ever did
anything with
this all right so this because we're
getting something is going to override
this one and so obviously probably
smarter to make these consistent we'll
make the default value here 10 as well
just in case but this is just a backup
because we already have a default value
built on this side all right that's
that's one of the things I wanted to
show a little later on um but now let's
get back to what we are doing so if I
make a change here it's not going to
make any change but we're not getting
any results and I don't know why so we
Let's do an
F12 and go to our console this will tell
us any errors that are happening and
and it's saying it failed to
fetch with the fetch
projects so let's go over to our
project this is fun huh and follow this
link which is going to go to https 5000
all projects question mark page how many
is equal to whatever was in page
size and it sure doesn't look like it's
going to get it now maybe this has to do
with the problem that I was going to get
to eventually so let's try fixing that
um as the page changes again use use
effect is only going to
work when something changes and so where
I was going to go with all this is when
we drop down this select option it won't
know that anything has changed unless
we're looking for that it'll change the
the the screen to show the new Option
but it doesn't detect that page size has
changed we want to put a watch and say
look whenever page size changes rerun
this command to go up to the server and
grab uh a request sending it the new
page size and so you might notice that
here we've got a little thing saying uh
the react hook use effect is missing a
dependency so these are called um
dependence the dependency array so this
array right here is the dependency array
that tells us what to watch for in terms
of data in order to recall this use
effect uh function and so in here I can
put page
size and save
that and so now it's it whenever it
detects the page size changes it's going
to reun this use effect which will go
pull new data from the server using that
page size all right make sense so let's
go try it I've saved
here that obviously didn't work very
well and so let's refresh
change the page size which will trigger
that that
change but it sure is not finding
anything at that
path
okay that's obviously
working okay let me um we still have a
minute let me see if I can figure out
how to
reset the I don't know off the top of my
head that's I said where's schetzler how
to reset the ports how to clear the
ports to make sure that I can get to
that
3,000 and I'm not even sure that's the
issue because we've got our cores set to
3001 okay let me let me do a little
research here for a
minute okay I'm back I I've looked up a
little bit but I'm realizing the the
issue is not here it's on this side so
this is going to take another minute to
figure out but um I do want to go in and
so so the reason I don't just stop and
redo is it's so tough when you're
recording these videos to remember where
you were when you started and what you
talked about and what you didn't and so
it's easier to keep rolling as we work
through these errors so uh I'm going to
try in the next video to get this
resolved and see what's going on this is
interesting always a new adventure
Spencer out
all right I gave Shetler a call okay not
really uh so as teachers we fantasize
sometimes we're like What would it be
like to teach
math
or English or history or all these
subjects where you can use your notes
that you built 20 years ago instead of
constantly having these crazy problems
that we have well what I really did was
just restart my machine I knew that
would reset the port I was just trying
to do something in the middle of the
video and I can't start the machine in
the middle of the video so we'll see if
it worked but I'm going to put my port
uh back
to here in the cores back to 3000 and
when I closed out it did say do you want
to save some files that I thought I'd
saved everything and so good on these
projects just to do save alls frequently
to make sure we've got everything saved
all right so I'm going to do a uh let's
pull up our terminal
and I'm going to do my net uh what's the
command remind me dotnet I have it here
somewhere watch
run so we get this running the server
and then I'm going to come over here and
do my CD front
end and then mpm run
Dev we got on 3,000
but we're still not oh we do get
data I think I had just not done a save
all I really think that was the issue
when I uh closed out of Visual Studio it
told me do you want to save these files
and I thought I'd saved everything so
anyway yours was probably working sorry
for the
hassle so what we have in here is 10
projects and if I change this now to
five what's going to happen it's going
to to detect in this state
that there was a change we're watching
it here in our dependency
array to check to see if it
changes then we want to call this use
effect
again and so uh when this changes it
should re-trigger this and we should
pull new data so let's see if it's
actually doing it so I say five and just
like that 1 2 3 4 5 I say
20 just like that I get 20
results 1 2 3 4 5 6 7 8 9 10 11 12 13 14
15 do we only have 15 projects in there
we might only have 15 I can't remember
let's check just to make sure so if we
open up the
database and I look at how many records
no there are 25 oh but we're only that's
right why are we only getting that
result that's because we're only
uh taking 20 but we've skipped 10 to get
to those 20 and so there's only 15
left which leads us what a great segue
that was on accident but what a great
segue into what we want to do
next we we need to get to a page a place
where we not only select down here in
the app how many results but what page
are we on so that we know how many to to
skip
um obviously if we take that that out
we'll get 20 results here and we'd have
five left to show which means we need to
have a way a methodology to get to that
second page so what would be a great
thing to do is to take a minute to pause
the video and see if you can do it well
at least get the the the page uh number
set
up because it'll be the exact same thing
that we just did so what I'm going to do
is I'm going to say well I want to also
track which page number we're on
currently and so it's going to be the
same process we're going to come in
create a variable to track the page
num and then to set the page
num and uh we'll use State just like we
did what type of information is it it's
going to be a
number what's our default well probably
we want a default of page one right and
so we can set that to to a one so we we
now contract the page number which page
are we on and then how do we get that
information up to the
server well not surprisingly we're going
to use the the request that we're making
to say give us the page number but also
give us the um
trying to make sure I know what I'm
doing here uh so the symbol that we Ed
to say we want to do something else as
well and you've seen this when you go to
URLs is we use the Amper sand so we say
Amper sand and then we say the next
thing is going to be whatever we want to
call it now I called this page how many
but really we could call it page
size to keep things consistent but I
wanted to prove to you the name didn't
need to be different but if I name it
page size here then on the net side I
also need to name it page size right
those names need to be consistent by the
way do not name it
page from from sad set experience that
took about six hours of My Life One
Saturday trying to figure out why
everybody's getting this error so random
but page is a reserved word so don't
name it just page um little tip but this
name here needs to match whatever is
over here and so same thing here if I
call this page numb that's totally fine
even though the variables named page num
that's okay to have those things be
named the same and Page num is going to
be equal to same thing dollar
sign page num and now we're passing both
of those pieces of information up to net
when we make this request so then what
do we need to do on the the controller
side
we need
to make an entry here and say int page
num now these do not need to be in any
particular order because it is trying to
match names in this
case but it makes sense to put them in
the right order so in page num and we
can set the default here as well just in
case something isn't passed in so now I
can say skip how many well if page
number is one where do we want to
actually
start we want to start at uh so so if we
said one
there uh then and we were going 10 at a
time then that would
be
uh so so sorry in the skip we're going
to take what we're going to say take the
page oh now we have to change this too
because I changed it here this will be
the page
size how many are we going to skip if
it's page one we don't want to skip any
right if it's page one we want to start
counting at at zero so to speak so we're
going to take whatever the page num is
minus1 so it's zero right so if this
comes out we don't uh and then what
we're going to do is multiply that by
the page
size so if it's page one and the size is
10 it will take 1 - 1 which would be 0 *
10 which is 0 skip 0 and then show 10
but if it's page
two then we'll say
take uh 2 - 1 is 1 times the page size
is 10 skip 10 and then take the next 10
does that make sense so these are little
logical problems you have to try and
figure out but that's how we're going to
get it to do the right thing right okay
so that's the way that we pass more
information the second thing and we can
pass a third thing and a fourth thing we
just use this uh URL that we're building
to go make the request to the server and
we can pass anything that's not
sensitive obviously we're not going to
pass passwords or or other sensitive
information credit card numbers whatnot
up
through um that request we have
different ways of doing that although
this is different this isn't going to
show in the URL and so maybe there are
some things that typically would be
sensitive as we navigate around an MVC
that wouldn't be here
um but you are still making that request
to that address and so you want to be
careful about what information you're
passing all right so now we can we can
set a page
num
um and um it's already highlighting it
here I was going to wait till later to
do this but it's saying hey you want to
add page num here as well because if
page num changes then we want to recall
this use effect and so I'll just throw
it in right now since I'm seeing that
error right there so now both of those
things are being watched in this um
array
dependency for the use
effect anything changes and they'll
change and so our trick now is what we
need to work on next are these buttons
which we don't know how many buttons
we're going to have and that's what we
got to figure out next how many pages do
we want in the next video we'll figure
it out Spencer out
okay so this is working pretty good we
can go to Five results we can go to 10
results and it's switching based on what
we do but the question is how do I get
to the next page if I've got five
results it shows me the first five
schools how do I get to the next five
and the next five after that and the
next five and to know where I am how do
I change right now that's easy enough if
I just create a whole bunch of buttons I
could just create 10
buttons and uh you know just number one
pass that in our program would take
number one and calculate what we were on
and feed those results number two number
three but the the problem with that is
that what if there's uh you know only if
there's only so if they go 20 at a time
for example and we have 25 projects
total we should only have two
buttons if they're going 10 at a time
then we should see three buttons right
if if it's five at a time then we should
see five buttons and so like I say we
could just make 10 buttons to be safe
but then a bunch of them wouldn't be
pointing to any particular page they'd
just be blank and then what happens if
we get a th000
projects then all of a sudden we don't
have enough buttons and so we need this
to be dynamic we need these buttons to
be generated based on the number of
results that we get and so that's what
we want to work on next so hang me with
me on this one there's there's a little
more to it and so than there was with
this and so let's let's work together on
this thing so what I need to know what
do I need to know in here to decide how
many buttons I have if I know the page
size and I know the page number that I'm
on what do I need to know to calculate
the total number of buttons that I'm
going to
create well I'm missing something right
it's really simple I have the page size
but I don't know what I don't know how
many results there are and is there
anywhere in react on this front end that
I do know how many results came in how
many results there are no because I'm
filtering up here on the net side on the
server I'm filtering the results and
passing them down so on react side I
only know what I'm getting I don't know
how many results there were so I need to
figure out on the net side and somehow
communicate to react how many total
results there were well that's easy
enough I could come in here create a VAR
and call it total num
projects and set it equal to the and
it's even doing it for me there go out
to our context file go into the projects
and get count that's easy but I don't
have a view bag to pass it down I don't
have anything that's that's just you
know built in right there to get it down
to the view and I can can return total
number of
projects instead of something but then
it doesn't give the list of the Json
file with all the project info and so
I've got this little dilemma now where
I've got two different things I need to
pass in but I only have one return
statement which can return one
thing and so what do I
do that's what we need to solve so I can
actually pass more than one thing in so
I can pass in uh two things that are
time but they have to be all wrapped
together in one
object and so the way that I can do it
is to return a new object that has two
things in it and you see how it's
helping me out
here I'm going to return something that
has
um this called it projects entry called
projects that is going to load up with
the something and then I've got total
numb project which is going to load up
with this variable to Total num projects
so I can return an object that have has
both but it's giving me an error and the
reason it's giving me an error is
what because what I said I was going to
pass back was a list of projects well as
it turns out it's not a list of projects
this if I hover over it will turn into a
list of projects but this is just going
to be an
INT and so I need to rather than passing
back an i inumerable ofp type project
I'm just going to pass back a generic I
action
result a generic
object that's going to return that
information okay so I action result it
still doesn't like this for some
reason projects is not null
here I cannot complic implicitly convert
this type to an i action result and what
it um what it want resp
is let's see this needs to be in
parenthesis first of
all and then as we're passing in this
information um there's a way to do it
that we say return because we're
returning this object we say
okay and what this does
is this okay is a 200 status in our
world of networking saying that this is
uh this object was returned okay so this
is a different way of returning
information that works with this ey
action result that will allow us to pass
in these two objects of dissimilar uh
types uh to
our whatever is calling our
API all right so we change this to an i
action result and we instead of just
using a generic return we say return
okay and then we pass in the object now
I want to be clear here that if we
wanted to we could go in and build a new
object I could save R uh some
object and set it equal to a new
object that had this information in
there and then instead of returning any
of this stuff I could just return some
object that's totally okay as well I'm
building a generic object here and I
could return that I could also if I
wanted to go into my data folder and
build something here so a new
class and this class could be called
um uh what was our what was our
component called project list so this is
the project list data that it needs I
can add that class and I could say well
this project list data is going to have
a list of type project that's going to
be the first thing that we'll refer to
as
projects and it's also going to have an
INT that keeps track of the total number
of projects I could save
this and then back to my water
controller I could instead of creating
just a generic object I could say look I
want to create a new
instance of a uh what did I call it pro
project
list
data and it's going to be equal to and
I'll just call it blw equal to a new
instance of a project list
data and the information that it has in
there
is to put that information in there and
then what I could return out of here
instead of this is a projects or sorry
blw which is my instance of the project
list data I've just shown you three
different ways you could pass this
information
in we could just do it directly in the
return function with an anonymous
function we could do it this way where
we go create a model and put the
information into the model and then
return the model now if I'm doing
something over and over and over again
that makes sense to go build a model if
I'm I'm constantly going to be returning
projects and total number of projects in
different actions all throughout my
program or even if I'm doing it twice
it's nice to have a built-in component
but the reason that probably my
preferred methodology would be the
second way we did it which was to go in
and um just do this Su object I don't
like doing stuff inside the return
statements you can I don't prefer it I
like this method because we're never
never going to use this object again so
it feels like it's probably Overkill to
go create a
model right but I do like the clarity of
having this set up here and then just
returning the object
there does that make sense and so uh
hopefully that makes sense what we just
did hopefully you understand that um
this is going to get the two pieces of
information that we need back down down
in the Json object and I don't know if
we let's see if we have time to do this
save that
file I don't think we're going to have
time we'll look at it in the next video
but that's going to uh build this into
the object and pass it back down when
the user makes the or when the react
makes the request and so uh however we
do it we're going to get these two
pieces of information and feed it back
down to react and consume it on the
other side Spencer out
all right we covered a number of things
in that last video uh pretty quickly and
so I'd even suggest going back and
watching it again make sure you
understand everything we did there we
could return a generic object here like
I did at first we could build a generic
still a generic object uh we didn't give
it a name or anything it's it's not a
defined type I couldn't reuse it
somewhere else in the program but at
least it's separate from the return
statement there and so this like I say
is my preferred way or we could build
that model and then use the model and
then instead of returning an i action
result we could take out the okay and
instead return whatever I had there
before project list data we could return
that type and and it would be okay um I
think as well but what the thing uh so
the I action result generic with using e
okay the big deal that this does for us
besides uh giving a 200 uh returning a
200 to know that everything was uh
passed down okay is this makes it
converted to Json which is the thing
we're interested in let's get this stuff
converted to Json so we can pass it down
from the server to the client and so
that's what I wanted to show you right
there at the end is if we go to the
wherever this is running let me stop it
from
running and then run it again
maybe all right so it is
running and if I go to one of these
addresses
now ah classic I did it
again Oops I did it
again as Britney would say okay let me
let me uh try running that again
you're want me to sing again huh I'm not
going to do it maybe if it was toxic
then I would probably do it okay let's
get into a
window drop this in nothing there
obviously we have to get to the right
call so we're going API water was the
name of our controller and then it was
all projects I
think of course now we have to pass
in this will be good practice page size
is
10 and Page
numb is
one all right why aren't we
working oh I just did
controller all right I was stressed for
a moment let's take out the
API and just have
water okay now this is what I wanted to
show you so we're getting the list of
projects just like we were before but
now it's got a comma after this square
bracket so if you look at the entry
we've got a square bracket here
representing all the
projects and then here we have this
second entry in Json saying total number
of projects is
25 and so now when uh react makes this
call it's going to get two things
instead of
one well now we need to switch on the
react side to receive it so that it
works on that side all right so how do
we do that I'm going to create a uh
const here to keep track of the total
items and then I can do a set total
items so we can do this
calculation and use State it's also
going to be a number and the default for
the number of items let's just put it at
zero okay so now we've got this
set up now once we do that um and
save okay then then what we want to do I
think that's saved see I'm all there we
go yeah it did I'm all nervous now about
saving so
now we need to read in that information
before we were only reading in the so
review doing what we did we' call this
fetch projects which would go out and
get this as a response it would go get
the Json out of the response and store
that in data and I'm setting projects
equal to the data well the problem is
the data now has more than one piece
we're getting two different things in if
we see what it's running here we have
data projects but we also have data
total num projects and so we need to
update react to receive those things so
we say data set projects equal to data
projects now this is critical I
spent an hour on this yesterday trying
to figure out my why my program wasn't
working the name that comes here is not
going to intellisense in because it
doesn't know what's happening from the
server and so don't worry about that it
needs to match this name now what we
called it on the net side was projects
with a capital P that's the naming
convention for C
so something like projects would be a
capital P it's a it's a list of objects
it's going to be a capital but when it
converts it to Json it makes it a lower
case and so that's what we see here is a
lower case P for projects and what react
has and and we're in typescript so this
is type case sensitive it has to match
whatever is coming in through the Json
and I made that classic mistake
yesterday cost me an hour of my life
because I did capital P projects because
that's what it was called on the net
side and look it's even Intellis sensing
in I thought it was right but no it
needs to be lowercase Pak now okay so
that's one piece of information we're
getting what else are we getting well
from the server we're also going to set
the total
items equal to data do whatever's in
this Json file total num projects I'm
even going to copy and paste to make
sure that I don't lose another hour of
my life total numb
projects so now I'm setting both of
those items and then if I want to I can
figure out the the total number of pages
by doing a calculation right there and I
don't have anything set up yet to hold
the total number of pages so again we
probably want to do a
const total
pages and then set total
pages so we can get that variable set
and it can be retained in the state as
we move from place to place here in a
maybe the next set of videos probably
the next set of videos okay so this is
going to be a number as well and the
default I'll just again leave it at zero
to the the total number of pages and
then here I can then set the total Pages
how many pages am I going to have what's
it going to be equal
to don't I just take the the total
number of pages so go get the the total
total
items and divide it by
what the page size now that's not going
to give me a nice even number depending
on how I divide it and so I do want to
make that uh if I get a half so let's
say the number comes out to be five and
a half pages how many do I really want I
want six right and so I can use the math
function the ceiling
to make
that go up from whatever it comes out to
be all right so I've got
this and I'm calculating the number of
pages and uh now that I have the number
of pages I can actually go build the
buttons but just looking at the clock I
think we'll need to finish that in the
next video so we'll go there and finish
up in the next video Spencer out
okay to recap we're we're sending up the
request to the server with the page size
and the page numb and then the server is
turning around grabbing those pieces of
information figuring out which data set
there is but then also passing back to
us the total number of projects so that
we can on the react side calculate how
many pages we need to make for our uh
buttons to be able to go back and forth
um from page to page and so this part
I'm going to do a little differently
than I typically do which is I do want
to have some buttons in
here and we could make some buttons that
I mean we can do uh something easy
enough as uh you know creating a button
that takes us to the next so uh well I
guess we'd have previous on this side
one button for previous one button for
uh
next and we'd have to set those to uh
you know if if we were to go look at
what's
the the value so we want to go
um in this case I I can't decide whether
to do these now I'm going to do these in
a
second so but but I want to create
buttons how many this is where my number
buttons are page one page two page three
page four page five how many do I want
to create well I know now because I've
calculated it here how many pages I'm
going to have and so I could run a
little for each Loop uh for each number
in set total Pages or sorry total Pages
let's go create a button and here's the
number it's going to be and everything
like that but we have learned that in
react react prefers to use this map
function instead of for each in many
cases and there's reasons uh for that
but I'm going to do something I don't
typically do which is I'm just going to
type code and then we're going to talk
about it afterward so here's a block of
code here and what I'm going to do is
spread an
array of the total number of pages that
we have and then I'm going to take
that and
map and again I'll talk more through
this in a minute I want to have an
underscore here and then the word
index and then after that I'm going to
let's see yeah we
don't we need that parency to be down
lower okay so then I say index and then
Lambda and this is not going to make any
sense at first but hopefully after we
explain it it'll make perfect
sense um and then inside of this I'm
going to say button and then I'm going
to set the key equal to index +
one and then I'm going to set the
onclick equal to a
function that takes in and nothing as uh
in uh you know as information being
passed in and then it's going to set the
page
num to index +
one and that's going to be the end of
our button and what is our button going
to say well it's going to say index +
one all right let's see if we can walk
through it so ultimately what we're
trying to get is to say uh you know page
one page two page three page four page
five right and so we're taking basically
this index acts like the i in a for Loop
in fact if we wanted to we could call it
I
so this is a name we're giving
it where's my
rename I could call it I if I wanted to
so this is like our I in the for Loop
and I'm saying we'll take whatever is in
I which we start counting at zero in
arrays and so take whatever is in I plus
one and that's going to be the name of
the button so it'll be one 2 3 4 and
then the key is just matching that right
and then I'm setting the page number
that I'm on to keep track of what page
number I'm on up
here I'm setting equal to that same
thing so all of these are are doing the
exact same
thing um so what I do is I spread an so
this array function is building an array
out of total pages and so it's going or
sorry the size of total pages so it's
going to build an array with five
elements because that's what total Pages
was and for each of these it's just
doing like a for loop it's going to map
out the first one that's going to be a
zero we we put the underscore here
because um we're not doing anything with
that it's we're ignoring the value in
that array and so we don't put anything
there but this is the one that that we
we're worrying about in this map
function and so we're going to map out
again starting at zero and then for each
one it'll just go in and build a button
with this information and if the user
clicks on this button then we're going
to set the page number to that button as
we make this
change all right does that make sense so
let's save this and see what it looks
like in the running app which I don't
have up right now so let's do a I'm
going to contrl C and then
mpm run Dev now I don't expect you to
just be able to do that out of memory I
had to look it up I had to remind myself
that's totally normal but now I'm
getting well I'm getting a previous and
next button but I'm not getting
those in between buttons which is
interesting to
me huh
always when I'm trying to hurry
huh let's see what did I do
wrong so all of this we should total
pages should be loaded up we got the map
ey we're creating buttons let's see what
it looks like in the running page so I'm
going to
F12 and then I want to look at the
actual code into the
divs the button attribute has not been
set yet which is
true where are my other
buttons
um this has been an exciting set of
videos huh well I know we can do so so
we we can say on this button on the
click which we were going to do this
anyway set it equal to and then some
code again a function that says go set
the page
num so previous what are we going to do
so set page num to whatever was already
in page
num
What minus one because we're going
previous
right
for um the next button we're going to
say
onclick equals ghost
set Arrow function set the page
num equal to whatever was in page num
what plus one right so that'll go to the
next page and we are updating page num
up
here it's in it's missing the dependency
for total items if total items changes
so maybe that's the error that it's not
liking we did it for the other two I
don't know the total
items changes outside of the use
effect but perhaps it just wants it in
there so let's save that and see what
this looks
like and now suddenly we have our
buttons let's
refresh okay so it must have been that
actually it didn't like us not having
that uh data in there but now we can go
one 2 three
next our next is taking us to where we
don't want to go and so that that
actually factors in what the last thing
I wanted to do here which is it's tough
to tell which one I'm on right so we
kind of want to make these look good as
well and so we can do that just by going
in and setting some of these to disabled
when they're dis when they should be
disabled like if we don't want them to
be able to click on next then we need to
put that in there so for the previous
button that means if we're on uh where
did my previous button go so if we're
on so I'll put it right here for a
previous button I'll say we want it
disabled when the page
num is and we use a triple equals to
make sure it's both the right type and
the right thing when we see a page numb
is one then we want this disabled
likewise on the um the next button we
want it
disabled when it's equal to uh what so
when page num is equal to the total
Pages then same thing we want it
disabled in that case man we are going
to have to go into one more video to
wrap this up we'll try and make it short
Spencer out
sorry I was trying to wrap up and
probably going a little too fast this is
where we left I was getting some errors
so if I go save this oh it got rid of
the errors so um we we've set the next
button to disabled
when page number is equal to the total
number of pages so if there's five pages
and we're at five we don't want him to
be able to click on uh next same thing
here when we're on page one then we so
if the page number is one we don't want
to be have them be able to click on it
right and then in order for us to see
which page we're on it's nice in um this
uh so as we're building the individual
page buttons to do something to to not
allow us to you know click on it to have
it look like it should and so what I'm
going to do is I'm going to do the same
thing um in in this button tag so inside
inside the button tag after the onclick
I'm going to
say uh this the disabled for this one is
when what page num is equal to whatever
index I'm
on+ one I like to do that in parenthesis
even though it doesn't care for me it
makes it easier so whatever index is
plus one no no underscore I don't know
how that got in
there space
so that way they can't click on the
button if it's the button as we're
building the buttons as it's building
buttons 1 through five if it's the
button we're on three then I don't want
them to be able to click on
that and so I'll save that and we're
going to do one other thing here in a
second just let's just see how this
looks currently so you can see now
actually that's
fine I was going to put some bootstrap
in there
to make it so it highlights you can make
it so it like this one's uh comes out in
blue and that these have a nice blue
outline but the one that's selected is
blue but I kind of like this look with
the disabled
um showing which page we're on that
looks good to me and so if we do a small
number so if we say five now it's going
to build five
pages and we can say that we can click
next we can move back and forth so we've
added pagination into our app and it's
working great but more importantly we've
learned oh just as I say it's working
great when we went to 10 suddenly we're
not
working all right I don't know why that
did that
10 that worked fine oh because we were
already on page I see what happened we
were on page five and then we went to 10
then we need to go back and and reset
that
and that's actually easy enough to fix
so if we go into when we on the change
here when we do our drop- down we can
just add in a second
um we can say oh sorry in the on change
though so when this changes we're going
to set the the obviously the page size
to whatever the new page size is but
then we're also going
to um let's see how can I make this
obvious so this is the first thing we're
doing doing and then the second thing
we're doing we'll make this
a semicolon the second thing we'll do is
we'll
set wait I've done that wrong let me do
it
right we want to have the brace
here and so this is the first thing
we're doing as part of that function and
then the second thing we're going to do
is
set the what we're going to set the page
numb if they've chosen a new size which
page num do we want to go to and
hopefully you're saying yes we want to
go back to one all right so I save that
still got an error did I do something
wrong I've got that brace that
brace we're missing our red brace okay
now we're good so now when we say now
when we try it save and we go back and
forth if I do the same thing so if I
make a really small size like five I go
to page five and then I go to 10 it'll
now work because we're resetting that
page number back to one and this is
another good example all of these are
just principles right I we're using them
applied to this idea of pagination in
the app but all of them are principles
that we could use for other things as we
go through and build our app and so it's
not just about pagination
that's one aspect of of the of this set
of videos the other aspect is just
things like how do we get information up
to the
server uh to change the request how do
we get information from the
server multiple pieces of information
back down to react right back down to
the
client and uh you know just more about
setting State more about using the
effect and how we have to
put in this dependency array those
things that we're watching for if they
change to go ahead and make a new
request and go pull the data um
dynamically creating buttons or
dynamically creating things is a very
normal thing and so anyway lots of
principles here that are going to be
important to us going forward and
hopefully you're enjoying it hopefully
this is interesting to you and we'll
just continue learning in the next
series Spencer out










