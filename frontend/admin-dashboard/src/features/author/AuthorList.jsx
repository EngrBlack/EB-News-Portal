import AuthorItem from "./AuthorItem";

function AuthorList({ authors, optimisticDeleteAuthor, onShowDetails }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {authors?.map((author) => (
        <AuthorItem
          key={author._id}
          author={author}
          onShowDetails={() => onShowDetails(author)}
          optimisticDeleteAuthor={optimisticDeleteAuthor}
        />
      ))}
      {authors?.length === 0 && (
        <div className="col-span-full text-center py-12 text-muted-foreground">
          No authors yet. Add your first author!
        </div>
      )}
    </div>
  );
}

export default AuthorList;
