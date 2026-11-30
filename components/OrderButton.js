'use client';

export default function OrderButton({ soldOut = false, onOrder}){
   0/* function handleClick(){
        alert(`${name} 주문이 접수되었습니다!`);
    }*/

    return(
        <button className="order-btn" onClick={onOrder} disabled={soldOut}>
            {soldOut ? '품절' : '담기'}
        </button>
    );
}