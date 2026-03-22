import styles from "./RegionItem.module.css";

function RegionItem({ regionObj }) {
  return (
    <li className={styles.countryItem}>
      <span>{regionObj.emoji}</span>
      <span>{regionObj.region}</span>
    </li>
  );
}

export default RegionItem;
