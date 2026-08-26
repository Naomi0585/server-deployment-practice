# server-deployment-practice

# Documenting the Process 

* Setting up REPO 
* Cloned and created a `dev` branch. 

# Node.js Setup

* `npm init -y` 
* `npm install dotenv express jest`
* `npm install -D nodemon supertest` 

After installing these I was able to configure the `package.json` with scripts to sart testing the server. 

# Express 

* Created `server.js` 
* Created `index.js` 
* `.env` was also created.

These helped me define server routes and the viriables for a local port. I also Confirmed that `.env` and `node_modules` were ignored by Git and were not committed to the REPO. 

# Testing !

* `__tests__` was created as a directory for Jest. 
* Used Jest to test the Express server. 
* Initially encountered an error because the test file was still referencing `reverse.js` from a previous exercise that I used as an example. 
* Replaced the outdated test with a test for the current Express server.
* Ran and checked that the tests were passing using `npm test`. After making sure these passed I continued to the deployment session. 
* For starters I ran `npm run dev`. 
* Used Nodemon so that the server could automatically restart when changes were made.
* Encountered an initial MODULE_NOT_FOUND error because Node could not locate `index.js`.
* Corrected the project structure and ensured `index.js` was located in the root directory.
* Confirmed that the Express application could run locally using port `3000`.

# Workflow and Notes 

* Used the dev branch for development rather than making changes directly to main.
* Checked the project with `git status` 
* Used the ACP method
* Configured GitHub Actions to automatically run the `Node.js` test suite when code is pushed.
* Conne ted the GitHub server REPO to Render. 
* Created a Render Web Service for the development environment.
* Deployment Configuration: Build Command: `npm install` Start Command: `npm start`