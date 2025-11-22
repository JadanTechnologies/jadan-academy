
export enum UserRole {
    Admin = 'admin',
    Teacher = 'teacher',
    Student = 'student',
    Parent = 'parent',
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatarUrl?: string;
}

export interface Student {
    id: string;
    admissionNumber: string;
    name:
    string;
    class: string;
    gender: 'Male' | 'Female';
    dob: string;
    photoUrl: string;
    parentId: string;
}

export interface Teacher {
    id: string;
    name: string;
    email: string;
    subject: string;
    classAssigned: string;
}

export interface SubjectResult {
    subject: string;
    ca1: number;
    ca2: number;
    exam: number;
    total: number;
    grade: string;
    remark: string;
}

export interface TermResult {
    term: 'First' | 'Second' | 'Third';
    results: SubjectResult[];
    teacherComment: string;
    principalComment: string;
    overallTotal: number;
    overallAverage: number;
    position: number;
}

export interface SessionResult {
    sessionId: string;
    session: string; // e.g., "2023/2024"
    studentId: string;
    class: string;
    terms: TermResult[];
}
