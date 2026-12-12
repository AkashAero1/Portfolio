import React, { useState, useEffect } from "react";
import { Container, Row } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Particle from "../Particle";
import { AiOutlineDownload } from "react-icons/ai";

// Google Drive file ID of the resume. To update the resume later, change only this value.
const RESUME_ID = "1hZ25W_Y3-qe9AwnFiu5chP_2k1RKIcrg";
const resumePreview = `https://drive.google.com/file/d/${RESUME_ID}/preview`;
const resumeDownload = `https://drive.google.com/uc?export=download&id=${RESUME_ID}`;

function ResumeNew() {
  const [width, setWidth] = useState(1200);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const DownloadButton = () => (
    <Row style={{ justifyContent: "center", position: "relative" }}>
      <Button
        variant="primary"
        href={resumeDownload}
        target="_blank"
        rel="noopener noreferrer"
        style={{ maxWidth: "250px" }}
      >
        <AiOutlineDownload />
        &nbsp;Download CV
      </Button>
    </Row>
  );

  return (
    <div>
      <Container fluid className="resume-section">
        <Particle />
        <DownloadButton />

        {/* position + zIndex lift the viewer above the fixed full-screen
            particles canvas, which otherwise swallows every click and scroll */}
        <Row
          className="resume"
          style={{ justifyContent: "center", position: "relative", zIndex: 1 }}
        >
          <iframe
            src={resumePreview}
            title="Akash Sharma CV"
            allow="autoplay"
            style={{
              width: width > 786 ? "900px" : "95vw",
              height: width > 786 ? "1150px" : "600px",
              border: "none",
              maxWidth: "100%",
            }}
          />
        </Row>

        <DownloadButton />
      </Container>
    </div>
  );
}

export default ResumeNew;
