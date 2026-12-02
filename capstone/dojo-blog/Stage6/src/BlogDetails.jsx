import { useParams, useNavigate, Link } from "react-router"
import { useState } from 'react' 
import useFetch from "./useFetch";

const BlogDetails = () => {

	const navigate = useNavigate()
	const [popup, setPopup] = useState(false);

	const { id } = useParams()
	const { data: blog, error, isPending } = useFetch('http://localhost:8000/blogs/' + id)

	const handleClick = () => {
		fetch('http://localhost:8000/blogs/' + blog.id, {
			method: 'DELETE'
		}).then(() => {
			navigate('/')
		})
	}

	return (
		<div className="blog-details">
			{ isPending && <div>Loading...</div> }
			{ error && <div>{ error }</div> }
			{ blog && (
				<article>
					<h2>{ blog.title }</h2>
					<p>Written by { blog.author }</p>
					<div>{ blog.body }</div>
					<div className="action-btns">
					<Link to={`/blogs/${blog.id}/edit`}>Edit</Link>
					<button onClick={() => setPopup(true)}>Delete</button>
					</div>
					{popup && (
						<div className="modal-overlay" onClick={() => setPopup(false)}>
							<div className="modal-content" onClick={(e) => e.stopPropagation()}>
								<h2>Confirm Delete</h2>
								<p>Are you sure you want to delete this blog?</p>
								<div className="modal-actions">
								<button className="btn-no" onClick={() => setPopup(false)}>No</button>
								<button className="btn-yes" onClick={() => handleClick()}>Yes</button>
							</div>
							</div>
						</div>
						)}
				</article>
				)}
		</div>
	)

}

export default BlogDetails;