import theme from "../theme.module.css";

export const metadata = { title: "Gallery - Hobby Hub" };

export default function GalleryPage() {
  return (
    <section>
      <h2 className={theme.pageHeading}>Gallery ✨</h2>
      <p>
        Here are some of my design works. I like making layouts and posters
        using different colors and styles.
      </p>

      <hr className={theme.separator} />

      {/* Publication Materials Section */}
      <div className={theme.section}>
        <h3 className={theme.subHeading}>Publication Materials</h3>
        <p>Some of the layouts and graphics I’ve made for online posts or announcements.</p>
        <div className={theme.gallery}>
          <a href="#pm1"><img src="/images/Apertura%202025.png" alt="Publication material 1" /></a>
          <a href="#pm2"><img src="/images/Congratulatory%20Post.png" alt="Publication material 2" /></a>
          <a href="#pm3"><img src="/images/Dart%20Booth.png" alt="Publication material 3" /></a>
          <a href="#pm4"><img src="/images/LoveDev.png" alt="Publication material 4" /></a>
        </div>
      </div>

      <hr className={theme.separator} />

      {/* Posters Section */}
      <div className={theme.section}>
        <h3 className={theme.subHeading}>Posters</h3>
        <p>These are a few poster designs I made for practice and fun projects.</p>
        <div className={theme.posterGallery}>
          <a href="#po1"><img src="/images/Team%20Poster.png" alt="Poster design 5" /></a>
          <a href="#po2"><img src="/images/Documentary%20Poster.png" alt="Poster design 1" /></a>
          <a href="#po3"><img src="/images/Interpretative%20Poster.png" alt="Poster design 2" /></a>
          <a href="#po4"><img src="/images/Magazine%20Cover.png" alt="Poster design 3" /></a>
          <a href="#po5"><img src="/images/Sport%20Magazine%20Cover.png" alt="Poster design 4" /></a>
        </div>
      </div>

      <div id="pm1" className={`${theme.lightbox} ${theme.lightboxOverlay}`}>
        <a href="#" className={theme.exitBtn}>×</a>
        <img src="/images/Apertura%202025.png" alt="Publication material 1" />
      </div>
      <div id="pm2" className={`${theme.lightbox} ${theme.lightboxOverlay}`}>
        <a href="#" className={theme.exitBtn}>×</a>
        <img src="/images/Congratulatory%20Post.png" alt="Publication material 2" />
      </div>
      <div id="pm3" className={`${theme.lightbox} ${theme.lightboxOverlay}`}>
        <a href="#" className={theme.exitBtn}>×</a>
        <img src="/images/Dart%20Booth.png" alt="Publication material 3" />
      </div>
      <div id="pm4" className={`${theme.lightbox} ${theme.lightboxOverlay}`}>
        <a href="#" className={theme.exitBtn}>×</a>
        <img src="/images/LoveDev.png" alt="Publication material 4" />
      </div>

      <div id="po1" className={`${theme.lightbox} ${theme.lightboxOverlay}`}>
        <a href="#" className={theme.exitBtn}>×</a>
        <img src="/images/Team%20Poster.png" alt="Poster design 5" />
      </div>
      <div id="po2" className={`${theme.lightbox} ${theme.lightboxOverlay}`}>
        <a href="#" className={theme.exitBtn}>×</a>
        <img src="/images/Documentary%20Poster.png" alt="Poster design 1" />
      </div>
      <div id="po3" className={`${theme.lightbox} ${theme.lightboxOverlay}`}>
        <a href="#" className={theme.exitBtn}>×</a>
        <img src="/images/Interpretative%20Poster.png" alt="Poster design 2" />
      </div>
      <div id="po4" className={`${theme.lightbox} ${theme.lightboxOverlay}`}>
        <a href="#" className={theme.exitBtn}>×</a>
        <img src="/images/Magazine%20Cover.png" alt="Poster design 3" />
      </div>
      <div id="po5" className={`${theme.lightbox} ${theme.lightboxOverlay}`}>
        <a href="#" className={theme.exitBtn}>×</a>
        <img src="/images/Sport%20Magazine%20Cover.png" alt="Poster design 4" />
      </div>
    </section>
  );
}
