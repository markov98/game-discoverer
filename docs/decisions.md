# Project Decisions

## Next.js

## RAWG API

I chose RAWG because it is easy to use and has a large catalog of games. However, its reliability has been disappointing: the API can be unavailable for days at a time.

## Firebase instead of Supabase

Firebase was chosen over Supabase because its free tier does not pause the database after periods of inactivity, making it a better fit for this project.

## Next.js instead of React alone

I was already familiar with React and chose Next.js to learn a framework built on top of it. Next.js also supports server-side rendering and static generation, which can serve page content in the initial HTML and make it easier for search engines to crawl and index. These capabilities can improve SEO compared with relying entirely on client-side rendering, though they do not guarantee higher search rankings.
