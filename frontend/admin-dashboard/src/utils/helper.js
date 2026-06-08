export const ITEMS_PER_PAGE = 7;
export const PAGE_LIMIT = 3;

export const formatName = (name) => {
  if (!name) return "";

  return name
    .split(" ")
    .map((word, i) =>
      i === 0
        ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        : word.charAt(0).toUpperCase(),
    )
    .join(" ");
};

export function formatId(value = "", maxLength = 5) {
  const formattedId = `...${String(value).slice(Number(-maxLength))}`;
  return formattedId;
}
