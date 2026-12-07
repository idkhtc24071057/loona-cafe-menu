import Link from "next/link";

export default function header(){
    return (
        <header className="site-header">
            <Link href="/" className="logo">☕루나 카페</Link>
            <nav>
                <Link href="/">메뉴</Link>
                <Link href="/about">소개</Link>
            </nav>
        </header>    
    );
}