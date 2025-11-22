
import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import { SESSIONS, TERMS, CLASSES } from '../../constants';

const ManageResults: React.FC = () => {
    return (
        <Card>
            <h1 className="text-2xl font-bold text-neutral mb-6">Manage Results</h1>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Select label="Session" options={SESSIONS.map(s => ({ value: s, label: s }))} />
                <Select label="Term" options={TERMS.map(t => ({ value: t, label: t }))} />
                <Select label="Class" options={CLASSES.map(c => ({ value: c, label: c }))} />
                <div className="flex items-end">
                    <Button className="w-full">Load Results</Button>
                </div>
            </div>
            <div className="flex justify-between items-center mb-4">
                <p>Showing results for <strong>JSS 1</strong>, <strong>First Term</strong>, <strong>2023/2024</strong></p>
                <div className="space-x-2">
                    <Button variant="accent">Publish All</Button>
                    <Button variant="danger">Unpublish All</Button>
                </div>
            </div>
            <p className="text-center py-10 text-gray-500">Result data would be displayed here...</p>
        </Card>
    );
};

export default ManageResults;
