'use client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, doc, writeBatch } from 'firebase/firestore';
import { EvaluationForm, Question, Teacher } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import React, { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, FileText, ListChecks, Pencil, Trash2 } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { addDocumentNonBlocking, setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

// Reusable Form Dialog for Questions
function QuestionForm({
  question,
  onSave,
  trigger,
}: {
  question?: Question;
  onSave: (data: Omit<Question, 'id'> | Question) => void;
  trigger: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState(question?.text || '');
  const [type, setType] = useState<Question['type']>(
    question?.type || 'Likert'
  );
  const [category, setCategory] = useState<Question['category']>(
    question?.category || 'Teaching Effectiveness'
  );

  const handleSubmit = () => {
    const questionData = {
      text,
      type,
      category,
    };
    if (question?.id) {
        onSave({ ...questionData, id: question.id });
    } else {
        onSave(questionData)
    }
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {question ? 'Edit Question' : 'Create New Question'}
          </DialogTitle>
          <DialogDescription>
            This question can be reused across multiple evaluation forms.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="q-text">Question Text</Label>
            <Textarea
              id="q-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g., The teacher explains lessons clearly."
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="q-type">Question Type</Label>
            <Select onValueChange={(v) => setType(v as any)} value={type}>
              <SelectTrigger id="q-type">
                <SelectValue placeholder="Select a type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Likert">Likert Scale</SelectItem>
                <SelectItem value="YesNo">Yes/No</SelectItem>
                <SelectItem value="ShortAnswer">Short Answer</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="q-category">Category</Label>
            <Select onValueChange={(v) => setCategory(v as any)} value={category}>
              <SelectTrigger id="q-category">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Teaching Effectiveness">
                  Teaching Effectiveness
                </SelectItem>
                <SelectItem value="Communication">Communication</SelectItem>
                <SelectItem value="Classroom Management">
                  Classroom Management
                </SelectItem>
                <SelectItem value="Support">Support</SelectItem>
                <SelectItem value="Professionalism">Professionalism</SelectItem>
                <SelectItem value="Comments">Comments</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Save Question</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Reusable Form Dialog for Evaluation Forms
function EvaluationFormDialog({
  evaluationForm,
  teachers,
  questions,
  onSave,
  trigger,
}: {
  evaluationForm?: EvaluationForm;
  teachers: Teacher[];
  questions: Question[];
  onSave: (data: Omit<EvaluationForm, 'id'> | EvaluationForm) => void;
  trigger: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [subject, setSubject] = useState(evaluationForm?.subject || '');
  const [description, setDescription] = useState(
    evaluationForm?.description || ''
  );
  const [teacherId, setTeacherId] = useState(evaluationForm?.teacherId || '');
  const [status, setStatus] = useState<EvaluationForm['status']>(
    evaluationForm?.status || 'Active'
  );
  const [dueDate, setDueDate] = useState<Date | undefined>(
    evaluationForm?.dueDate ? new Date(evaluationForm.dueDate) : undefined
  );
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<string[]>(
    evaluationForm?.questionIds || []
  );

  const handleSubmit = () => {
    if (!dueDate) return;
    const formData = {
      subject,
      description,
      teacherId,
      status,
      dueDate: format(dueDate, 'yyyy-MM-dd'),
      questionIds: selectedQuestionIds,
    };

    if(evaluationForm?.id) {
        onSave({ ...formData, id: evaluationForm.id });
    } else {
        onSave(formData);
    }
    setIsOpen(false);
  };
  
  const handleQuestionToggle = (questionId: string, checked: boolean | 'indeterminate') => {
      if(checked) {
        setSelectedQuestionIds(prev => [...prev, questionId])
      } else {
        setSelectedQuestionIds(prev => prev.filter(id => id !== questionId))
      }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {evaluationForm ? 'Edit Form' : 'Create New Evaluation Form'}
          </DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="form-subject">Subject/Course Name</Label>
              <Input
                id="form-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="form-desc">Description</Label>
              <Textarea
                id="form-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="form-teacher">Teacher</Label>
              <Select onValueChange={setTeacherId} value={teacherId}>
                <SelectTrigger id="form-teacher">
                  <SelectValue placeholder="Assign a teacher" />
                </SelectTrigger>
                <SelectContent>
                  {teachers.map((t) => (
                    <SelectItem key={t.id} value={t.id}>
                      {t.firstName} {t.lastName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="form-status">Status</Label>
                    <Select onValueChange={(v) => setStatus(v as any)} value={status}>
                        <SelectTrigger id="form-status">
                            <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Active">Active</SelectItem>
                            <SelectItem value="Archived">Archived</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="form-due-date">Due Date</Label>
                     <Popover>
                        <PopoverTrigger asChild>
                        <Button
                            variant={"outline"}
                            className={cn(
                            "w-full justify-start text-left font-normal",
                            !dueDate && "text-muted-foreground"
                            )}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dueDate ? format(dueDate, "PPP") : <span>Pick a date</span>}
                        </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar
                                mode="single"
                                selected={dueDate}
                                onSelect={setDueDate}
                                initialFocus
                            />
                        </PopoverContent>
                    </Popover>
                </div>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Questions</Label>
            <Card className="h-[320px]">
                <CardContent className="p-2 h-full overflow-y-auto">
                    {questions.map(q => (
                        <div key={q.id} className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted">
                            <Checkbox id={`q-${q.id}`} 
                                checked={selectedQuestionIds.includes(q.id)}
                                onCheckedChange={(c) => handleQuestionToggle(q.id, c)}
                            />
                            <label htmlFor={`q-${q.id}`} className="text-sm font-medium leading-none flex-1 cursor-pointer">
                                {q.text}
                            </label>
                            <Badge variant="outline" className="text-xs">{q.category}</Badge>
                        </div>
                    ))}
                </CardContent>
            </Card>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Save Form</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


export default function FormsPage() {
  const { firestore } = useFirebase();
  const { toast } = useToast();

  const formsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'evaluationForms') : null),
    [firestore]
  );
  const questionsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'questions') : null),
    [firestore]
  );
  const teachersQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'teachers') : null),
    [firestore]
  );

  const { data: forms, isLoading: l1 } = useCollection<EvaluationForm>(formsQuery);
  const { data: questions, isLoading: l2 } = useCollection<Question>(questionsQuery);
  const { data: teachers, isLoading: l3 } = useCollection<Teacher>(teachersQuery);

  const handleSaveQuestion = (data: Omit<Question, 'id'> | Question) => {
    if (!firestore) return;
    try {
        if('id' in data) { // Editing
             const questionRef = doc(firestore, 'questions', data.id);
             setDocumentNonBlocking(questionRef, data, { merge: true });
             toast({ title: "Question updated successfully!" });
        } else { // Creating
            const newDocRef = doc(collection(firestore, 'questions'));
            const questionDataWithId = { ...data, id: newDocRef.id };
            setDocumentNonBlocking(newDocRef, questionDataWithId, {});
            toast({ title: "Question created successfully!" });
        }
    } catch (error: any) {
        toast({ variant: 'destructive', title: "Error saving question", description: error.message });
    }
  };

  const handleSaveForm = (data: Omit<EvaluationForm, 'id'> | EvaluationForm) => {
     if (!firestore) return;
    try {
        if('id' in data) { // Editing
             const formRef = doc(firestore, 'evaluationForms', data.id);
             setDocumentNonBlocking(formRef, data, { merge: true });
             toast({ title: "Form updated successfully!" });
        } else { // Creating
            const newDocRef = doc(collection(firestore, 'evaluationForms'));
            const formDataWithId = { ...data, id: newDocRef.id };
            setDocumentNonBlocking(newDocRef, formDataWithId, {});
            toast({ title: "Form created successfully!" });
        }
    } catch (error: any) {
        toast({ variant: 'destructive', title: "Error saving form", description: error.message });
    }
  }
  
  const handleDelete = async (collectionName: string, id: string) => {
      if (!firestore) return;
      if(!window.confirm(`Are you sure you want to delete this item?`)) return;

      try {
          const batch = writeBatch(firestore);
          const docRef = doc(firestore, collectionName, id);
          batch.delete(docRef);
          await batch.commit();
          toast({ title: "Item deleted successfully" });
      } catch (error: any) {
          toast({ variant: 'destructive', title: "Error deleting item", description: error.message });
      }
  }

  const isLoading = l1 || l2 || l3;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Questions Management */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-headline text-2xl flex items-center gap-2"><ListChecks /> Question Bank</CardTitle>
              <CardDescription>
                Create and manage questions for all evaluations.
              </CardDescription>
            </div>
            <QuestionForm
              onSave={handleSaveQuestion}
              trigger={
                <Button size="sm">
                  <PlusCircle className="mr-2" /> Add Question
                </Button>
              }
            />
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Question Text</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {questions?.map((q) => (
                  <TableRow key={q.id}>
                    <TableCell className="max-w-xs truncate">{q.text}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{q.type}</Badge>
                    </TableCell>
                    <TableCell className="flex gap-2">
                        <QuestionForm question={q} onSave={handleSaveQuestion} trigger={<Button variant="ghost" size="icon"><Pencil className="size-4" /></Button>} />
                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete('questions', q.id)}><Trash2 className="size-4" /></Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Forms Management */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
             <div>
                <CardTitle className="font-headline text-2xl flex items-center gap-2"><FileText /> Evaluation Forms</CardTitle>
                <CardDescription>
                    Build and manage evaluation forms.
                </CardDescription>
            </div>
             <EvaluationFormDialog teachers={teachers || []} questions={questions || []} onSave={handleSaveForm} trigger={
                 <Button size="sm">
                  <PlusCircle className="mr-2" /> Add Form
                </Button>
             } />
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Questions</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                 {forms?.map((f) => (
                  <TableRow key={f.id}>
                    <TableCell className="font-medium">{f.subject}</TableCell>
                    <TableCell>
                         <Badge
                          variant={
                            f.status === 'Active' ? 'default' : 'secondary'
                          }
                          className={`transition-colors ${
                            f.status === 'Active'
                              ? 'bg-green-100 text-green-800 border-green-200'
                              : 'bg-gray-100 text-gray-800 border-gray-200'
                          }`}
                        >
                          {f.status}
                        </Badge>
                    </TableCell>
                    <TableCell>
                        {f.questionIds?.length || 0}
                    </TableCell>
                    <TableCell className="flex gap-2">
                        <EvaluationFormDialog evaluationForm={f} teachers={teachers || []} questions={questions || []} onSave={handleSaveForm} trigger={<Button variant="ghost" size="icon"><Pencil className="size-4" /></Button>} />
                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete('evaluationForms', f.id)}><Trash2 className="size-4" /></Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
