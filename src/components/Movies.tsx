import { useState, useEffect } from "react"
import { db } from "../config/firebase"
import { getDocs, collection, deleteDoc, doc } from 'firebase/firestore'
import AddMovie from "./AddMovie"
import EditMovie from "./EditMovie"

interface Movie {
    id: string,
    title: string,
    releaseDate: number,
    wonOscar: boolean,
}
interface Movies {
    movies: Movie[]
}


const Movies = () => {
    const [movies, setMovies] = useState<Movies>([])
    const [loading, setLoading] = useState(false)
    const [loadDelete, setLoadDelete] = useState(false)
    const moviesCollectionRef = collection(db, 'movies')
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [editMode, setEditMode] = useState<boolean>(false)
    const [editData, setEditData] = useState<Movie>([])
    const [idToEdit, setIdToEdit] = useState('')
    const getMovies = async () => {
        try {
            //read data from firestore
            setLoading(true)
            const data = await getDocs(moviesCollectionRef)
            //set data 
            const filteredData = data.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
            setMovies(filteredData)
            setLoading(false)

        } catch (err) {
            setLoading(false)
            console.log(err)
            throw new Error(err)
        }

    }

    const handleDelete = async (id) => {
        if (deletingId !== null) return;
        try {


            setLoadDelete(true)
            setDeletingId(id);

            const movieDoc = doc(db, 'movies', id)
            await deleteDoc(movieDoc)
            getMovies()
            setLoadDelete(false)
        } catch (error) {
            setLoadDelete(false)
            console.error(error)
            throw new Error('New Error Found:', error)
        } finally {
            setDeletingId(null);
        }
    }

    const handleEdit = (id) => {
        const newMovie = movies.find((movie) => movie.id === id)

        if (!newMovie) return;
        setEditMode(true)

        setEditData(newMovie)
    }
    useEffect(() => {

        getMovies();
    }, [])


    return (
        <div>
            {editMode ? <EditMovie setEditMode={setEditMode} movieData={editData} getMovies={getMovies} /> : <AddMovie getMovies={getMovies} />}



            {loading ? <button type="button" className="bg-indigo-500 ..." disabled>
                <svg className="mr-3 size-5 animate-spin ..." viewBox="0 0 24 24">

                </svg>
                Processing…
            </button> :

                movies.map((movie, index) => {
                    return (
                        <div key={movie.id + index} className="mb-6">
                            <p className={`text-2xl font-extrabold ${movie.wonOscar ? 'text-green-700' : 'text-red-600'}`}>{movie.title}</p>
                            <p>Year of release: {movie.releaseDate}</p>
                            <p>{movie.wonOscar ? 'Won an Oscar' : 'Didnt win an oscar'}</p>
                            <p className="flex gap-6">
                                <button disabled={deletingId === movie.id} onClick={() => handleDelete(movie.id)} type="button" className="bg-red-700 text-white h-8 px-8">{deletingId === movie.id ? "Deleting..." : "Delete"}</button>
                                <button onClick={() => handleEdit(movie.id)} className="bg-green-700 text-white h-8 px-8">Edit</button>
                            </p>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Movies