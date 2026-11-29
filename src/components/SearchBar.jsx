import SearchIcon from "../images/search-icon.png";

export default function SearchBar() {
  return (
    <div className="search-bar">
      <img src={SearchIcon} />
      <input type="text" placeholder="search for a city..." />
    </div>
  );
}
