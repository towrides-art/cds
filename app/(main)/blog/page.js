import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@sanity/icons";

// Data client
import { client, hasSanityConfig } from "@/lib/sanity";

// Custom components
import ContactForm from "@/components/client/form/contact";
import { imageUrlFor } from "@/lib/helpers";

async function getPosts() {
  if (!hasSanityConfig || !client) {
    return [];
  }

  const posts = await client.fetch(
    `*[_type == "post"]{_id, title, slug, excerpt, mainImage, publishedAt, "author": author->name, categories[]->{_id, title, slug}}`
  );
  //   console.log(posts);
  return posts;
}

export default async function Blog() {
  const posts = await getPosts();
  return (
    <>
      <section className="section jumbo">
        <div className="background--drop"></div>
        <div className="jumbo--inner">
          <div className="app-container">
            <div className="jumbo--content-wrap">
              <div className="jumbo--header">
                <div className="flex justify-center items-center">
                  <Image
                    src="https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/cds-lifesciences-group-leaf.png?t=2024-10-09T10%3A58%3A56.479Z"
                    alt="CDS Lifesciences Group"
                    width={200}
                    height={85}
                  />
                </div>
                <h1 className="title">{`CDS LifeSciences Group - Blog`}</h1>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="section--divider">
        <svg
          className="triangle--show"
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          width="100%"
          height="100"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path className="path--1" d="M0 0 L50 100 L100 0 Z"></path>
          <path className="path--2" d="M50 100 L100 40 L100 0 Z"></path>
        </svg>
      </div>
      <main>
        <section className="section type--centered" id="our-services">
          <div className="section--inner">
            <div className="app-container">
              <div className="section--header">
                <h2 className="title">{`Blogs`}</h2>
              </div>
              {posts && posts.length > 0 ? (
                <div className="grid md:grid-cols-3">
                  {posts.map((post) => (
                    <article
                      key={post._id}
                      id={`post_${post._id}`}
                      className="post type-post"
                    >
                      <div className="single-post-item">
                        {post.mainImage && (
                          <div className="post-thumbnail-wrapper">
                            <div className="post-thumbnail">
                              <Image
                                src={imageUrlFor(post.mainImage).url()}
                                alt={
                                  post.mainImage.alt
                                    ? post.mainImage.alt
                                    : post.title
                                }
                                fill
                                sizes="(min-width: 808px) 100vw, 100vw"
                                style={{
                                  objectFit: "cover", // cover, contain, none
                                }}
                              />
                            </div>
                          </div>
                        )}
                        <div className="post-content">
                          <div className="post-meta">
                            {/* {post.categories.length > 0 && (
                              <div className="post-categories">
                                {post.categories.map((category) => (
                                  <div
                                    className="post-category"
                                    key={category._id}
                                  >
                                    <span className="category-list">
                                      {category.title}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )} */}
                            <div className="post-date">
                              <span className="posted-on">
                                <time
                                  className="entry-date published"
                                  dateTime={post.publishedAt}
                                >
                                  {new Date(post.publishedAt).toUTCString()}
                                </time>
                              </span>
                            </div>
                          </div>
                          <h3 className="entry-title">
                            <Link href={`/blog/${post.slug.current}`}>
                              {post.title}
                            </Link>
                          </h3>
                          <p>{post.excerpt}</p>
                          <div className="post-read-more">
                            <Link
                              href={`/blog/${post.slug.current}`}
                              className="btn--primary"
                            >
                              {`read more`} <ArrowRightIcon />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <h3>{`Sorry, no posts found at this moment.`}</h3>
              )}
            </div>
          </div>
        </section>
      </main>
      {/**
       * Contact Us
       */}
      <section className="section" id="contact">
        <div className="px-4 max-w-3xl mx-auto">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <div className="section--header">
                <h2 className="title">{`Get in touch`}</h2>
                <p className="sub--title">{`Talk to us about what your organisation wants to achieve.`}</p>
              </div>
              <div className="section--content">
                <div className="social--medias">
                  <div className="social--item">
                    <Link
                      href={`https://www.linkedin.com/in/gauravvij1`}
                      className="link"
                      target={`_blank`}
                    >
                      <span className="icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={48}
                          height={48}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#19747E"
                          strokeWidth={1.75}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="icon icon-tabler icons-tabler-outline icon-tabler-brand-linkedin"
                        >
                          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                          <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
                          <path d="M8 11l0 5" />
                          <path d="M8 8l0 .01" />
                          <path d="M12 16l0 -5" />
                          <path d="M16 16v-3a2 2 0 0 0 -4 0" />
                        </svg>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
