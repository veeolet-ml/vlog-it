# Vlog IT

Honestly this project was a lot of fun and taught me a _bunch_ of stuff that
maybe I wouldn't have expected. I'd say I've met the specs decently, although
there are some extra things I wish I had time to implement (it would've been
cool to actually integrate Google OAuth or password reset emails, but alas...)

Here's the quick rundown on how to run it:

In `frontend` and `backend`, you need to run `npm run dev`
In `backend` you also need an .env file with a `MONGODB_URI` and `SESSION_SECRET`

## Frontend

This was arguably the harder part for me, but I did find it sort of enjoyable
by the end. I decided to use this project to learn how to use TailwindCSS as
an alternative to plain CSS and I have to say it was very cool to see all the
little QOL elements it has, although the class list can get quite extensive.

Of course, the basic technologies used here were ReactJS (TypeScript + React
Compiler), as well as TailwindCSS and a few other helpful libraries like
react-router and react-icons (thank you, FontAwesome). I got to also learn/dive
deeper in topics like context providers, custom hooks (`useAuth` and `useList`),
react-router conditional pathing etc.

When it comes to the actual things I implemented:

- Homepage: a relatively basic homepage that has a tagline at the bottom of the
  screen (responsive to the screen height)
- Navbar: a clean navigation bar with dynamic `active` styling and a hamburger
  menu on smaller screens; it has different content depending on the existence
  of an authenticated user
- Registration/Login/ForgotPassword: simple, clear forms with responsive
  styling. Registration and Login are fully integrated with the backend, while
  ForgotPassword is sort of a dummy page as of now, meant to showcase possible
  future functionality.
- Profile: it's an Auth-protected path that shows the user their own posts, as
  well as their personal details and the possibility to post a new vlog via a
  modal menu with drag-and-drop capabilities.
- VlogsPage: has a main feed and a "most liked" section that has priority on
  mobile. They're both grids on desktop and galleries on smaller screens.

Both the Profile page and the VlogsPage host only the posts with their thumbnails
(if applicable), and on click they open a vlog viewer modal which also loads
the video. The VlogsPage, as well as the modal, have synchronized like buttons
on the posts.

The Profile page also has some small bits that were left nonfunctional as of
now (the filter and the profile edit button; the filter on the VlogsPage works,
though)

The most frustrating part: the background image. Hands down. I should've just
done it with relative positioning or something.

I particularly like and am proud of the way I solved something specific: when
I first made the first bar, my implementation of useList, as well as the
instant handover of the query to the backend, led to a lot of useless reloads
and flickering. I fixed this by adding a debouncer (a 250ms timeout on forwarding
the query to the backend), as well as making useList keep the old values if the
new ones haven't loaded yet.

## Backend

The backend was a bit less intense for me, I suppose. I've had _some_ experience
with Express and MongoDB before, but nothing too crazy. I tried to structure my
project nicely, in relatively manageable folder hierarchy. This way:

- `index.ts` is the root of the project, setting up everything, including
  initializing the database schemas and setting up session handling via
  `express-session` and `connect-mongo`
- `forms/` contains the registration and login form schemas, with validation
  via `zod`
- `models/` contains all the `mongoose` models, that is, the users, vlogs,
  likes and tags.
- `routes/` is the actual root of the backend. It contains routes for:
  - authentication (registration, login, logout and, importantly, the `/api/auth/me`
    route, which is used by the `AuthProvider` in the frontend to supply the
    authentication status to the project via `useAuth`)
  - vlogs; we use `multer` to handle more complex uploads (video, thumbnail
    and tags), then have routes for liking, posting, getting videos (with
    extra possible querying), as well as returning the videos of the authenticated
    user and the most liked posts. There's also a detail route to send out the
    content of a specific vlog
  - tags: a small tag route to get tags (possibly filtered by a text query)

I'd say the most difficult part of the backend was handling the vlog posts.
I hadn't worked with multer before, nor that much with file uploads, so it was
fairly new territory. Handling all the edge cases, options, file validation etc.
was quite interesting.

## Final thoughts

Honestly, this project was fun, and I wish I had enough time to polish it more.
I learned a lot, managed to figure out most of the places where I got stuck
(thank you Bia particularly for that whole frontend madness).

10/10
