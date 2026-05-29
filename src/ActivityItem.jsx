function ActivityItem({ activity, onDelete }) {
  return (
    <li className="activity-item">
      <span>{activity}</span>

      <button onClick={onDelete}>
        Hapus
      </button>
    </li>
  );
}

export default ActivityItem;