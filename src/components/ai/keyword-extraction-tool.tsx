'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import {
  extractKeyThemes,
  type ExtractKeyThemesOutput,
} from '@/ai/flows/extract-key-themes-from-feedback';
import { Loader2 } from 'lucide-react';
import { Badge } from '../ui/badge';

const sampleFeedback = "The course structure was excellent and the lectures were very clear. I particularly enjoyed the group projects, as they helped solidify my understanding of the material. Sometimes the pace was a bit fast, but the professor's office hours were extremely helpful. The textbook was also a great resource.";

export function KeywordExtractionTool() {
  const { toast } = useToast();
  const [feedback, setFeedback] = useState(sampleFeedback);
  const [result, setResult] = useState<ExtractKeyThemesOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      const analysisResult = await extractKeyThemes({
        feedbackComments: feedback,
      });
      setResult(analysisResult);
    } catch (error) {
      console.error('Keyword extraction failed:', error);
      toast({
        variant: 'destructive',
        title: 'Extraction Failed',
        description: 'Could not extract keywords. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">Keyword Extraction</CardTitle>
        <CardDescription>
          Identify key topics and themes from student feedback.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <Textarea
          placeholder="Enter student feedback here..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          className="h-48 resize-none"
        />
        {isLoading && (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-2">Extracting...</p>
          </div>
        )}
        {result && (
          <Card className="bg-secondary">
             <CardContent className="p-4">
                <h3 className="text-sm font-semibold mb-2">Extracted Themes:</h3>
                <div className="flex flex-wrap gap-2">
                    {result.themes.map((theme, index) => (
                        <Badge key={index} variant="secondary" className="text-base">{theme}</Badge>
                    ))}
                </div>
             </CardContent>
          </Card>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleAnalyze} disabled={isLoading || !feedback} className="w-full font-bold bg-primary text-primary-foreground hover:bg-primary/90">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : null}
          Extract Keywords
        </Button>
      </CardFooter>
    </Card>
  );
}
