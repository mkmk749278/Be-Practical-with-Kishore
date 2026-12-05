import {Config} from '@remotion/cli/config';

// short-three-questions: the promotion Short, 1080×1920, 60 fps, Remotion 4.0.534.
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setConcurrency(4);
Config.setChromiumOpenGlRenderer('swangle');
