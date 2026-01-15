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
import {
  useDoc,
  useFirebase,
  addDocumentNonBlocking,
  useMemoFirebase,
} from '@/firebase';
import { collection, doc, query, where } from 'firebase/firestore';
import { ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { useCollection } from '@/firebase';
import { Teacher } from '@/lib/types';

export default function EvaluationPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { firestore, user } = useFirebase();
  const [responses, setResponses] = useState<{ [key: string]: string }>({});
  const [comments, setComments] = useState('');

  const formRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'evaluationForms', params.id) : null),
    [firestore, params.id]
  );
  const { data: evaluationForm, isLoading: isLoadingForm } = useDoc(formRef);

  const teacherRef = useMemoFirebase(() => {
    if (!firestore || !evaluationForm?.teacherId) return null;
    return doc(firestore, 'teachers', evaluationForm.teacherId);
  }, [firestore, evaluationForm]);
  const { data: teacher } = useDoc<Teacher>(teacherRef);

  const questionsQuery = useMemoFirebase(() => {
    if (!firestore || !evaluationForm?.questionIds) return null;
    return query(
      collection(firestore, 'questions'),
      where('id', 'in', evaluationForm.questionIds)
    );
  }, [firestore, evaluationForm]);

  const { data: questions, isLoading: isLoadingQuestions } =
    useCollection(questionsQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !firestore) return;

    const submissionData = {
      studentId: user.uid,
      evaluationFormId: params.id,
      submissionDate: new Date().toISOString(),
      responses:
        questions?.map((q) => responses[q.id] || 'Not Answered') || [],
      comments: comments,
      teacherName: teacher?.name || 'N/A',
    };

    const submissionsCol = collection(firestore, 'evaluationSubmissions');
    addDocumentNonBlocking(submissionsCol, submissionData);

    router.push('/student');
  };

  const handleResponseChange = (questionId: string, value: string) => {
    setResponses((prev) => ({ ...prev, [questionId]: value }));
  };

  if (isLoadingForm || isLoadingQuestions) {
    return <div>Loading...</div>;
  }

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
          <CardTitle className="font-headline text-3xl">
            {evaluationForm?.name}
          </CardTitle>
          <CardDescription>{evaluationForm?.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-8">
            {questions?.map((q, index) => (
              <Card key={q.id} className="p-4 bg-muted/20">
                <Label className="font-medium text-base mb-3 block">
                  {index + 1}. {q.text}
                </Label>
                {q.type === 'likert' && (
                  <RadioGroup
                    onValueChange={(value) => handleResponseChange(q.id, value)}
                    className="flex items-center space-x-2 md:space-x-6"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem
                        value="strongly-disagree"
                        id={`q${q.id}-sd`}
                      />
                      <Label htmlFor={`q${q.id}-sd`}>Strongly Disagree</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="disagree" id={`q${q.id}-d`} />
                      <Label htmlFor={`q${q.id}-d`}>Disagree</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="neutral" id={`q${q.id}-n`} />
                      <Label htmlFor={`q${q.id}-n`}>Neutral</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="agree" id={`q${q.id}-a`} />
                      <Label htmlFor={`q${q.id}-a`}>Agree</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem
                        value="strongly-agree"
                        id={`q${q.id}-sa`}
                      />
                      <Label htmlFor={`q${q.id}-sa`}>Strongly Agree</Label>
                    </div>
                  </RadioGroup>
                )}
                {q.type === 'yes-no' && (
                  <RadioGroup
                    onValueChange={(value) => handleResponseChange(q.id, value)}
                    className="flex items-center space-x-6"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="yes" id={`q${q.id}-yes`} />
                      <Label htmlFor={`q${q.id}-yes`}>Yes</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="no" id={`q${q.id}-no`} />
                      <Label htmlFor={`q${q.id}-no`}>No</Label>
                    </div>
                  </RadioGroup>
                )}
                {q.type === 'multiple-choice' && (
                  <RadioGroup
                    onValueChange={(value) => handleResponseChange(q.id, value)}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    {q.options?.map((option: string) => (
                      <div className="flex items-center space-x-2" key={option}>
                        <RadioGroupItem
                          value={option}
                          id={`q${q.id}-${option}`}
                        />
                        <Label htmlFor={`q${q.id}-${option}`}>{option}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                )}
                {q.type === 'short-answer' && (
                  <Textarea
                    id={`q${q.id}-short`}
                    placeholder="Your answer..."
                    onChange={(e) =>
                      handleResponseChange(q.id, e.target.value)
                    }
                    className="text-base"
                  />
                )}
              </Card>
            ))}

            <div className="space-y-2">
              <Label htmlFor="comments" className="font-medium text-base">
                Additional Comments (Optional)
              </Label>
              <Textarea
                id="comments"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="What did you like or dislike about this course?"
                className="min-h-[120px] text-base"
              />
            </div>

            <CardFooter className="p-0 pt-4">
              <Button
                type="submit"
                className="w-full font-bold bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                Submit Evaluation
                <Send className="ml-2" />
              </Button>
            </CardFooter>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
