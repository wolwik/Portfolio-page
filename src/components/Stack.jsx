import StackData from "./StackData";
import Number from "./ui/Number";

export default function Stack() {
  return (
    <section
      id="#stack"
      className="min-h-screen flex flex-row items-center justify-center px-6 bg-background text-foreground mb-18 mt-18 md:mt-0"
    >
      <div className="flex flex-col w-full max-w-5xl">
        <Number articleIndex={"2."} />
        <h1 className="text-4xl font-black">Technologie</h1>

        <div className="flex flex-col md:flex-row justify-around gap-5 md:gap-24 mt-5">
          <article className="flex-1 my-6">
            <h2 className="text-2xl text-center mb-7">Frontend</h2>

            <StackData fieldParam="frontend" />
          </article>

          <article className="flex-1 my-6">
            <h2 className="text-2xl text-center mb-7">Backend & Databases</h2>

            <StackData fieldParam="backend&databases" />
          </article>

          <article className="flex-1 my-6">
            <h2 className="text-2xl text-center mb-7">Systems & DevOps</h2>

            <StackData fieldParam="systems&devops" />
          </article>

          <article className="flex-1 my-6">
            <h2 className="text-2xl text-center mb-7">Networking</h2>

            <StackData fieldParam="networking" />
          </article>
        </div>
      </div>
    </section>
  );
}
