import menus from '@/data/menus';

// 실제 서비스라면 여기서 DB나 외부 API를 호출한다.
// 연습을 위해 "느린 서버"를 흉내 낸다.
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getMenus() {
  await delay(1500);          // 1.5초 걸리는 척
  return menus;
}

export async function getMenu(id) {
  await delay(1000);
  return menus.find((menu) => menu.id === Number(id));
}