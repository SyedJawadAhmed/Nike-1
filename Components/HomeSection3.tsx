import React from 'react'
import css from "../styles/HomeSection3.module.scss"
const HomeSection3 = () => {
    return (
        <section className={`${css.section3}`}>
            <div className={`${css.container_parent}`}>
                <div className={`${css.left}`}>
                    <figure>
                        <img src="/collection1.png" alt="" />
                        <figcaption className={css.caption}>
                            <h4>Tatum 4 “Boston”</h4>
                            <h3>Never Be The Same</h3>
                            <div className={css.btn}>
                                <button>Shop</button>
                            </div>
                        </figcaption>
                    </figure>
                </div>
                <div className={`${css.middle}`}>
                    <figure>
                        <img src="/collection2.png" alt="" />

                        <figcaption className={css.caption}>
                            <h4>Nike Yardrunners x Norfolk State University</h4>
                            <h3>Legacy in Motion</h3>
                            <div className={css.btn}>
                                <button>Shop</button>
                            </div>

                        </figcaption>
                    </figure>
                </div>
                <div className={`${css.right}`}>
                    <figure>
                        <img src="/collection3.png" alt="" />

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

export default HomeSection3
