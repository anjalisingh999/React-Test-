import React,{useState,useEffect} from 'react'

const EcomApp=()=>{
    const[data,setData]=useState([])
    console.log(data)

    useEffect(()=>{
        setTimeout(()=>{
            let rawData=fetch('https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/products.json')
            rawData.then((data)=>{
                return data.json()
            }).then((fData)=>{
                setData(fData)
            })
        }, 1000)
    }, [])

    if(data.length==0){
        return<p>loading...</p>
    }
    return(
        <div>
            {
                data.map((ele)=>{
                    return <div>
                        <h1>{ele.name}</h1>
                        <img src={ele.image}alt=""height={"60px"}/>
                        <p>{ele.priceCents}</p>
                    </div>
                })
            }
        </div>
    )
}
export default EcomApp