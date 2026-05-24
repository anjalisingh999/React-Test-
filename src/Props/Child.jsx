import React  from 'react'


const Child = ({a}) => {
    a(5)
  return (
    <div>
      <h1>{a}</h1>
    </div>
  )
}

export default Child
