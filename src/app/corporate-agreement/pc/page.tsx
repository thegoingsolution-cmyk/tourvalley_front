'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import './page.css';

export default function CorporateAgreementPage() {
  const router = useRouter();

  const handleClose = () => {
    if (window.opener) {
      window.close();
    } else {
      router.push('/main');
    }
  };

  return (
    <div id="insLayer" className="agreement-layer">
      <header className="layer_header prow_01">
        <span className="layer_title">단체 및 포괄계약 업무 협정서</span>
        <a
          href="#"
          className="close"
          aria-label="닫기"
          onClick={(event) => {
            event.preventDefault();
            handleClose();
          }}
        >
          <img src="/icons/ico_btn_close_bl.png" alt="닫기" className="close-icon" />
        </a>
      </header>

      <main className="agreement-content prow_01">
        <section>
          <h2>제 1 조 (목적)</h2>
          <p>
            본 협정서는 &quot;계약자&quot;가 &quot;회사&quot;의 &quot;단체보험 포괄계약&quot;을
            가입함에 있어 필요한 사항을 협정함을 목적으로 한다.
          </p>
        </section>

        <section>
          <h2>제 2 조 (용어의 정의)</h2>
          <p>
            ① &quot;계약자&quot;는 단체보험 계약상의 모든 권리, 의무를 행사할 수 있는 다음 각
            호의 단체를 말한다.
          </p>
          <ol>
            <li>
              제1종 단체: 동일한 회사, 사업장, 관공서, 국영기업체, 조합 등 5인 이상의 근로자를
              고용하고 있는 단체. 다만, 사업장, 직제, 직종 등으로 구분되어 있는 경우의 단체소속
              여부는 관련법규 등에서 정하는 바에 따름.
            </li>
            <li>
              제2종 단체: 비영리법인단체 또는 변호사회, 의사회 등 동업자단체로서 5인 이상의
              구성원이 있는 단체.
            </li>
            <li>
              제3종 단체: 그밖에 단체의 구성원을 확정시킬 수 있고 계약의 일괄적인 관리가 가능한
              단체로서 5인 이상의 구성원이 있는 단체.
            </li>
          </ol>
          <p>
            ② &quot;피보험자&quot;는 제1항의 &quot;계약자&quot;를 대표로 하여 구성된 단체의
            규약에 따라 &quot;계약&quot;의 &quot;피보험자&quot;로 가입된 단체의 회원 또는
            구성원을 말한다.
          </p>
        </section>

        <section>
          <h2>제 3 조 (단체의 규약)</h2>
          <p>
            ① &quot;계약자&quot;는 &quot;계약&quot;의 가입을 위해 다음 각 호를 포함하는 조항을
            단체의 규약에 반영해야 한다.
          </p>
          <ol>
            <li>
              &quot;계약자&quot;는 보험계약자를 &quot;계약자&quot;로, 피보험자 및 보험수익자를
              회원으로 하는 단체(취급) 여행보험계약을 체결할 수 있다. 단, 보험금의 종류가
              사망보험금인 경우에는 그 보험수익자를 피보험자의 법정상속인으로 한다.
            </li>
            <li>
              회원은 보험계약에 따른 담보항목 및 내용을 &quot;계약자&quot;가 제공하는 범주 내에서
              자유롭게 선택할 수 있으며 보험료의 일부 또는 전부를 직접 보험회사에 납부할 수 있다.
            </li>
            <li>
              회원이 보험회사에 보험료를 직접 납부한 경우, 회원은 계약자의 권리를 행사할 수 있다.
            </li>
            <li>보험계약에 관한 세부내용은 보험사가 제공하는 보험약관에 따른다.</li>
          </ol>
          <p>
            ② &quot;회사&quot;는 &quot;계약자&quot;를 통해 단체의 규약이 ①항을 충족하고 있는지
            확인해야 하며, &quot;계약자&quot;는 이에 협조해야 한다.
          </p>
        </section>

        <section>
          <h2>제 4 조 (보험증권의 발급)</h2>
          <p>
            &quot;계약자&quot;가 제3조(단체의 규약)에 따라 &quot;회사&quot;의
            &quot;계약&quot;을 가입하는 경우, &quot;회사&quot;는 &quot;계약자&quot;에게만
            보험증권을 교부하고 보험약관의 주요 내용을 설명할 수 있다. 다만, &quot;계약자&quot;의
            요청이 있을 경우, &quot;회사&quot;는 별도로 개별 &quot;피보험자&quot;에게
            가입확인서를 발급할 수 있다. 또한 정부나 관련단체 및 기관의 요청으로
            &quot;회사&quot;의 상품내용이 변경될 경우 변경 내용을 &quot;계약자&quot;에게 통보하고
            변경된 증권과 약관 등을 전달한다.
          </p>
        </section>

        <section>
          <h2>제 5 조 (피보험자 동의 및 통지)</h2>
          <p>
            &quot;계약자&quot;가 제3조(단체의 규약)에 따라 &quot;회사&quot;의
            &quot;계약&quot;을 가입하는 경우, &quot;계약자&quot; 또는 &quot;계약자&quot;의
            대리인은 &quot;피보험자&quot;의 서면에 의한 동의 없이 &quot;피보험자&quot;의
            청약사항을 인터넷, 팩스, 기타 통신의 수단 및 서면으로 &quot;회사&quot;에 통지할 수
            있다. 다만, 보험수익자를 &quot;계약자&quot; 등 피보험자의 이해에 반하는 자로 지정하는
            경우에는 해당 내용이 규약에 반영되어야 하며, 반영되지 않은 경우에는 별도로 피보험자의
            동의를 받아야 한다.
          </p>
        </section>

        <section>
          <h2>제 6 조 (보험기간)</h2>
          <p>
            &quot;계약&quot;의 보험기간은 &quot;계약&quot; 가입일로부터 1년으로 한다. 단,
            &quot;계약&quot;의 기간 중에 새로 증가된 피보험자의 보험기간은 &quot;계약자&quot;가
            요청하는 기간으로 한다.
          </p>
        </section>

        <section>
          <h2>제 7 조 (협정의 기간)</h2>
          <p>
            본 협정의 기간은 협정 체결일로부터 1년으로 한다. 단, 일방 당사자가 협정 종료일 30일
            이전에 협정 종료의 의사를 서면으로 통보하지 않을 경우 협정의 기간은 1년 단위로 자동
            갱신된다.
          </p>
        </section>

        <section>
          <h2>제 8 조 (협정의 변경)</h2>
          <p>
            &quot;계약자&quot;와 &quot;회사&quot;는 상호 합의하에 본 협정의 내용을 변경할 수
            있다.
          </p>
        </section>

        <section>
          <h2>제 9 조 (준용규정)</h2>
          <p>
            본 협정에서 정하지 않은 사항은 국내 및 해외여행보험 보통약관 및 특별약관을 따른다.
          </p>
        </section>
      </main>
    </div>
  );
}
