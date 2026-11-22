'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceModal from '@/components/ServiceModal';
import AccidentFreeCashModal from '@/components/travel/AccidentFreeCashModal';
import EventInsuranceWizard from '@/components/eventInsurance/EventInsuranceWizard';
import { getImagePath } from '@/utils/path';
import './page.css';

export default function PCEventInsurancePage() {
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [showCashModal, setShowCashModal] = useState(false);

  const openProductGuidePopup = () => {
    const width = 860;
    const height = 900;
    const screenObj = window.screen as Screen & { availLeft?: number; availTop?: number };
    const availLeft = screenObj.availLeft ?? 0;
    const availTop = screenObj.availTop ?? 0;
    const left = availLeft + Math.max(0, Math.round((window.screen.availWidth - width) / 2));
    const top = availTop + Math.max(0, Math.round((window.screen.availHeight - height) / 2));
    const features = `width=${width},height=${height},left=${left},top=${top},screenX=${left},screenY=${top},scrollbars=yes,resizable=yes`;
    window.open('/event-insurance/guide?popup=1', 'eventInsuranceGuide', features);
  };

  return (
    <div className="event-insurance-page-pc">
      <Header isMobile={false} onOpenAccidentFreeCashModal={() => setShowCashModal(true)} />

      <main
        className="event-insurance-pc-main"
        style={{ backgroundImage: `url(${getImagePath('/202309_main_bg02.png')})` }}
      >
        {/* 오른쪽 버튼 (페이지와 함께 스크롤, 국내여행 PC와 동일 패턴) */}
        <div className="container_box_w">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              openProductGuidePopup();
            }}
          >
            <div className="fixedRight_b01">
              <p className="fixedRight_txt01">
                행사보험
                <br />
                상품안내
              </p>
            </div>
          </a>

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setShowServiceModal(true);
            }}
          >
            <div className="fixedRight_b02">
              <p className="icon_menu">
                <span className="icon_menu01" />
              </p>
              <p className="fixedRight_txt02">
                서비스
                <br />
                전체보기
              </p>
            </div>
          </a>
        </div>

        <EventInsuranceWizard device="PC" />
      </main>

      <Footer isMobile={false} />

      <ServiceModal isOpen={showServiceModal} onClose={() => setShowServiceModal(false)} />
      <AccidentFreeCashModal isOpen={showCashModal} onClose={() => setShowCashModal(false)} />
    </div>
  );
}
