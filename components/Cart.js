import CartItem from "@/components/CartItem";

const FREE_DELIVERY = 20000;

export default function Cart({cart, onChangeQty, onRemove, onClear}){

    const totalQty = cart.reduce((sum,item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const remain = FREE_DELIVERY - totalPrice;
    return(
        <aside className="cart">
            <h2>🛒장바구니({cart.length})</h2>
            {cart.length === 0 ? (
                <p className="empty">담은 메뉴가 없습니다.</p>
            ) : (
                <>
                    <ul>
                        {cart.map((item) => (
                            <CartItem
                                key={item.id}
                                item={item}
                                onChangeQty={onChangeQty}
                                onRemove={onRemove}
                            />
                        ))}
                    </ul>
                    <p className="cart-total">
                        합계 <b>{totalPrice.toLocaleString()}원</b>
                        <button className="clear" onClick={onClear}>전체 비우기</button>
                    </p>
                    <p className={remain <= 0 ? 'delivery free' : 'delivery'}>
                        {remain <= 0
                            ? '🎁 무료 배달'
                            : `${remain.toLocaleString()}원 더 담으면 무료 배달`}
                    </p>
                </>
            )}
        </aside>
    );
}