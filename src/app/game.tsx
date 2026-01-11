import { Audio } from 'expo-av';
import { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Image,
    StyleSheet,
    View,
} from 'react-native';
import AdBanner from './AdBanner';

const levels = [
  ['pão','pão','pão','pão','pão','pão','pão','pão'],
  ['mão','mão','mão','mão','mão','mão','mão','mão'],
  ['grão','grão','grão','grão','grão','grão','grão','grão'],
  ['cão','cão','cão','cão','cão','cão','cão','cão'],
  ['pão','pão','pão','pão','mão','mão','mão','mão'],
  ['grão','grão','grão','grão','cão','cão','cão','cão'],
  ['pão','mão','pão','mão','pão','mão','pão','mão'],
  ['grão','cão','grão','cão','grão','cão','grão','cão'],
  ['pão','mão','grão','cão','pão','mão','grão','cão'],
];

const imageMap: Record<string, any> = {
  'pão': require('../../assets/images/pao.png'),
  'mão': require('../../assets/images/mao.png'),
  'grão': require('../../assets/images/grao.png'),
  'cão': require('../../assets/images/cao.png'),
};

export default function Game() {
  const [level, setLevel] = useState(0);
const [activeIndex, setActiveIndex] = useState(-1);

const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
const musicRef = useRef<Audio.Sound | null>(null);
const musicStartedRef = useRef(false);

// animações (fixas, não recriam)
const animations = useRef(
  Array.from({ length: 8 }, () => new Animated.Value(0))
).current;

useEffect(() => {
  const setupAudio = async () => {
    await Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      shouldDuckAndroid: false,
    });
  };

  setupAudio();
}, []);

useEffect(() => {
  const loadMusic = async () => {
    const { sound } = await Audio.Sound.createAsync(
      require('../../assets/sounds/sound.mp3'),
      {
        shouldPlay: false,
        isLooping: true,
        volume: 1.0,
      }
    );

    musicRef.current = sound;
  };

  loadMusic();

  return () => {
    musicRef.current?.unloadAsync();
  };
}, []);
useEffect(() => {
  const startMusicOnce = async () => {
    if (!musicRef.current || musicStartedRef.current) return;

    const status = await musicRef.current.getStatusAsync();

    if (status.isLoaded) {
      await musicRef.current.playAsync();
      musicStartedRef.current = true;
    }
  };

  startMusicOnce();
}, []);

useEffect(() => {
  if (intervalRef.current) clearInterval(intervalRef.current);

  // reset visual
  animations.forEach(anim => anim.setValue(0));
  setActiveIndex(-1);

  // entrada animada → depois batidas
  animateEntrance(startLevel);

  return () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };
}, [level]);

const animateEntrance = (onFinish: () => void) => {
  const sequence = animations.map(anim =>
    Animated.timing(anim, {
      toValue: 1,
      duration: 250,
      useNativeDriver: true,
    })
  );

  Animated.stagger(100, sequence).start(onFinish);
};


const BEAT_INTERVAL = 340;

const startLevel = () => {
  let index = 0;

  setTimeout(() => {
    setActiveIndex(index);

    intervalRef.current = setInterval(() => {
      index++;

      if (index >= 8) {
        clearInterval(intervalRef.current!);

        setTimeout(() => {
          setLevel(prev => prev + 1);
        }, 800);

        return;
      }

      setActiveIndex(index);
    }, BEAT_INTERVAL);
  }, 1000); // delay após entrada
};



  const currentLevel = levels[level] || levels[0];

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {currentLevel.map((item, index) => {
          const animatedStyle = {
            opacity: animations[index],
            transform: [
              {
                scale: animations[index].interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.6, 1],
                }),
              },
            ],
          };

          return (
            <Animated.View
              key={`${level}-${index}-${item}`}
              style={[
                styles.card,
                animatedStyle,
                activeIndex === index && styles.active,
              ]}
            >
              <Image
                source={imageMap[item]}
                style={styles.image}
                resizeMode="contain"
              />
            </Animated.View>
          );
        })}
      </View>
        <AdBanner  />/
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFEFEF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  grid: {
    width: '90%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '40%',
    aspectRatio: 1,
    backgroundColor: '#FFF',
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 6,
    borderColor: '#DDD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  active: {
    borderColor: '#00C853',
  },
  image: {
    width: '80%',
    height: '80%',
  },
});
