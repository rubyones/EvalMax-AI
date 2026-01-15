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
  analyzeStudentFeedbackSentiment,
  type AnalyzeStudentFeedbackSentimentOutput,
} from '@/ai/flows/analyze-student-feedback-sentiment';
import { Loader2, Smile, Meh, Frown } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';

const sampleFeedback = "The professor was really engaging and made complex topics easy to understand. I loved the hands-on projects. However, the final exam was a bit too difficult and didn't seem to cover the material we focused on in class.";

export function SentimentAnalysisTool() {
  const { toast } = useToast();
  const [feedback, setFeedback] = useState(sampleFeedback);
  const [result, setResult] =
    useState<AnalyzeStudentFeedbackSentimentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      const analysisResult = await analyzeStudentFeedbackSentiment({
        feedbackComments: feedback,
      });
      setResult(analysisResult);
    } catch (error) {
      console.error('Sentiment analysis failed:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Could not analyze sentiment. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getSentimentIcon = (sentiment: 'positive' | 'neutral' | 'negative') => {
    switch (sentiment) {
      case 'positive':
        return <Smile className="h-12 w-12 text-green-500" />;
      case 'neutral':
        return <Meh className="h-12 w-12 text-yellow-500" />;
      case 'negative':
        return <Frown className="h-12 w-12 text-red-500" />;
    }
  };
  
  const getSentimentColor = (sentiment: 'positive' | 'neutral' | 'negative') => {
    switch (sentiment) {
        case 'positive': return 'bg-green-500';
        case 'neutral': return 'bg-yellow-500';
        case 'negative': return 'bg-red-500';
    }
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">Sentiment Analysis</CardTitle>
        <CardDescription>
          Paste student comments to assess the overall tone.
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
            <p className="ml-2">Analyzing...</p>
          </div>
        )}
        {result && (
          <Card className="bg-secondary">
            <CardContent className="p-4 flex items-center gap-4">
              {getSentimentIcon(result.sentiment)}
              <div className="flex-grow">
                 <div className="flex justify-between items-center mb-1">
                    <Badge variant={result.sentiment === 'positive' ? 'default' : result.sentiment === 'negative' ? 'destructive' : 'secondary'}
                        className={`${getSentimentColor(result.sentiment)} text-white`}>
                        {result.sentiment.charAt(0).toUpperCase() + result.sentiment.slice(1)}
                    </Badge>
                    <span className="text-sm font-medium font-headline">{(result.confidence * 100).toFixed(0)}% <span className="text-muted-foreground">Confidence</span></span>
                 </div>
                <Progress value={result.confidence * 100} className="h-2 [&>div]:bg-primary" />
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
          Analyze Sentiment
        </Button>
      </CardFooter>
    </Card>
  );
}
