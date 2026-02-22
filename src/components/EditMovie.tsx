import { useState, useEffect } from 'react'
import { doc, updateDoc } from 'firebase/firestore'
import { db } from "../config/firebase"



const EditMovie = ({ setEditMode, movieData, getMovies }) => {
    const [title, setTitle] = useState<string>('')
    const [releaseDate, setReleaseDate] = useState<number>(0)
    const [wonOscar, setWonOscar] = useState<boolean>(false)
    const handleOnEdit = async (e) => {
        e.preventDefault()

        const movieDoc = doc(db, 'movies', movieData.id)
        await updateDoc(movieDoc, { title, releaseDate, wonOscar })


        getMovies()
        setEditMode(false)
    }

    useEffect(() => {
        if (!movieData) return;

        setTitle(movieData.title)
        setReleaseDate(movieData.releaseDate)
        setWonOscar(movieData.wonOscar)
    }, [movieData])


    return (
        <div className='py-6 px-4'>
            <form onSubmit={handleOnEdit} className='flex flex-col gap-4 max-w-lg'>

                <div className='flex flex-col gap-1 '>
                    <label htmlFor='title'>Title: </label>
                    <input value={title} onChange={(e) => setTitle(e.target.value)} id='title' type="text" name='title' className='border border-gray-400 h-8 p-1' />
                </div>
                <div className='flex flex-col gap-1 '>
                    <label htmlFor='releaseDate'>Year of Release: </label>
                    <input value={releaseDate} onChange={(e) => setReleaseDate(Number(e.target.value))} id='releaseDate' type="number" name='releaseDate' className='border border-gray-400 h-8 p-1' />
                </div>
                <div>
                    <label > <input checked={wonOscar} onChange={(e) => setWonOscar(e.target.checked)} type="checkbox" name='wonOscar' className=' ' /> Did this movie win a Oscar </label>

                </div>

                <div>
                    <button className='bg-blue-700 text-white font-bold  w-full text-center h-8'> Submit</button>

                </div>

            </form>

        </div>
    )
}

export default EditMovie