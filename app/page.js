import Section from "@/components/Section.js";
import MenuCard from "@/components/MenuCard.js";
import menus from "@/data/menus";
import categories from "@/data/categories";
import StampCard from "@/components/StampCard";
import MenuBoard from "@/components/MenuBoard";
import MenuBoardNoSSR from '@/components/MenuBoardNoSSR'
import { getMenus } from "@/lib/menus";


export default async function Home() {
  
  const menus = await getMenus();
  const available = menus.filter((menu) => !menu.soldOut);
  const newMenus = menus.filter((menu) => menu.isNew);

  return (
    <main>
      <h1>오늘의 메뉴</h1>
      <p>전체 {menus.length}개 · 주문가능 {available.length}개</p>
      <StampCard/>
      <MenuBoardNoSSR menus={menus}/>
    </main>
  );
}
