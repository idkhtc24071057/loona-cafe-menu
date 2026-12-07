import { Suspense } from "react";
import Link from "next/link";
import {notFound} from "next/navigation";
import menus from "@/data/menus";

export default function MenuDetailPage({params}){
    return (
        <main>
            <Link href="/" className="back">←메뉴판으로</Link>
            <Suspense fallback={<p className="loading">☕불러오는 중...</p>}>
                <MenuDetail params={params}/>
            </Suspense>
        </main>
    );
}

async function MenuDetail({params}){
    const {id} = await params;
    const menu = menus.find((m)=> m.id === Number(id));

    if (!menu) notFound();

    return (
        <article className="detail">
            <div className="detail-emoji">{menu.emoji}</div>
            <h1>
                {menu.name}
                {menu.isNew && <span className="badge">NEW</span>}
            </h1>
            <p className="desc">{menu.desc}</p>
            {menu.soldOut ? (
                <p className="solout-label">품절</p>
            ) : (<p className="price">{menu.price.toLocaleString()}원</p>)}
        </article>
    );
}