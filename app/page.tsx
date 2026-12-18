import KakaoButton from "@/components/KakaoButton";
import QuoteForm from "@/components/QuoteForm";
import { HeroArt, Logo, ServiceIcon, Thumb } from "@/components/Art";
import { MAIL, faqs, services, steps, works } from "@/lib/site";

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
          <a className="btn yel" href="#quote">
            무료 견적 받기
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero band" aria-labelledby="h1">
          <div className="wrap">
            <div>
              <small>당신의 생각을 화면 위에</small>
              <h1 id="h1">
                홈페이지,
                <br />
                그리다가 그려드립니다
              </h1>
              <p>기획부터 디자인, 개발, 오픈 뒤 관리까지. 우리 회사에 꼭 맞는 홈페이지를 처음부터 함께 그립니다.</p>
              <div className="cta">
                <a className="btn yel" href="#quote">
                  무료 견적 받기
                </a>
                <KakaoButton label="카카오톡 상담" />
              </div>
            </div>
            <HeroArt />
          </div>
        </section>

        <section className="band" id="services" aria-labelledby="h-svc">
          <div className="wrap">
            <h2 id="h-svc">그리다가 하는 일</h2>
            <p className="lead">처음 만드는 홈페이지부터 오래된 사이트의 새 단장, 오픈 뒤의 관리까지 한곳에서 맡깁니다.</p>
            <div className="svc">
              {services.map((s) => (
                <article key={s.title}>
                  <ServiceIcon name={s.icon} />
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band works" id="works" aria-labelledby="h-works">
          <div className="wrap">
            <h2 id="h-works">완성한 작업물</h2>
            <p className="lead">업종의 성격에 맞춰 색과 구성을 새로 그립니다.</p>
            <div className="grid">
              {works.map((w) => (
                <figure key={w.title}>
                  <Thumb colors={w.colors} kind={w.kind} />
                  <figcaption>
                    <b>{w.title}</b>
                    <span>{w.desc}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="note">위 작업물은 구성을 보여드리기 위한 예시입니다. 실제 작업물로 바꿔 넣을 수 있어요.</p>
          </div>
        </section>

        <section className="band" id="process" aria-labelledby="h-proc">
          <div className="wrap">
            <h2 id="h-proc">이렇게 함께 그려갑니다</h2>
            <p className="lead">단계마다 결과물을 먼저 보여드리고, 확인을 받은 뒤 다음으로 넘어갑니다.</p>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <i>{i + 1}</i>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="band faq" id="faq" aria-labelledby="h-faq">
          <div className="wrap">
            <div>
              <h2 id="h-faq">자주 묻는 질문</h2>
              <p className="lead">궁금한 점이 더 있다면 카카오톡으로 편하게 물어보세요.</p>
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

        <section className="band quote" id="quote" aria-labelledby="h-quote">
          <div className="wrap">
            <div>
              <h2 id="h-quote">무료 견적을 받아보세요</h2>
              <p className="lead">
                아래 내용을 남겨주시면 검토 후 메일로 견적서를 보내드립니다. 정해진 내용이 없어도 괜찮아요.
              </p>
              <p className="mail">
                견적 메일 주소
                <br />
                <b>{MAIL}</b>
              </p>
              <div className="cta">
                <KakaoButton label="카톡으로 바로 상담하기" />
              </div>
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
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
      </footer>

      <KakaoButton label="상담" variant="float" />
    </>
  );
}
