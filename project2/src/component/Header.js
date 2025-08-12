import './Header.css';



const Header = () => {

    const date = new Date();
    const options = {
        year: 'numeric',      // 연도 4자리
        month: '2-digit',     // 월 2자리 (예: 08)
        day: '2-digit',       // 일 2자리 (예: 12)
        weekday: 'long',      // 요일 전체 이름 (예: 화요일)
        hour: '2-digit',      // 시 2자리
        minute: '2-digit',    // 분 2자리
        second: '2-digit',    // 초 2자리
        hour12: false         // 24시간 형식
    };
    const formattedDate = date.toLocaleDateString('ko-KR', options);



    return (

        <div className="Header">

            <h3>오늘은 📅</h3>

            <h1>{formattedDate}</h1>

        </div>

    );

};



export default Header;