import React from "react";

const Footer = () => {
  return (
    <footer style={{ marginTop: "50px", padding: "10px", background: "#f4f4f4", textAlign: "center" }}>
      <p>© {new Date().getFullYear()} Hey App. All Rights Reserved.</p>
    </footer>
  );
};

export default Footer;
