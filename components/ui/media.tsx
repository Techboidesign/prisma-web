import { Icon } from "./icon";
import { ClipPlayer, VideoPlayer } from "./video";

type MediaProps = { id: string; title: string; poster: string };

/** A YouTube video that starts on a click. */
export function Video(props: MediaProps) {
  return <VideoPlayer {...props} playIcon={<Icon name="play" weight="fill" />} />;
}

/** A YouTube video that plays by itself, without sound, while it is on screen. */
export function Clip(props: MediaProps) {
  const icons = {
    play: <Icon name="play" weight="fill" />,
    pause: <Icon name="pause" weight="fill" />,
    soundOff: <Icon name="speaker-x" />,
    soundOn: <Icon name="speaker-high" />,
  };
  return <ClipPlayer {...props} icons={icons} />;
}
