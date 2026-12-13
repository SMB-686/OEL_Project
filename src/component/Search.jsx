import React from "react";

function Search(props){
    return(
    <div>
        <input 
        type="text" 
        placeholder="Type anyting you want to search" 
        value={props.search}
        onChange={(e)=>props.setSearch(e.target.value)}
    />
        <button onClick={props.selectcat}>
            Search
        </button>
    </div>
    );
    }
export default Search;