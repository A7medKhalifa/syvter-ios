import {
  View,
  Text,
  Linking,
  Alert,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import React from 'react';
import {Camera, useCameraDevice} from 'react-native-vision-camera';
import Imagepicker from 'react-native-image-crop-picker';
import RNFS from 'react-native-fs';
import moment from 'moment';
const App = () => {
  const cameraRef: Camera | any = React.useRef<Camera>();
  const [stopVideo, setStopVideo] = React.useState(false);
  const [videoPath, setVideoPath] = React.useState('');
  const [isRecording, setIsRecording] = React.useState(false);
  const [recordingStartTime, setRecordingStartTime] = React.useState<any>(null);
  const [cameraPosition, setCameraPosition] = React.useState<any>('back');
  const requestMicrophonePermission = React.useCallback(async () => {
    const permission = await Camera.requestMicrophonePermission();
    if (permission === 'denied') await Linking.openSettings();
  }, []);

  const device: any = useCameraDevice(cameraPosition);
  requestMicrophonePermission();
  // const startRecording = async () => {
  //   Imagepicker.openCamera({
  //     mediaType: 'video',
  //   }).then(image => {
  //     // //console.log(image);
  //     setVideoPath(image?.path);
  //   });
  // };
  const handleRecordingFinished = async (video: any) => {
    const fileInfo = await RNFS.stat(video.path);

    const fileSizeInMB = fileInfo.size / (1024 * 1024);
    if (fileSizeInMB > 100) {
      Alert.alert('Recording stopped', 'File size exceeded 100MB limit.');
      await RNFS.unlink(video.path);
    }
  };
  const startRecording = async () => {
    if (cameraRef.current) {
      setRecordingStartTime(moment());
      setIsRecording(true);
      const videoFile = await cameraRef.current.startRecording({
        flash: 'off',
        onRecordingFinished: (video: any) => handleRecordingFinished(video),
        onRecordingError: (error: any) => console.error(error),
      });

      const fileInfo = await RNFS.stat(videoFile.path);

      const fileSizeInMB = fileInfo.size / (1024 * 1024);
      if (fileSizeInMB > 100) {
        Alert.alert('Recording stopped', 'File size exceeded 100MB limit.');
        RNFS.unlink(videoFile.path);
      }

      setIsRecording(false);
    }
  };

  const stopRecording = async () => {
    setIsRecording(false);
    await cameraRef.current.stopRecording();
  };
  return (
    <>
      <Camera
        ref={cameraRef}
        style={styles.camera}
        device={device}
        isActive={true}
        video={true}
        audio={true}
      />
      <View style={styles.buttonContainer}>
        {isRecording ? (
          <TouchableOpacity onPress={stopRecording} style={styles.capture}>
            <Text style={styles.buttonText}>STOP</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={startRecording} style={styles.capture}>
            <Text style={styles.buttonText}>RECORD</Text>
          </TouchableOpacity>
        )}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: 'black',
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    flex: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  capture: {
    flex: 0,
    backgroundColor: '#ff0000',
    borderRadius: 5,
    padding: 15,
    paddingHorizontal: 20,
    alignSelf: 'center',
  },
  buttonText: {
    fontSize: 14,
    color: 'white',
  },
});

export default App;
