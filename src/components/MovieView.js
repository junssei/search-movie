import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useParams } from 'react-router-dom';

function Movie(){
    const { id } = useParams();
    const [error, setError] = useState('');
    const [movie, setMovie] = useState('');

    useEffect(() => {
        async function getMovie() {
            try { 
                const API_KEY = '38259b5'; // api key
                const url = `http://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`;
                const response = await fetch(url);
                const data = await response.json();
                console.log(data);
                setMovie(data);
                setError('');
            } catch(err) {
                setMovie(null);
                setError(err.message);
            }
        }
        getMovie();
    }, [id]);
    
    return (
        <div>
            {error && <p style={{ color: 'red' }}>{error}</p>}

            <h1> Movie ID: { id } </h1>
            <h2> { movie.Title } - { movie.Year } | {movie.Rated} | {movie.imdbRating} ✨ </h2>
            <h3> Writer: {movie.Writer} </h3>
            <p> Movie Duration: {movie.Runtime} </p>
            <p> Actors: {movie.Actors} </p>
            <p> Awards: {movie.Awards} </p>
            <p> Country: {movie.Country} </p>
        </div>
    );
}

export default Movie;