const sitios = [
  {
    nombre: "Google",
    url: "https://google.com",
    color: "#4285F4",
  },
  {
    nombre: "YouTube",
    url: "https://youtube.com",
    color: "#FF0000",
  },
  {
    nombre: "GitHub",
    url: "https://github.com",
    color: "#000000",
  },
  {
    nombre: "OpenAI",
    url: "https://chatgpt.com",
    color: "#10A37F",
  },
  {
    nombre: "Wikipedia",
    url: "https://wikipedia.org",
    color: "#555555",
  },
  {
    nombre: "Facebook",
    url: "https://facebook.com",
    color: "#1877F2",
},
{
    nombre: "Pluto tv",
    url: "https://pluto.tv/latam/live-tv/62d08af527ce19000731eaa0",
    color: "#E50914",
},
{
    nombre: "Vasitos De Papel",
    url: "https://vasitos-de-papel.web.app",
    color: "#E50914",
},

];

export default function Home() {
  return (
    <main
      style={{
        padding: 40,
        background: "#111827",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "3rem",
          marginBottom: 40,
        }}
      >
        🌐 Menú de Sitios Web
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: 20,
        }}
      >
        {sitios.map((sitio) => (
          <a
            key={sitio.nombre}
            href={sitio.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              textDecoration: "none",
            }}
          >
            <div
              style={{
                background: sitio.color,
                borderRadius: 20,
                padding: 40,
                textAlign: "center",
                color: "white",
                fontSize: 24,
                fontWeight: "bold",
                cursor: "pointer",
                transition: "0.3s",
              }}
            >
              {sitio.nombre}
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}