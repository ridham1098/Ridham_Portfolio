import React, { useRef } from 'react'

function ForwardRef({inputRef,updateInput}) {



  return (
    <div>
        <hr />
        <h1>Forward Ref</h1>
        <input ref={inputRef} type="text" />
        <button onClick={updateInput} value={"ritesh"}>Update Input</button>

    </div>
  )
}

export default ForwardRef