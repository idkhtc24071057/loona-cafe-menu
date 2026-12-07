import menus from '@/data/menus';

// GET /api/menus            → 전체 메뉴
// GET /api/menus?category=drink → 음료만
export async function GET(request) {
  const category = request.nextUrl.searchParams.get('category');

  const result = category
    ? menus.filter((menu) => menu.category === category)
    : menus;

  return Response.json(result);
}