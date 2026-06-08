function AuthHeading({ text }) {
  return (
    <div className="text-center mb-8">
      <h1 className="text-3xl font-serif font-bold text-primary">NewsPortal</h1>
      <p className="text-muted-foreground mt-2">{text}</p>
    </div>
  );
}

export default AuthHeading;
