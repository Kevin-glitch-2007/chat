import { Select } from "antd";

const options = [
  "cute",
  "sleepy",
  "funny",
  "black",
  "white",
  "orange",
  "tabby",
];

export default function TagFilter({ setTags }) {
  return (
    <Select
      mode="multiple"
      style={{ width: 400 }}
      placeholder="Filtrer par tags"
      onChange={(value) => setTags(value.join(","))}
      options={options.map((tag) => ({
        label: tag,
        value: tag,
      }))}
    />
  );
}