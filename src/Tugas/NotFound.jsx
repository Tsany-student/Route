import { useParams } from "react-router-dom";

export default function NotFound() {
  const params = useParams();

  return (
    <>
      <h1>Not Found</h1>
      <p>Not Found Page: {params["*"]}</p>
    </>
  );
}