import { Modal, Tag } from "antd";
import { getCatImage } from "../services/api";

export default function CatModal({ cat, open, onClose }) {
  if (!cat) return null;

  return (
    <Modal open={open} onCancel={onClose} footer={null}>
      <img
        src={getCatImage(cat.id)}
        alt="cat"
        style={{ width: "100%", marginBottom: 20 }}
      />

      <p><b>ID:</b> {cat.id}</p>
      <p><b>Created:</b> {cat.created_at}</p>
      <p><b>MIME:</b> {cat.mimetype}</p>

      <div>
        {cat.tags?.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
    </Modal>
  );
}