export default function HomePage() {
    return (
        <>
            <section className="home-section" aria-labelledby="intro-title">
                <h1 id="intro-title">itsxzh</h1>
                <p className="home-intro">正在研究AI工程</p>
                <p className="home-tagline">developer & builder & writer</p>
                <ul className="social-list">
                    <li>
                        <a
                            className="social-list__link"
                            href="https://github.com/itsxzh99"
                            aria-label="Github"
                        >
                            <svg
                                aria-hidden="true"
                                width={20}
                                height={20}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                                <path d="M9 18c-4.51 2-5-2-7-2" />
                            </svg>
                        </a>
                    </li>
                    <li>
                        <a
                            className="social-list__link"
                            href="mailto:xzh990520@gmail.com"
                            aria-label="Email"
                        >
                            <svg
                                aria-hidden="true"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                                <rect x="2" y="4" width="20" height="16" rx="2" />
                            </svg>
                        </a>
                    </li>
                    <li>
                        <a className="social-list__link" href="/rss.xml" aria-label="RSS">
                            <svg
                                aria-hidden="true"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M4 11a9 9 0 0 1 9 9" />
                                <path d="M4 4a16 16 0 0 1 16 16" />
                                <circle cx="5" cy="19" r="1" />
                            </svg>
                        </a>
                    </li>
                </ul>
            </section>

            <section className="home-section" aria-labelledby="featured-title">
                <h2 id="featured-title">Featured Projects</h2>
                <p className="home-empty">暂无精选Project。</p>
            </section>

            <section className="home-section" aria-labelledby="latest-title">
                <h2 id="latest-title">Latest Posts</h2>
                <p className="home-empty">暂无精选Post。</p>
            </section>
        </>
    )
}
