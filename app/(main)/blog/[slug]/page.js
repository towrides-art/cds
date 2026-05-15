import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { client, hasSanityConfig } from "@/lib/sanity";
import ContactForm from "@/components/client/form/contact";
import PortableImageComponent from "@/components/portable-text/image";

// Generate static params for all blog posts
export const dynamic = 'force-static';

export async function generateStaticParams() {
  try {
    if (!hasSanityConfig || !client) {
      return [];
    }
    
    const posts = await client.fetch(
      `*[_type == "post" && defined(slug.current)]{slug}`
    );
    
    if (posts && Array.isArray(posts) && posts.length > 0) {
      return posts
        .filter((post) => post?.slug?.current)
        .map((post) => ({
          slug: post.slug.current,
        }));
    }
    
    return [];
  } catch (error) {
    return [];
  }
}

export const dynamicParams = false;

async function getPost(slug) {
  if (!hasSanityConfig || !client) {
    return null;
  }

  const posts = await client.fetch(
    `*[_type == "post" && slug.current == '${slug}']{_id, title, slug, excerpt, mainImage, publishedAt, body, "author": author->name, categories[]->{_id, title, slug}}`
  );
  return posts[0];
}

export default async function Blog({ params }) {
  const post = await getPost(params.slug);
  if (!post) {
    return (
      <>
        <section className="section jumbo">
          <div className="background--drop"></div>
          <div className="jumbo--inner jumbo--page">
            <div className="app-container">
              <div className="jumbo--content-wrap">
                <div className="jumbo--header">
                  <h1 className="title">{`Blog`}</h1>
                </div>
              </div>
            </div>
          </div>
        </section>
        <main>
          <section className="section type--centered" id="our-services">
            <div className="section--inner">
              <div className="app-container">
                <h3>{`No blog posts found.`}</h3>
              </div>
            </div>
          </section>
        </main>
      </>
    );
  }
  return (
    <>
      <section className="section jumbo">
        <div className="background--drop"></div>
        <div className="jumbo--inner jumbo--page">
          <div className="app-container">
            <div className="jumbo--content-wrap">
              <div className="jumbo--header">
                <h1 className="title">{post.title}</h1>
              </div>
            </div>
          </div>
        </div>
      </section>
      <main>
        <section className="section type--centered" id="our-services">
          <div className="section--inner">
            <div className="app-container">
              <div className="max-w-3xl mx-auto">
                <div className="port--text">
                  <PortableText
                    value={post.body}
                    components={{
                      types: {
                        image: PortableImageComponent,
                      },
                    }}
                  />
                </div>
              </div>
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

