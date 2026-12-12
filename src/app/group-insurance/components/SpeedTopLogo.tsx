'use client';

import { getImagePath } from '@/utils/path';

/** SpeedTop 헤더 바 맨 왼쪽 투어밸리 로고 */
export default function SpeedTopLogo() {
  return (
    <img
      className="brand_logo"
      src={getImagePath('/images/logo.png')}
      alt="투어밸리"
    />
  );
}
