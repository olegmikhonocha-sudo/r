import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';

// Put your logo video at mobile-app/assets/splash.mp4
// (H.264, 1–3 s, ideally under 2 MB, black background to blend with the system splash).
const SOURCE = require('../../assets/splash.mp4');

// Safety net: never block the app longer than this, even if playback fails.
const MAX_DURATION_MS = 6000;

export function SplashVideo({ onFinish }: { onFinish: () => void }) {
  const done = useRef(false);
  const finish = () => {
    if (done.current) return;
    done.current = true;
    onFinish();
  };

  const player = useVideoPlayer(SOURCE, (p) => {
    p.loop = false;
    p.muted = true;
    p.play();
  });

  useEffect(() => {
    const endSub = player.addListener('playToEnd', finish);
    const statusSub = player.addListener('statusChange', ({ status }) => {
      if (status === 'error') finish();
    });
    const timer = setTimeout(finish, MAX_DURATION_MS);
    return () => {
      endSub.remove();
      statusSub.remove();
      clearTimeout(timer);
    };
  }, [player]);

  return (
    <Pressable style={styles.root} onPress={finish}>
      <VideoView
        player={player}
        style={StyleSheet.absoluteFill}
        contentFit="contain"
        nativeControls={false}
        allowsPictureInPicture={false}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#000000',
    zIndex: 1000,
    elevation: 1000,
  },
});
