import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-student-feedback-sentiment.ts';
import '@/ai/flows/extract-key-themes-from-feedback.ts';