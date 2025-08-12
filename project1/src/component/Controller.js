const Controller = ({clickOnHandle, clickOnHandle1,clickOnHandle2}) =>{

    return(
        <div>
            <button type="button" onClick={()=>clickOnHandle(-1)}>-1</button>
            <button type="button" onClick={()=>clickOnHandle(-10)}>-10</button>
            <button type="button" onClick={()=>clickOnHandle(-100)}>-100</button>
            <button type="button" onClick={()=>clickOnHandle(100)}>100</button>
            <button type="button" onClick={()=>clickOnHandle(10)}>10</button>
            <button type="button" onClick={()=>clickOnHandle(1)}>1</button>
            <button type="button" onClick={()=>clickOnHandle1(2)}>X2</button>
            <button type="bytton" onClick={()=>clickOnHandle2(2)}>/2</button>
        </div>
    )
}

export default Controller;