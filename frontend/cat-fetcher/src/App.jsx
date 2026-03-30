import { useEffect, useState } from "react";
import axios from "axios";
import { Row, Col, Pagination, Select, Button } from "antd";
import { ReloadOutlined } from "@ant-design/icons";
import "./App.css";

const { Option } = Select;

function App() {
  const [cats, setCats] = useState([]);
  const [tags, setTags] = useState(["cute", "sleepy"]);
  const [page, setPage] = useState(1);

  const allTags = ["cute", "sleepy", "funny", "orange", "black", "white"];

  const fetchCats = async () => {
    const res = await axios.get("http://localhost:3001/cats", {
      params: {
        tags: tags.join(","),
        skip: (page - 1) * 8,
        limit: 8,
      },
    });
    setCats(res.data);
  };

  useEffect(() => {
    fetchCats();
  }, [tags, page]);

  return (
    <div className="app">
      {/* HEADER */}
      <div className="header">
        <h1>Discover the perfect cats</h1>
        <p>Explore an endless collection of feline friends using the Cataas API.</p>
      </div>

      {/* FILTER */}
      <div className="filter-bar">
        <div className="filter-container">

          <Select
            mode="tags"
            value={tags}
            onChange={setTags}
            placeholder="Add tag"
            className="custom-select"
            dropdownClassName="custom-dropdown"
            background color = "black" 
          >
            {allTags.map((tag) => (
              <Option key={tag}>{tag}</Option>
            ))}
          </Select>

          <Button
            className="refresh-btn"
            icon={<ReloadOutlined />}
            onClick={fetchCats}
          >
            Refresh
          </Button>

        </div>
      </div>

      {/* GRID */}
      <Row gutter={[20, 20]}>
        {cats.map((cat) => (
          <Col xs={24} sm={12} md={8} lg={6} key={cat.id}>
            <div className="card">
              <img src={`http://localhost:3001/cat/${cat.id}`} alt="cat" />

              <div className="card-footer">
                {cat.tags?.slice(0, 3).map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
                {cat.tags?.length > 3 && (
                  <span>+{cat.tags.length - 3}</span>
                )}
              </div>
            </div>
          </Col>
        ))}
      </Row>

      {/* PAGINATION */}
      <Pagination
        current={page}
        onChange={setPage}
        total={50}
        pageSize={8}
        className="pagination"
      />
    </div>
  );
}

export default App;