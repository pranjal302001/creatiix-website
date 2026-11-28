import React from 'react';
import IndustryDemoPage from './IndustryDemoPage';
import ClinicApp from '../components/demo/ClinicApp';
import { clinicDemo } from '../data/clinicDemo';

// /demo/clinic: Pearlfield Dental Studio, a fictional clinic.
export default function ClinicDemo() {
    return <IndustryDemoPage demo={clinicDemo} App={ClinicApp} />;
}
