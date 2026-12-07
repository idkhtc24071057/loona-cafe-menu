export const metadata = {
  title: '카페 소개',                  
};

export default function About() {
  return (
    <main>
      <h1>🏠 카페 소개</h1>
      <p>루나 카페는 직접 로스팅한 원두로 커피를 내리는 동네 카페입니다.</p>

      <h2>영업 시간</h2>
      <ul>
        <li>평일 08:00 ~ 21:00</li>
        <li>주말 10:00 ~ 22:00</li>
      </ul>

      <h2>오시는 길</h2>
      <p>서울시 노원구 · 지하철 7호선 중계역 3번 출구에서 도보 5분</p>
    </main>
  );
}