import React from 'react';
import IndustryDemoPage from './IndustryDemoPage';
import CoachingApp from '../components/demo/CoachingApp';
import { coachingDemo } from '../data/coachingDemo';

// /demo/coaching: Northstep Academy, a fictional coaching institute in Mumbai.
export default function CoachingDemo() {
    return <IndustryDemoPage demo={coachingDemo} App={CoachingApp} />;
}
