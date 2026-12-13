export function PetAvatar({ small = false, name = "Cooper Williams" }) {
  if (name !== "Cooper Williams") return <div className="pet-placeholder">{name.charAt(0)}</div>;
  return <img className={small ? "pet-avatar small" : "pet-avatar"} alt="Cooper" src="https://images.unsplash.com/photo-1693615775129-f2004d6e3e0b?crop=faces&fit=crop&h=400&w=400&q=85" />;
}
