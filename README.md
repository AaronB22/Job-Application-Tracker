#  Summary
Summary caculated and dispalyes the different categories of job applications

# Listings

Listing shows each listing as a card. Each card shows the job application status via badge, the role, the compnay, when the user applied, and the source of the job finidng.

# How To Run 

After downloading app, run "npm i" or "npm install" to get all dependancies

After, run "npm run build". Alternatively, for a slower experince, "npm run dev"

# Routes

 "/" - list of all applications with the summary and filters
 "/applications/:id" - detail page for one application. It reads the id from the URL and fetches its own data, so it works from a pasted link or a reload. An id that doesn't exist redirects to the not found page.
 anything else - shows the not found page

The header and nav are in Layout.jsx, so every page renders inside it without importing the header.

# Filters

The status filter and search box are saved in the URL query, for example "/?status=interview&q=developer". Reloading or sharing the link shows the same filtered list. Clicking a status adds a history entry so Back undoes it, typing in the search box does not.

# useFetch Hook

"src/hooks/useFetch.js" fetches "public/applications.json" and tracks loading and error state. The list page and the detail page both use it.
