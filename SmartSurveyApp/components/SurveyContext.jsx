import React, { createContext, useContext, useState } from 'react';

// --- Student Info ---
const STUDENT_INFO = {
  name: 'Harshit Pandya',
  rollNumber: 'CS2024-078',
  branch: 'Computer Science & Engineering',
  semester: '5th Semester',
  college: 'Institute of Technology',
  subject: 'Mobile Application Development',
};

// --- Initial Surveys ---
const INITIAL_SURVEYS = [
  {
    id: '1',
    siteName: 'Downtown Construction Site',
    clientName: 'Sharma Builders Pvt. Ltd.',
    description: 'Annual structural inspection of the building under construction at MG Road.',
    priority: 'HIGH',
    date: '2026-07-18',
    location: 'MG Road, Bengaluru',
    createdAt: new Date('2026-07-18T08:00:00'),
  },
  {
    id: '2',
    siteName: 'Riverside Industrial Zone',
    clientName: 'GreenTech Industries',
    description: 'Environmental compliance survey for waste management protocols.',
    priority: 'MEDIUM',
    date: '2026-07-17',
    location: 'Industrial Area, Pune',
    createdAt: new Date('2026-07-17T14:30:00'),
  },
  {
    id: '3',
    siteName: 'Solar Farm Unit 7',
    clientName: 'SunPower Corp.',
    description: 'Routine maintenance check on solar panels and inverter systems.',
    priority: 'LOW',
    date: '2026-07-17',
    location: 'Rajasthan Solar Park',
    createdAt: new Date('2026-07-17T09:00:00'),
  },
];

const SurveyContext = createContext(undefined);

export function SurveyProvider({ children }) {
  const [surveys, setSurveys] = useState(INITIAL_SURVEYS);
  const [photos, setPhotos] = useState([]);
  const [lastLocation, setLastLocation] = useState(null);
  const [lastContactNumber, setLastContactNumber] = useState(null);

  const addSurvey = (surveyData) => {
    const newSurvey = {
      ...surveyData,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    setSurveys((prev) => [newSurvey, ...prev]);
    return newSurvey.id;
  };

  const editSurvey = (id, updatedData) => {
    setSurveys((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updatedData } : s))
    );
  };

  const deleteSurvey = (id) => {
    setSurveys((prev) => prev.filter((s) => s.id !== id));
  };

  const addPhoto = (photo) => {
    setPhotos((prev) => [photo, ...prev]);
  };

  const deletePhoto = (uri) => {
    setPhotos((prev) => prev.filter((p) => p.uri !== uri));
  };

  const today = new Date().toDateString();
  const todaySurveyCount = surveys.filter(
    (s) => new Date(s.createdAt).toDateString() === today
  ).length;

  return (
    <SurveyContext.Provider
      value={{
        surveys,
        addSurvey,
        editSurvey,
        deleteSurvey,
        photos,
        addPhoto,
        deletePhoto,
        student: STUDENT_INFO,
        todaySurveyCount,
        lastLocation,
        setLastLocation,
        lastContactNumber,
        setLastContactNumber,
      }}
    >
      {children}
    </SurveyContext.Provider>
  );
}

export function useSurvey() {
  const ctx = useContext(SurveyContext);
  if (!ctx) throw new Error('useSurvey must be used within SurveyProvider');
  return ctx;
}
