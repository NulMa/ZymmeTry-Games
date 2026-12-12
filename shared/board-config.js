// 온라인 순위표 서버 설정. Supabase 프로젝트 주소와 공개(publishable) 키.
// 공개 키는 원래 웹페이지에 공개되는 키다 (권한은 docs/서버_순위표.sql 의 정책으로 막는다: 조회·등록만 가능).
// secret / service_role 키는 절대 넣지 않는다.
export const BOARD = {
  url: 'https://oosylzkukdqbbhuzpwlj.supabase.co',
  key: 'sb_publishable_OqoA4M10XUX81_kG5zIGEw_lzHYXHZf',
};
