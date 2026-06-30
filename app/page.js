import Image from "next/image";

export default function Home() {
  return (
    <main style={{textAlign:"center"}}>
      <h1>Bienvenue sur mon portfolio</h1>

      <Image
        src="/profile.jpg"
        width={200}
        height={200}
        alt="Photo de profil"
      />

      <p>
        Je suis développeur Full Stack passionné par React,
        Next.js et Node.js.
      </p>
    </main>
  );
}