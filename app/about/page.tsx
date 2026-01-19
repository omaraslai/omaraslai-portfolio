export default function About() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-5xl md:text-6xl font-light serif tracking-tight mb-12">
        About Me
      </h1>

      <section className="prose dark:prose-invert max-w-none space-y-6">
        <p className="text-lg leading-relaxed ">
          Hi, I'm Omar Aslai. I'm a data scientist and graduate student at UC Berkeley's
          Master of Information and Data Science (MIDS) program.
        </p>

        <p className="text-lg leading-relaxed ">
          My work focuses on applying machine learning and statistical methods to solve
          real-world problems. I'm particularly interested in the intersection of data
          science, policy, and society—understanding how we can use data responsibly
          to make better decisions.
        </p>

        <p className="text-lg leading-relaxed ">
          I believe in learning by doing and sharing knowledge. This site is where I
          document my explorations in data science, machine learning, and related topics.
          Most of my essays include interactive code examples and visualizations that you
          can experiment with directly in your browser.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold mb-6">Background</h2>
        <p className="text-lg leading-relaxed ">
          I'm currently pursuing my Master's degree at UC Berkeley, where I'm deepening
          my understanding of machine learning, natural language processing, and data
          visualization. Before that, I worked on various data science projects spanning
          from predictive modeling to data engineering.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold mb-6">Interests</h2>
        <ul className="space-y-2 text-lg ">
          <li>Machine learning and deep learning</li>
          <li>Natural language processing</li>
          <li>Data visualization and storytelling</li>
          <li>Computational statistics</li>
          <li>Ethics and fairness in AI</li>
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold mb-6">Get in Touch</h2>
        <p className="text-lg leading-relaxed ">
          Feel free to reach out if you'd like to discuss data science, collaborate on
          a project, or just chat about technology and ideas.
        </p>
      </section>
    </div>
  );
}
