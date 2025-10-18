import theme from "../theme.module.css";

export const metadata = { title: "About - Hobby Hub" };

export default function AboutPage() {
  return (
    <section>
      <h2 className={theme.pageHeading}>About My Hobby</h2>
      <p>
        I enjoy graphic design because it lets me express my ideas through visuals.
        I like turning simple concepts into creative and meaningful designs.
      </p>
      <p>
        Most of the time, I work on posters and layouts. It’s a relaxing and
        fun hobby that helps me learn new styles and improve my creativity.
      </p>
    </section>
  );
}
