import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { useFetchQestion } from '../hooks/FetchQuestion'
import { updateResult } from '../hooks/setResult'

export default function Questions({ onChecked }) {

  const [checked, setChecked] = useState(undefined)

  const dispatch = useDispatch()

  const { trace, queue } = useSelector(state => state.questions)
  const result = useSelector(state => state.result.result)

  const [{ isLoading, serverError }] = useFetchQestion()

  const question = queue[trace]

  useEffect(() => {
    if (checked !== undefined) {
      dispatch(updateResult({ trace, checked }))
    }
  }, [checked, dispatch, trace])

  function onSelect(i) {
    setChecked(i)
    onChecked(i)
  }

  if (isLoading) return <h3 className="text-light">Loading Questions...</h3>

  if (serverError) return <h3 className="text-light">Server Error</h3>

  if (!question) return <h3 className="text-light">No Questions Found</h3>

  return (
    <div className="questions">
      <h2 className="text-light">{question.question}</h2>

      <ul key={question.id}>
        {question.options.map((q, i) => (
          <li key={i}>
            <input
              type="radio"
              name="options"
              id={`q${i}-option`}
              onChange={() => onSelect(i)}
              checked={checked === i}
            />

            <label className="text-primary" htmlFor={`q${i}-option`}>
              {q}
            </label>

            <div className={`check ${result[trace] === i ? 'checked' : ''}`}></div>
          </li>
        ))}
      </ul>
    </div>
  )
}