import { useState } from 'react'
import { db } from "../config/firebase"
import { addDoc, getDocs, collection } from 'firebase/firestore'


const AddMovie = ({ getMovies }) => {
    const [title, setTitle] = useState<string>('')
    const [releaseDate, setReleaseDate] = useState<number>(0)
    const [wonOscar, setWonOscar] = useState<boolean>(false)

    const moviesCollectionRef = collection(db, 'movies')


    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            console.log('inflow => ', title, releaseDate, wonOscar)
            await addDoc(moviesCollectionRef, { title, releaseDate, wonOscar })

            getMovies()
            setReleaseDate(0)
            setTitle('')
            setWonOscar(false)

        } catch (error) {
            console.error(error)
            throw new Error(error)

        }
    }
    return (
        <div className='py-6 px-4'>
            <form onSubmit={handleSubmit} className='flex flex-col gap-4 max-w-lg'>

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

export default AddMovie