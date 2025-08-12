import { useState } from "react";

import ItemInput from "./ItemInput";

import ItemList from "./ItemList";

import ItemTotal from "./ItemTotal";



const ItemMain = () => {

    const itemDataArray = [

        {

            name: "CPU",

            price: 350000,

            quantity: 1,

        },

        {

            name: "메인보드",

            price: 120000,

            quantity: 1,

        },

        {

            name: "메모리",

            price: 83000,

            quantity: 2,

        },

    ];



    const [items, setItems] = useState(itemDataArray);



    /* 새로운 상품 등록 이벤트 처리 함수*/

    const [form, setForm] = useState({

        name: "",

        price: 0,

        quantity: 0,

    });



    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm(

            { ...form,

            [name]: value

            }

        );

    };



    const onCreate = () => {

        setItems([...items, form]);

        alert("새로운 상품이 등록되었습니다~");

    };



    return (

        <>

            <ItemInput form={form} handleChange={handleChange} onCreate={onCreate} />

            <hr />



            <ItemList items={items} />

            <ItemTotal items={items} />

        </>

    );

};



export default ItemMain;