import React from 'react'

const Jobs = ({result}) => {
  return (
    <>
    <div>
    <h1 className='mb-2 text-lg font-bold'>{result.length} Jobs</h1>
    </div>

    <section className='mb-1 card-container'>
    {result}
    </section>
    
    </>
  )
}

export default Jobs