export default function ErrorMessage({ message }) {
  return (
    <div style={{color: "#d12c2c", textAlign: "center", fontWeight: "bold"}} className="mt-3">
      {message}
    </div>
  );
}
