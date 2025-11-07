import { Spinner } from 'react-bootstrap';

export default function Loading() {
  return (
    <div style={{textAlign: "center", margin: "2rem auto"}}>
      <Spinner animation="border" variant="primary" />
    </div>
  );
}
