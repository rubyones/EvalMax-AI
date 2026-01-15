'use client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const questions = [
    "The course materials (e.g., textbooks, readings, videos) were relevant and helpful.",
    "The instructor was well-prepared for classes.",
    "The instructor communicated concepts clearly.",
    "The assignments and exams accurately reflected the course content.",
    "I received timely and constructive feedback on my work.",
    "The instructor was accessible and willing to help outside of class.",
    "The overall learning environment was positive and inclusive.",
];

export default function EvaluationPage({ params }: { params: { id: string } }) {
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically submit the form data
        console.log('Evaluation submitted for id:', params.id);
        router.push('/student');
    };

  return (
    <div className="max-w-4xl mx-auto">
      <Button asChild variant="outline" className="mb-4">
        <Link href="/student">
          <ArrowLeft className="mr-2" />
          Back to Dashboard
        </Link>
      </Button>
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Course Evaluation</CardTitle>
          <CardDescription>Advanced Calculus - Mr. David Chen</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-8">
            {questions.map((q, index) => (
                <Card key={index} className="p-4 bg-muted/20">
                    <Label className="font-medium text-base mb-3 block">{index + 1}. {q}</Label>
                    <RadioGroup defaultValue="neutral" className="flex items-center space-x-2 md:space-x-6">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="strongly-disagree" id={`q${index}-sd`} />
                        <Label htmlFor={`q${index}-sd`}>Strongly Disagree</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="disagree" id={`q${index}-d`} />
                        <Label htmlFor={`q${index}-d`}>Disagree</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="neutral" id={`q${index}-n`} />
                        <Label htmlFor={`q${index}-n`}>Neutral</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="agree" id={`q${index}-a`} />
                        <Label htmlFor={`q${index}-a`}>Agree</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="strongly-agree" id={`q${index}-sa`} />
                        <Label htmlFor={`q${index}-sa`}>Strongly Agree</Label>
                      </div>
                    </RadioGroup>
                </Card>
            ))}

            <div className="space-y-2">
                <Label htmlFor="comments" className="font-medium text-base">Additional Comments (Optional)</Label>
                <Textarea id="comments" placeholder="What did you like or dislike about this course?" className="min-h-[120px] text-base"/>
            </div>
            
            <CardFooter className="p-0 pt-4">
                <Button type="submit" className="w-full font-bold bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                    Submit Evaluation
                    <Send className="ml-2"/>
                </Button>
            </CardFooter>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
