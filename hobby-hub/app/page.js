import theme from "./theme.module.css";

export default function Home() {
  const hobby = process.env.NEXT_PUBLIC_HOBBY;

  return (
    <section className={theme.hero}>
      <div className={theme.heroText}>
        <h2 className={theme.pageHeading}>Welcome to the Hobby Hub</h2>
        <p className={theme.lead}>
          Welcome! This site is all about my hobby, <strong>graphic design</strong>. I love creating simple and creative designs that show my ideas.
        </p>
      </div>

      <div className={theme.heroImage}>
        <img
          src="/images/designer.jpg"
          alt="Graphic designer"
          className={theme.sampleImage}
        />
      </div>
    </section>
  );
}
