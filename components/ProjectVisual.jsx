import Image from "next/image";

export default function ProjectVisual({ project }) {
  return (
    <div className={`project-visual visual-${project.visual}`}>
      <div className="visual-top">
        <span>SC / Project {project.number}</span>
        <span className="visual-star" aria-hidden="true">
          ✳
        </span>
      </div>

      <div className="visual-art" aria-hidden="true">
        {project.previewImage ? (
          <span className="project-preview-image">
            <Image
              src={project.previewImage}
              alt=""
              fill
              sizes="(max-width: 760px) 90vw, 45vw"
              unoptimized
            />
          </span>
        ) : project.visual === "techhaven-store" ? (
          <div className="techhaven-art">
            <span className="techhaven-store">TECH HAVEN</span>
            <div className="techhaven-storefront">
              <i />
              <i />
              <i />
            </div>
            <span className="techhaven-tag">E-commerce website</span>
          </div>
        ) : project.visual === "techhaven-cms" ? (
          <div className="techhaven-cms-art">
            <span className="cms-sidebar">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="cms-content">
              <i />
              <i />
              <i />
            </span>
            <span className="techhaven-tag">Content dashboard</span>
          </div>
        ) : project.visual === "websocket" ? (
          <div className="learning-art">
            <span className="learning-icon">WS</span>
            <span className="learning-pulse" />
            <span className="learning-caption">Real-time events</span>
          </div>
        ) : project.visual === "auth" ? (
          <div className="learning-art">
            <span className="learning-icon">AU</span>
            <span className="learning-pulse" />
            <span className="learning-caption">Sessions & access</span>
          </div>
        ) : project.visual === "docker" ? (
          <div className="learning-art">
            <span className="learning-icon">DK</span>
            <span className="learning-pulse" />
            <span className="learning-caption">Containers & services</span>
          </div>
        ) : project.visual === "loan" ? (
          <div className="loan-ui">
            <div className="ui-sidebar">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="ui-panel">
              <span className="ui-caption">Loan overview</span>
              <strong>Dashboard</strong>
              <div className="ui-chart">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        ) : project.visual === "donation" ? (
          <div className="donation-art">
            <span className="donation-sun">✳</span>
            <span className="donation-ring" />
            <span className="donation-text">
              Give
              <br />
              good.
            </span>
          </div>
        ) : project.visual === "quiz" ? (
          <div className="quiz-art">
            <span className="quiz-image">
              <i />
              <i />
              <i />
            </span>
            <span className="quiz-card">
              <b>What can you see?</b>
              <i />
              <i />
              <i />
            </span>
            <span className="quiz-spark">✦</span>
          </div>
        ) : project.visual === "dental" ? (
          <div className="dental-art">
            <span className="dental-cross">+</span>
            <span className="dental-circle">✳</span>
            <span className="dental-small">
              Care
              <br />
              made
              <br />
              simple
            </span>
          </div>
        ) : project.visual === "smartshare" ? (
          <div className="share-art">
            <span className="share-orbit share-orbit-a" />
            <span className="share-orbit share-orbit-b" />
            <span className="share-center">S</span>
            <i className="share-node node-a" />
            <i className="share-node node-b" />
            <i className="share-node node-c" />
          </div>
        ) : project.visual === "pagoda" ? (
          <div className="pagoda-art">
            <span className="pagoda-sun" />
            <span className="pagoda-roof roof-one" />
            <span className="pagoda-roof roof-two" />
            <span className="pagoda-roof roof-three" />
            <span className="pagoda-base" />
          </div>
        ) : null}
      </div>

      <span className="visual-number" aria-hidden="true">
        {project.number}
      </span>
    </div>
  );
}
