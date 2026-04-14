"use client"

import styles from './SearchBar.module.css'
const searchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div>
      <input
        type="search"
        placeholder="Search recipes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className={styles.searchInput}
      />
    </div>
  );
};

export default searchBar;
