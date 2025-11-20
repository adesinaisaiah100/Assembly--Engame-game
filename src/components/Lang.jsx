import React from "react";



export default function Lang(props){

    const styles = {
        backgroundColor : props.backgroundColor,
        color : props.color
    }
    return(
     
            <span
                style={styles}
                className={props.className}
            >{props.name}</span>
        
    )
}