import React, { useState } from 'react'
import Questions from './Questions'

import { MoveNextQuestion, MovePrevQuestion, useFetchQestion } from '../hooks/FetchQuestion'
import { PushAnswer } from '../hooks/setResult'

/** redux store import */
import { useSelector, useDispatch } from 'react-redux'
import { Navigate } from 'react-router-dom'

export default function Quiz() {

    const [check, setChecked] = useState(undefined)

    const dispatch = useDispatch()

    const result = useSelector(state => state.result.result)
    const { queue = [], trace } = useSelector(state => state.questions)

    const [{ isLoading, serverError }] = useFetchQestion();

    /** wait until questions load */
    if (isLoading) return <h3 className="text-light">Loading Questions...</h3>
    if (serverError) return <h3 className="text-light">Server Error</h3>
    if (!queue.length) return <h3 className="text-light">No Questions Found</h3>

    /** Next button */
    function onNext(){

        if(trace < queue.length){

            dispatch(MoveNextQuestion())

            if(result.length <= trace){
                dispatch(PushAnswer(check))
            }
        }

        setChecked(undefined)
    }

    /** Prev button */
    function onPrev(){
        if(trace > 0){
            dispatch(MovePrevQuestion())
        }
    }

    function onChecked(i){
        setChecked(i)
    }

    /** finish exam */
    if(result.length >= queue.length){
        return <Navigate to="/result" replace={true} />
    }

    return (
        <div className='container'>

            <h1 className='title text-light'>Quiz Application</h1>

            <Questions onChecked={onChecked} />

            <div className='grid'>

                {trace > 0
                    ? <button className='btn prev' onClick={onPrev}>Prev</button>
                    : <div></div>
                }

                <button className='btn next' onClick={onNext}>
                    Next
                </button>

            </div>

        </div>
    )
}