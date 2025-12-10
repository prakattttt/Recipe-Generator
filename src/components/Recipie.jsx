import ReactMarkdown from "react-markdown";

export default function Recipie(props) {
  return (
    <section className="recommendation-section">
      <ReactMarkdown>{props.recipie}</ReactMarkdown>
    </section>
  );
}
