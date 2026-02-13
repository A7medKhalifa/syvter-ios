export type VideoSaveData = {
  uri: string;
};

export type OnRuntype = {
  currentTime: number;
  startTime: number;
  endTime: number;
};

export interface RangeSliderTrimmerRef {
  currentTime: number;
  onRun: ({ currentTime, startTime, endTime }: OnRuntype) => void;
}


export interface VideoType {
  uri: string;
  localFileName: string;
  creationDate: string | null;
  duration: number;
}

export interface MultipleVideoType extends VideoType {
  min: number;
  max: number;
}

export interface VideoRef {
  seek: (time: number, tolerance?: number) => void;
  resume: () => void;
  pause: () => void;
  presentFullscreenPlayer: () => void;
  dismissFullscreenPlayer: () => void;
  restoreUserInterfaceForPictureInPictureStopCompleted: (restore: boolean) => void;
  save: (options: object) => Promise<VideoSaveData>;
  setVolume: (volume: number) => void;
}