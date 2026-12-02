import BlogList from './BlogList';
import useFetch from './useFetch';
import { useState } from 'react';

const Home = () => {
	const { data: blogs, isPending, error} = useFetch('http://localhost:8000/blogs')

	const [selectedAuthor, setSelectedAuthor] = useState('all')

	// Get unique authors from blogs
    const authors = blogs
        ? [...new Set(blogs.map(blog => blog.author))]
        : [];


    //Filter blogs based on selected author or all
    let filteredBlogs = [];
    if(blogs){
    	if(selectedAuthor === 'all'){
    		filteredBlogs = blogs;
    	} 
    	else{
    		filteredBlogs = blogs.filter(blog => blog.author === selectedAuthor);
    	}
    }	

	return(
		<div className="home">
			{ error && <div>{ error }</div>}
			{ isPending && <div>Loading...</div> }
			{ blogs && <select value={selectedAuthor}
                            onChange={(e) => setSelectedAuthor(e.target.value)}>
                            	<option value="all">All Authors</option>
                            	{authors.map(author => (
                            		<option key={author} value={author}>
                                    {author}
                                </option>
                            		))}
                            </select>}
			{ blogs && <BlogList blogs={filteredBlogs} title={ selectedAuthor === 'all' ? "All Blogs" : `Blogs by ${selectedAuthor}`}/> }
		</div>
	);
}

export default Home;