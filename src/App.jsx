import "./App.css";
import MenuCard from "./MenuCard";

function App() {
  const daftarMenu = [
    { id: 1, nama: "mie ayam", harga: 10000, emoji: "🍜" },
    { id: 2, nama: "es teh", harga: 3000, emoji: "🧊🍵" },
    { id: 3, nama: "bakso urat", harga: 10000, emoji: "🍲" },
    { id: 4, nama: "pangsit", harga: 8000, emoji: "🥟" },
    { id: 5, nama: "komplit", harga: 18000, emoji: "🥟🥡🥢" },
  ];
  return (
    <>
      <div
        style={{
          display: "flex",
          gap: "50px",
          padding: "20px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            flex: 1,
          }}
        >
          <h1>menu warung pak kumis 🥸</h1>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            {daftarMenu.map((menu) => (
              <MenuCard key={menu.id} menu={menu} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
