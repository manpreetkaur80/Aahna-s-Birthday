# Aahna's birthday site

## Put it online (fastest, 1 minute)
Unzip `aahna-birthday-READY-TO-UPLOAD.zip`, open https://app.netlify.com/drop and drag the folder in.
You get a link right away. Send that link to Aahna.

## Change the words, photos, videos
Edit `src/config.js` (letter text, your signature, captions, secret message).
Put photos/videos in `public/media/` and list them in `MEMORIES` inside `config.js`.

## Run / rebuild
    npm install
    npm run dev       # preview while editing
    npm run build     # creates the dist/ folder you upload

## New pages
Edit these in `src/config.js`: `BALLOONS` (one note per balloon), (nothing; the polaroid studio needs no text), `FINALE_PHOTO` / `FINALE_TEXT` (closing page).
Flow: cake → home → letter → memories → notes → hearts → studio → finale.
"# Aahna-s-Birthday" 
