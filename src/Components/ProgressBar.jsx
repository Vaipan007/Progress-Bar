import { useEffect, useState } from 'react'
import {Initial_value, Max_Size,Bar_Incr_Size, Bar_Incre_Speed} from '../Constants/Constants.js' 
import './style.css'
export const ProgressBar = () => {
    const [bar, setBar ] = useState(Initial_value);
    useEffect(() => {
        const intervalId = setInterval(() => {
            setBar((prevBar) => {
                if(prevBar >=  Max_Size) {
                    clearInterval(intervalId)
                    return prevBar;
                }
                return prevBar+Bar_Incr_Size;
            })
        },Bar_Incre_Speed);
        return () => {
            clearInterval(intervalId)
        }
    },[])
    return (
        <div className="container">
            <div style={{transform: `translateX(${bar-100}%)`}} className="progress_bar"></div>
        </div>
    )
}