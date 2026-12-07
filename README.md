#  Summary
Summary caculated and dispalyes the different categories of job applications

# Listings

Listing shows each listing as a card. Each card shows the job application status via badge, the role, the compnay, when the user applied, and the source of the job finidng.

# How To Run 

After downloading app, run "npm i" or "npm install" to get all dependancies

After, run "npm run dev" and open the URL it prints (usually http://localhost:5173)

# Routes

 "/" - list of all applications with the summary and filters
 "/applications/new" - form for adding an application
 "/applications/:id" - detail page for one application, with Edit and Delete buttons. It reads the id from the URL, so it works from a pasted link or a reload. An id that doesn't exist redirects to the not found page.
 "/applications/:id/edit" - the same form as "new", filled in with the existing application
 anything else - shows the not found page

The header and nav are in Layout.jsx, so every page renders inside it without importing the header.

# Filters

The status filter and search box are saved in the URL query, for example "/?status=interview&q=developer". Reloading or sharing the link shows the same filtered list. Clicking a status adds a history entry so Back undoes it, typing in the search box does not.

# useFetch Hook

"src/hooks/useFetch.js" fetches "public/applications.json" and tracks loading and error state. The shared store uses it to load the starting data.

# Shared Store

"src/context/ApplicationsContext.jsx" holds the applications once for the whole app. "ApplicationsProvider" wraps the routes in main.jsx, and pages read the list with the "useApplications()" hook instead of fetching their own copy, so a change on one page shows up on every other.

Changes go through a reducer as named actions: "loaded", "added", "updated" and "deleted". An unknown action type throws an error so a typo doesn't fail silently.

# Add & Edit Form

"src/pages/ApplicationForm.jsx" is one form used for both adding and editing. Adding starts blank, editing starts filled in with the existing application. Every input is controlled.

Validation:
 - Company, role and applied date are required
 - The applied date can't be in the future
 - The posting URL, if filled in, has to be a full http or https URL

Errors are calculated from the current values instead of stored in state. A field's error only shows after you leave that field or press submit, and the form won't save while there are errors.

# Delete

The detail page has a Delete button. It asks for confirmation, removes the application and goes back to the list.

# Saving

The list is saved to localStorage after every change and loaded from there when the app starts, so changes survive a reload. On the first visit, when nothing is saved, it uses the starting data from "public/applications.json". If the saved data can't be read, the app ignores it and starts over with the starting data. To reset, delete the "job-tracker-applications" key in localStorage.
