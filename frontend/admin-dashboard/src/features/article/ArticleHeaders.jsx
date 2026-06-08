function ArticleHeaders() {
  return (
    <tr>
      <th className="table-head">Title</th>
      <th className="table-head hidden md:table-cell">Category</th>
      <th className="table-head hidden lg:table-cell">Author</th>
      <th className="table-head">Status</th>
      <th className="table-head hidden sm:table-cell">Date</th>
      <th className="table-head text-right">Actions</th>
    </tr>
  );
}

export default ArticleHeaders;
