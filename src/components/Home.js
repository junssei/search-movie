import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';

function Home() {
    const [error, setError] = useState('');
    const [title, setTitle] = useState('');
    const [movie, setMovie] = useState(null);

    const fetchMovie = async () => {
        const API_KEY = '38259b5'; // api key
        const url = `http://www.omdbapi.com/?t=${title}&apikey=${API_KEY}`

        try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Movie not found');
        const data = await response.json();
        console.log(data);
        setMovie(data);
        setError('');
        } catch (err) {
        setMovie(null);
        setError(err.message);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // fetchWeather();
        fetchMovie();
    };

    return(
    <div style={{ maxWidth: '500px', margin: '50px auto', fontFamily: 'Arial' }}>
        <h1> Welcome to the MovieBrowse! </h1>
        <h2> You can search any movie. Enjoy! </h2>
        <form onSubmit={handleSubmit}>
            <div> 
            <label> Search Movie </label>
            <br />
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    border: '1px solid black',
                    position: 'relative',
                    marginTop: '10px',
                    padding: '10px',
                }}
            >
                <input 
                type='text'
                placeholder='Movie Title'
                value={ title }
                onChange={(e) => setTitle(e.target.value)}
                style={{ fontSize: '16px', height: '100%', position: 'relative', border: 'none', outline: 'none', width: '100%', }}
                />
            </div>
            <p> {title} </p>
            </div>
            <br />
            <button
            type="submit"
            style={{
                width: '100%',
                marginTop: '15px',
                padding: '10px 20px',
                backgroundColor: '#007BFF',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
            }}
            >
            Get Movie
            </button>
        </form>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        {movie && (
            <div
            style={{
                marginTop: '30px',
                padding: '20px',
                background: '#f1f1f1',
                borderRadius: '8px',
            }}
            >
            <h3>
                {movie.Title}, {movie.Year}
            </h3>
            <Link to={`/profile/${movie.imdbID}`}> View </Link>
            </div>
        )}
        
    </div>
    )
}

export default Home;
