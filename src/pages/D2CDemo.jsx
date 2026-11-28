import React from 'react';
import IndustryDemoPage from './IndustryDemoPage';
import D2CApp from '../components/demo/D2CApp';
import { d2cDemo } from '../data/d2cDemo';

// /demo/d2c: Kesarwood, a fictional skincare brand that sells online.
export default function D2CDemo() {
    return <IndustryDemoPage demo={d2cDemo} App={D2CApp} />;
}
