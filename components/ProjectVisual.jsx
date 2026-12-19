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
        {project.visual === "loan" && (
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
        )}

        {project.visual === "donation" && (
          <div className="donation-art">
            <span className="donation-sun">✳</span>
            <span className="donation-ring" />
            <span className="donation-text">
              Give
              <br />
              good.
            </span>
          </div>
        )}

        {project.visual === "quiz" && (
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
        )}

        {project.visual === "dental" && (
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
        )}

        {project.visual === "smartshare" && (
          <div className="share-art">
            <span className="share-orbit share-orbit-a" />
            <span className="share-orbit share-orbit-b" />
            <span className="share-center">S</span>
            <i className="share-node node-a" />
            <i className="share-node node-b" />
            <i className="share-node node-c" />
          </div>
        )}

        {project.visual === "pagoda" && (
          <div className="pagoda-art">
            <span className="pagoda-sun" />
            <span className="pagoda-roof roof-one" />
            <span className="pagoda-roof roof-two" />
            <span className="pagoda-roof roof-three" />
            <span className="pagoda-base" />
          </div>
        )}
      </div>

      <span className="visual-number" aria-hidden="true">
        {project.number}
      </span>
    </div>
  );
}
