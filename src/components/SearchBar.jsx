import SearchIcon from "../images/search-icon.png";

export default function SearchBar(props) {

  function handleSearch(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const location = formData.get("location").trim();
    if(!location) return;
    props.getLocation(location);
  }

  return (
    <form onSubmit={handleSearch} className="search-bar">
      <img src={SearchIcon} alt="search icon" />
      <input name="location" type="text" placeholder="search for a city..." />
    </form>
  );
}
