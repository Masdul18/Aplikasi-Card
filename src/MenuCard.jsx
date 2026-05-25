const MenuCard = ({ menu }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        margin: "10px",
        borderRadius: "10px",
        width: "150px",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          margin: "0",
          fontSize: "40px",
        }}
      >
        {menu.emoji}
      </h1>
      <h3
        style={{
          marginBottom: "5px",
        }}
      >
        {menu.nama}
      </h3>
      <p
        style={{
          margin: "0 0 15px 0",
          color: "green",
        }}
      >
        {menu.harga}
      </p>


    </div>
  );
};

export default MenuCard;