Feature 1: Edit blog post

In App.jsx a new Route is added and imported "EditBlog".
In BlogDetails.jsx a new div with a class name of "action-btns" is added. Within this div is the new Edit "Link" which when clicked directs the user to the edit endpoint along with the blog id.
In EditBlog.jsx the code is almost identical to Create.jsx except for a few differences:
  * A new useState is introduced "edit, setEdit". 
  * useEffect is used to set the initial data from useFetch.
  * within the handleSubmit function fetch is updated to PUT.
  * useParams is used to get the id from the selected blog post and is assigned to "id".

Feature 2: Confirm delete

In BlogDetails.jsx I added a modal popup so when a user clicks on the delete button setPopup is then set to true.
With setPopup equal to true react will then display the popup asking the user to confirm the delete action. If no is selected or the user clicks outside of the popup the popup is closed by setting setPopup to false.
If the user selects yes then the handleClick function then operates as it did before the confirmation.

Feature 3: Filter by Author

In Home.jsx a new useState is added "selectedAuthor, setSelectedAuthor", used to indicate the selected author plus all.
Next we get the unique authors from the blog list using blogs.map.
I then added a conditional display so if that it only displays if blogs is set. This will then display a select box containing all the authors from the authors array plus an additional "All Authors" option.
once a selection is made "setSelectedAuthor" is then set which then filters the "filteredBlogs" object which is then returned to the "BlogList" component.

In order to connect to the json database within this project use a terminal within the project directory to run the following: npx json-server data/db.json --port 8000
