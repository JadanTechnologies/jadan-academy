import { Student, Teacher, SessionResult, User, UserRole, SubjectResult, TermResult } from './types';

export const MOCK_USERS: { [key in UserRole]: User } = {
    [UserRole.Admin]: { id: 'admin01', name: 'Dr. Evelyn Reed', email: 'admin@zenith.edu', role: UserRole.Admin, avatarUrl: 'https://picsum.photos/seed/admin/100/100' },
    [UserRole.Teacher]: { id: 'teacher01', name: 'Mr. David Chen', email: 'd.chen@zenith.edu', role: UserRole.Teacher, avatarUrl: 'https://picsum.photos/seed/teacher/100/100' },
    [UserRole.Student]: { id: 'student01', name: 'Alice Johnson', email: 'alice.j@zenith.edu', role: UserRole.Student, avatarUrl: 'https://picsum.photos/seed/student/100/100' },
    [UserRole.Parent]: { id: 'parent01', name: 'Sarah Johnson', email: 's.johnson@family.com', role: UserRole.Parent, avatarUrl: 'https://picsum.photos/seed/parent/100/100' },
};

export const MOCK_STUDENTS: Student[] = [
    { id: 'student01', admissionNumber: 'ZNTH/001', name: 'Alice Johnson', class: 'JSS 1', gender: 'Female', dob: '2011-05-10', photoUrl: 'https://picsum.photos/seed/student1/200/200', parentId: 'parent01' },
    { id: 'student02', admissionNumber: 'ZNTH/002', name: 'Bob Williams', class: 'JSS 1', gender: 'Male', dob: '2011-08-22', photoUrl: 'https://picsum.photos/seed/student2/200/200', parentId: 'parent02' },
    { id: 'student03', admissionNumber: 'ZNTH/003', name: 'Charlie Brown', class: 'JSS 2', gender: 'Male', dob: '2010-02-15', photoUrl: 'https://picsum.photos/seed/student3/200/200', parentId: 'parent03' },
    { id: 'student04', admissionNumber: 'ZNTH/004', name: 'Diana Miller', class: 'SSS 1', gender: 'Female', dob: '2008-11-30', photoUrl: 'https://picsum.photos/seed/student4/200/200', parentId: 'parent04' },
];

export const MOCK_TEACHERS: Teacher[] = [
    { id: 'teacher01', name: 'Mr. David Chen', email: 'd.chen@zenith.edu', subject: 'Mathematics', classAssigned: 'JSS 1' },
    { id: 'teacher02', name: 'Ms. Maria Garcia', email: 'm.garcia@zenith.edu', subject: 'English', classAssigned: 'JSS 2' },
    { id: 'teacher03', name: 'Mr. Sam O\'Connell', email: 's.oconnell@zenith.edu', subject: 'Physics', classAssigned: 'SSS 1' },
];

const generateSubjectResult = (subject: string): { result: SubjectResult, total: number } => {
    const ca1 = Math.floor(Math.random() * 19) + 2; // 2-20
    const ca2 = Math.floor(Math.random() * 19) + 2; // 2-20
    const exam = Math.floor(Math.random() * 55) + 5; // 5-60
    const total = ca1 + ca2 + exam;
    let grade = 'F';
    let remark = 'Fail';
    if (total >= 75) { grade = 'A'; remark = 'Excellent'; }
    else if (total >= 65) { grade = 'B'; remark = 'Very Good'; }
    else if (total >= 50) { grade = 'C'; remark = 'Good'; }
    else if (total >= 40) { grade = 'D'; remark = 'Pass'; }
    return { result: { subject, ca1, ca2, exam, total, grade, remark }, total };
};

const generateTermResult = (term: 'First' | 'Second' | 'Third'): TermResult => {
    const subjects = ['Mathematics', 'English', 'Basic Science', 'Social Studies', 'Computer Science'];
    const results: SubjectResult[] = [];
    let overallTotal = 0;
    subjects.forEach(subject => {
        const { result, total } = generateSubjectResult(subject);
        results.push(result);
        overallTotal += total;
    });
    return {
        term,
        results,
        teacherComment: 'A good term with consistent effort. Keep it up!',
        principalComment: 'Excellent performance. The school is proud of you.',
        overallTotal,
        overallAverage: parseFloat((overallTotal / subjects.length).toFixed(2)),
        position: Math.floor(Math.random() * 5) + 1,
    };
};

export const MOCK_RESULTS: SessionResult[] = [
    {
        sessionId: 'session01',
        session: '2023/2024',
        studentId: 'student01',
        class: 'JSS 1',
        terms: [
            generateTermResult('First'),
            generateTermResult('Second'),
            generateTermResult('Third'),
        ]
    }
];

export const SESSIONS = ['2022/2023', '2023/2024', '2024/2025'];
export const TERMS: ('First' | 'Second' | 'Third')[] = ['First', 'Second', 'Third'];
export const CLASSES = ['JSS 1', 'JSS 2', 'JSS 3', 'SSS 1', 'SSS 2', 'SSS 3'];
export const SUBJECTS = ['Mathematics', 'English', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Economics', 'Government'];

export const ANNOUNCEMENTS = [
    {
        title: "Mid-term Break Announcement",
        date: "October 15, 2024",
        snippet: "The school will be on mid-term break starting from October 26th. We wish all students a restful holiday."
    },
    {
        title: "Parent-Teacher Association (PTA) Meeting",
        date: "October 10, 2024",
        snippet: "A general PTA meeting is scheduled for November 5th to discuss student progress and upcoming school events."
    },
    {
        title: "Inter-House Sports Competition",
        date: "October 5, 2024",
        snippet: "Our annual inter-house sports competition is scheduled for December 1st. Get your sports kits ready!"
    },
    {
        title: "End of Term Examination Schedule",
        date: "September 28, 2024",
        snippet: "The end of term examination will commence on December 10th. The detailed timetable has been sent to parents."
    }
];

export const TESTIMONIALS = [
    {
        quote: "Jadan Academy has been a second home for our daughter. The teachers are incredibly supportive, and the curriculum is top-notch. We've seen a remarkable improvement in her confidence and academic performance.",
        name: "Mr. & Mrs. Adebayo",
        relation: "Parents of a JSS 2 Student",
        avatar: "https://picsum.photos/seed/parent1/100/100"
    },
    {
        quote: "The focus on both academics and extracurricular activities is what makes this school stand out. My son loves the coding club and the annual sports competition. It's a truly holistic education.",
        name: "Dr. Amina Yusuf",
        relation: "Parent of a SSS 1 Student",
        avatar: "https://picsum.photos/seed/parent2/100/100"
    },
    {
        quote: "As a student here, I feel challenged and supported. The teachers are always willing to help, and the facilities are excellent. I'm proud to be a Jadan Academy student.",
        name: "Chioma Okoro",
        relation: "SSS 3 Student",
        avatar: "https://picsum.photos/seed/student-test/100/100"
    }
];