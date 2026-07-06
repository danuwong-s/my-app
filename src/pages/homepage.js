import React,{useState} from "react";

export default()=>{
    const [input, setInput]=useState()
    const onChangeInput =(value)=>{
        
        setInput(value.target.value)
    }
    const onClickBunttonOK =()=>{
        if(input!==undefined && input.trim()){
            alert("hiseulgi "+input)  
        }
        
    }
    console.log(!input)
    return(
        <div>
            hello irene
            <div>{input}</div>
            <input onChange={onChangeInput} />
           
            {input?<><button style={{backgroundColor:'#CCCCFF'}} onClick={onClickBunttonOK}>ok</button> </>:null}<br/>
            <a href={"https://www.twitch.tv/isjanx"}>GGNEXT</a>
            {input?<img src={require('./nongeye.jpg')} />:null}
        </div>
    );
}