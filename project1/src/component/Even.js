import { useEffect } from "react";

const Even = () => {
    useEffect(() => {
        return () => {
            console.log("Even 컴포넌트 언마운트");
        };
    },[]);
    return (
        <div>현재 카운트는 짝수</div>
    );
};

//함수 useEffect에 의존성 배열로 빈 배열을 전달하고, 
// 콜백 함수가 함수를 반환하면 이 함수는 컴포넌트의 언마운트 시점에 실행된다.

export default Even;