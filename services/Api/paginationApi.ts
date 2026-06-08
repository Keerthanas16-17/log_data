export const fetchPagination = async () => {
  const res = await fetch(`https://dummyjson.com/c/5efd-97b7-4077-bd29`);

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  const data = await res.json();

  console.log(" Data:", data);

  return data;
};
