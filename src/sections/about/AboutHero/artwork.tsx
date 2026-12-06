'use client';

import { useId } from 'react';
import styles from './AboutHero.module.css';

/**
 * About hero artwork, exported from Figma (Desktop-about: clock 310:5636, globe 310:5646, cats
 * 310:5657 and 310:5672, upright: CSS rotates the cats). Geometry only; colors come from tokens in
 * CSS (dark, light, blue). Masks get unique ids (useId).
 */

export function GlobeArtwork({ className }: { className?: string }) {
  const mask = useId().replace(/:/g, '');
  return (
    <svg className={className} viewBox="0 0 230 230" aria-hidden="true" focusable="false">
      <path d="M98 6L152 14L192 42L220 88L224 132L206 180L168 214L116 226L64 216L26 186L6 138L10 84L38 38L98 6Z" className={styles.light}/>
      <mask id={mask} style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="6" y="6" width="218" height="220">
      <path d="M98 6L152 14L192 42L220 88L224 132L206 180L168 214L116 226L64 216L26 186L6 138L10 84L38 38L98 6Z" className={styles.light}/>
      </mask>
      <g mask={`url(#${mask})`}>
      <path d="M10 60L28 40L50 30L70 34L78 24L96 26L90 42L84 54L96 58L106 44L118 50L112 64L100 72L96 84L100 98L94 100L88 88H74L70 96L78 100L82 106L92 118L88 124L78 114L64 100L54 86L44 72L28 66L10 60Z" className={styles.dark}/>
      <path d="M106 16L128 8L142 14L136 30L124 40L114 34L106 16Z" className={styles.dark}/>
      <path d="M92 124H108L122 130L136 138L146 148L140 164L128 176L116 190L108 206L102 222L96 212L94 190L92 170L86 152L84 138L92 124Z" className={styles.dark}/>
      <path d="M150 44L158 38L162 50L154 56L150 44Z" className={styles.dark}/>
      <path d="M148 72L146 62L156 60L160 50L170 46L172 34L180 24L192 16L206 20L198 32L196 44L208 36L232 28V62L210 66L202 74L194 66L196 78L188 70L176 64L166 70L160 76L148 72Z" className={styles.dark}/>
      <path d="M150 82L164 78L180 82L196 84L206 98L214 110H228L218 126L208 140L204 156L196 170L186 186L178 190L172 176L168 156L166 138L160 126L150 124L140 116L136 104L140 92L150 82Z" className={styles.dark}/>
      <path d="M207 164L213 156L216 168L210 182L204 178L207 164Z" className={styles.dark}/>
      </g>
    </svg>
  );
}

export function CatOneArtwork({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  const maska = `${id}a`;
  const maskb = `${id}b`;
  return (
    <svg className={className} viewBox="0 0 252 253" aria-hidden="true" focusable="false">
      <path d="M41.6804 45.0968L57.3959 0L81.3109 36.8974L92.9267 92.9267L125.724 87.4604L169.455 92.9267L181.07 51.9296L211.818 0L221.384 36.8974V99.7595L245.982 126.408L250.765 180.387L216.601 232.317L92.9267 252.815L8.8827 219.334L0 158.522L21.1818 118.891L35.5308 108.642V81.9941L41.6804 45.0968Z" className={styles.dark}/>
      <path d="M131.872 170.821H111.374L120.256 179.704L119.573 209.085L108.641 219.334L109.324 221.384L120.256 211.135L131.872 221.384L134.605 219.334L121.623 209.085L122.306 179.704L131.872 170.821Z" className={styles.light}/>
      <mask id={maska} style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="132" y="133" width="66" height="19">
      <path d="M136.576 139.31L132.555 142.686L134.102 145.982L139.825 148.474L153.592 151.689H167.359L182.054 150.644L194.119 145.982L197.213 142.686L191.489 138.667L180.661 135.13L168.132 133.924L153.592 134.647L142.454 136.898L136.576 139.31Z" className={styles.light}/>
      </mask>
      <g mask={`url(#${maska})`}>
      <rect x="128.844" y="122.323" width="76.7233" height="51.6328" className={styles.light}/>
      <path d="M160.64 128.484L157.032 132.82L154.984 138.549V146.29L157.032 152.948L160.64 157.283L166.392 158.522L170.487 155.89L173.803 149.697L174.778 142.574L173.12 134.213L169.22 128.484L164.442 127.091L160.64 128.484Z" className={styles.dark}/>
      </g>
      <mask id={maskb} style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="50" y="135" width="66" height="16">
      <path d="M54.5843 139.848L50.5625 142.704L52.1093 145.493L57.8326 147.602L71.5995 150.323H85.3664L100.061 149.438L112.127 145.493L115.22 142.704L109.497 139.303L98.6692 136.311L86.1398 135.29L71.5995 135.903L60.4623 137.807L54.5843 139.848Z" className={styles.light}/>
      </mask>
      <g mask={`url(#${maskb})`}>
      <rect x="46.8516" y="122.323" width="76.7233" height="51.6328" className={styles.light}/>
      <path d="M78.6474 128.484L75.0398 132.82L72.9922 138.549V146.29L75.0398 152.948L78.6474 157.283L84.4001 158.522L88.4953 155.89L91.8104 149.697L92.7854 142.574L91.1279 134.213L87.2277 128.484L82.45 127.091L78.6474 128.484Z" className={styles.dark}/>
      </g>
      <path d="M49.1953 58.0792L62.861 27.3314L73.7936 48.5132L81.3097 96.3431L49.1953 104.543V58.0792Z" className={styles.blue}/>
      <path d="M211.817 99.7595L180.386 96.3431L185.852 69.0117L205.667 31.4311L211.817 58.7625V99.7595Z" className={styles.blue}/>
    </svg>
  );
}

export function CatTwoArtwork({ className }: { className?: string }) {
  const mask = useId().replace(/:/g, '');
  return (
    <svg className={className} viewBox="0 0 221 219" aria-hidden="true" focusable="false">
      <path d="M28.0346 45.1289L43.7614 0L69.0609 36.9237L87.5228 62.907H112.139H144.96L155.9 36.9237L181.199 0L202.396 42.3938L205.131 73.1636L219.491 108.036V157.267L198.294 194.191L112.139 218.123L11.6241 194.191L0 135.387L7.52149 94.3605L21.8807 84.1039V62.907L28.0346 45.1289Z" className={styles.light}/>
      <path d="M191.454 70.4285L157.266 64.2745L166.155 35.5561L183.249 15.7267L194.873 48.5478L191.454 70.4285Z" className={styles.blue}/>
      <path d="M57.4357 69.0609L34.1875 77.95V60.8557L45.1278 19.8294L54.7006 30.7697L75.2138 66.3258L57.4357 69.0609Z" className={styles.blue}/>
      <path d="M118.294 144.276L97.7812 146.327L106.67 155.216L108.722 166.84L97.7812 177.097L98.465 179.148L109.405 168.892L121.029 179.148L123.765 177.097L110.773 166.84L108.722 155.216L118.294 144.276Z" className={styles.dark}/>
      <path d="M68.3786 95.1265L59.6546 101.764L54.7031 110.536V122.389L59.6546 132.583L68.3786 139.22L82.2898 141.117L92.1927 137.087L100.209 127.604L102.567 116.699L98.5588 103.898L89.1275 95.1265L77.5741 92.9929L68.3786 95.1265Z" className={styles.dark}/>
      <path d="M76.4177 103.991L70.8358 106.259L66.9583 110.194L65.2779 116.466L66.4667 122.565L70.1665 127.32L77.2979 130.307L83.1373 129.586L88.7462 125.711L91.5465 120.278L91.2291 112.933L87.4554 106.948L81.6119 104.172L76.4177 103.991Z" className={styles.light}/>
      <path d="M125.816 95.1265L117.092 101.764L112.141 110.536V122.389L117.092 132.583L125.816 139.22L139.727 141.117L149.63 137.087L157.647 127.604L160.005 116.699L155.996 103.898L146.565 95.1265L135.012 92.9929L125.816 95.1265Z" className={styles.dark}/>
      <path d="M133.855 103.991L128.273 106.259L124.396 110.194L122.715 116.466L123.904 122.565L127.604 127.32L134.735 130.307L140.575 129.586L146.184 125.711L148.984 120.278L148.667 112.933L144.893 106.948L139.049 104.172L133.855 103.991Z" className={styles.light}/>
      <mask id={mask} style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="0" y="0" width="220" height="219">
      <path d="M28.0346 45.1289L43.7614 0L69.0609 36.9237L87.5228 62.907H112.139H144.96L155.9 36.9237L181.199 0L202.396 42.3938L205.131 73.1636L219.491 108.036V157.267L198.294 194.191L112.139 218.123L11.6241 194.191L0 135.387L7.52149 94.3605L21.8807 84.1039V62.907L28.0346 45.1289Z" className={styles.light}/>
      </mask>
      <g mask={`url(#${mask})`}>
      <path d="M-21.881 86.839L-28.7188 99.8306L-9.57315 117.609L47.1799 99.8306V89.5741H22.5641L-1.36789 83.4201L-21.881 86.839Z" className={styles.dark}/>
      <path d="M12.3056 142.908L-6.15625 140.173V194.875L28.0323 204.448L37.6051 185.986L25.2972 172.31L16.4082 162.738L22.5622 147.011H40.3402L28.0323 123.079L12.3056 142.908Z" className={styles.dark}/>
      <path d="M187.351 92.3092L215.386 77.95H218.121L237.266 88.2065L267.352 149.746L207.18 190.088L190.77 168.892V154.532L207.18 151.797L212.651 140.173L207.18 123.079L181.197 119.66L187.351 92.3092Z" className={styles.dark}/>
      </g>
    </svg>
  );
}

/** The clock face and marks; the hands are drawn by Clock so they can turn. */
export function ClockFace() {
  return (
    <>
      <path d="M115 7L162.2 22.3L207.4 57.2L220.7 107.6L216.3 158L179.6 197.7L137.7 221.6L84.6 214.5L40 192.7L14.2 147.8L7 94L33 51L68.1 18.8L115 7Z" className={styles.dark}/>
      <path d="M112 37V23H118V37H112Z" className={styles.light}/>
      <path d="M193 112H207V118H193V112Z" className={styles.light}/>
      <path d="M118 193V207H112V193H118Z" className={styles.light}/>
      <path d="M37 118H23V112H37V118Z" className={styles.light}/>
    </>
  );
}

/** The hands as drawn in Figma (at about 10:10), pivoting on the clock centre (115, 115). */
export const clockHands = {
  hour: { d: 'M117.6 121.7L75 91.8998L79.6 85.2998L122.2 115.1L117.6 121.7Z', angle: 305 },
  minute: { d: 'M108.301 115.4L174.101 77.3999L177.101 82.5999L111.301 120.6L108.301 115.4Z', angle: 60 },
  /** Figma 310:5636 second hand, redrawn upright on the pivot (Figma: 1.5 deg off and 2px off centre); same width (3.5) and reach (y 48.6). */
  second: { d: 'M113.25 117V48.6H116.75V117Z', angle: 0 },
  pivot: '115 115',
} as const;
