import { useEffect, useState } from "react"
import faq from "../api/faq.json"
import { Faq } from "./UI/Faq"


export const Accordian = () => {
    const [data, setData] = useState([])
    const [activeid, setactiveid] = useState(false)

    useEffect(() => {
        setData(faq)
    }, [])

    const handlebutton=(id)=>{
        setactiveid((previd)=> (previd === id ? false : id))
        console.log(activeid)
    }

    return (
        <>
            <h1>Hello Accordian</h1>
            <ul className="section-accordion">
                {
                    data.map((curElem) => {
                        return (
                            <Faq key={curElem.id}
                            curData={curElem}
                            isActive={activeid === curElem.id}
                            toggle={()=>handlebutton(curElem.id)}/>
                        )
                    })
                }
            </ul>
        </>
    )
}