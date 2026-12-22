import React, { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { BookOpen, Bug, Code2, HelpCircle, PlusCircle, Shield, Users } from 'lucide-react';
import { Badge, Button, Card, Spinner } from '../components/ui/Primitives';
import { useToast } from '../context/ToastContext';
import { apiRequest } from '../lib/api';
import { Language } from '../types';

type AdminTab = 'analytics' | 'users' | 'courses' | 'lessons' | 'debugging' | 'challenges' | 'quizzes';

export function AdminPage() {
  const { notify } = useToast();
  const [tab, setTab] = useState<AdminTab>('analytics');
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState<any>(null);
  const [courses, setCourses] = useState<any[]>([]);
  const [lessons, setLessons] = useState<any[]>([]);

  const [cSlug, setCSlug] = useState('');
  const [cTitle, setCTitle] = useState('');
  const [cLang, setCLang] = useState<Language>('python');
  const [cSubtitle, setCSubtitle] = useState('');
  const [cDesc, setCDesc] = useState('');

  const [lCourseId, setLCourseId] = useState(1);
  const [lTitle, setLTitle] = useState('');
  const [lSlug, setLSlug] = useState('');
  const [lLang, setLLang] = useState<Language>('python');
  const [lDiff, setLDiff] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [lIntro, setLIntro] = useState('');
  const [lSimple, setLSimple] = useState('');
  const [lAnalogy, setLAnalogy] = useState('');
  const [lSyntax, setLSyntax] = useState('');
  const [lCode, setLCode] = useState('print("Hello Admin Lesson")');
  const [lOutput, setLOutput] = useState('Hello Admin Lesson');

  const [exLessonId, setExLessonId] = useState(1);
  const [exTitle, setExTitle] = useState('');
  const [exLang, setExLang] = useState<Language>('python');
  const [exCode, setExCode] = useState('');
  const [exOut, setExOut] = useState('');

  const [dSlug, setDSlug] = useState('');
  const [dTitle, setDTitle] = useState('');
  const [dLang, setDLang] = useState<Language>('python');
  const [dDiff, setDDiff] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [dCat, setDCat] = useState('Syntax errors');
  const [dDesc, setDDesc] = useState('');
  const [dBuggy, setDBuggy] = useState('');
  const [dCorrect, setDCorrect] = useState('');
  const [dExplain, setDExplain] = useState('');
  const [dInput, setDInput] = useState('');
  const [dExpected, setDExpected] = useState('');

  const [pSlug, setPSlug] = useState('');
  const [pTitle, setPTitle] = useState('');
  const [pDiff, setPDiff] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
  const [pCat, setPCat] = useState('Arrays');
  const [pDesc, setPDesc] = useState('');
  const [pPy, setPPy] = useState('print(input())');
  const [pJava, setPJava] = useState('import java.util.*; public class Main { public static void main(String[] a){ Scanner s=new Scanner(System.in); System.out.println(s.nextLine()); } }');
  const [pC, setPC] = useState('#include <stdio.h>\nint main(){ char b[64]; scanf("%63s", b); printf("%s\\n", b); return 0; }');
  const [pIn, setPIn] = useState('42');
  const [pOut, setPOut] = useState('42');

  const [qLang, setQLang] = useState<Language>('python');
  const [qDiff, setQDiff] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [qTopic, setQTopic] = useState('');
  const [qType, setQType] = useState<'mcq' | 'output_prediction' | 'find_error' | 'fill_blank'>('mcq');
  const [qPrompt, setQPrompt] = useState('');
  const [qOpts, setQOpts] = useState('Option A, Option B, Option C, Option D');
  const [qCorrect, setQCorrect] = useState('Option A');
  const [qExplain, setQExplain] = useState('');

  const loadAll = async () => {
    const [an, cs, ls] = await Promise.all([
      apiRequest<any>('/admin/analytics'),
      apiRequest<{ courses: any[] }>('/courses'),
      apiRequest<{ lessons: any[] }>('/lessons')
    ]);
    setAnalytics(an);
    setCourses(cs.courses);
    setLessons(ls.lessons);
    if (cs.courses[0]) setLCourseId(cs.courses[0].id);
    if (ls.lessons[0]) setExLessonId(ls.lessons[0].id);
    setLoading(false);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const toggleUserRole = async (u: any) => {
    const nextRole = u.role === 'admin' ? 'student' : 'admin';
    await apiRequest(`/admin/users/${u.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ role: nextRole })
    });
    notify({ title: `Updated ${u.name} to ${nextRole}`, variant: 'success' });
    loadAll();
  };

  const toggleUserActive = async (u: any) => {
    await apiRequest(`/admin/users/${u.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ isActive: !u.isActive })
    });
    notify({ title: `Account ${u.isActive ? 'disabled' : 'enabled'}`, variant: 'info' });
    loadAll();
  };

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest('/admin/courses', {
        method: 'POST',
        body: JSON.stringify({ slug: cSlug, title: cTitle, language: cLang, subtitle: cSubtitle, description: cDesc })
      });
      notify({ title: 'Course created', variant: 'success' });
      setCSlug(''); setCTitle(''); setCSubtitle(''); setCDesc('');
      loadAll();
    } catch (err) {
      notify({ title: 'Error', message: err instanceof Error ? err.message : '', variant: 'error' });
    }
  };

  const handleCreateLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest('/admin/lessons', {
        method: 'POST',
        body: JSON.stringify({
          courseId: Number(lCourseId),
          title: lTitle,
          slug: lSlug,
          language: lLang,
          difficulty: lDiff,
          introduction: lIntro,
          simpleExplanation: lSimple,
          realLifeAnalogy: lAnalogy,
          syntaxExplanation: lSyntax,
          code: lCode,
          expectedOutput: lOutput
        })
      });
      notify({ title: 'Lesson saved', variant: 'success' });
      setLTitle(''); setLSlug(''); setLIntro(''); setLSimple(''); setLAnalogy(''); setLSyntax('');
      loadAll();
    } catch (err) {
      notify({ title: 'Error', message: err instanceof Error ? err.message : '', variant: 'error' });
    }
  };

  const handleUploadExample = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest('/admin/code-examples', {
        method: 'POST',
        body: JSON.stringify({ lessonId: Number(exLessonId), title: exTitle, language: exLang, code: exCode, expectedOutput: exOut })
      });
      notify({ title: 'Code example added', variant: 'success' });
      setExTitle(''); setExCode(''); setExOut('');
    } catch (err) {
      notify({ title: 'Error', message: err instanceof Error ? err.message : '', variant: 'error' });
    }
  };

  const handleCreateDebug = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest('/admin/debugging', {
        method: 'POST',
        body: JSON.stringify({
          slug: dSlug, title: dTitle, language: dLang, difficulty: dDiff, bugCategory: dCat,
          description: dDesc, buggyCode: dBuggy, correctedCode: dCorrect, bugExplanation: dExplain,
          testInput: dInput, testExpectedOutput: dExpected
        })
      });
      notify({ title: 'Debugging challenge created', variant: 'success' });
      setDSlug(''); setDTitle(''); setDDesc(''); setDBuggy(''); setDCorrect(''); setDExplain('');
      loadAll();
    } catch (err) {
      notify({ title: 'Error', message: err instanceof Error ? err.message : '', variant: 'error' });
    }
  };

  const handleCreateChallenge = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest('/admin/challenges', {
        method: 'POST',
        body: JSON.stringify({
          slug: pSlug, title: pTitle, difficulty: pDiff, category: pCat, description: pDesc,
          pythonStarter: pPy, javaStarter: pJava, cStarter: pC, testInput: pIn, testExpectedOutput: pOut
        })
      });
      notify({ title: 'Coding challenge added', variant: 'success' });
      setPSlug(''); setPTitle(''); setPDesc('');
      loadAll();
    } catch (err) {
      notify({ title: 'Error', message: err instanceof Error ? err.message : '', variant: 'error' });
    }
  };

  const handleCreateQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest('/admin/quizzes', {
        method: 'POST',
        body: JSON.stringify({
          language: qLang, difficulty: qDiff, topic: qTopic, questionType: qType, prompt: qPrompt,
          options: qOpts.split(',').map((s) => s.trim()).filter(Boolean),
          correctAnswer: qCorrect, explanation: qExplain
        })
      });
      notify({ title: 'Quiz question saved', variant: 'success' });
      setQPrompt(''); setQExplain('');
      loadAll();
    } catch (err) {
      notify({ title: 'Error', message: err instanceof Error ? err.message : '', variant: 'error' });
    }
  };

  if (loading) return <Spinner label="Loading Admin Control Center..." />;

  const ov = analytics.overview;

  return (
    <div className="p-4 sm:p-6 lg:p-10 max-w-7xl mx-auto space-y-6">
      <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
        <div className="shrink-0">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A78BFA] whitespace-nowrap block">
            ROLE-PROTECTED ADMINISTRATION
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold flex items-center gap-2">
            <Shield className="w-6 h-6 text-[#A78BFA]" /> Admin Panel
          </h1>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['analytics', 'Analytics'],
              ['users', 'Users & Completion'],
              ['courses', 'Add Course'],
              ['lessons', 'Lessons & Code'],
              ['debugging', 'Add Debug'],
              ['challenges', 'Add Challenge'],
              ['quizzes', 'Add MCQ']
            ] as Array<[AdminTab, string]>
          ).map(([key, label]) => (
            <Button key={key} size="sm" variant={tab === key ? 'primary' : 'secondary'} onClick={() => setTab(key)}>
              {label}
            </Button>
          ))}
        </div>
      </header>

      {tab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 border border-[var(--border-subtle)] rounded-xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)] bg-[var(--bg-surface)]">
            {[
              ['Total Learners', ov.totalUsers],
              ['Published Lessons', ov.totalLessons],
              ['Debugging & Challenges', ov.totalDebugging + ov.totalChallenges],
              ['Total Submissions', `${ov.acceptedSubmissions}/${ov.totalSubmissions} Accepted`]
            ].map(([label, val]) => (
              <div key={String(label)} className="p-5">
                <p className="font-mono text-[11px] uppercase text-[var(--text-muted)]">{label}</p>
                <p className="font-display text-2xl font-bold mt-1">{val}</p>
              </div>
            ))}
          </div>

          <Card className="space-y-4">
            <h2 className="font-display font-bold text-lg">Submissions &amp; Accepted Solutions by Language</h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.submissionsByLanguage}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(161, 161, 170, 0.12)" />
                  <XAxis dataKey="language" stroke="#71717A" fontSize={12} />
                  <YAxis stroke="#71717A" fontSize={12} />
                  <Tooltip contentStyle={{ backgroundColor: '#17191E', borderRadius: '8px', border: '1px solid #30333A' }} />
                  <Bar dataKey="submissions" name="Total Submissions" fill="#6488FF" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="accepted" name="Accepted" fill="#70D6B0" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      {tab === 'users' && (
        <Card className="p-0 overflow-hidden">
          <div className="px-5 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
            <h2 className="font-display font-bold text-base flex items-center gap-2">
              <Users className="w-4 h-4 text-[#6488FF]" /> User Management &amp; Course Completion Monitor
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] font-mono text-[11px] uppercase text-[var(--text-muted)]">
                  <th className="py-3 px-4">User</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">XP / Level</th>
                  <th className="py-3 px-4">Lessons</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {analytics.users.map((u: any) => (
                  <tr key={u.id} className="hover:bg-[var(--bg-secondary)]/50">
                    <td className="py-3 px-4">
                      <p className="font-semibold">{u.name}</p>
                      <p className="text-xs text-[var(--text-muted)]">{u.email}</p>
                    </td>
                    <td className="py-3 px-4"><Badge tone={u.role === 'admin' ? 'purple' : 'blue'}>{u.role}</Badge></td>
                    <td className="py-3 px-4 font-mono text-xs">{u.xp} XP · Lv.{u.level}</td>
                    <td className="py-3 px-4 font-mono font-semibold">{u.completedLessons}</td>
                    <td className="py-3 px-4"><Badge tone={u.isActive ? 'emerald' : 'rose'}>{u.isActive ? 'Active' : 'Disabled'}</Badge></td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <Button size="sm" variant="secondary" onClick={() => toggleUserRole(u)}>
                        Make {u.role === 'admin' ? 'Student' : 'Admin'}
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => toggleUserActive(u)}>
                        {u.isActive ? 'Disable' : 'Enable'}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'courses' && (
        <Card>
          <form onSubmit={handleCreateCourse} className="space-y-4 max-w-2xl">
            <h2 className="font-display font-bold text-lg flex items-center gap-2"><PlusCircle className="w-4 h-4 text-[#6488FF]" /> Add Programming Course</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <input required placeholder="Slug (e.g. java-algorithms)" value={cSlug} onChange={(e) => setCSlug(e.target.value)} className="px-3.5 py-2 rounded-lg cm-elevated text-sm" />
              <select value={cLang} onChange={(e) => setCLang(e.target.value as Language)} className="px-3.5 py-2 rounded-lg cm-elevated text-sm">
                <option value="python">Python</option><option value="java">Java</option><option value="c">C</option>
              </select>
            </div>
            <input required placeholder="Course Title" value={cTitle} onChange={(e) => setCTitle(e.target.value)} className="w-full px-3.5 py-2 rounded-lg cm-elevated text-sm" />
            <input required placeholder="Subtitle" value={cSubtitle} onChange={(e) => setCSubtitle(e.target.value)} className="w-full px-3.5 py-2 rounded-lg cm-elevated text-sm" />
            <textarea required rows={3} placeholder="Course Description" value={cDesc} onChange={(e) => setCDesc(e.target.value)} className="w-full px-3.5 py-2 rounded-lg cm-elevated text-sm" />
            <Button type="submit">Create Course</Button>
          </form>
        </Card>
      )}

      {tab === 'lessons' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-7 min-w-0">
            <form onSubmit={handleCreateLesson} className="space-y-3">
              <h2 className="font-display font-bold text-lg flex items-center gap-2"><BookOpen className="w-4 h-4 text-[#6488FF]" /> Add / Update Lesson</h2>
              <div className="grid sm:grid-cols-4 gap-2.5">
                <select value={lCourseId} onChange={(e) => setLCourseId(Number(e.target.value))} className="sm:col-span-2 px-3 py-2 rounded-lg cm-elevated text-xs sm:text-sm truncate">
                  {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
                <select value={lLang} onChange={(e) => setLLang(e.target.value as Language)} className="px-3 py-2 rounded-lg cm-elevated text-xs sm:text-sm">
                  <option value="python">Python</option><option value="java">Java</option><option value="c">C</option>
                </select>
                <select value={lDiff} onChange={(e) => setLDiff(e.target.value as any)} className="px-3 py-2 rounded-lg cm-elevated text-xs sm:text-sm">
                  <option value="Beginner">Beginner</option><option value="Intermediate">Intermediate</option><option value="Advanced">Advanced</option>
                </select>
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5">
                <input required placeholder="Lesson Title" value={lTitle} onChange={(e) => setLTitle(e.target.value)} className="px-3 py-2 rounded-lg cm-elevated text-sm" />
                <input required placeholder="Slug (unique)" value={lSlug} onChange={(e) => setLSlug(e.target.value)} className="px-3 py-2 rounded-lg cm-elevated text-sm" />
              </div>
              <textarea required rows={2} placeholder="Introduction (min 10 chars)" value={lIntro} onChange={(e) => setLIntro(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm" />
              <textarea required rows={2} placeholder="Simple English Explanation" value={lSimple} onChange={(e) => setLSimple(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm" />
              <input required placeholder="Real-life Analogy" value={lAnalogy} onChange={(e) => setLAnalogy(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm" />
              <input required placeholder="Syntax Explanation" value={lSyntax} onChange={(e) => setLSyntax(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm" />
              <textarea required rows={3} placeholder="Code Example" value={lCode} onChange={(e) => setLCode(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated font-mono text-xs" />
              <input placeholder="Expected Output" value={lOutput} onChange={(e) => setLOutput(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated font-mono text-xs" />
              <Button type="submit">Save Lesson</Button>
            </form>
          </Card>

          <Card className="lg:col-span-5 min-w-0">
            <form onSubmit={handleUploadExample} className="space-y-3">
              <h2 className="font-display font-bold text-lg flex items-center gap-2"><Code2 className="w-4 h-4 text-[#70D6B0]" /> Upload Code Example</h2>
              <select value={exLessonId} onChange={(e) => setExLessonId(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm">
                {lessons.map((l) => <option key={l.id} value={l.id}>{l.language.toUpperCase()} · {l.title}</option>)}
              </select>
              <div className="grid grid-cols-2 gap-2">
                <input required placeholder="Example Title" value={exTitle} onChange={(e) => setExTitle(e.target.value)} className="px-3 py-2 rounded-lg cm-elevated text-sm" />
                <select value={exLang} onChange={(e) => setExLang(e.target.value as Language)} className="px-3 py-2 rounded-lg cm-elevated text-sm">
                  <option value="python">Python</option><option value="java">Java</option><option value="c">C</option>
                </select>
              </div>
              <textarea required rows={5} placeholder="Source Code" value={exCode} onChange={(e) => setExCode(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated font-mono text-xs" />
              <input placeholder="Expected Output" value={exOut} onChange={(e) => setExOut(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated font-mono text-xs" />
              <Button type="submit" variant="secondary">Upload Example</Button>
            </form>
          </Card>
        </div>
      )}

      {tab === 'debugging' && (
        <Card>
          <form onSubmit={handleCreateDebug} className="space-y-3 max-w-3xl">
            <h2 className="font-display font-bold text-lg flex items-center gap-2"><Bug className="w-4 h-4 text-[#F0A36B]" /> Create Debugging Question</h2>
            <div className="grid sm:grid-cols-3 gap-2.5">
              <input required placeholder="Slug" value={dSlug} onChange={(e) => setDSlug(e.target.value)} className="px-3 py-2 rounded-lg cm-elevated text-sm" />
              <select value={dLang} onChange={(e) => setDLang(e.target.value as Language)} className="px-3 py-2 rounded-lg cm-elevated text-sm">
                <option value="python">Python</option><option value="java">Java</option><option value="c">C</option>
              </select>
              <select value={dDiff} onChange={(e) => setDDiff(e.target.value as any)} className="px-3 py-2 rounded-lg cm-elevated text-sm">
                <option value="Beginner">Beginner</option><option value="Intermediate">Intermediate</option><option value="Advanced">Advanced</option>
              </select>
            </div>
            <div className="grid sm:grid-cols-2 gap-2.5">
              <input required placeholder="Title" value={dTitle} onChange={(e) => setDTitle(e.target.value)} className="px-3 py-2 rounded-lg cm-elevated text-sm" />
              <input required placeholder="Bug Category" value={dCat} onChange={(e) => setDCat(e.target.value)} className="px-3 py-2 rounded-lg cm-elevated text-sm" />
            </div>
            <textarea required rows={2} placeholder="Problem Description" value={dDesc} onChange={(e) => setDDesc(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm" />
            <div className="grid sm:grid-cols-2 gap-3">
              <textarea required rows={4} placeholder="Buggy Source Code" value={dBuggy} onChange={(e) => setDBuggy(e.target.value)} className="px-3 py-2 rounded-lg cm-elevated font-mono text-xs" />
              <textarea required rows={4} placeholder="Corrected Solution Code" value={dCorrect} onChange={(e) => setDCorrect(e.target.value)} className="px-3 py-2 rounded-lg cm-elevated font-mono text-xs" />
            </div>
            <input required placeholder="Bug Explanation" value={dExplain} onChange={(e) => setDExplain(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm" />
            <div className="grid sm:grid-cols-2 gap-2.5">
              <input placeholder="Test Input (stdin)" value={dInput} onChange={(e) => setDInput(e.target.value)} className="px-3 py-2 rounded-lg cm-elevated font-mono text-xs" />
              <input required placeholder="Expected Output" value={dExpected} onChange={(e) => setDExpected(e.target.value)} className="px-3 py-2 rounded-lg cm-elevated font-mono text-xs" />
            </div>
            <Button type="submit">Publish Debugging Question</Button>
          </form>
        </Card>
      )}

      {tab === 'challenges' && (
        <Card>
          <form onSubmit={handleCreateChallenge} className="space-y-3 max-w-3xl">
            <h2 className="font-display font-bold text-lg flex items-center gap-2"><Code2 className="w-4 h-4 text-[#6488FF]" /> Add Coding Challenge</h2>
            <div className="grid sm:grid-cols-3 gap-2.5">
              <input required placeholder="Slug" value={pSlug} onChange={(e) => setPSlug(e.target.value)} className="px-3 py-2 rounded-lg cm-elevated text-sm" />
              <select value={pDiff} onChange={(e) => setPDiff(e.target.value as any)} className="px-3 py-2 rounded-lg cm-elevated text-sm">
                <option value="Easy">Easy</option><option value="Medium">Medium</option><option value="Hard">Hard</option>
              </select>
              <input required placeholder="Category (e.g. Arrays)" value={pCat} onChange={(e) => setPCat(e.target.value)} className="px-3 py-2 rounded-lg cm-elevated text-sm" />
            </div>
            <input required placeholder="Challenge Title" value={pTitle} onChange={(e) => setPTitle(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm" />
            <textarea required rows={3} placeholder="Problem Statement" value={pDesc} onChange={(e) => setPDesc(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm" />
            <textarea required rows={2} placeholder="Python Starter" value={pPy} onChange={(e) => setPPy(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated font-mono text-xs" />
            <textarea required rows={2} placeholder="Java Starter" value={pJava} onChange={(e) => setPJava(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated font-mono text-xs" />
            <textarea required rows={2} placeholder="C Starter" value={pC} onChange={(e) => setPC(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated font-mono text-xs" />
            <div className="grid sm:grid-cols-2 gap-2.5">
              <input placeholder="Test Input" value={pIn} onChange={(e) => setPIn(e.target.value)} className="px-3 py-2 rounded-lg cm-elevated font-mono text-xs" />
              <input required placeholder="Expected Output" value={pOut} onChange={(e) => setPOut(e.target.value)} className="px-3 py-2 rounded-lg cm-elevated font-mono text-xs" />
            </div>
            <Button type="submit">Publish Coding Challenge</Button>
          </form>
        </Card>
      )}

      {tab === 'quizzes' && (
        <Card>
          <form onSubmit={handleCreateQuiz} className="space-y-3 max-w-2xl">
            <h2 className="font-display font-bold text-lg flex items-center gap-2"><HelpCircle className="w-4 h-4 text-[#A78BFA]" /> Create Quiz Question</h2>
            <div className="grid sm:grid-cols-3 gap-2.5">
              <select value={qLang} onChange={(e) => setQLang(e.target.value as Language)} className="px-3 py-2 rounded-lg cm-elevated text-sm">
                <option value="python">Python</option><option value="java">Java</option><option value="c">C</option>
              </select>
              <select value={qDiff} onChange={(e) => setQDiff(e.target.value as any)} className="px-3 py-2 rounded-lg cm-elevated text-sm">
                <option value="Beginner">Beginner</option><option value="Intermediate">Intermediate</option><option value="Advanced">Advanced</option>
              </select>
              <select value={qType} onChange={(e) => setQType(e.target.value as any)} className="px-3 py-2 rounded-lg cm-elevated text-sm">
                <option value="mcq">MCQ</option><option value="output_prediction">Output Prediction</option><option value="find_error">Find Error</option><option value="fill_blank">Fill Blank</option>
              </select>
            </div>
            <input required placeholder="Topic Name" value={qTopic} onChange={(e) => setQTopic(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm" />
            <textarea required rows={2} placeholder="Question Prompt" value={qPrompt} onChange={(e) => setQPrompt(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm" />
            <input required placeholder="Comma-separated Options" value={qOpts} onChange={(e) => setQOpts(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm" />
            <input required placeholder="Exact Correct Answer" value={qCorrect} onChange={(e) => setQCorrect(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm" />
            <input required placeholder="Explanation" value={qExplain} onChange={(e) => setQExplain(e.target.value)} className="w-full px-3 py-2 rounded-lg cm-elevated text-sm" />
            <Button type="submit">Add Quiz Question</Button>
          </form>
        </Card>
      )}
    </div>
  );
}
