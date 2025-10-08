import Image from "next/image"
const prestations = [
  {
    title: "Revêtement de sol",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, voluptatibus.",
    image: "https://images.unsplash.com/photo-1682888813789-c39fe30921e2?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGN1aXNpbmUlMjBmYWl0ZSUyMGF2ZWMlMjBtYXJicmV8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Revêtement mural",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, voluptatibus.",
    image: "https://images.unsplash.com/photo-1683629357846-30eacff8f615?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y3Vpc2luZSUyMGZhaXRlJTIwYXZlYyUyMG1hcmJyZXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    title: "Autres",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, voluptatibus.",
    image: "https://images.unsplash.com/photo-1697979778391-4253efde199d?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGN1aXNpbmUlMjBmYWl0ZSUyMGF2ZWMlMjBtYXJicmV8ZW58MHx8MHx8fDA%3D",
  },
];

export const Prestations = () => {
  return (
    <div className="px-4 py-12 ">
      <h1 className="text-2xl md:text-4xl font-bold mb-16 text-center ">Nos prestations </h1>
      <div className="flex flex-col  gap-12 mt-4">
        {prestations.map((prestation, index) => (
          <div key={index} className={`flex flex-col md:flex-row gap-6 ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
            <div className="md:w-1/2 rounded-sm overflow-hidden">
              <Image
                src={prestation.image}
                alt={prestation.title}
                width={400}
                height={400}
                className="w-full "
              />
            </div>

            <div className="w-full md:w-1/2 md:p-4 flex flex-col justify-between">
              <div className="flex items-center gap-4">
                <div>
                  <h2 className="text-3xl font-light mb-8">{prestation.title}</h2>
                  <p className="text-gray-600 mb-2">{prestation.description}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}