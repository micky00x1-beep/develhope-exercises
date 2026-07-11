import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

function FocusableInput() {
  return (
    <div style={{ width: "300px" }}>
      <Form.Control
        type="text"
        placeholder="Scrivi qualcosa..."
      />

      <br />

      <Button variant="primary">
        Focus
      </Button>
    </div>
  );
}

export default FocusableInput;