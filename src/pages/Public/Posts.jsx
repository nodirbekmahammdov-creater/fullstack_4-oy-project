import { useState } from "react";
import PostsHero from "../../companents/PostsHero";
import Things from "../../companents/Things";

function Posts() {
  let [search, setSearch] = useState("");
  let [page, setPage] = useState(1);

  function handleSearchChange(value) {
    setSearch(value);
    setPage(1);
  }

  return (
    <>
      <PostsHero search={search} setSearch={handleSearchChange} />
      <Things search={search} page={page} setPage={setPage} />
    </>
  );
}

export default Posts;
