export default function Categories() {
  const categories = [
    { icon: "🍫", title: "SNACKS Y DULCES" },
    { icon: "🥤", title: "BEBIDAS" },
    { icon: "💊", title: "SUPLEMENTOS" },
    { icon: "💄", title: "BELLEZA Y CUIDADO" },
    { icon: "🥣", title: "CEREALES Y DESAYUNOS" },
    { icon: "🌶️", title: "SALSAS Y CONDIMENTOS" },
    { icon: "🧴", title: "HOGAR Y LIMPIEZA" },
    { icon: "🎁", title: "REGALOS Y NOVEDADES" },
  ];

  return (
    <section id="categorias" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-3xl font-extrabold mb-10">
          EXPLORA POR CATEGORÍAS
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-5">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="border rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition bg-white"
            >
              <div className="text-5xl mb-4">{cat.icon}</div>
              <h3 className="text-sm font-bold text-gray-900">{cat.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}