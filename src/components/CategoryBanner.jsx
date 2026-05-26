import { Link } from 'react-router-dom';

// CategoryBanner — matches Miniture layout:
// col 1: Living Room (tall), col 2: Bed Room (tall), col 3: Kitchen + Kid Room (stacked)
const CategoryBanner = () => {
  const categories = [
    { id: 1, name: 'Living Room', image: '/cat1.jpg', to: '/catalog/living-room', tall: true },
    { id: 2, name: 'Bed Room',    image: '/cat2.jpg', to: '/catalog/bedroom',     tall: true },
    { id: 3, name: 'Kitchen',     image: '/cat3.jpg', to: '/catalog/kitchen',     tall: false },
    { id: 4, name: 'Kid Room',    image: '/cat4.jpg', to: '/catalog/kids',        tall: false },
  ];

  const tall = categories.filter(c => c.tall);
  const stacked = categories.filter(c => !c.tall);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      {/* Two tall cards */}
      {tall.map((cat) => (
        <Link
          key={cat.id}
          to={cat.to}
          className="relative group overflow-hidden rounded-[20px] block"
          style={{ aspectRatio: '840/800' }}
        >
          <img
            src={cat.image}
            alt={cat.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Label button — bottom-left */}
          <div className="absolute bottom-4 left-4">
            <span className="inline-block bg-white text-gray-900 text-sm font-medium px-4 py-2 rounded-full shadow">
              {cat.name}
            </span>
          </div>
        </Link>
      ))}

      {/* Two stacked cards */}
      <div className="flex flex-col gap-3">
        {stacked.map((cat) => (
          <Link
            key={cat.id}
            to={cat.to}
            className="relative group overflow-hidden rounded-[20px] block"
            style={{ aspectRatio: '840/390' }}
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Label button — bottom-right */}
            <div className="absolute bottom-4 right-4">
              <span className="inline-block bg-white text-gray-900 text-sm font-medium px-4 py-2 rounded-full shadow">
                {cat.name}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryBanner;
