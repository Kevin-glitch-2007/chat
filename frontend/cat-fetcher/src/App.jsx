import { useEffect, useState } from "react";
import axios from "axios";
import { Row, Col, Pagination, Select, Button, Modal } from "antd";
import { ReloadOutlined } from "@ant-design/icons";
import "./App.css";

const { Option } = Select;

function App() {
  const [cats, setCats] = useState([]);
  const [tags, setTags] = useState(["cute", "sleepy"]);
  const [page, setPage] = useState(1);

  const [selectedCat, setSelectedCat] = useState(null);
  const [open, setOpen] = useState(false);

  const allTags = ["cute", "sleepy", "funny", "orange", "black", "white"];

  const fetchCats = async () => {
    try {
      const res = await axios.get("https://cataas.com/api/cats", {
        params: {
          tags: tags.join(","),
          skip: (page - 1) * 8,
          limit: 8,
        },
      });
      setCats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const openModal = (cat) => {
    setSelectedCat(cat);
    setOpen(true);
  };

  useEffect(() => {
    const delay = setTimeout(fetchCats, 300);
    return () => clearTimeout(delay);
  }, [tags, page]);

  return (
    <div className="app">

      <div className="topbar">
        <span className="logo">🐱 Cat Fetcher</span>
      </div>

      <div className="header">
        <h1>Discover the perfect cats</h1>
        <p>Explore an endless collection of feline friends using the Cataas API.</p>
      </div>

      <div className="filter-bar">
        <div className="filter-container">

          <Select
  mode="tags"
  className="custom-select"
  classNames={{ popup: "custom-dropdown" }}
  value={tags}
  onChange={setTags}
  placeholder="Add tag"
  style={{ width: 500 }}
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

      <Row gutter={[16, 16]}>
        {cats.map((cat) => (
          <Col xs={24} sm={12} md={8} lg={6} key={cat.id}>
            <div className="card" onClick={() => openModal(cat)}>
              <img
                src={`https://cataas.com/cat/${cat.id}`}
                alt="cat"
              />

              <div className="card-footer">
                {cat.tags?.slice(0, 3).map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>
            </div>
          </Col>
        ))}
      </Row>

      <Pagination
        current={page}
        onChange={setPage}
        total={100}
        pageSize={8}
        className="pagination"
      />

      <Modal
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
        centered
        width={700}
        className="custom-modal"
      >
        {selectedCat && (
          <div className="modal-content">
            <img
              src={`https://cataas.com/cat/${selectedCat.id}`}
              alt="cat"
            />

            <div className="modal-details">
              <h2>Cat Details</h2>

              <div className="info-box">
                <div>
                  <span>ID</span>
                  <p>{selectedCat.id}</p>
                </div>

                <div>
                  <span>Created</span>
                  <p>
                    {selectedCat.created_at
                      ? new Date(selectedCat.created_at).toLocaleString()
                      : "N/A"}
                  </p>
                </div>

                <div>
                  <span>MIME Type</span>
                  <p>{selectedCat.mimetype}</p>
                </div>
              </div>

              <h3>Tags</h3>

              <div className="tags">
                {selectedCat.tags?.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
}

export default App;