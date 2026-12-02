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
