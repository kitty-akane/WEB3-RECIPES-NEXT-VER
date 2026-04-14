"use client"
import styles from "./FavoriteButton.module.css";
import { FaStar, FaRegStar } from 'react-icons/fa'
export default function FavoriteButton({ isFavorite, onToggle }) {
  return (
    <button
      type="button"
      className={`${styles.btn} ${isFavorite ? styles.active : ''}`}
      onClick={onToggle}
    >
      {isFavorite ? <FaStar /> : <FaRegStar />}
      {isFavorite ? ' Favorite' : ' Favorite'}
    </button>
  )
}