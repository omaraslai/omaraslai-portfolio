export default function Home() {
  return (
    <div className="min-h-[60vh] flex items-center">
      <div className="space-y-16 max-w-3xl">
        <section className="space-y-6">
          <h1 className="text-7xl md:text-8xl font-light serif tracking-tight">
            Omar Aslai
          </h1>
          <p className="text-xl md:text-2xl opacity-70 leading-relaxed max-w-2xl">
            Data scientist and graduate student at UC Berkeley MIDS
          </p>
        </section>

        <section className="max-w-2xl">
          <p className="text-lg leading-relaxed">
            I write about data science, machine learning, and the intersection of technology and society.
          </p>
        </section>
      </div>
    </div>
  );
}
