# Blog - Created using Next.js

Build a blog application using nextjs.

## How to run

Install all the dependencies using
`npm install`. Later run `npm run dev`

# How this is built

First the application contains `app` folder which is the entry point for the application to run. Once the user go to `http://localhost:3000` user is redirected to `page.tsx` of root folder. Where is displays the lists of Blogs which is extracted from `_lib>data.json`.

The structure of data.json is like this

```typescript
interface CoverImage {
  url: string;
  alt: string;
  width: number;
  height: number;
}

interface Author {
  id: string;
  name: string;
  role: string;
  avatar_url: string;
  bio: string;
}

interface Engagement {
  views: number;
  likes: number;
  comments_count: number;
  bookmarks: number;
}

interface SEO {
  meta_title: string;
  meta_description: string;
  canonical_url: string;
}

export type Blog = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string;
  cover_image: CoverImage;
  author: Author;
  category: string;
  tags: string[];
  status: string;
  is_featured: boolean;
  reading_time_minutes: number;
  word_count: number;
  published_at: string | null;
  updated_at: string;
  engagement: Engagement;
  seo: SEO;
};
```

Next we map each individual blog and send it to `_component>Blogs.tsx` which takes prop as blog of type `BlogType`. Then each Blog will be uniquly identified using `key=blog.id`.

In `Blogs.tsx` we have listed the image of that Blog using `<Image/>` component which takes `src`, `alt`, `className` as attributes. Then it has serveral text like `title` of the blog, `excerpt` of the blog, different `tags` related to that page etc.

Later it contain a `<Link>` button which is used to navigate to `/blog/[slug]`. The primary purpose of this is to display the individual blog based on the `slug` value.

As we can see `/blog/[slug]` is a dynamic route which is used to display the content of the blog using the `slug` value. That can be used using

```typescript
export default function Page({ params }: { params: Promise<{ slug: string }> });
```

Then in that i have am finding the blog value using `slug` value. Now if there is no blog found then i will call `notFound()` which is used to display `not-found.tsx` UI. If we have found a blog then we will display its content as usual.

To have a defined layout we have a shared layout using `layout.tsx` in the app directory. Here i will have `<Navbar/>` component and `<Footer/>` component.

## Proof of Work

_Fig 1.1: Home Page of the application_
![Home Page](/docs/screenshots/home_route.png)

_Fig 1.2: Responsive grid for blogs_
![Blogs in grid](/docs/screenshots/blog_grid.png)

_Fig 1.3: Individual blog details_
![Blog Details](/docs/screenshots/Blog_Details.png)
