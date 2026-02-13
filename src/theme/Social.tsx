import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import appleAuth from '@invertase/react-native-apple-authentication';
import AuthThunks from 'store/auth/thunks';

export const appleSignIn = async (
  dispatch?: any,
  setUserData?: any,
  data?: any,
) => {
  try {
    const appleAuthRequestResponse = await appleAuth.performRequest({
      requestedOperation: appleAuth.Operation.LOGIN,
      requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
    });
    const {user, email, nonce, identityToken, realUserStatus /* etc */} =
      appleAuthRequestResponse;
    if (identityToken) {
      dispatch(
        AuthThunks.doSocialLogin({
          social_token: identityToken,
          device_token: data?.device_token,
          social_type: 'apple',
        }),
      );
      setUserData({
        social_token: identityToken,
        token: data?.device_token,
        social_type: 'apple',
      });
    } else {
      console.log('FAILD');
    }
    if (realUserStatus === appleAuth.UserStatus.LIKELY_REAL) {
      console.log("I'm a real person!");
    }
    console.warn(`Apple Authentication Completed, ${user}, ${email}`);
  } catch (error: any) {
    if (error.code === appleAuth.Error.CANCELED) {
      console.warn('User canceled Apple Sign in.');
    } else {
      console.error(error);
    }
  }
};

export const googleSignIn = async (
  dispatch?: any,
  setUserData?: any,
  data?: any,
) => {
  GoogleSignin.configure({
    webClientId:
      '66043232747-pdf86hli0nopll6ivbb9ko41dgcsslaf.apps.googleusercontent.com',
  });
  try {
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();
    const {accessToken} = await GoogleSignin.getTokens();

    dispatch(
      AuthThunks.doSocialLogin({
        name: userInfo?.user?.name,
        email: userInfo?.user?.email,
        image: userInfo?.user?.photo,
        token: data?.device_token,
        social_type: 'google',
      }),
    );
    setUserData({
      name: userInfo?.user?.name,
      email: userInfo?.user?.email,
      image: userInfo?.user?.photo,
      token: data?.device_token,
      social_type: 'google',
    });
    console.log('user ====================================');
    console.log(userInfo);
    console.log('====================================');
  } catch (error: any) {
    if (error.code === statusCodes.SIGN_IN_CANCELLED) {
      // user cancelled the login flow
    } else if (error.code === statusCodes.IN_PROGRESS) {
      // operation (e.g. sign in) is in progress already
    } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
      // play services not available or outdated
    } else {
      // some other error happened
    }
    console.log('errr====================================');
    console.log(JSON.stringify(error));
    console.log('====================================');
  }
};
