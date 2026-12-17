import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';
import {Premium} from './premium/Sample';
import {First7, FIRST7_FRAMES} from './premium/First7';
import {PremiumRev} from './premium/Revision';
import {FPS, TOTAL} from './timing';

export const Root: React.FC = () => (
	<>
		<Composition id="Main" component={Main} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
		<Composition id="Premium" component={Premium} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
		<Composition id="PremiumRev" component={PremiumRev} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
		<Composition id="First7-Hormozi" component={First7} durationInFrames={FIRST7_FRAMES} fps={FPS} width={1920} height={1080} />
	</>
);
