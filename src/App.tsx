import Profile from "./components/Profile";
import Item from "./components/Item";

const today = new Date();

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(date);
}

function App() {
  const content = {
    title: "俺の勉強や",
    theme: {
      backgroundColor: "orange",
      fontWeight: "bold",
    },
  };

  const imageSrc1 = "https://react.dev/images/docs/scientists/MK3eW3Am.jpg";
  const imageSrc2 = "https://react.dev/images/docs/scientists/1bX5QH6.jpg";

  const items = [
    {
      name: "竿",
      isPacked: false,
    },
    {
      name: "リール",
      isPacked: true,
    },
    {
      name: "ルアー",
      isPacked: true,
    },
  ];
  return (
    <>
      <section>
        <h1>{content.title}</h1>

        <p style={content.theme}>{formatDate(today)}</p>

        <Profile imageUrl={imageSrc1} />
        <Profile imageUrl={imageSrc2} />

        <h2>持ち物リスト</h2>
        <ul>
          {items.map((item, _i) => (
            <Item key={_i} {...item} />
          ))}
        </ul>
      </section>
    </>
  );
}

export default App;
