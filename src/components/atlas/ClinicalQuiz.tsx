import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { RotateCcw, CheckCircle2, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { REVISION_TOPICS, scoreAnswers, type RevisionQuestion } from "@/content/revision-bank";

export function ClinicalQuiz({ questions }: { questions: RevisionQuestion[] }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [finished, setFinished] = useState(false);
  const question = questions[index];
  const score = scoreAnswers(questions, answers);
  const restart = () => { setIndex(0); setAnswers({}); setFinished(false); };
  if (!questions.length) return <p className="mt-6 text-muted-foreground">No questions match these choices.</p>;
  if (finished || !question) return (
    <section className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-card" aria-label="Quiz results">
      <CheckCircle2 className="size-8 text-primary" />
      <h2 className="mt-3 text-2xl">Session complete</h2>
      <p className="mt-2 text-lg">Score: {score} / {questions.length}</p>
      <p className="mt-1 text-sm text-muted-foreground">Review your answers and revisit the teaching chapters.</p>
      <ul className="mt-5 space-y-3">{questions.map(q => <li key={q.id} className="rounded-lg border border-border p-3">
        <p className="text-sm">{answers[q.id] === q.answer ? "Correct" : "Incorrect"} · {q.stem}</p>
        <p className="mt-1 text-sm text-muted-foreground">Answer: {q.options.find(o => o.id === q.answer)?.text}</p>
        <Link to="/procedures/$slug" params={{ slug: q.chapter }} className="mt-2 inline-block text-sm text-primary underline">Review chapter</Link>
      </li>)}</ul>
      <Button className="mt-5" onClick={restart}><RotateCcw /> Retry questions</Button>
    </section>
  );
  const picked = answers[question.id];
  const correct = picked === question.answer;
  return (
    <section className="mt-6 min-w-0 rounded-2xl border border-border bg-card p-5 shadow-card sm:p-7" aria-label="Clinical question">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <p>Question {index + 1} of {questions.length} · {question.format.toUpperCase()}</p>
        <p>Score: {score} / {Object.keys(answers).length}</p>
      </div>
      <p className="mt-3 text-sm font-medium text-primary">{REVISION_TOPICS.find(t => t.id === question.topic)?.label}</p>
      {question.format === "emq" && <div className="mt-3 rounded-lg bg-primary/10 p-3 text-sm">
        <p className="font-medium">Shared option list: {question.group}</p>
        <p className="mt-1">Choose the single best option for each case. Options may be used once, more than once, or not at all.</p>
      </div>}
      <h2 className="mt-4 text-xl leading-relaxed">{question.stem}</h2>
      <div className="mt-5 space-y-2" role="group" aria-label="Answer options">
        {question.options.map(option => <button key={option.id} type="button" disabled={Boolean(picked)}
          onClick={() => setAnswers(prev => prev[question.id] ? prev : { ...prev, [question.id]: option.id })}
          className={`flex w-full gap-3 rounded-lg border p-3 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary ${picked ? option.id === question.answer ? "border-primary bg-primary/10" : option.id === picked ? "border-destructive bg-destructive/10" : "border-border text-muted-foreground" : "border-border hover:border-primary"}`}>
          <span className="shrink-0 font-semibold">{option.id}.</span><span className="min-w-0">{option.text}</span>
        </button>)}
      </div>
      {picked && <div className="mt-5" aria-live="polite">
        <div className={`rounded-lg border p-4 ${correct ? "border-primary bg-primary/10" : "border-destructive bg-destructive/10"}`}>
          <h3 className="font-semibold">{correct ? "Correct" : "Not quite"} — answer {question.answer}</h3>
          <p className="mt-2 text-sm leading-relaxed">{question.rationale}</p>
        </div>
        <details className="mt-4 rounded-lg border border-border p-3">
          <summary className="cursor-pointer text-sm font-medium">Why the other options differ</summary>
          <ul className="mt-3 space-y-3 text-sm">{question.options.map(o => <li key={o.id}><strong>{o.id}. {o.text}</strong><p className="mt-1 text-muted-foreground">{o.explanation}</p></li>)}</ul>
        </details>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <Link to="/procedures/$slug" params={{ slug: question.chapter }} className="inline-flex items-center gap-2 text-sm text-primary underline"><BookOpen className="size-4" /> Read supporting chapter</Link>
          <Button onClick={() => index + 1 === questions.length ? setFinished(true) : setIndex(i => i + 1)}>{index + 1 === questions.length ? "See results" : "Next question"}</Button>
        </div>
      </div>}
    </section>
  );
}
