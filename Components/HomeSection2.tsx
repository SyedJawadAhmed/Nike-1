import React from 'react'
import css from "../styles/HomeSection2.module.scss"
const HomeSection2 = () => {
  return (
    <section className={`css.section2`}>
        <div className={`${css.fullwidth_parent}`}>
            <div className={`${css.left}`}>
                <figure>
                    <figcaption className={css.caption}>
                  <h4>Tatum 4 “Boston”</h4>
              <h3>Never Be The Same</h3>
              <div className={css.btn}>
                <button>Shop</button>
              </div>
            </figcaption>
                </figure>
            </div>
            <div className={`${css.right}`}>
                <figure>
                    <figcaption className={css.caption}>
              <h4>Nike Yardrunners x Norfolk State University</h4>
              <h3>Legacy in Motion</h3>
              <div className={css.btn}>
                <button>Shop</button>
              </div>

            </figcaption>
                </figure>
            </div>
        </div>
    </section>
  )
}

export default HomeSection2
