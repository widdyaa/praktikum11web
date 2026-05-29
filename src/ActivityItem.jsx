function ActivityItem({ activity, onDelete }) {
  return (
    <li style={{ marginBottom: "10px" }}>
      {activity}

      <button
        onClick={onDelete}
        style={{ marginLeft: "10px" }}
      >
        Hapus
      </button>
    </li>
  );
}

export default ActivityItem;