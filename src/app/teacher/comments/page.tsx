import { KeywordExtractionTool } from "@/components/ai/keyword-extraction-tool";
import { SentimentAnalysisTool } from "@/components/ai/sentiment-analysis-tool";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";

export default function TeacherCommentsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-start gap-4">
          <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <MessageSquare className="size-6" />
          </div>
          <div>
            <CardTitle className="font-headline text-2xl">Feedback Analysis Tools</CardTitle>
            <CardDescription>
              Use AI to gain insights from qualitative student feedback.
            </CardDescription>
          </div>
        </CardHeader>
      </Card>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <SentimentAnalysisTool />
        <KeywordExtractionTool />
      </div>
    </div>
  );
}
