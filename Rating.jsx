import Icon from './Icon';

/** Shows "★ 4.3". The star is decorative; the number is what screen readers read. */
export default function Rating({ value }) {
  if (value === null || value === undefined) return <span className="rating rating-none">No rating</span>;
  return (
    <span className="rating">
      <Icon name="star" size={16} filled />
      <span className="visually-hidden">Rated </span>
      {value.toFixed(1)}
      <span className="visually-hidden"> out of 5</span>
    </span>
  );
}
