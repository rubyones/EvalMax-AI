import { KeywordExtractionTool } from "@/components/ai/keyword-extraction-tool";
import { SentimentAnalysisTool } from "@/components/ai/sentiment-analysis-tool";

export default function TeacherCommentsPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      <SentimentAnalysisTool />
      <KeywordExtractionTool />
    </div>
  );
}
