import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';
import { useGSAP } from '@gsap/react';

// Register once at the application boundary; GSAP ignores duplicate registrations.
gsap.registerPlugin(ScrollTrigger, Flip, SplitText, CustomEase, useGSAP);
CustomEase.create('smooth', '0.65,0,0.35,1');
CustomEase.create('expo-soft', '0.16,1,0.3,1');

export { gsap, ScrollTrigger, Flip, SplitText, useGSAP };
