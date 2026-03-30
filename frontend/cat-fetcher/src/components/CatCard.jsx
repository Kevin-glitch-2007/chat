import { Card, Tag, Button } from "antd";
import { getCatImage, addFavorite } from "../services/api";

export default function CatCard({ cat, onClick }) {
  return (
    <Card
      hoverable
      cover={
        <img
          src={getCatImage(cat.id)}
          alt="cat"
          style={{ height: 200, objectFit: "cover" }}
        />
      }
      onClick={() => onClick(cat)}
    >
      {cat.tags?.slice(0, 2).map((tag) => (
        <Tag key={tag} color="purple">
          {tag}
        </Tag>
      ))}

      <Button
        size="small"
        onClick={(e) => {
          e.stopPropagation();
          addFavorite(cat.id);
        }}
      >
        ❤️
      </Button>
    </Card>
  );
}