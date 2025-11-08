import { StrictMode } from 'react'
import TextType from './ScrollFloat.jsx';


function Titulo () { 
    return ( 
        <div className='titulo'> <TextType 
              text={["-Featured posts","-Welcome!"]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor={true}
              cursorCharacter="|"
            />
             </div>
         
    )
}



export default Titulo;
