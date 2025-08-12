import './App.css';
import Viewer from './component/Viewer';
import Controller from './component/Controller';
import { useEffect, useState } from 'react';
import Even from './component/Even';

const App = () => {

  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  const clickOnHandle = (value) =>{
    setCount(count+value);
}

  const clickOnHandle1 = (value) =>{
    setCount(count*value);
}

  const clickOnHandle2 = (value) =>{
    setCount(count/value);

}

  const handleSetText = (e) =>{
    setText(e.target.value);
  }

useEffect(() =>{
  console.log("컴포넌트 업데이트");  
},[]);

// 의존성 배열을 명시하지 않으면 html 페이지에 어떤 변수값이 바뀌어도
// useEffect() 실행
// 의존성 배열을 [] 공백으로 명시하면 최초 마운트시 1회 실행





  return (

    
    <div className="App">
      <section> 
        <input value={text} onChange={handleSetText}/>
      </section>
      <section>
        <Viewer count={count}/>
        {count % 2===0 && <Even/>}
      </section>
      <section>
        <Controller clickOnHandle={clickOnHandle} clickOnHandle1={clickOnHandle1} clickOnHandle2={clickOnHandle2}/>
      </section>
    </div>
  );
}


export default App;