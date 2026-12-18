import KakaoButton from "@/components/KakaoButton";
import QuoteForm from "@/components/QuoteForm";
import WorksRail from "@/components/WorksRail";
import Process from "@/components/Process";
import { HeroMedia, Logo, ServicesMedia } from "@/components/Art";
import { MAIL, faqs, services } from "@/lib/site";

export default function Home() {
  return (
    <>
      <header>
        <div className="wrap">
          <a className="logo" href="#top" aria-label="그리다 처음으로">
            <Logo />
            그리다
          </a>
          <nav aria-label="주요 메뉴">
            <a href="#services">서비스</a>
            <a href="#works">작업물</a>
            <a href="#process">제작 과정</a>
            <a href="#faq">자주 묻는 질문</a>
          </nav>
          <a className="btn arrow" href="#quote">
            무료 견적 받기{" "}
          </a>
        </div>
      </header>

      <main id="top">
        {/* 첫 화면 */}
        <section className="hero center" aria-labelledby="h1">
          <div className="wrap">
            <p className="eyebrow">홈페이지 제작</p>
            <h1 id="h1">우리 회사를 가장 잘 보여주는 홈페이지</h1>
            <p className="lead">기획부터 디자인, 개발, 오픈 뒤 관리까지. 그리다가 처음부터 끝까지 함께 그립니다.</p>
            <div className="ctas">
              <a className="btn arrow" href="#quote">
                무료 견적 받기{" "}
              </a>
              <KakaoButton label="카카오톡 상담" />
            </div>
          </div>
          <div className="wrap">
            <div className="media">
              <HeroMedia />
            </div>
          </div>
        </section>

        {/* 섹션 바로가기 */}
        <div className="subnav">
          <div className="wrap">
            <b>그리다 살펴보기</b>
            <a href="#services">서비스</a>
            <a href="#works">작업물</a>
            <a href="#process">제작 과정</a>
            <a href="#faq">자주 묻는 질문</a>
            <a href="#quote">무료 견적</a>
          </div>
        </div>

        {/* 서비스 */}
        <section className="band" id="services" aria-labelledby="h-svc">
          <div className="wrap">
            <h2 id="h-svc">필요한 모든 것을 한곳에서</h2>
            <p className="lead">처음 만드는 홈페이지부터 오래된 사이트의 새 단장, 오픈 뒤의 관리까지 그리다에 맡기세요.</p>
            <div className="split">
              <div className="feats">
                {services.map((s) => (
                  <article key={s.title}>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </article>
                ))}
              </div>
              <div className="pic">
                <ServicesMedia />
              </div>
            </div>
          </div>
        </section>

        {/* 작업물 */}
        <section className="band soft" id="works" aria-labelledby="h-works">
          <div className="wrap">
            <WorksRail title="완성한 작업물" lead="업종의 성격에 맞춰 색과 구성을 새로 그립니다." />
            <p className="note">위 작업물은 구성을 보여드리기 위한 예시입니다. 실제 작업물로 바꿔 넣을 수 있어요.</p>
          </div>
        </section>

        {/* 제작 과정 */}
        <section className="band" id="process" aria-labelledby="h-proc">
          <div className="wrap">
            <h2 id="h-proc">홈페이지가 만들어지는 과정</h2>
            <p className="lead">단계마다 결과물을 먼저 보여드리고, 확인을 받은 뒤 다음으로 넘어갑니다.</p>
            <Process />
          </div>
        </section>

        {/* 자주 묻는 질문 */}
        <section className="band soft" id="faq" aria-labelledby="h-faq">
          <div className="wrap faq">
            <div>
              <h2 id="h-faq">자주 묻는 질문</h2>
              <p className="lead">더 궁금한 점은 카카오톡으로 편하게 물어보세요.</p>
            </div>
            <div>
              {faqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 무료 견적 */}
        <section className="band center" id="quote" aria-labelledby="h-quote">
          <div className="wrap">
            <h2 id="h-quote">무료 견적을 받아보세요</h2>
            <p className="lead">정해진 내용이 없어도 괜찮아요. 남겨주신 내용을 검토해 메일로 견적서를 보내드립니다.</p>
            <div className="quote">
              <aside>
                <div>
                  <small>견적 메일 주소</small>
                  <b>{MAIL}</b>
                </div>
                <div>
                  <small>바로 상담하고 싶다면</small>
                  <KakaoButton label="카톡으로 바로 상담하기" />
                </div>
              </aside>
              <QuoteForm />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="cols">
            <div>
              <a className="logo" href="#top">
                <Logo />
                그리다
              </a>
              <p>생각을 그리고, 홈페이지로 만듭니다.</p>
            </div>
            <div>
              <h4>바로가기</h4>
              <ul>
                <li><a href="#services">서비스</a></li>
                <li><a href="#works">작업물</a></li>
                <li><a href="#process">제작 과정</a></li>
                <li><a href="#faq">자주 묻는 질문</a></li>
              </ul>
            </div>
            <div>
              <h4>상담 문의</h4>
              <ul>
                <li><a href="#quote">무료 견적 신청</a></li>
                <li>이메일 {MAIL}</li>
                <li><KakaoButton label="카카오톡 상담" variant="link" /></li>
              </ul>
            </div>
          </div>
          <p className="copy">© 2026 그리다. All rights reserved.</p>
        </div>
      </footer>

      <KakaoButton label="상담" variant="float" />
    </>
  );
}
