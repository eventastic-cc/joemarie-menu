import TopBar from './TopBar.jsx'

// Placeholder shapes shown while photos load.

export const TileSkeleton = ({ big = false, index = 0 }) => (
  <div className={`tile tile--sk ${big ? 'tile--big' : ''}`} style={{ '--i': index }} aria-hidden="true">
    <span className="sk sk--light tile__skbar" />
    {big && <span className="sk sk--light tile__skbar tile__skbar--short" />}
  </div>
)

export const RowSkeleton = ({ index = 0 }) => (
  <div className="row row--sk" style={{ '--i': index }} aria-hidden="true">
    <span className="sk thumb" />
    <div className="row__text">
      <span className="sk" style={{ width: '58%', height: 13 }} />
      <span className="sk" style={{ width: '82%', height: 10, marginTop: 9 }} />
    </div>
    <span className="sk" style={{ width: 44, height: 26 }} />
  </div>
)

export const DetailSkeleton = () => (
  <div className="detail-sk" aria-busy="true">
    <section className="hero">
      <TopBar light />
      <div className="hero__text" aria-hidden="true">
        <span className="sk sk--light" style={{ width: '80%', height: 30 }} />
        <span className="sk sk--light" style={{ width: '55%', height: 30, marginTop: 10 }} />
        <span className="sk sk--light" style={{ width: '70%', height: 12, marginTop: 14 }} />
        <span className="sk sk--light" style={{ width: 96, height: 46, marginTop: 24 }} />
      </div>
      <div className="hero__art hero__art--sk" aria-hidden="true"><span className="sk" /></div>
    </section>
    <section className="sheet sheet--sk" aria-hidden="true">
      <span className="sk" style={{ width: 130, height: 20 }} />
      <span className="sk" style={{ width: '100%', height: 11, marginTop: 18 }} />
      <span className="sk" style={{ width: '92%', height: 11, marginTop: 10 }} />
      <span className="sk" style={{ width: '60%', height: 11, marginTop: 10 }} />
      <div className="chips">
        <span className="sk chip" /><span className="sk chip" /><span className="sk chip" />
      </div>
      <span className="sk" style={{ width: '100%', height: 32, marginTop: 24 }} />
    </section>
  </div>
)
