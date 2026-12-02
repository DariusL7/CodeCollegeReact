import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router'
import useFetch from "./useFetch";

const EditBlog = () => {

	const navigate = useNavigate();
	const { id } = useParams()

	const [title, setTitle]   = useState('');
	const [body, setBody]     = useState('');
	const [author, setAuthor] = useState('yoshi');
	const [edit, setEdit]     = useState(false)

	const { data: blog, error, isPending } = useFetch('http://localhost:8000/blogs/' + id)	

	useEffect(() => {
		if(blog){
			setTitle(blog.title)
			setBody(blog.body)
			setAuthor(blog.author)
		}
	}, [blog])


	const handleSubmit = (e) => {
		e.preventDefault();

		setEdit(true);

		const blog = { title, body, author };

		fetch('http://localhost:8000/blogs/' + id, {
			method: 'PUT',
			headers: { "Content-Type": "application/json"},
			body: JSON.stringify(blog)
		}).then(() => {
			console.log("Blog updated");
			setEdit(false);
			navigate('/')
		})
	}

	return (
		<div className="edit">
			<h2>Edit blog</h2>
			{ isPending && <div>Loading...</div> }
			{ error && <div>{ error }</div> }
			{ blog && (
			<form onSubmit={handleSubmit}>
				<label>Blog title:</label>
				<input type="text" required value={ title } onChange={(e) => setTitle(e.target.value)}/>
				<label>Blog body:</label>
				<textarea required value={ body } onChange={(e) => setBody(e.target.value)}></textarea>
				<label>Blog author</label>
				<select value={ author } onChange={(e) => setAuthor(e.target.value)}> 
					<option value="mario">mario</option>
					<option value="yoshi">yoshi</option>
				</select>
				{ !edit && <button>Update Blog</button> }
				{ edit && <button>Updating blog...</button>}
			</form>
			)}
		</div>
	)
}

export default EditBlog; 