export const getData = async () => {
  const res = await fetch("http://localhost:5000/api/data");
  return await res.json();
};
